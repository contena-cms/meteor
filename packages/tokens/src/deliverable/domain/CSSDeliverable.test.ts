import { expect, test } from 'vitest';
import { CSSDeliverable } from './CSSDeliverable.js';
import { Dictionary } from '../../dictionary/domain/Dictionary.js';

test('creates a CSSDeliverable with the default selector of ":root"', () => {
  // GIVEN
  const dictionary = new Dictionary({
    blue: {
      $value: '#0000ff',
      $type: 'color',
      $description: '',
    },
    red: {
      $value: '#ff0000',
      $type: 'color',
      $description: '',
    },
  });

  const subject = CSSDeliverable;

  // WHEN
  const result = subject.fromDictionary(dictionary).toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    ":root {
      --blue: #0000ff;
      --red: #ff0000;
    }
    "
  `);
});

test('creates a CSSDeliverable with a custom selector', () => {
  // GIVEN
  const dictionary = new Dictionary({
    blue: {
      $value: '#0000ff',
      $type: 'color',
      $description: '',
    },
  });

  const subject = CSSDeliverable;

  // WHEN
  const result = subject
    .fromDictionary(dictionary, {
      selector: '[data-theme="dark"]',
    })
    .toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    "[data-theme="dark"] {
      --blue: #0000ff;
    }
    "
  `);
});

test('creates a CSSDeliverable with nested tokens', () => {
  // GIVEN
  const dictionary = new Dictionary({
    zinc: {
      '50': {
        $value: '#fafbfe',
        $type: 'color',
        $description: '',
      },
    },
  });

  const subject = CSSDeliverable;

  // WHEN
  const result = subject.fromDictionary(dictionary).toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    ":root {
      --zinc-50: #fafbfe;
    }
    "
  `);
});

test('creates a CSSDeliverable with aliased token', () => {
  // GIVEN
  const adminDarkDictionary = new Dictionary({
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
  const primitiveTokenDictionary = new Dictionary({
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

  const subject = CSSDeliverable;

  // WHEN
  const result = subject
    .fromDictionary(adminDarkDictionary, {
      selector: ':root',
      additionalDictionaries: [primitiveTokenDictionary],
    })
    .toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    ":root {
      --color-elevation-surface-default: #fafbfe;
    }
    "
  `);
});

test('creates a CSSDeliverable with string tokens', () => {
  // GIVEN
  const dictionary = new Dictionary({
    font: {
      family: {
        heading: {
          $value: 'Inter',
          $type: 'string',
          $description: '',
        },
      },
    },
  });

  const subject = CSSDeliverable;

  // WHEN
  const result = subject.fromDictionary(dictionary).toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    ":root {
      --font-family-heading: 'Inter';
    }
    "
  `);
});

test('creates a CSSDeliverable with font weight tokens', () => {
  // GIVEN
  const dictionary = new Dictionary({
    font: {
      weight: {
        '200': {
          $value: 200,
          $type: 'float',
          $description: '',
        },
      },
    },
  });

  const subject = CSSDeliverable;

  // WHEN
  const result = subject.fromDictionary(dictionary).toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
  ":root {
    --font-weight-200: 200;
  }
  "
`);
});

test('creates a CSSDeliverable with font weight font size', () => {
  // GIVEN
  const dictionary = new Dictionary({
    font: {
      size: {
        s: {
          $value: 16,
          $type: 'float',
          $description: '',
        },
      },
    },
  });

  const subject = CSSDeliverable;

  // WHEN
  const result = subject.fromDictionary(dictionary).toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
  ":root {
    --font-size-s: 1rem;
  }
  "
`);
});

test('resolves an aliased token to a number value', () => {
  // GIVEN
  const adminLightDictionary = new Dictionary({
    'border-radius': {
      l: {
        $value: '{spacing.16}',
        $type: 'float',
        $description: '',
      },
    },
  });
  const primitiveDictionary = new Dictionary({
    spacing: {
      '16': {
        $value: 16,
        $type: 'float',
        $description: '',
      },
    },
  });

  const subject = CSSDeliverable;

  // WHEN
  const result = subject
    .fromDictionary(adminLightDictionary, {
      selector: ':root',
      additionalDictionaries: [primitiveDictionary],
    })
    .toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
  ":root {
    --border-radius-l: 1rem;
  }
  "
`);
});

test('resolves an aliased token from the same dictionary', () => {
  // GIVEN
  const adminLightDictionary = new Dictionary({
    'border-radius': {
      m: {
        $value: '{scale.size.8}',
        $type: 'float',
        $description: '',
      },
      card: {
        $value: '{border-radius.m}',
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
      },
    },
  });

  const subject = CSSDeliverable;

  // WHEN
  const result = subject
    .fromDictionary(adminLightDictionary, {
      selector: ':root',
      additionalDictionaries: [primitiveDictionary],
    })
    .toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
  ":root {
    --border-radius-m: 0.5rem;
    --border-radius-card: 0.5rem;
  }
  "
`);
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

  const result = CSSDeliverable.fromDictionary(dictionary).toString();

  expect(result).toContain(`--font-family-body: ${stack};`);
});
