export interface WorkflowContract {
  /**
   * CORE represents automation-core itself.
   * It must work independently of any provider.
   *
   * CI represents the software using automation-core.
   *
   * The CI only executes the workflow. It asks CORE:
   * "What is the new version?"
   *
   * CORE responds with the calculated version (e.g. "1.2.0"),
   */
  newVersion(): Promise<string>;

  /**
   * CORE asks:
   * "What is the current version?"
   *
   * If the current and new versions are the same, CORE checks
   * whether a version change was expected.
   *
   * The current version may come from a Git tag, a version file,
   * or another configured source.
   */
  currentVersion(): Promise<string | null>;
}
