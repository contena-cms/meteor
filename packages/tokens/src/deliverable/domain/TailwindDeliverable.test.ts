import { expect, test } from 'vitest';
import { TailwindDeliverable } from './TailwindDeliverable.js';
import { Dictionary } from '../../dictionary/domain/Dictionary.js';

test('creates a TailwindDeliverable with @theme block', () => {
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

  const subject = TailwindDeliverable;

  // WHEN
  const result = subject.fromDictionary(dictionary).toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    "@theme {
      --blue: #0000ff;
      --red: #ff0000;
    }
    "
  `);
});

test('creates a TailwindDeliverable with nested tokens', () => {
  // GIVEN
  const dictionary = new Dictionary({
    color: {
      brand: {
        '500': {
          $value: '#0870ff',
          $type: 'color',
          $description: '',
        },
      },
    },
  });

  const subject = TailwindDeliverable;

  // WHEN
  const result = subject.fromDictionary(dictionary).toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    "@theme {
      --color-brand-500: #0870ff;
    }
    "
  `);
});

test('creates a TailwindDeliverable with spacing tokens in rem', () => {
  // GIVEN
  const dictionary = new Dictionary({
    scale: {
      size: {
        '16': {
          $value: 16,
          $type: 'float',
          $description: '',
        },
      },
    },
  });

  const subject = TailwindDeliverable;

  // WHEN
  const result = subject.fromDictionary(dictionary).toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    "@theme {
      --spacing-scale-size-16: 1rem;
    }
    "
  `);
});

test('creates a TailwindDeliverable with font weight tokens without rem conversion', () => {
  // GIVEN
  const dictionary = new Dictionary({
    font: {
      weight: {
        '500': {
          $value: 500,
          $type: 'float',
          $description: '',
        },
      },
    },
  });

  const subject = TailwindDeliverable;

  // WHEN
  const result = subject.fromDictionary(dictionary).toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    "@theme {
      --font-weight-500: 500;
    }
    "
  `);
});

test('creates a TailwindDeliverable with aliased tokens resolved', () => {
  // GIVEN
  const adminDictionary = new Dictionary({
    'border-radius': {
      m: {
        $value: '{scale.size.8}',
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

  const subject = TailwindDeliverable;

  // WHEN
  const result = subject
    .fromDictionary(adminDictionary, {
      additionalDictionaries: [primitiveDictionary],
    })
    .toString();

  // THEN
  expect(result).toMatchInlineSnapshot(`
    "@theme {
      --border-radius-m: 0.5rem;
    }
    "
  `);
});
