import { isObject } from '../../common/domain/utils/object.js';

type DictionaryValue = {
  $value: string | number;
  $type: string;
  $description?: string;
};

type DictionaryTree = {
  [key: string]: DictionaryValue | DictionaryTree;
};

export class Dictionary {
  public constructor(public readonly value: DictionaryTree) {}

  public toJSON() {
    const EMPTY_NEW_LINE = '\n';

    return JSON.stringify(this.value, null, 2) + EMPTY_NEW_LINE;
  }

  public flat() {
    function getToken(
      input: unknown,
      accumulator: Record<string, string | number>,
      path?: string,
    ) {
      if (isObject(input)) {
        const entries = Object.entries(input);

        for (let index = 0; index < entries.length; index++) {
          const [key, value] = entries[index] as [string, unknown];

          if (isObject(value)) {
            const newPath = `${path ?? ''}${path ? '.' : ''}${key}`;

            getToken(value, accumulator, newPath);
          }

          if (
            key === '$value' &&
            typeof path === 'string' &&
            (typeof value === 'string' || typeof value === 'number')
          ) {
            accumulator[path] = value;
          }
        }

        return accumulator;
      }

      return accumulator;
    }

    return getToken(this.value, {});
  }
}
