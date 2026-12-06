import * as z from "zod/mini"

type ParseBySchema = {
  <Schema extends z.core.$ZodType>(schema: Schema, value: unknown): z.output<Schema> | undefined
  <Schema extends z.core.$ZodType>(
    schema: Schema,
    value: unknown,
    fallback: z.output<Schema>,
  ): z.output<Schema>
}

export const parseBySchema: ParseBySchema = <Schema extends z.core.$ZodType>(
  schema: Schema,
  value: unknown,
  fallback?: z.output<Schema>,
): z.output<Schema> | undefined => {
  const parsedResult = z.safeParse(schema, value)

  if (!parsedResult.success) {
    return fallback
  }

  return parsedResult.data
}
