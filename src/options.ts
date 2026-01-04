import { workspace } from "vscode";
import { EXT_NAME } from "./constants";

export type CamelCaseValues = false | true | "dashes";
export type UseAutocomplete = boolean;
export type AliasFromUserOptions = Record<string, string>;
export type AliasFromTsConfig = Record<string, string[]>;
export type PathAlias = AliasFromUserOptions | AliasFromTsConfig;

export interface ExtensionOptions {
  camelCase: CamelCaseValues;
  pathAlias: AliasFromUserOptions;
  useAutocomplete: UseAutocomplete;
}

export function readOptions(): ExtensionOptions {
  const configuration = workspace.getConfiguration(EXT_NAME);
  const camelCase = configuration.get<CamelCaseValues>("camelCase", false);
  const pathAlias = configuration.get<AliasFromUserOptions>("pathAlias", {});
  const useAutocomplete = configuration.get<UseAutocomplete>(
    "useAutocomplete",
    false
  );

  return {
    camelCase,
    pathAlias,
    useAutocomplete,
  };
}
