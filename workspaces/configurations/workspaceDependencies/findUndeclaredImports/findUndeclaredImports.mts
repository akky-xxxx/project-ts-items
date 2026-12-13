import type { ImportedModule } from "../ImportedModule/ImportedModule.mts"
import type { Manifest } from "../Manifest/Manifest.mts"

const WORKSPACE_PACKAGE_PATTERN = /^(?<packageName>@ts-items\/[^/]+)/u

/**
 * @description
 * `@ts-items/*` の import のうち、manifest の dependencies / devDependencies / peerDependencies /
 * optionalDependencies のいずれにも宣言されていないものを返す。自身のパッケージ名の import(自己参照)は除く
 */
export const findUndeclaredImports = (
  manifest: Manifest,
  importedModules: readonly ImportedModule[],
): ImportedModule[] => {
  const allowedNames = new Set([
    ...[
      manifest.dependencies,
      manifest.devDependencies,
      manifest.optionalDependencies,
      manifest.peerDependencies,
    ].flatMap((dependencyMap) => Object.keys(dependencyMap ?? {})),
    manifest.name,
  ])

  return importedModules.filter((importedModule) => {
    const packageName = WORKSPACE_PACKAGE_PATTERN.exec(importedModule.specifier)?.groups?.[
      "packageName"
    ]
    return packageName !== undefined && !allowedNames.has(packageName)
  })
}
