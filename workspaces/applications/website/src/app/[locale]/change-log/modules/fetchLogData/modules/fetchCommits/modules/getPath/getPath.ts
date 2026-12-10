import { PACKAGE_MASTER } from "../../../../../../../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"

import type { PackageName } from "../../../../../../../../../types/PackageName/PackageName.ts"

type StartWithWorkspace = `workspaces/${string}`

const PACKAGES_PATH = "workspaces/packages/"
const CONFIGURATIONS_PATH = `${PACKAGES_PATH}configurations/`
const TYPES_PATH = `${PACKAGES_PATH}types/`

const PATH_MAP = {
  "oxfmt-config": `${CONFIGURATIONS_PATH}${PACKAGE_MASTER["oxfmt-config"].name}`,
  "oxlint-config": `${CONFIGURATIONS_PATH}${PACKAGE_MASTER["oxlint-config"].name}`,
  "react-types": `${TYPES_PATH}${PACKAGE_MASTER["react-types"].name}`,
} as const satisfies Record<PackageName, StartWithWorkspace>

type GetPath = (packageName: PackageName | undefined) => StartWithWorkspace

export const getPath: GetPath = (packageName) => {
  if (packageName === undefined) {
    return "workspaces/packages"
  }

  return PATH_MAP[packageName]
}
