import { describe, expect, it } from "bun:test"

import { findUndeclaredImports } from "./findUndeclaredImports.mts"

describe("findUndeclaredImports", () => {
  it("宣言されていない @ts-items/* の import を返す", () => {
    const importedModules = [{ line: 1, specifier: "@ts-items/undeclared" }]

    expect(findUndeclaredImports({ name: "@ts-items/self" }, importedModules)).toEqual(
      importedModules,
    )
  })

  it.each(["dependencies", "devDependencies", "optionalDependencies", "peerDependencies"])(
    "%s に宣言された import は返さない",
    (field) => {
      const manifest = { [field]: { "@ts-items/declared": "workspace:*" } }

      expect(
        findUndeclaredImports(manifest, [{ line: 1, specifier: "@ts-items/declared" }]),
      ).toEqual([])
    },
  )

  it("subpath の import は、パッケージ名で宣言を照合する", () => {
    const manifest = { devDependencies: { "@ts-items/declared": "workspace:*" } }
    const importedModules = [
      { line: 1, specifier: "@ts-items/declared/subpath" },
      { line: 2, specifier: "@ts-items/undeclared/subpath" },
    ]

    expect(findUndeclaredImports(manifest, importedModules)).toEqual([
      { line: 2, specifier: "@ts-items/undeclared/subpath" },
    ])
  })

  it("自身のパッケージ名の import(自己参照)は返さない", () => {
    const importedModules = [{ line: 1, specifier: "@ts-items/self/subpath" }]

    expect(findUndeclaredImports({ name: "@ts-items/self" }, importedModules)).toEqual([])
  })

  it("@ts-items/* 以外の import は返さない", () => {
    const importedModules = [
      { line: 1, specifier: "undeclared-package" },
      { line: 2, specifier: "@other/package" },
      { line: 3, specifier: "./relative.mts" },
      { line: 4, specifier: "node:path" },
    ]

    expect(findUndeclaredImports({}, importedModules)).toEqual([])
  })
})
