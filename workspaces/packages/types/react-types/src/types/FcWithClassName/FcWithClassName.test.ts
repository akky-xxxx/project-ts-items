/* oxlint-disable typescript/no-deprecated -- keep testing the deprecated type until it is removed */
import { describe, expectTypeOf, it } from "bun:test"

import type { FcWithClassName } from "@ts-items/react-types"
import type { FC } from "react"

describe("FcWithClassName", () => {
  it("Props を省略すると className だけを受け取る FC になる", () => {
    expectTypeOf<FcWithClassName>().toEqualTypeOf<FC<{ className?: string }>>()
  })

  it("Props に className を加えた FC になる", () => {
    expectTypeOf<FcWithClassName<{ id: string }>>().toEqualTypeOf<
      FC<{ id: string } & { className?: string }>
    >()
  })
})
