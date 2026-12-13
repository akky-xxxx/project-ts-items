const MANIFEST_PATH_SUFFIX_PATTERN = /\/package\.json$/u

/**
 * @description
 * package.json の `workspaces` の glob に一致し、package.json を持つディレクトリ(`directory` からの相対パス)を返す
 */
export const listNestedWorkspaces = async (
  directory: string,
  patterns: readonly string[],
): Promise<string[]> => {
  const manifestPaths = await Promise.all(
    patterns.map(async (pattern) =>
      Array.fromAsync(new Bun.Glob(`${pattern}/package.json`).scan({ cwd: directory })),
    ),
  )

  return manifestPaths
    .flat()
    .map((manifestPath) => manifestPath.replace(MANIFEST_PATH_SUFFIX_PATTERN, ""))
    .toSorted()
}
