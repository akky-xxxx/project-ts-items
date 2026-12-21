import { http, HttpResponse } from "msw"

import { PACKAGE_MASTER } from "../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
import { PROJECT_NAME } from "../../constants/PROJECT_NAME/PROJECT_NAME.ts"
import { getNpmRegistryBaseUrl } from "../../utilities/getNpmRegistryBaseUrl/getNpmRegistryBaseUrl.ts"
import { waitApiMockingDelay } from "../../utilities/waitApiMockingDelay/waitApiMockingDelay.ts"

import type { SearchResultsResponse } from "../../generated/npmRegistry/npmRegistry.ts"
import type { PackageVersion } from "../../generated/npmRegistryPackage/npmRegistryPackage.ts"

/**
 * @description
 * npm Registry API のモック。search は、このリポジトリのパッケージ名の末尾に -mock を付けて返す(実際の結果と見分けるため)。
 * latest は、同じく実際の結果と見分けられるよう、バージョンを 0.0.0-mock として返す。
 * latest は、環境変数 API_MOCKING_DELAY が infinite のとき応答を返さない(waitApiMockingDelay を参照)。
 * リクエスト先は、生成した client と同じく環境変数 NPM_REGISTRY_BASE_URL に合わせる
 */
export const npmRegistryHandlers = [
  http.get(`${getNpmRegistryBaseUrl()}/-/v1/search`, () =>
    HttpResponse.json({
      objects: Object.values(PACKAGE_MASTER).map((packageData) => ({
        package: { name: `${PROJECT_NAME}/${packageData.name}-mock` },
      })),
    } satisfies SearchResultsResponse),
  ),
  http.get(`${getNpmRegistryBaseUrl()}/${PROJECT_NAME}/:packageName/latest`, async ({ params }) => {
    await waitApiMockingDelay()
    const name = `${PROJECT_NAME}/${String(params.packageName)}`
    const version = "0.0.0-mock"

    return HttpResponse.json({
      dist: {
        shasum: "mock-shasum",
        tarball: `${getNpmRegistryBaseUrl()}/${name}/-/${version}.tgz`,
      },
      name,
      version,
    } satisfies PackageVersion)
  }),
]
