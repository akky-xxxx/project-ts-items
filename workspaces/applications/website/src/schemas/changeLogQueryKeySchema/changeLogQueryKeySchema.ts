import * as z from "zod/mini"

export const changeLogQueryKeySchema = z.enum(["logType", "packageName", "page"])
