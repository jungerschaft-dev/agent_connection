import * as z from "zod";

export const addOrderSchema = z.object({
    productId: z.coerce.number().positive(),
    orderCount: z.coerce.number().positive(),
})

export type addOrderDto = z.infer<typeof addOrderSchema>;

export const getOrderStatusSchema = z.object({
    status: z.number().positive().min(0).max(3),
})

export type getOrderStatus = z.infer<typeof getOrderStatusSchema>;