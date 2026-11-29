export type PolicySource = "closed_issue_label" | "closed_pr_label";

export type Policies = {
  sources: PolicySource[];
  allow_no_version_change: boolean;
  accumulate_changes: boolean;
};
