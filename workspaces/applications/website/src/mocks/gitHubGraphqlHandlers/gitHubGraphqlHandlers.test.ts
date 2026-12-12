import { setupServer } from "msw/node"
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest"

import { TagsDocument } from "../../generated/gitHubGraphql/graphql.ts"
import { gitHubGraphqlFetch } from "../../utilities/gitHubGraphqlFetch/gitHubGraphqlFetch.ts"
import { gitHubGraphqlHandlers } from "./gitHubGraphqlHandlers.ts"

vi.mock(import("server-only"), () => ({}))

const server = setupServer(...gitHubGraphqlHandlers)

describe(gitHubGraphqlFetch, () => {
  beforeAll(() => {
    server.listen({ onUnhandledFrame: "error" })
  })

  afterAll(() => {
    server.close()
  })

  it("モックのハンドラでは、Tags クエリに対して名前の末尾に -mock を付けたタグを1ページで返す", async () => {
    expect.hasAssertions()
    await expect(
      gitHubGraphqlFetch(TagsDocument, {
        after: null,
        name: "repo",
        owner: "owner",
        query: "oxlint-config",
      }),
    ).resolves.toMatchObject({
      repository: {
        refs: {
          nodes: [
            { name: "oxlint-config-v1.0.0-mock" },
            { name: "oxlint-config-v1.1.0-mock" },
            { name: "oxlint-config-v2.0.0-mock" },
          ],
          pageInfo: { hasNextPage: false },
        },
      },
    })
  })
})
