import { expect, test } from 'vitest';
import { TailwindThemedDeliverable } from './TailwindThemedDeliverable.js';
import { Dictionary } from '../../dictionary/domain/Dictionary.js';

test('creates a TailwindThemedDeliverable with light-dark() values', () => {
  // GIVEN
  const adminLightDictionary = new Dictionary({
    color: {
      elevation: {
        surface: {
          default: {
            $value: '{zinc.50}',
            $type: 'color',
            $description: '',
          },
        },
      },
    },
  });
  const adminDarkDictionary = new Dictionary({
    color: {
      elevation: {
        surface: {
          default: {
            $value: '{zinc.900}',
            $type: 'color',
            $description: '',
          },
        },
      },
    },
  });
  const primitiveDictionary = new Dictionary({
    zinc: {
      '50': {
        $value: '#fafbfe',
        $type: 'color',
        $description: '',
      },
      '900': {
        $value: '#1e1e24',
        $type: 'color',
        $description: '',
      },
    },
  });

  const subject = TailwindThemedDeliverable;

  // WHEN
  const result = subject
    .fromDictionaries(adminLightDictionary, adminDarkDictionary, {
      additionalDictionaries: [primitiveDictionary],
    })
    .toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    "@theme {
      --color-elevation-surface-default: light-dark(#fafbfe, #1e1e24);
    }

    :root {
      color-scheme: light;
    }

    [data-theme="dark"] {
      color-scheme: dark;
    }
    "
  `);
});

test('creates a TailwindThemedDeliverable with multiple tokens', () => {
  // GIVEN
  const adminLightDictionary = new Dictionary({
    color: {
      elevation: {
        surface: {
          default: {
            $value: '{zinc.50}',
            $type: 'color',
            $description: '',
          },
        },
      },
      text: {
        primary: {
          $value: '{zinc.900}',
          $type: 'color',
          $description: '',
        },
      },
      interactive: {
        primary: {
          $value: '{blue.500}',
          $type: 'color',
          $description: '',
        },
      },
    },
  });
  const adminDarkDictionary = new Dictionary({
    color: {
      elevation: {
        surface: {
          default: {
            $value: '{zinc.900}',
            $type: 'color',
            $description: '',
          },
        },
      },
      text: {
        primary: {
          $value: '{zinc.50}',
          $type: 'color',
          $description: '',
        },
      },
      interactive: {
        primary: {
          $value: '{blue.300}',
          $type: 'color',
          $description: '',
        },
      },
    },
  });
  const primitiveDictionary = new Dictionary({
    zinc: {
      '50': {
        $value: '#fafbfe',
        $type: 'color',
        $description: '',
      },
      '900': {
        $value: '#1e1e24',
        $type: 'color',
        $description: '',
      },
    },
    blue: {
      '300': {
        $value: '#80b5ff',
        $type: 'color',
        $description: '',
      },
      '500': {
        $value: '#0870ff',
        $type: 'color',
        $description: '',
      },
    },
  });

  const subject = TailwindThemedDeliverable;

  // WHEN
  const result = subject
    .fromDictionaries(adminLightDictionary, adminDarkDictionary, {
      additionalDictionaries: [primitiveDictionary],
    })
    .toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    "@theme {
      --color-elevation-surface-default: light-dark(#fafbfe, #1e1e24);
      --color-text-primary: light-dark(#1e1e24, #fafbfe);
      --color-interactive-primary: light-dark(#0870ff, #80b5ff);
    }

    :root {
      color-scheme: light;
    }

    [data-theme="dark"] {
      color-scheme: dark;
    }
    "
  `);
});

