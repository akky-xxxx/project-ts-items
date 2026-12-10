import { HTTP_STATUS_OK } from "../../constants/HTTP_STATUS_OK/HTTP_STATUS_OK.ts"
import { REVALIDATE_TIME } from "../../constants/REVALIDATE_TIME/REVALIDATE_TIME.ts"
import { getPackageLatestVersion } from "../../generated/npmRegistryPackage/npmRegistryPackage.ts"

import type { PackageName } from "../../types/PackageName/PackageName.ts"

const FALLBACK_VERSION = "---"

export const getPackageVersion = async (packageName: PackageName) => {
  try {
    const result = await getPackageLatestVersion(packageName, {
      next: { revalidate: REVALIDATE_TIME },
    })
    if (result.status !== HTTP_STATUS_OK) {
      return FALLBACK_VERSION
    }
    return result.data.version
  } catch {
    return FALLBACK_VERSION
  }
}
