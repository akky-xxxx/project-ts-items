import type { FC, CSSProperties } from "react"

import styles from "./skeleton.module.css"

type Props = {
  width?: CSSProperties["width"]
  height?: CSSProperties["height"]
}

export const Skeleton: FC<Props> = (props) => {
  const { width = "100%", height = "1em" } = props

  return <span aria-hidden="true" className={styles.root} style={{ height, width }} />
}
