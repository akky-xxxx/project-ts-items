"use client"

import { useId, useState } from "react"

import type { FcWithChildren } from "@ts-items/react-types"
import type { MouseEvent } from "react"

import styles from "./responsiveDisclosure.module.css"

type CollapsibleOn = "small" | "smallAndMedium"
type Props = {
  collapsibleOn: CollapsibleOn
  label: string
}

const COLLAPSIBLE_CLASS_NAMES = {
  small: styles.collapsibleOnSmall,
  smallAndMedium: styles.collapsibleOnSmallAndMedium,
} as const satisfies Record<CollapsibleOn, string>

/**
 * @description
 * collapsibleOn のブレイクポイントでだけ、開閉ボタンを出して children を折りたたむ。
 * それ以外のブレイクポイントではボタンを出さず、children を常に表示する(切り替えは CSS だけで行う)
 * children 内のリンクを押したら閉じる(ページ内リンクでは pathname が変わらないため、クリックで判定する)
 */
export const ResponsiveDisclosure: FcWithChildren<Props> = (props) => {
  const { children, collapsibleOn, label } = props
  const contentsId = useId()
  const [isOpen, setIsOpen] = useState(false)
  const handleToggle = () => {
    setIsOpen((previous) => !previous)
  }
  const handleContentsClick = (event: MouseEvent<HTMLDivElement>) => {
    const { target } = event
    if (!(target instanceof Element) || !target.closest("a")) {
      return
    }

    setIsOpen(false)
  }
  const rootClasses = [COLLAPSIBLE_CLASS_NAMES[collapsibleOn], isOpen && styles.isOpen]
    .filter(Boolean)
    .join(" ")

  return (
    <div className={rootClasses}>
      <button
        aria-controls={contentsId}
        aria-expanded={isOpen}
        className={styles.button}
        type="button"
        onClick={handleToggle}
      >
        {label}
      </button>

      <div className={styles.contents} id={contentsId} onClick={handleContentsClick}>
        {children}
      </div>
    </div>
  )
}
