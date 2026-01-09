import { workspace } from "vscode";
import { EXT_NAME } from "./constants";

export type CamelCaseValues = false | true | "dashes";
export type UseAutocomplete = boolean;
export type AliasFromUserOptions = Record<string, string>;
export type AliasFromTsConfig = Record<string, string[]>;
export type PathAlias = AliasFromUserOptions | AliasFromTsConfig;

export class ExtensionOptions {
  public camelCase: CamelCaseValues;
  public pathAlias: AliasFromUserOptions;
  public useAutocomplete: UseAutocomplete;

  private static instance: ExtensionOptions;

  private constructor(
    camelCase?: CamelCaseValues,
    pathAlias?: AliasFromUserOptions,
    useAutocomplete?: UseAutocomplete
  ) {
    this.camelCase = camelCase ?? false;
    this.pathAlias = pathAlias ?? {};
    this.useAutocomplete = useAutocomplete ?? false;
  }

  public static getInstance(): ExtensionOptions {
    if (!ExtensionOptions.instance) {
      ExtensionOptions.instance = new ExtensionOptions();
    }
    return ExtensionOptions.instance;
  }

  public read(): this {
    const configuration = workspace.getConfiguration(EXT_NAME);
    this.camelCase = configuration.get<CamelCaseValues>("camelCase", false);
    this.pathAlias = configuration.get<AliasFromUserOptions>("pathAlias", {});
    this.useAutocomplete = configuration.get<UseAutocomplete>("useAutocomplete", false);
    return this;
  }

  // public update(updates: Partial<ExtensionOptions>): this {
  //   Object.assign(this, updates);
  //   return this;
  // }

  public toString(): string {
    return JSON.stringify(
      {
        camelCase: this.camelCase,
        pathAlias: this.pathAlias,
        useAutocomplete: this.useAutocomplete,
      },
      null,
      2
    );
  }
}
