import { describe, expect, it } from 'vitest';
import { cFeatureProfile, matchCOwners, mergeC, parseC } from '../src/index';

describe('c-merge', () => {
  it('extracts import owners from syntax', () => {
    const result = parseC(
      '#include <stdio.h>\n#include "math.h"\n\nint add(int a, int b) {\n  return a + b;\n}\n\nstatic int format_name(int value) {\n  return value;\n}\n',
      'c'
    );

    expect(result.ok).toBe(true);
    expect(
      result.analysis?.owners
        .filter((owner) => owner.ownerKind === 'import')
        .map((owner) => owner.matchKey)
    ).toEqual(['stdio.h', 'math.h']);
  });

  it('matches owners when the destination adds an include', () => {
    const template = parseC(
      '#include <stdio.h>\n\nint add(int a, int b) {\n  return a + b;\n}\n',
      'c'
    );
    const destination = parseC(
      '#include <stdio.h>\n#include <stdint.h>\n\nint add(int a, int b) {\n  return a + b;\n}\n',
      'c'
    );

    expect(template.ok && destination.ok).toBe(true);
    expect(matchCOwners(template.analysis!, destination.analysis!)).toMatchObject({
      matched: [
        { templatePath: '/imports/0', destinationPath: '/imports/0' },
        { templatePath: '/declarations/add', destinationPath: '/declarations/add' }
      ],
      unmatchedDestination: ['/imports/1']
    });
  });

  it('keeps destination includes when adding a function', () => {
    const result = mergeC(
      '#include <stdio.h>\n\nint add(int a, int b) {\n  return a + b;\n}\n\nint max(int a, int b) {\n  return a > b ? a : b;\n}\n',
      '#include <stdio.h>\n#include <stdint.h>\n\nint add(int a, int b) {\n  return a + b;\n}\n',
      'c'
    );

    expect(result.ok).toBe(true);
    expect(result.output).toContain('#include <stdint.h>');
    expect(result.output).toContain('int max(int a, int b)');
  });

  it('reports malformed destination syntax distinctly', () => {
    const result = mergeC(
      'int add(int a, int b) {\n  return a + b;\n}\n',
      'int add(int a, int b {\n  return a + b;\n}\n',
      'c'
    );
    expect(result.ok).toBe(false);
    expect(result.diagnostics[0]?.category).toBe('destination_parse_error');
  });

  it('exposes the C family profile', () => {
    expect(cFeatureProfile()).toEqual({
      family: 'c',
      supportedDialects: ['c'],
      supportedPolicies: [{ surface: 'array', name: 'destination_wins_array' }]
    });
  });
});
