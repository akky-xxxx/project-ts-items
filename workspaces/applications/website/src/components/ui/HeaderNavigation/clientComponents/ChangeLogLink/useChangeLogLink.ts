import { useSearchParams } from "next/navigation"

import { usePathname } from "../../../../../utilities/navigation/navigation.ts"
import { getPackageNameQueryParameter } from "./modules/getPackageNameQueryParameter/getPackageNameQueryParameter.ts"

import type { ChangeLogQueryKey } from "../../../../../types/ChangeLogQueryKey/ChangeLogQueryKey.ts"

const PACKAGE_NAME_KEY = "packageName" satisfies ChangeLogQueryKey

const HREF = "/change-log/"

export const useChangeLogLink = () => {
  const pathname = usePathname()
  const searchParametersHookResult = useSearchParams()
  const searchParameters = new URLSearchParams(searchParametersHookResult)
  const maybePackageQueryParameter = getPackageNameQueryParameter(pathname)
  if (maybePackageQueryParameter !== undefined) {
    searchParameters.set(PACKAGE_NAME_KEY, maybePackageQueryParameter)
  }
  const hrefWithQueryParameter = [HREF, searchParameters.toString()].filter(Boolean).join("?")

  return { hrefWithQueryParameter }
}
