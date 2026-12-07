import { themeSchema } from "../../schemas/themeSchema/themeSchema.ts"

import type { Theme } from "../../types/Theme/Theme.ts"
import type { RequestCookie } from "next/dist/compiled/@edge-runtime/cookies"

type GetThemeInput = Pick<RequestCookie, "value"> | undefined
type GetThemeFromCookie = (input: GetThemeInput) => Theme

export const getThemeFromCookie: GetThemeFromCookie = (input) => {
  try {
    return themeSchema.parse(input?.value)
  } catch {
    return "system"
  }
}
