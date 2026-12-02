import type { FcWithChildren } from "@ts-items/react-types"

import styles from "./notFound.module.css"

export const NotFound: FcWithChildren = (props) => {
  const { children } = props

  return <p className={styles.root}>{children}</p>
}
