import type { Policies } from "./policies.ts";
import type { Publish } from "./publish.js";
import type { Version } from "./version.ts";

// The content of `autoversion:` in the YAML. The root key is handled by the parser.
type Config = {
  version?: Version;
  policies?: Policies;
  publish?: Publish;
};

export default Config;
