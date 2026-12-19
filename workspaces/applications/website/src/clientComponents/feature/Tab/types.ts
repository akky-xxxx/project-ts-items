import type { ReactElement } from "react"

type TabValue = string
type Item = {
  copyText: string
  tabLabelText: string
  tabValue: TabValue
  tabContent: ReactElement
}
export type TabProps = {
  copyIconElement: ReactElement
  currentActiveTabValue?: Item["tabValue"]
  items: [Item, ...Item[]]
  title: string
}
