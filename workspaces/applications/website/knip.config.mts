import type { KnipConfig } from "knip"

export default {
  // graphql-codegen の生成物(src/generated/gitHubGraphql。gitignore 済みで knip の対象外)からだけ型を import する
  ignoreDependencies: ["@graphql-typed-document-node/core"],
} as const satisfies KnipConfig
