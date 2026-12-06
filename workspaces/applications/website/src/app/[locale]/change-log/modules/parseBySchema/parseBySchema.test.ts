import { describe, expect, expectTypeOf, it } from "vitest"
import * as z from "zod/mini"

import { parseBySchema } from "./parseBySchema.ts"

const schema = z.literal(["commits", "releases"])

describe(parseBySchema, () => {
  describe("fallback を指定しないとき", () => {
    it("パースに成功したら、パースした値を返す", () => {
      expect(parseBySchema(schema, "commits")).toBe("commits")
    })

    it("パースに失敗したら、undefined を返す", () => {
      expect(parseBySchema(schema, "unknown")).toBeUndefined()
    })

    it("戻り値の型は、スキーマの出力型と undefined の union になる", () => {
      expectTypeOf(parseBySchema(schema, "commits")).toEqualTypeOf<
        "commits" | "releases" | undefined
      >()
    })
  })

  describe("fallback を指定したとき", () => {
    it("パースに成功したら、fallback ではなくパースした値を返す", () => {
      expect(parseBySchema(schema, "commits", "releases")).toBe("commits")
    })

    it("パースに失敗したら、fallback を返す", () => {
      expect(parseBySchema(schema, "unknown", "releases")).toBe("releases")
    })

    it("戻り値の型は、undefined を含まないスキーマの出力型になる", () => {
      expectTypeOf(parseBySchema(schema, "unknown", "releases")).toEqualTypeOf<
        "commits" | "releases"
      >()
    })

    it("スキーマの出力型に当てはまらない fallback は型エラーになる", () => {
      // @ts-expect-error -- fallback はスキーマの出力型に限る
      expect(parseBySchema(schema, "unknown", "invalid")).toBe("invalid")
    })
  })
})
