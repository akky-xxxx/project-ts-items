import { parseVersion } from "./modules/parseVersion/parseVersion.ts"

import type { LogItem } from "../../../../../../../../../components/page/ChangeLog/types.ts"

const EQUAL = 0
const NOT_FOUND = -1

type CompareFetchData = (left: LogItem, right: LogItem) => number

/**
 * リリースのタグ名を、バージョンの降順(メジャー > マイナー > パッチの優先度)に並べる比較関数
 * - 同じバージョンでは、プレリリース(alpha 等)を後ろに並べる
 */
export const compareFetchData: CompareFetchData = (left, right) => {
  const leftVersion = parseVersion(left.displayText)
  const rightVersion = parseVersion(right.displayText)
  const differentIndex = leftVersion.findIndex((value, index) => value !== rightVersion[index])
  if (differentIndex === NOT_FOUND) {
    return EQUAL
  }

  return (rightVersion[differentIndex] ?? EQUAL) - (leftVersion[differentIndex] ?? EQUAL)
}
