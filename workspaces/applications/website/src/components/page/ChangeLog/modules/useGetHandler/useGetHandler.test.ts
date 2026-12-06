// @vitest-environment happy-dom
import { renderHook } from "@testing-library/react"
import { ReadonlyURLSearchParams, useSearchParams } from "next/navigation"
import { afterEach, describe, expect, it, vi } from "vitest"

import { usePathname, useRouter } from "../../../../../utilities/navigation/navigation.ts"
import { useGetHandler } from "./useGetHandler.ts"

vi.mock(import("next/navigation"), async (importOriginal) => ({
  ...(await importOriginal()),
  useSearchParams: vi.fn<typeof useSearchParams>(),
}))
vi.mock(import("../../../../../utilities/navigation/navigation.ts"), () => ({
  usePathname: vi.fn<typeof usePathname>(),
  useRouter: vi.fn<typeof useRouter>(),
}))

const replace = vi.fn<ReturnType<typeof useRouter>["replace"]>()

vi.mocked(usePathname).mockReturnValue("/change-log")
vi.mocked(useRouter, { partial: true }).mockReturnValue({ replace })

describe(useGetHandler, () => {
  describe("handleSelect: 選択した値をクエリに反映したパスへ遷移する", () => {
    afterEach(() => {
      vi.clearAllMocks()
    })

    it("クエリが無いとき、選択した値のクエリだけを付けて遷移する", () => {
      vi.mocked(useSearchParams).mockReturnValue(new ReadonlyURLSearchParams())
      const { result } = renderHook(() => useGetHandler({ updateTargetKey: "logType" }))
      result.current.handleSelect("feat")()

      expect(replace).toHaveBeenCalledExactlyOnceWith("/change-log?logType=feat")
    })

    it("他のクエリがあるとき、それらを残したまま選択した値のクエリを付けて遷移する", () => {
      vi.mocked(useSearchParams).mockReturnValue(new ReadonlyURLSearchParams("logType=feat"))
      const { result } = renderHook(() => useGetHandler({ updateTargetKey: "packageName" }))
      result.current.handleSelect("oxlint-config")()

      expect(replace).toHaveBeenCalledExactlyOnceWith(
        "/change-log?logType=feat&packageName=oxlint-config",
      )
    })

    it("対象のクエリが既にあるとき、重複させずに値を置き換えて遷移する", () => {
      vi.mocked(useSearchParams).mockReturnValue(
        new ReadonlyURLSearchParams("logType=feat&packageName=oxlint-config"),
      )
      const { result } = renderHook(() => useGetHandler({ updateTargetKey: "logType" }))
      result.current.handleSelect("fix")()

      expect(replace).toHaveBeenCalledExactlyOnceWith(
        "/change-log?logType=fix&packageName=oxlint-config",
      )
    })

    it("page クエリがあるとき、page クエリを取り除いて遷移する", () => {
      vi.mocked(useSearchParams).mockReturnValue(new ReadonlyURLSearchParams("logType=feat&page=2"))
      const { result } = renderHook(() => useGetHandler({ updateTargetKey: "logType" }))
      result.current.handleSelect("fix")()

      expect(replace).toHaveBeenCalledExactlyOnceWith("/change-log?logType=fix")
    })

    it("handleSelect を呼んだだけでは遷移せず、返した関数を呼んだときに遷移する", () => {
      vi.mocked(useSearchParams).mockReturnValue(new ReadonlyURLSearchParams())
      const { result } = renderHook(() => useGetHandler({ updateTargetKey: "logType" }))
      const handler = result.current.handleSelect("feat")

      expect(replace).not.toHaveBeenCalled()

      handler()

      expect(replace).toHaveBeenCalledExactlyOnceWith("/change-log?logType=feat")
    })
  })
})
