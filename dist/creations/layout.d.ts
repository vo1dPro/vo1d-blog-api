import { z } from 'zod';
export declare const layoutSchema: z.ZodObject<{
    revision: z.ZodNumber;
    categories: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>>;
    entries: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        span: z.ZodNumber;
        height: z.ZodNullable<z.ZodNumber>;
        categoryIds: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
//# sourceMappingURL=layout.d.ts.map