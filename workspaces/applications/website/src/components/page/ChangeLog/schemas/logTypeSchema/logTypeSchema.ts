import * as z from "zod/mini"

export const logTypeSchema = z.literal(["commits", "releases"])
