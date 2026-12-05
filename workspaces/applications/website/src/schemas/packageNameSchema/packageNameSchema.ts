import * as z from "zod/mini"

export const packageNameSchema = z.enum(["oxfmt-config", "oxlint-config", "react-types"])
