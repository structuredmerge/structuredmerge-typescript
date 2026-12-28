import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { merge3, mergeCommentDelta, normalizeLanguage } from '../src/index';

interface GoMerge3Fixture {
  readonly cases: readonly {
    readonly case_id: string;
    readonly base_source: string;
    readonly ours_source: string;
    readonly theirs_source: string;
    readonly expected: {
      readonly ok: boolean;
      readonly conflict_count: number;
      readonly must_contain?: readonly string[];
      readonly must_not_contain?: readonly string[];
    };
  }[];
}

interface CommentDeltaFixture {
  readonly contract: {
    readonly package: string;
    readonly operation: string;
  };
  readonly owner: {
    readonly path: string;
  };
  readonly cases: readonly {
    readonly case_id: string;
    readonly base_comment: string | null;
    readonly ours_comment: string | null;
    readonly theirs_comment: string | null;
    readonly expected: {
      readonly ok: boolean;
      readonly merged_comment?: string | null;
      readonly conflict_count: number;
      readonly conflict_categories?: readonly string[];
      readonly comment_owner_path?: string;
    };
  }[];
}

function readCommentDeltaFixture(...parts: readonly string[]): CommentDeltaFixture {
  const source = readFileSync(path.join('..', 'fixtures', ...parts), 'utf8');
  return JSON.parse(source) as CommentDeltaFixture;
}

