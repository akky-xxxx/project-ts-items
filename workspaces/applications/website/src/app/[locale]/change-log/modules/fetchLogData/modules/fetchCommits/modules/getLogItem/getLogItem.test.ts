import { describe, expect, it } from "vitest"

import { MOCK_COMMITS } from "../../../../../../../../../mocks/gitHubRestHandlers/modules/MOCK_COMMITS/MOCK_COMMITS.ts"
import { getLogItem } from "./getLogItem.ts"

import type {
  GitHubCommit,
  GitHubNullableGitUser,
} from "../../../../../../../../../generated/gitHubRest/gitHubRest.ts"

const [BASE_COMMIT] = MOCK_COMMITS
const AUTHOR = { date: "2026-01-01T00:00:00Z", email: "author@example.com", name: "author" }
const COMMITTER = {
  date: "2026-02-01T00:00:00Z",
  email: "committer@example.com",
  name: "committer",
}

/** Author と committer だけを差し替えた commit を作る */
const createCommit = (committer: GitHubNullableGitUser): GitHubCommit => ({
  ...BASE_COMMIT,
  commit: { ...BASE_COMMIT.commit, author: AUTHOR, committer },
})

describe(getLogItem, () => {
  it("message の1行目を表示文言、html_url をリンク先、committer の日時を日時として返す", () => {
    expect(getLogItem(createCommit(COMMITTER))).toStrictEqual({
      date: "2026-02-01T00:00:00Z",
      displayText: "fix(oxlint-config): fix rule-mock",
      href: "https://github.com/owner-mock/repo-mock/commit/sha-mock-2",
    })
  })

  it.each([
    ["committer が null のとき", null],
    ["committer に date が無いとき", { email: "committer@example.com", name: "committer" }],
  ])("%s、日時を undefined にする(author の日時で補わない)", (_, committer) => {
    expect(getLogItem(createCommit(committer)).date).toBeUndefined()
  })
})
