import { afterEach, beforeEach, describe, expect, it } from "bun:test"

import { runCommand } from "../dryRun/index.mts"

const CLI_PATH = `${import.meta.dir}/cli.mts`

let directory = ""

const writeFiles = async (files: Readonly<Record<string, string>>) =>
  Promise.all(
    Object.keys(files).map(async (path) => Bun.write(`${directory}/${path}`, files[path] ?? "")),
  )

beforeEach(async () => {
  const output = await Bun.$`mktemp -d`.text()
  directory = output.trim()
  await Bun.$`git init -q`.cwd(directory)
})

afterEach(async () => {
  await Bun.$`rm -rf ${directory}`
})

describe("cli", () => {
  it("宣言されていない import があれば、メッセージを stderr に出して exit 1 で終わる", async () => {
    await writeFiles({
      "index.ts": 'import { value } from "@ts-items/undeclared"\n',
      "package.json": JSON.stringify({ name: "@ts-items/self" }),
    })

    expect(await runCommand(["bun", CLI_PATH], directory)).toEqual({
      exitCode: 1,
      stderr:
        "index.ts:1 imports @ts-items/undeclared, but its package is not declared in package.json\n",
      stdout: "",
    })
  })

  it("宣言されていない import が無ければ、何も出さずに exit 0 で終わる", async () => {
    await writeFiles({
      "index.ts": 'import { value } from "@ts-items/declared"\n',
      "package.json": JSON.stringify({ devDependencies: { "@ts-items/declared": "workspace:*" } }),
    })

    expect(await runCommand(["bun", CLI_PATH], directory)).toEqual({
      exitCode: 0,
      stderr: "",
      stdout: "",
    })
  })
})
