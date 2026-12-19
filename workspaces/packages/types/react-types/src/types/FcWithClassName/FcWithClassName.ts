import type { PropsWithClassName } from "../PropsWithClassName/PropsWithClassName.ts"
import type { FC } from "react"

/** @deprecated Use `FC<PropsWithClassName<Props>>` instead. */
export type FcWithClassName<Props = unknown> = FC<PropsWithClassName<Props>>
