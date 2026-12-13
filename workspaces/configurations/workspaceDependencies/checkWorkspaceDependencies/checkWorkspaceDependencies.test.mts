import { afterEach, beforeEach, describe, expect, it } from "bun:test"

import { checkWorkspaceDependencies } from "./checkWorkspaceDependencies.mts"

const UNDECLARED_IMPORT = 'import { value } from "@ts-items/undeclared"\n'
const NOT_DECLARED = "imports @ts-items/undeclared, but its package is not declared in package.json"

let rootDirectory = ""

const writeFiles = async (files: Readonly<Record<string, string>>) =>
  Promise.all(
    Object.keys(files).map(async (path) =>
      Bun.write(`${rootDirectory}/${path}`, files[path] ?? ""),
    ),
  )

beforeEach(async () => {
  const output = await Bun.$`mktemp -d`.text()
  rootDirectory = output.trim()
  await Bun.$`git init -q`.cwd(rootDirectory)
  await writeFiles({
    "package.json": JSON.stringify({ name: "root", workspaces: ["packages/*"] }),
    "packages/member/package.json": JSON.stringify({ name: "@ts-items/member" }),
  })
})

afterEach(async () => {
  await Bun.$`rm -rf ${rootDirectory}`
})

describe("checkWorkspaceDependencies", () => {
  it("宣言されていない import を、workspace からの相対パスと行番号を含むメッセージで返す", async () => {
    await writeFiles({ "packages/member/src/index.ts": `// comment\n${UNDECLARED_IMPORT}` })

    expect(await checkWorkspaceDependencies(`${rootDirectory}/packages/member`)).toEqual([
      `src/index.ts:2 ${NOT_DECLARED}`,
    ])
  })

  it("git が引用符で囲むパス(日本語を含むパス)のファイルも対象にする", async () => {
    await writeFiles({ "設定.ts": UNDECLARED_IMPORT })

    expect(await checkWorkspaceDependencies(rootDirectory)).toEqual([`設定.ts:1 ${NOT_DECLARED}`])
  })

  it("ネストした workspace のファイルは、外側の workspace の検査の対象にしない", async () => {
    await writeFiles({
      "index.ts": UNDECLARED_IMPORT,
      "packages/member/index.ts": UNDECLARED_IMPORT,
    })

    expect(await checkWorkspaceDependencies(rootDirectory)).toEqual([`index.ts:1 ${NOT_DECLARED}`])
  })

  it("外側の workspace の宣言では、ネストした workspace の import を許さない", async () => {
    await writeFiles({
      "package.json": JSON.stringify({
        devDependencies: { "@ts-items/undeclared": "workspace:*" },
        workspaces: ["packages/*"],
      }),
      "packages/member/index.ts": UNDECLARED_IMPORT,
    })

    expect(await checkWorkspaceDependencies(`${rootDirectory}/packages/member`)).toEqual([
      `index.ts:1 ${NOT_DECLARED}`,
    ])
  })

  it("dry run の fixture・gitignore 済みのファイル・JS / TS 以外のファイルは対象にしない", async () => {
    await writeFiles({
      ".gitignore": "ignored/\n",
      "README.md": UNDECLARED_IMPORT,
      "dryRun/case/fixtures/index.ts": UNDECLARED_IMPORT,
      "ignored/index.ts": UNDECLARED_IMPORT,
    })

    expect(await checkWorkspaceDependencies(rootDirectory)).toEqual([])
  })

  it("git 管理対象のうち、作業ツリーから削除されたファイルは対象にしない", async () => {
    await writeFiles({ "deleted.ts": UNDECLARED_IMPORT })
    await Bun.$`git add -A`.cwd(rootDirectory)
    await Bun.$`rm ${rootDirectory}/deleted.ts`

    expect(await checkWorkspaceDependencies(rootDirectory)).toEqual([])
  })
})
