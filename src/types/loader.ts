export type Version = {
  major: number;
  minor?: number;
  patch?: number;
  version: string; // generated with major, minor, and patch
  rcid?: string;
  rccod?: number;
};

export interface LoadConfigOptions {
  path: string;
}

export type format = (v: Version, format: string) => string;

export type unformat = (v: Version, format: string) => Error | true;
