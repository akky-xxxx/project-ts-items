import { REVALIDATE_TIME } from "../../constants/REVALIDATE_TIME/REVALIDATE_TIME.ts"
import { getApiMode } from "../getApiMode/getApiMode.ts"

/**
 * @description
 * 外部 API への fetch に渡すキャッシュの指定を返す。
 * 実際の API に送るとき(getApiMode が real)は、REVALIDATE_TIME の間キャッシュする。
 * モックに向けるとき(mock)は、キャッシュしない。Next の fetch キャッシュは dev サーバーを再起動しても残るため、
 * キャッシュすると、モックへの切り替えや API_MOCKING_DELAY が、キャッシュされた応答に阻まれて効かない。
 * revalidate と cache: "no-store" を同時に指定すると、Next は両方とも無視するため、どちらか一方だけを返す
 */
export const getFetchCacheOption = (): RequestInit => {
  if (getApiMode() === "mock") {
    return { cache: "no-store" }
  }
  return { next: { revalidate: REVALIDATE_TIME } }
}
