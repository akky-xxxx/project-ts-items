import { PACKAGE_MASTER } from "../../../../../../../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"

import type { PackageName } from "../../../../../../../../../types/PackageName/PackageName.ts"

const PATH_MAP = {
  "oxfmt-config": `workspaces/packages/configurations/${PACKAGE_MASTER["oxfmt-config"].name}`,
  "oxlint-config": `workspaces/packages/configurations/${PACKAGE_MASTER["oxlint-config"].name}`,
  "react-types": `workspaces/packages/types/${PACKAGE_MASTER["react-types"].name}`,
} as const satisfies Record<PackageName, string>

type GetPath = (packageName: PackageName | undefined) => `workspaces/${string}`

export const getPath: GetPath = (packageName) => {
  if (packageName === undefined) {
    return "workspaces/packages"
  }

  return PATH_MAP[packageName]
}
