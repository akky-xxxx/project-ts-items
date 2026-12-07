import { useSearchParams } from "next/navigation"

import { usePathname, useRouter } from "../../../../../utilities/navigation/navigation.ts"
import { createReplacePath } from "./modules/createReplacePath/createReplacePath.ts"

import type { ChangeLogQueryKey } from "../../../../../types/ChangeLogQueryKey/ChangeLogQueryKey.ts"

type Input = {
  updateTargetKey: ChangeLogQueryKey
}

export const useGetHandler = (input: Input) => {
  const { updateTargetKey } = input
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const handleSelect = (newValue: string) => () => {
    const replacePath = createReplacePath({
      newValue,
      pathname,
      searchParams: searchParams.toString(),
      updateTargetKey,
    })
    router.replace(replacePath)
  }

  return { handleSelect }
}
