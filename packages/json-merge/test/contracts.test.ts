import { describe, expect, it } from 'vitest';
import { matchJsonOwners, mergeJson, parseJson, parseJsonWithLanguagePack } from '../src/index';

describe('json-merge', () => {
  it('rejects trailing commas in jsonc', () => {
    const result = parseJson('{\n  // note\n  "alpha": 1,\n}\n', 'jsonc');

    expect(result.ok).toBe(false);
    expect(result.diagnostics).toEqual([
      {
        severity: 'error',
        category: 'parse_error',
        message: 'Trailing commas are not supported.'
      }
    ]);
  });

  it('matches owners by stable path equality', () => {
    const template = parseJson('{"alpha":{"beta":1},"gamma":[true]}', 'json');
    const destination = parseJson('{"alpha":{"beta":2},"gamma":[false],"delta":3}', 'json');

    expect(template.ok).toBe(true);
    expect(destination.ok).toBe(true);

    const result = matchJsonOwners(template.analysis!, destination.analysis!);
    expect(result.matched).toEqual([
      { templatePath: '/alpha', destinationPath: '/alpha' },
      { templatePath: '/alpha/beta', destinationPath: '/alpha/beta' },
      { templatePath: '/gamma', destinationPath: '/gamma' },
      { templatePath: '/gamma/0', destinationPath: '/gamma/0' }
    ]);
    expect(result.unmatchedTemplate).toEqual([]);
    expect(result.unmatchedDestination).toEqual(['/delta']);
  });

  it('merges objects with destination-preferred scalar values', () => {
    const result = mergeJson(
      '{"alpha":{"beta":1,"gamma":2},"delta":4}',
      '{"alpha":{"beta":9},"epsilon":5}',
      'json'
    );

    expect(result.ok).toBe(true);
    // The insertion follows its shared template anchor without moving destination members.
    expect(result.output).toBe('{"alpha":{"beta":9,"gamma":2},"delta":4,"epsilon":5}');
  });

  it('preserves the destination array as the baseline array policy', () => {
    const result = mergeJson(
      '{"items":[1,2,3],"meta":{"tags":["template"],"mode":"template"}}',
      '{"items":[9],"meta":{"tags":["destination"]}}',
      'json'
    );

    expect(result.ok).toBe(true);
    expect(result.output).toBe('{"items":[9],"meta":{"tags":["destination"],"mode":"template"}}');
    expect(result.policies).toEqual([
      {
        surface: 'array',
        name: 'destination_preferred_array'
      }
    ]);
  });

  it('reports destination parse failures distinctly', () => {
    const result = mergeJson('{"alpha":1}', '{"alpha":', 'json');

    expect(result.ok).toBe(false);
    expect(result.diagnostics[0]?.category).toBe('destination_parse_error');
  });

  // Shared fixture json/slice-14-fallback: destination trailing commas are no
  // longer recovered; the merge fails with a destination parse error.
  it('does not recover destination trailing commas', () => {
    const result = mergeJson('{"alpha":1}', '{"beta":[1,2,],}', 'json');

    expect(result.ok).toBe(false);
    expect(result.output).toBeUndefined();
    expect(result.diagnostics.map(({ severity, category }) => ({ severity, category }))).toEqual([
      { severity: 'error', category: 'destination_parse_error' }
    ]);
    expect(result.policies).toEqual([]);
  });

  it('does not apply fallback to template trailing-comma input', () => {
    const result = mergeJson('{"alpha":1,}', '{"beta":2}', 'json');

    expect(result.ok).toBe(false);
    expect(result.diagnostics[0]?.category).toBe('parse_error');
  });

  it('does not apply fallback to strict-json comment violations', () => {
    const result = mergeJson('{"alpha":1}', '{\n  // note\n  "beta":2\n}', 'json');

    expect(result.ok).toBe(false);
    expect(result.diagnostics[0]?.category).toBe('destination_parse_error');
  });

  it('parses strict json through tree-sitter-language-pack and preserves observable analysis', () => {
    const result = parseJsonWithLanguagePack('{"alpha":{"beta":1}}', 'json');

    expect(result.ok).toBe(true);
    expect(result.analysis?.rootKind).toBe('object');
    expect(result.analysis?.owners).toEqual([
      { path: '/alpha', ownerKind: 'member', matchKey: 'alpha' },
      { path: '/alpha/beta', ownerKind: 'member', matchKey: 'beta' }
    ]);
  });

  it('reports strict json syntax errors through tree-sitter-language-pack', () => {
    const result = parseJsonWithLanguagePack('{"alpha":1,}', 'json');

    expect(result.ok).toBe(false);
    expect(result.diagnostics).toEqual([
      {
        severity: 'error',
        category: 'parse_error',
        message: 'tree-sitter-language-pack reported syntax errors for json.'
      }
    ]);
  });

  // Shared fixture json/slice-26-tree-sitter-adapter case valid_jsonc.
  it('accepts jsonc through tree-sitter-language-pack', () => {
    const result = parseJsonWithLanguagePack('{\n  // note\n  "alpha":1\n}', 'jsonc');

    expect(result.ok).toBe(true);
    expect(result.diagnostics).toEqual([]);
    expect(result.analysis?.owners).toEqual([
      { path: '/alpha', ownerKind: 'member', matchKey: 'alpha' }
    ]);
  });

  it('honors preference and addTemplateOnlyNodes options', () => {
    const template = '{\n  "host": "template.local",\n  "extra": true\n}\n';
    const destination = '{\n  "host": "dest.local"\n}\n';

    const templateWins = mergeJson(template, destination, 'json', {
      preference: 'template'
    });
    expect(templateWins.ok).toBe(true);
    expect(templateWins.output).toBe('{\n  "host": "template.local",\n  "extra": true\n}\n');

    const noAdditions = mergeJson(template, destination, 'json', {
      preference: 'destination',
      addTemplateOnlyNodes: false
    });
    expect(noAdditions.ok).toBe(true);
    expect(noAdditions.output).toBe('{\n  "host": "dest.local"\n}\n');
  });
});
