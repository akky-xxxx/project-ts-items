const VERSION_PATTERN =
  /-v(?<major>\d+)\.(?<minor>\d+)\.(?<patch>\d+)(?:-[^.]+\.(?<preRelease>\d+))?$/u
const UNPARSABLE_VERSION = [
  Number.NEGATIVE_INFINITY,
  Number.NEGATIVE_INFINITY,
  Number.NEGATIVE_INFINITY,
  Number.NEGATIVE_INFINITY,
] as const

type Version = readonly [major: number, minor: number, patch: number, preRelease: number]
type ParseVersion = (tagName: string) => Version

/**
 * タグ名の末尾の `-v<major>.<minor>.<patch>(-<id>.<number>)` を、降順の比較に使う数値の組にする
 * - プレリリースでないものは、同じバージョンのプレリリースより前に並ぶよう、プレリリース番号を Infinity にする
 * - 解釈できないものは、末尾に並ぶよう、すべて -Infinity にする
 */
export const parseVersion: ParseVersion = (tagName) => {
  const groups = VERSION_PATTERN.exec(tagName)?.groups
  if (groups === undefined) {
    return UNPARSABLE_VERSION
  }

  const { major, minor, patch, preRelease } = groups
  return [
    Number(major),
    Number(minor),
    Number(patch),
    preRelease === undefined ? Number.POSITIVE_INFINITY : Number(preRelease),
  ]
}
