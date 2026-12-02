"use client"

import { useSearchParams } from "next/navigation"

import { Link, usePathname } from "../../../../../utilities/navigation/navigation.ts"

import type { changeLogQueryKeySchema } from "../../../../../schemas/changeLogQueryKeySchema/changeLogQueryKeySchema.ts"
import type { FcWithChildren } from "@ts-items/react-types"
import type * as z from "zod/mini"

import styles from "./paginationLink.module.css"

const PAGE_KEY = "page" satisfies z.output<typeof changeLogQueryKeySchema>

type Props = {
  page: string | undefined
}

export const PaginationLink: FcWithChildren<Props> = (props) => {
  const { children, page } = props
  const searchParametersHookResult = useSearchParams()
  const pathname = usePathname()
  const searchParameters = new URLSearchParams(searchParametersHookResult)

  if (page === undefined) {
    return <span className={styles.buttonLike}>{children}</span>
  }

  searchParameters.set(PAGE_KEY, page)
  const href = `${pathname}?${searchParameters.toString()}`
  const linkClasses = [styles.buttonLike, styles.isEnabled].join(" ")

  return (
    <Link className={linkClasses} href={href}>
      {children}
    </Link>
  )
}
