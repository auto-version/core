import type { Template } from "./commont.js";
import type { Label, VersionType } from "./label.ts";

export type Version = {
  template: Template;
  label: Label<VersionType>;
};
