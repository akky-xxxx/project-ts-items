import type { TocList } from "./clientComponents/TocList/TocList.tsx"
import type { ComponentProps } from "react"

export type TocProps = {
  items: ComponentProps<typeof TocList>["items"]
}
