import * as z from "zod/mini"

export const oxlintCategorySchema = z.literal(["eslint", "import", "oxc", "typescript", "unicorn"])
