import { describe, expect, it } from 'vitest';
import { cppFeatureProfile, matchCppOwners, mergeCpp, parseCpp } from '../src/index';

describe('cpp-merge', () => {
  it('extracts import owners from syntax', () => {
    const result = parseCpp(
      '#include <stdio.h>\n#include "math.h"\n\nint add(int a, int b) {\n  return a + b;\n}\n\nstatic int format_name(int value) {\n  return value;\n}\n',
      'cpp'
    );

    expect(result.ok).toBe(true);
    expect(
      result.analysis?.owners
        .filter((owner) => owner.ownerKind === 'import')
        .map((owner) => owner.matchKey)
    ).toEqual(['stdio.h', 'math.h']);
  });

  it('matches owners when the destination adds an include', () => {
    const template = parseCpp(
      '#include <stdio.h>\n\nint add(int a, int b) {\n  return a + b;\n}\n',
      'cpp'
    );
    const destination = parseCpp(
      '#include <stdio.h>\n#include <stdint.h>\n\nint add(int a, int b) {\n  return a + b;\n}\n',
      'cpp'
    );

    expect(template.ok && destination.ok).toBe(true);
    expect(matchCppOwners(template.analysis!, destination.analysis!)).toMatchObject({
      matched: [
        { templatePath: '/imports/0', destinationPath: '/imports/0' },
        { templatePath: '/declarations/add', destinationPath: '/declarations/add' }
      ],
      unmatchedDestination: ['/imports/1']
    });
  });

  it('keeps destination includes when adding a function', () => {
    const result = mergeCpp(
      '#include <stdio.h>\n\nint add(int a, int b) {\n  return a + b;\n}\n\nint max(int a, int b) {\n  return a > b ? a : b;\n}\n',
      '#include <stdio.h>\n#include <stdint.h>\n\nint add(int a, int b) {\n  return a + b;\n}\n',
      'cpp'
    );

    expect(result.ok).toBe(true);
    expect(result.output).toContain('#include <stdint.h>');
    expect(result.output).toContain('int max(int a, int b)');
  });

  it('reports malformed destination syntax distinctly', () => {
    const result = mergeCpp(
      'int add(int a, int b) {\n  return a + b;\n}\n',
      'int add(int a, int b {\n  return a + b;\n}\n',
      'cpp'
    );
    expect(result.ok).toBe(false);
    expect(result.diagnostics[0]?.category).toBe('destination_parse_error');
  });

  it('exposes the C family profile', () => {
    expect(cppFeatureProfile()).toEqual({
      family: 'cpp',
      supportedDialects: ['cpp'],
      supportedPolicies: [{ surface: 'array', name: 'destination_preferred_array' }]
    });
  });

  it('keeps everything in the destination and its order', () => {
    for (const content of [
      '#ifdef FLAG\nint kept(void) { return 2; }\n#endif\n',
      'int counter = 3;\n',
      'struct Point { int x; };\n',
      '/* licença */\n',
      'namespace n {\nint kept() { return 2; }\n}\n'
    ]) {
      const destination = `${content}\nstatic int z(void) { return 1; }\n\nint a(void) { return z(); }\n`;
      const result = mergeCpp('int added(void) { return 1; }\n', destination, 'cpp');
      expect(result.ok, content).toBe(true);
      const lines = result.output!.split('\n').filter((line) => line !== '');
      expect(lines).toContain('int added(void) { return 1; }');
      expect(lines.filter((line) => !line.startsWith('int added'))).toEqual(
        destination.split('\n').filter((line) => line !== '')
      );
    }
  });
});
