import { delay } from "msw"

/**
 * @description
 * msw のモックのハンドラの先頭で await する。
 * 環境変数 API_MOCKING_DELAY が infinite のときは、応答を返さないまま待ち続ける(Suspense の fallback(Skeleton 等)を確認するため)。
 * それ以外(未設定・空文字・他の値)のときは、すぐに解決する。呼び出しのたびに環境変数を読む
 */
export const waitApiMockingDelay = async (): Promise<void> => {
  if (process.env.API_MOCKING_DELAY !== "infinite") {
    return
  }
  await delay("infinite")
}
