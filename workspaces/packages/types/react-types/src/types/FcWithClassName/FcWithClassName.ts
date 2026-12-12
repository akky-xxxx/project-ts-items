import type { FC } from "react"

type WithClassName<Props = unknown> = Props & {
  className?: string
}

export type FcWithClassName<Props = unknown> = FC<WithClassName<Props>>