test('handles numeric tokens with rem conversion', () => {
  // GIVEN
  const adminLightDictionary = new Dictionary({
    spacing: {
      default: {
        $value: '{scale.size.8}',
        $type: 'float',
        $description: '',
      },
    },
  });
  const adminDarkDictionary = new Dictionary({
    spacing: {
      default: {
        $value: '{scale.size.16}',
        $type: 'float',
        $description: '',
      },
    },
  });
  const primitiveDictionary = new Dictionary({
    scale: {
      size: {
        '8': {
          $value: 8,
          $type: 'float',
          $description: '',
        },
        '16': {
          $value: 16,
          $type: 'float',
          $description: '',
        },
      },
    },
  });

  const subject = TailwindThemedDeliverable;

  // WHEN
  const result = subject
    .fromDictionaries(adminLightDictionary, adminDarkDictionary, {
      additionalDictionaries: [primitiveDictionary],
    })
    .toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    "@theme {
      --spacing-default: 0.5rem;
    }

    :root {
      color-scheme: light;
    }

    [data-theme="dark"] {
      color-scheme: dark;
    }
    "
  `);
});

test('preserves font-weight as unitless number', () => {
  // GIVEN
  const adminLightDictionary = new Dictionary({
    font: {
      weight: {
        body: {
          $value: '{font.weight.400}',
          $type: 'float',
          $description: '',
        },
      },
    },
  });
  const adminDarkDictionary = new Dictionary({
    font: {
      weight: {
        body: {
          $value: '{font.weight.700}',
          $type: 'float',
          $description: '',
        },
      },
    },
  });
  const primitiveDictionary = new Dictionary({
    font: {
      weight: {
        '400': {
          $value: 400,
          $type: 'float',
          $description: '',
        },
        '700': {
          $value: 700,
          $type: 'float',
          $description: '',
        },
      },
    },
  });

  const subject = TailwindThemedDeliverable;

  // WHEN
  const result = subject
    .fromDictionaries(adminLightDictionary, adminDarkDictionary, {
      additionalDictionaries: [primitiveDictionary],
    })
    .toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    "@theme {
      --font-weight-body: 400;
    }

    :root {
      color-scheme: light;
    }

    [data-theme="dark"] {
      color-scheme: dark;
    }
    "
  `);
});

test('handles string tokens with quotes', () => {
  // GIVEN
  const adminLightDictionary = new Dictionary({
    font: {
      family: {
        body: {
          $value: '{font.family.sans}',
          $type: 'string',
          $description: '',
        },
      },
    },
  });
  const adminDarkDictionary = new Dictionary({
    font: {
      family: {
        body: {
          $value: '{font.family.mono}',
          $type: 'string',
          $description: '',
        },
      },
    },
  });
  const primitiveDictionary = new Dictionary({
    font: {
      family: {
        sans: {
          $value: 'Inter',
          $type: 'string',
          $description: '',
        },
        mono: {
          $value: 'Fira Code',
          $type: 'string',
          $description: '',
        },
      },
    },
  });

  const subject = TailwindThemedDeliverable;

  // WHEN
  const result = subject
    .fromDictionaries(adminLightDictionary, adminDarkDictionary, {
      additionalDictionaries: [primitiveDictionary],
    })
    .toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    "@theme {
      --font-family-body: 'Inter';
    }

    :root {
      color-scheme: light;
    }

    [data-theme="dark"] {
      color-scheme: dark;
    }
    "
  `);
});

test('throws error when aliased token cannot be resolved during toString()', () => {
  // GIVEN - create dictionaries with an alias that resolves to another missing alias
  const adminLightDictionary = new Dictionary({
    color: {
      primary: {
        $value: '{zinc.50}',
        $type: 'color',
        $description: '',
      },
    },
  });
  const adminDarkDictionary = new Dictionary({
    color: {
      primary: {
        $value: '{zinc.50}',
        $type: 'color',
        $description: '',
      },
    },
  });

  // Don't provide primitive dictionary to additionalDictionaries
  // so the aliased token cannot be resolved during toString()
  const subject = TailwindThemedDeliverable;

  // WHEN / THEN
  expect(() =>
    subject
      .fromDictionaries(adminLightDictionary, adminDarkDictionary)
      .toString(),
  ).toThrowError(
    'Failed to create TailwindThemedDeliverable; Could not resolve value of aliased token:',
  );
});

test('preserves the fallback families in a Chinese font stack', () => {
  const stack = 'Inter, "PingFang SC", sans-serif';
  const dictionary = new Dictionary({
    font: {
      family: {
        body: {
          $value: stack,
          $type: 'string',
          $description: '',
        },
      },
    },
  });

  const result = TailwindThemedDeliverable.fromDictionaries(
    dictionary,
    dictionary,
  ).toString();

  expect(result).toContain(`--font-family-body: ${stack};`);
});
