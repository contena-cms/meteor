import type { FileSystem } from './common/domain/file-system/FileSystem.js';
import { Dictionary } from './dictionary/domain/Dictionary.js';
import { CSSDeliverable } from './deliverable/domain/CSSDeliverable.js';
import { TailwindDeliverable } from './deliverable/domain/TailwindDeliverable.js';
import { TailwindThemedDeliverable } from './deliverable/domain/TailwindThemedDeliverable.js';
export class GenerateArtifacts {
  public constructor(
    private readonly fileSystem: FileSystem,
    private readonly primitiveDictionary: Dictionary,
    private readonly adminLightModeDictionary: Dictionary,
    private readonly adminDarkModeDictionary: Dictionary,
  ) {}

  public execute() {
    const {
      primitiveDictionary,
      adminLightModeDictionary,
      adminDarkModeDictionary,
    } = this;

    const primitiveCSSDeliverable =
      CSSDeliverable.fromDictionary(primitiveDictionary);

    this.fileSystem.saveFile(
      './deliverables/foundation/primitives.css',
      primitiveCSSDeliverable.toString(),
    );

    const primitiveTailwindDeliverable =
      TailwindDeliverable.fromDictionary(primitiveDictionary);

    this.fileSystem.saveFile(
      './deliverables/tailwind.css',
      primitiveTailwindDeliverable.toString(),
    );

    const adminLightModeCSSDeliverable = CSSDeliverable.fromDictionary(
      adminLightModeDictionary,
      {
        selector: ':root',
        additionalDictionaries: [primitiveDictionary],
      },
    );

    this.fileSystem.saveFile(
      './deliverables/administration/light.css',
      adminLightModeCSSDeliverable.toString(),
    );

    const adminDarkModeCSSDeliverable = CSSDeliverable.fromDictionary(
      adminDarkModeDictionary,
      {
        selector: "[data-theme='dark']",
        additionalDictionaries: [primitiveDictionary],
      },
    );

    this.fileSystem.saveFile(
      './deliverables/administration/dark.css',
      adminDarkModeCSSDeliverable.toString(),
    );

    const adminTailwindDeliverable = TailwindThemedDeliverable.fromDictionaries(
      adminLightModeDictionary,
      adminDarkModeDictionary,
      {
        additionalDictionaries: [primitiveDictionary],
      },
    );

    this.fileSystem.saveFile(
      './deliverables/tailwind-administration.css',
      adminTailwindDeliverable.toString(),
    );
  }
}
