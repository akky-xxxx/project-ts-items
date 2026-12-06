"use client"

import { useSearchParams } from "next/navigation"

import { Link, usePathname } from "../../../../../utilities/navigation/navigation.ts"
import { getHref } from "./modules/getHref/getHref.ts"

import type { FcWithChildren } from "@ts-items/react-types"

import styles from "./paginationLink.module.css"

type Props = {
  page: string | undefined
}

export const PaginationLink: FcWithChildren<Props> = (props) => {
  const { children, page } = props
  const searchParametersHookResult = useSearchParams()
  const pathname = usePathname()

  if (page === undefined) {
    return <span className={styles.buttonLike}>{children}</span>
  }

  const href = getHref({
    page,
    pathname,
    searchParametersHookResult,
  })
  const linkClasses = [styles.buttonLike, styles.isEnabled].join(" ")

  return (
    <Link className={linkClasses} href={href}>
      {children}
    </Link>
  )
}
