import { afterEach, beforeEach, describe, expect, it } from "bun:test"

import { listNestedWorkspaces } from "./listNestedWorkspaces.mts"

let directory = ""

const writeFile = async (path: string) => Bun.write(`${directory}/${path}`, "{}")

beforeEach(async () => {
  const output = await Bun.$`mktemp -d`.text()
  directory = output.trim()
})

afterEach(async () => {
  await Bun.$`rm -rf ${directory}`
})

describe("listNestedWorkspaces", () => {
  it("glob に一致し package.json を持つディレクトリを、パスの順に返す", async () => {
    await writeFile("packages/category/b/package.json")
    await writeFile("packages/category/a/package.json")
    await writeFile("packages/category/no-manifest/index.ts")
    await writeFile("single/package.json")
    await writeFile("unmatched/package.json")

    expect(await listNestedWorkspaces(directory, ["single", "packages/*/*"])).toEqual([
      "packages/category/a",
      "packages/category/b",
      "single",
    ])
  })

  it("glob が無い場合は空配列を返す", async () => {
    await writeFile("single/package.json")

    expect(await listNestedWorkspaces(directory, [])).toEqual([])
  })
})
