import { DRY_RUN_FIXTURE_PATTERNS } from "../../dryRun/index.mts"
import { extractImports } from "../extractImports/extractImports.mts"
import { findUndeclaredImports } from "../findUndeclaredImports/findUndeclaredImports.mts"
import { listNestedWorkspaces } from "../listNestedWorkspaces/listNestedWorkspaces.mts"
import { readManifest } from "../readManifest/readManifest.mts"

const SOURCE_FILE_PATTERN = /\.[cm]?[jt]sx?$/u
const FIXTURE_GLOBS = DRY_RUN_FIXTURE_PATTERNS.map((pattern) => new Bun.Glob(pattern))

/** git 管理対象と、gitignore されていない未追跡のファイルのうち、作業ツリーにある JS / TS ファイル */
const listSourceFiles = async (directory: string): Promise<string[]> => {
  const output = await Bun.$`git ls-files -z --cached --others --exclude-standard`
    .cwd(directory)
    .text()
  const filePaths = output.split("\0").filter((filePath) => SOURCE_FILE_PATTERN.test(filePath))
  const existences = await Promise.all(
    filePaths.map(async (filePath) => Bun.file(`${directory}/${filePath}`).exists()),
  )
  return filePaths.filter((_filePath, index) => existences[index] === true)
}

/**
 * @description
 * workspace のファイルが import する `@ts-items/*` のうち、その workspace の package.json に宣言されていないものを、
 * `<path>:<line>` から始まるメッセージで返す。パスは `directory` からの相対パス。
 * ネストした workspace(package.json の `workspaces` に一致するもの)のファイルと、dry run の fixture は対象にしない
 */
export const checkWorkspaceDependencies = async (directory: string): Promise<string[]> => {
  const manifest = await readManifest(directory)
  const [nestedWorkspaces, sourceFiles] = await Promise.all([
    listNestedWorkspaces(directory, manifest.workspaces ?? []),
    listSourceFiles(directory),
  ])
  const targetFiles = sourceFiles.filter(
    (filePath) =>
      !nestedWorkspaces.some((nested) => filePath.startsWith(`${nested}/`)) &&
      !FIXTURE_GLOBS.some((glob) => glob.match(filePath)),
  )

  const messages = await Promise.all(
    targetFiles.map(async (filePath) => {
      const sourceText = await Bun.file(`${directory}/${filePath}`).text()
      return findUndeclaredImports(manifest, extractImports(filePath, sourceText)).map(
        (importedModule) =>
          `${filePath}:${importedModule.line} imports ${importedModule.specifier}, but its package is not declared in package.json`,
      )
    }),
  )
  return messages.flat()
}
