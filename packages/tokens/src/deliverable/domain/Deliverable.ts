export interface Deliverable {
  toString(): string;
}

// A whole CSS font stack in quotes would resolve as one font name.
export function formatStringToken(variableName: string, value: string): string {
  if (variableName.startsWith('font-family-') && value.includes(',')) {
    return value;
  }

  return `'${value}'`;
}
