import type { CodegenConfig } from "@graphql-codegen/cli"

/** GitHub GraphQL API の schema(octokit/graphql-schema)の取得元のコミット。schema を更新するときに書き換える */
const GITHUB_GRAPHQL_SCHEMA_COMMIT = "a1bab6af3293ad7109398909ac4e5492d97fcf55"

export default {
  // graphql() で書いたクエリを拾う。生成物自身は対象外にする
  documents: ["src/**/*.ts", "!src/generated/**"],
  generates: {
    "./src/generated/gitHubGraphql/": {
      config: {
        // 実行時に graphql を読み込まず、クエリを文字列のまま送る
        documentMode: "string",
        // 日付の scalar は ISO 8601 の文字列で返る
        scalars: {
          DateTime: "string",
          GitTimestamp: "string",
        },
        useTypeImports: true,
      },
      preset: "client",
      presetConfig: {
        fragmentMasking: false,
      },
    },
  },
  // 生成結果が変わらないよう、取得元のコミットを固定する
  schema: `https://raw.githubusercontent.com/octokit/graphql-schema/${GITHUB_GRAPHQL_SCHEMA_COMMIT}/schema.graphql`,
} as const satisfies CodegenConfig
