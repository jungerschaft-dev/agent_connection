import * as z from 'zod';

export const getProductStockSchema = z.object({
    stock: z.number().positive(),
    statusCode: z.number().optional()
});

export type getProductStockDto = z.infer<typeof getProductStockSchema>;