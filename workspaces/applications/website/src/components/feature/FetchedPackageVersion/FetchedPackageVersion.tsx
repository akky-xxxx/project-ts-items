import { getPackageVersion } from "../../../utilities/getPackageVersion/getPackageVersion.ts"

import type { PackageName } from "../../../types/PackageName/PackageName.ts"
import type { ReactNode } from "react"

type Props = {
  packageName: PackageName
}
type FetchedPackageVersionType = (props: Props) => Promise<ReactNode>

/**
 * @description
 * npm に公開されている最新のバージョンを取得して表示する。取得中の表示は呼び出し側の Suspense で指定する
 */
export const FetchedPackageVersion: FetchedPackageVersionType = async (props) => {
  const { packageName } = props

  return getPackageVersion(packageName)
}
