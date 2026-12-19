import type { KnipConfig } from "knip"

export default {
  entry: ["**/*.test.mts"],
  // Homebrew で入れる Infisical CLI(npm の依存ではない)
  ignoreBinaries: ["infisical"],
} as const satisfies KnipConfig
