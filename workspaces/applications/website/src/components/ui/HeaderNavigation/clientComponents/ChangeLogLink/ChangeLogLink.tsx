"use client"

import { HeaderNavigationLink } from "../HeaderNavigationLink/HeaderNavigationLink.tsx"
import { useChangeLogLink } from "./useChangeLogLink.ts"

import type { FcWithChildren } from "@ts-items/react-types"

export const ChangeLogLink: FcWithChildren = (props) => {
  const { children } = props
  const { hrefWithQueryParameter } = useChangeLogLink()

  return <HeaderNavigationLink href={hrefWithQueryParameter}>{children}</HeaderNavigationLink>
}
