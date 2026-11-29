import type { Template } from "./commont";

export type VersionType = "major" | "minor" | "patch";
export type ReleaseType = "release" | "prerelease";

// The `type` in YAML is a map that associates each category with the label
// text, e.g. { major: major, minor: minor, patch: patch } or
//            { release: stable, prerelease: candidate }.
export type Label<TType extends string> = {
  type: Record<TType, string>;
  template: Template;
};
