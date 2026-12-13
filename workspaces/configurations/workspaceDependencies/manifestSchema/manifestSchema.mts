import * as z from "zod"

const dependencyMapSchema = z.record(z.string(), z.string()).optional()

/** package.json のうち、workspace の列挙と依存の宣言の判定に使うフィールド */
export const manifestSchema = z.object({
  dependencies: dependencyMapSchema,
  devDependencies: dependencyMapSchema,
  name: z.string().optional(),
  optionalDependencies: dependencyMapSchema,
  peerDependencies: dependencyMapSchema,
  workspaces: z.array(z.string()).optional(),
})
