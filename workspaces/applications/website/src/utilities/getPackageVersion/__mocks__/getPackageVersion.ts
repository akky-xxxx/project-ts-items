import { fn } from "storybook/test"

import type { PackageName } from "../../../types/PackageName/PackageName.ts"
import type { getPackageVersion as original } from "../getPackageVersion.ts"

const MOCK_VERSIONS = {
  "oxfmt-config": "1.0.0",
  "oxlint-config": "2.0.0",
  "react-types": "3.0.0",
} as const satisfies Record<PackageName, string>

/**
 * @description
 * storybook 用のモック。npm Registry へ通信する本体の代わりに使う。
 * 既定では、パッケージごとに異なるバージョンを返す(どのパッケージの版を表示しているかを見分けるため)
 */
export const getPackageVersion = fn<typeof original>(
  async (packageName) =>
    new Promise((resolve) => {
      resolve(MOCK_VERSIONS[packageName])
    }),
)
