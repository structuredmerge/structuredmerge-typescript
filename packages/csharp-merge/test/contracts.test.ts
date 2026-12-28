import { describe, expect, it } from 'vitest';
import { matchCSharpOwners, mergeCSharp, parseCSharp } from '../src/index';

describe('csharp-merge', () => {
  it('extracts import owners from syntax', () => {
    const result = parseCSharp(
      'using System;\nusing System.Collections.Generic;\n\nnamespace Demo {\n  public class Shape {\n    public int Area(int a) => a;\n  }\n}\n\ninternal sealed class FormatName { }\n',
      'csharp'
    );

    expect(result.ok).toBe(true);
    expect(
      result.analysis?.owners
        .filter((owner) => owner.ownerKind === 'import')
        .map((owner) => owner.matchKey)
    ).toEqual(['System', 'System.Collections.Generic']);
  });

  it('matches declaration owners when imports are absent', () => {
    const template = parseCSharp(
      'public class Shape {\n  public int Area(int a) => a;\n}\n',
      'csharp'
    );
    const destination = parseCSharp(
      'public class Shape {\n  public int Area(int a) => a;\n}\n',
      'csharp'
    );

    const result = matchCSharpOwners(template.analysis!, destination.analysis!);
    expect(result.matched).toEqual([
      { templatePath: '/declarations/Shape', destinationPath: '/declarations/Shape' }
    ]);
    expect(result.unmatchedTemplate).toEqual([]);
    expect(result.unmatchedDestination).toEqual([]);
  });

  it('merges declaration text when imports are absent', () => {
    const result = mergeCSharp(
      'public class Shape {\n  public int Area(int a) => a;\n}\n\npublic class Point {\n  public int X { get; set; }\n}\n',
      'public class Shape {\n  public int Area(int a) => a;\n}\n',
      'csharp'
    );

    expect(result.ok).toBe(true);
    expect(result.output).toBe(
      'public class Shape {\n  public int Area(int a) => a;\n}\n\npublic class Point {\n  public int X { get; set; }\n}\n'
    );
  });

  it('reports destination parse failures distinctly', () => {
    const result = mergeCSharp(
      'public class Shape { public int Area(int a) => a; }\n',
      'public class Shape { public int Area(int a) => a\n',
      'csharp'
    );
    expect(result.ok).toBe(false);
    expect(result.diagnostics[0]?.category).toBe('destination_parse_error');
  });

  it('keeps everything in the destination', () => {
    const destination =
      'using System;\n[assembly: Example]\n\n// note é\nnamespace N { class Own { } }\n';
    const result = mergeCSharp('class Added { }\n', destination, 'csharp');
    expect(result.ok).toBe(true);
    for (const line of [...destination.split('\n'), 'class Added { }']) {
      expect(result.output).toContain(line);
    }
  });
});
