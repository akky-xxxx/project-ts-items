import { CUSTOM_CSS_PROPERTIES_CODE } from "./constants/CUSTOM_CSS_PROPERTIES_CODE/CUSTOM_CSS_PROPERTIES_CODE.ts"
import { FC_WITH_CHILDREN_CODE } from "./constants/FC_WITH_CHILDREN_CODE/FC_WITH_CHILDREN_CODE.ts"
import { PROPS_WITH_CLASS_NAME_CODE } from "./constants/PROPS_WITH_CLASS_NAME_CODE/PROPS_WITH_CLASS_NAME_CODE.ts"

import type { createTranslator, Messages } from "next-intl"

type Datum = {
  code: string
  descriptionKey: Parameters<ReturnType<typeof createTranslator<Messages, "pages">>>[0]
  typeName: string
}

export const REACT_TYPES_MASTER = [
  {
    code: CUSTOM_CSS_PROPERTIES_CODE,
    descriptionKey: "reactTypesQuickstart.usage.customCSSProperties",
    typeName: "CustomCSSProperties",
  },
  {
    code: FC_WITH_CHILDREN_CODE,
    descriptionKey: "reactTypesQuickstart.usage.fcWithChildren",
    typeName: "FcWithChildren",
  },
  {
    code: PROPS_WITH_CLASS_NAME_CODE,
    descriptionKey: "reactTypesQuickstart.usage.propsWithClassName",
    typeName: "PropsWithClassName",
  },
] as const satisfies Datum[]
