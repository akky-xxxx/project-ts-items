import { getPackageVersion } from "../getPackageVersion/getPackageVersion.ts"

export const getAllPackagesVersion = async () => {
  const [oxfmtConfigVersion, oxlintConfigVersion, reactTypesVersion] = await Promise.all([
    getPackageVersion("oxfmt-config"),
    getPackageVersion("oxlint-config"),
    getPackageVersion("react-types"),
  ])

  return {
    oxfmtConfigVersion,
    oxlintConfigVersion,
    reactTypesVersion,
  }
}
