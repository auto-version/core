import type { Template } from "./commont.js";
import type { Label, ReleaseType } from "./label.js";

// "default" uses the repository's default branch; any other branch name is
// accepted directly.
export type Target = string;

export type Strategy = "TAG" | "MAJOR" | "MINOR" | "PATCH";

export type Prerelease = {
  identifier: string;
  template: Template;
};

export type Release = {
  template: Template;
};

export type Publish = {
  target: Target;
  strategy: Strategy;
  label: Label<ReleaseType>;
  prerelease: Prerelease;
  release: Release;
};
