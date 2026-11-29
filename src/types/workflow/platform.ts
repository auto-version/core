export interface LabelCounter {
  /** Origin of the label: an issue closed by the PR, or the PR itself. */
  from: "issue" | "pr";

  /** ID of the issue(s) or pull request. */
  ID: string;

  /** Defined label name. e.g. version:major */
  label: string;

  /**
   * Indicates whether this label was used during version calculation.
   * For example, depending on the policies.accumulate_changes setting.
   */
  used: boolean;
}

export interface PlatformContract {
  /**
   * Returns all labels related to the current workflow.
   *
   * Includes labels from the current pull request and its
   * related issues, whether they are open or closed.
   */
  getLabels(): Promise<LabelCounter[]>;
}
