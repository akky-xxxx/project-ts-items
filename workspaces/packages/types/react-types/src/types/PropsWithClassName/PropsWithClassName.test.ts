import { describe, expectTypeOf, it } from "bun:test"

import type { PropsWithClassName } from "@ts-items/react-types"

describe("PropsWithClassName", () => {
  it("Props を省略すると className だけを持つ型になる", () => {
    expectTypeOf<PropsWithClassName>().toEqualTypeOf<{ className?: string }>()
  })

  it("Props に className を加えた型になる", () => {
    expectTypeOf<PropsWithClassName<{ id: string }>>().toEqualTypeOf<
      { id: string } & { className?: string }
    >()
  })
})
