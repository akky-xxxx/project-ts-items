import { HTTP_STATUS_OK } from "../../constants/HTTP_STATUS_OK/HTTP_STATUS_OK.ts"
import { getPackageLatestVersion } from "../../generated/npmRegistryPackage/npmRegistryPackage.ts"
import { getFetchCacheOption } from "../getFetchCacheOption/getFetchCacheOption.ts"

import type { PackageName } from "../../types/PackageName/PackageName.ts"

const FALLBACK_VERSION = "---"

export const getPackageVersion = async (packageName: PackageName) => {
  try {
    const result = await getPackageLatestVersion(packageName, getFetchCacheOption())
    if (result.status !== HTTP_STATUS_OK) {
      return FALLBACK_VERSION
    }
    return result.data.version
  } catch {
    return FALLBACK_VERSION
  }
}
