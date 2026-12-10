import { LOGO_IMAGE_PATHS } from "../LOGO_IMAGE_PATHS/LOGO_IMAGE_PATHS.ts"

import type { PackageName } from "../../types/PackageName/PackageName.ts"
import type { createTranslator, Messages } from "next-intl"

type PackageRecord = {
  description: Parameters<ReturnType<typeof createTranslator<Messages, "packages">>["rich"]>[0]
  logoImagePath: (typeof LOGO_IMAGE_PATHS)[keyof typeof LOGO_IMAGE_PATHS]
  name: PackageName
}

const OXFMT_CONFIG = "oxfmt-config" satisfies PackageName
const OXLINT_CONFIG = "oxlint-config" satisfies PackageName
const REACT_TYPES = "react-types" satisfies PackageName

export const PACKAGE_MASTER = {
  [OXFMT_CONFIG]: {
    description: "oxfmt-config.description",
    logoImagePath: LOGO_IMAGE_PATHS.formatter,
    name: OXFMT_CONFIG,
  },
  [OXLINT_CONFIG]: {
    description: "oxlint-config.description",
    logoImagePath: LOGO_IMAGE_PATHS.linter,
    name: OXLINT_CONFIG,
  },
  [REACT_TYPES]: {
    description: "react-types.description",
    logoImagePath: LOGO_IMAGE_PATHS.types,
    name: REACT_TYPES,
  },
} as const satisfies Record<PackageName, PackageRecord>