describe('@structuredmerge/ast-merge-git', () => {
  // Every family pairs what it names, so edits to two neighbouring owners merge
  // where a line merge would conflict or misplace them.
  it.each([
    ['bash', 'a.sh', 'ONE=1\nTWO=1\n'],
    ['c', 'a.c', 'int ONE = 1;\nint TWO = 1;\n'],
    ['cpp', 'a.hpp', 'namespace n {\nint ONE = 1;\nint TWO = 1;\n}\n'],
    ['csharp', 'a.cs', 'class A {\n    int ONE = 1;\n    int TWO = 1;\n}\n'],
    ['gemfile', 'Gemfile', 'gem "a", "ONE = 1"\ngem "b", "TWO = 1"\n'],
    ['go', 'a.go', 'package a\n\nvar ONE = 1\nvar TWO = 1\n'],
    ['java', 'A.java', 'class A {\n    int ONE = 1;\n    int TWO = 1;\n}\n'],
    ['javascript', 'a.js', 'const ONE = 1;\nconst TWO = 1;\n'],
    ['json', 'a.json', '{\n  "ONE": 1,\n  "TWO": 1\n}\n'],
    ['json5', 'a.json5', '{\n  ONE: 1,\n  TWO: 1,\n}\n'],
    ['jsonc', 'a.jsonc', '{\n  // kept\n  "ONE": 1,\n  "TWO": 1\n}\n'],
    ['markdown', 'a.md', '# A\n\nONE = 1\n\n# B\n\nTWO = 1\n'],
    ['python', 'a.py', 'ONE = 1\nTWO = 1\n'],
    ['rbs', 'a.rbs', 'class A\n  ONE: "= 1"\n  TWO: "= 1"\nend\n'],
    ['ruby', 'a.rb', 'ONE = 1\nTWO = 1\n'],
    ['rust', 'a.rs', 'const ONE: u8 = 1;\nconst TWO: u8 = 1;\n'],
    ['text', 'a.txt', 'ONE = 1\n\nTWO = 1\n'],
    ['toml', 'a.toml', 'ONE = 1\nTWO = 1\n'],
    ['tsx', 'a.tsx', 'const ONE = 1;\nconst TWO = 1;\n'],
    ['typescript', 'a.ts', 'const ONE = 1;\nconst TWO = 1;\n'],
    ['yaml', 'a.yaml', 'ONE: 1\nTWO: 1\n']
  ])('merges independent edits in %s', (language, pathName, base) => {
    const edit = (source: string, name: string): string => {
      const at = source.indexOf(name);
      return source.slice(0, at) + source.slice(at).replace('1', '2');
    };
    expect(normalizeLanguage(undefined, pathName)).toBe(language);
    const result = merge3({
      path_name: pathName,
      base_source: base,
      ours_source: edit(base, 'ONE'),
      theirs_source: edit(base, 'TWO')
    });
    expect(result.diagnostics).toEqual([]);
    expect(result.merged_source).toBe(edit(edit(base, 'ONE'), 'TWO'));
    expect(result.ok).toBe(true);
  });

  it('conforms to the go merge3 fixture', () => {
    const fixture = JSON.parse(
      readFileSync(
        path.join('..', 'fixtures', 'go', 'slice-952-go-merge3', 'go-merge3.json'),
        'utf8'
      )
    ) as GoMerge3Fixture;
    for (const testCase of fixture.cases) {
      const result = merge3({ ...testCase, language: 'go' });
      expect(result.ok, testCase.case_id).toBe(testCase.expected.ok);
      expect(result.conflicts, testCase.case_id).toHaveLength(testCase.expected.conflict_count);
      if (!result.ok) {
        expect(result.conflicted_source, testCase.case_id).toContain('<<<<<<< ours');
        continue;
      }
      expect(result.reparse_after_render, testCase.case_id).toBe(true);
      for (const needle of testCase.expected.must_contain ?? []) {
        expect(result.merged_source, testCase.case_id).toContain(needle);
      }
      for (const needle of testCase.expected.must_not_contain ?? []) {
        expect(result.merged_source, testCase.case_id).not.toContain(needle);
      }
    }
  });

  it('marks only the conflicting owner, with the asked marker size', () => {
    const go = (value: number, other: number): string =>
      `package a\n\nfunc value() int { return ${value} }\n\nfunc other() int { return ${other} }\n`;
    const result = merge3({
      path_name: 'a.go',
      conflict_marker_size: 12,
      base_source: go(1, 2),
      ours_source: go(3, 2),
      theirs_source: go(4, 5)
    });
    expect(result.ok).toBe(false);
    expect(result.conflicts.map((conflict) => conflict.category)).toEqual(['edit_edit']);
    expect(result.conflicted_source).toMatch(/^package a\n/u);
    expect(result.conflicted_source).toContain(`\n${'<'.repeat(12)} ours\n`);
    expect(result.conflicted_source).toMatch(/func other\(\) int \{ return 5 \}\n$/u);
  });

  it.each([
    [undefined, true],
    ['line', true],
    ['local', true],
    ['none', false],
    ['full-file', false]
  ])('treats a rejected input as the %s fallback policy says', (policy, merged) => {
    const result = merge3({
      path_name: 'a.json',
      fallback_policy: policy,
      base_source: '{\n  "a": 1,\n  "b": 1\n}\n',
      ours_source: '{\n  "a": 2,\n  "b": 1\n}\n',
      theirs_source: '{\n  "a": 1,\n  "b": 1\n'
    });
    expect(result.ok).toBe(merged);
    expect(result.merged_source !== undefined).toBe(merged);
    expect(result.diagnostics).toHaveLength(1);
    expect(result.diagnostics[0].message).toMatch(/^theirs parse error: /u);
  });

  it('conforms to the git comment delta semantics fixture', () => {
    const fixture = readCommentDeltaFixture(
      'diagnostics',
      'slice-953-git-comment-delta-semantics',
      'git-comment-delta-semantics.json'
    );
    expect(fixture.contract.package).toBe('ast-merge-git');
    expect(fixture.contract.operation).toBe('comment_delta_semantics');

    for (const testCase of fixture.cases) {
      const result = mergeCommentDelta(
        testCase.base_comment,
        testCase.ours_comment,
        testCase.theirs_comment,
        fixture.owner.path
      );
      expect(result.ok, testCase.case_id).toBe(testCase.expected.ok);
      expect(result.conflicts, testCase.case_id).toHaveLength(testCase.expected.conflict_count);
      if ('merged_comment' in testCase.expected) {
        expect(result.merged_comment, testCase.case_id).toBe(testCase.expected.merged_comment);
      }
      if (testCase.expected.conflict_categories !== undefined) {
        expect(
          result.conflicts.map((conflict) => conflict.category),
          testCase.case_id
        ).toEqual(testCase.expected.conflict_categories);
      }
      if (testCase.expected.comment_owner_path !== undefined) {
        expect(fixture.owner.path, testCase.case_id).toBe(testCase.expected.comment_owner_path);
      }
    }
  });
});
