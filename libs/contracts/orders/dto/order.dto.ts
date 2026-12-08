import * as z from "zod";

export const getOrderStatusSchema = z.object({
    status: z.number().positive().min(0).max(3),
    statusCode: z.number().optional()
})

export type getOrderStatusDto = z.infer<typeof getOrderStatusSchema>;