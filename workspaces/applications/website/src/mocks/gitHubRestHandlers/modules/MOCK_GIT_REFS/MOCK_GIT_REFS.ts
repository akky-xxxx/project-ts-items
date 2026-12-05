import type { GitHubGitRef } from "../../../../generated/gitHubRest/gitHubRest.ts"

const REPOSITORY_URL = "https://api.github.com/repos/owner-mock/repo-mock"

/** Ref と sha だけが異なる tag の ref を作る */
const createTagRef = (tagName: string, sha: string): GitHubGitRef => ({
  node_id: `node-id-${tagName}`,
  object: {
    sha,
    type: "commit",
    url: `${REPOSITORY_URL}/git/commits/${sha}`,
  },
  ref: `refs/tags/${tagName}`,
  url: `${REPOSITORY_URL}/git/refs/tags/${tagName}`,
})

/** モックの ref 一覧(ref の昇順)。実際の結果と見分けるため、ref の末尾に -mock を付ける */
export const MOCK_GIT_REFS = [
  createTagRef("oxlint-config-v1.0.0-mock", "sha-mock-1"),
  createTagRef("oxlint-config-v1.1.0-mock", "sha-mock-2"),
  createTagRef("oxlint-config-v2.0.0-mock", "sha-mock-3"),
] as const satisfies GitHubGitRef[]
