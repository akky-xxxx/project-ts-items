import { ReadonlyURLSearchParams } from "next/navigation"
import { describe, expect, it } from "vitest"

import { getHref } from "./getHref.ts"

describe(getHref, () => {
  it("クエリが無いとき、page クエリだけを付ける", () => {
    const result = getHref({
      page: "2",
      pathname: "/change-log",
      searchParametersHookResult: new ReadonlyURLSearchParams(),
    })

    expect(result).toBe("/change-log?page=2")
  })

  it("page 以外のクエリがあるとき、それらを残したまま page クエリを付ける", () => {
    const result = getHref({
      page: "2",
      pathname: "/change-log",
      searchParametersHookResult: new ReadonlyURLSearchParams(
        "logType=feat&packageName=oxlint-config",
      ),
    })

    expect(result).toBe("/change-log?logType=feat&packageName=oxlint-config&page=2")
  })

  it("page クエリが既にあるとき、重複させずに値を置き換える", () => {
    const result = getHref({
      page: "3",
      pathname: "/change-log",
      searchParametersHookResult: new ReadonlyURLSearchParams("page=2&logType=feat"),
    })

    expect(result).toBe("/change-log?page=3&logType=feat")
  })
})
