import * as z from 'zod';

export const getProductStockSchema = z.object({
    stock: z.number().positive()
});

export type getProductStockDto = z.infer<typeof getProductStockSchema>;