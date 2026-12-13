import { manifestSchema } from "../manifestSchema/manifestSchema.mts"

import type { Manifest } from "../Manifest/Manifest.mts"

/** ディレクトリ直下の package.json を読み、判定に使うフィールドを検証して返す */
export const readManifest = async (directory: string): Promise<Manifest> =>
  manifestSchema.parse(await Bun.file(`${directory}/package.json`).json())
