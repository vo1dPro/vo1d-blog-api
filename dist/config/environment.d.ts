import { z } from 'zod';
declare const environmentSchema: z.ZodObject<{
    ACTIVITY_ENABLED: z.ZodPipe<z.ZodDefault<z.ZodEnum<{
        true: "true";
        false: "false";
    }>>, z.ZodTransform<boolean, "true" | "false">>;
    ACTIVITY_GITHUB_USER: z.ZodDefault<z.ZodString>;
    ACTIVITY_GITEE_USER: z.ZodDefault<z.ZodString>;
    ACTIVITY_GITHUB_TOKEN: z.ZodDefault<z.ZodString>;
    ACTIVITY_GITEE_TOKEN: z.ZodDefault<z.ZodString>;
    ACTIVITY_UPLOAD_SECRET: z.ZodDefault<z.ZodString>;
    STEAM_ACCOUNTS: z.ZodDefault<z.ZodString>;
    STEAM_API_KEY: z.ZodDefault<z.ZodString>;
    STEAM_ID: z.ZodDefault<z.ZodString>;
    STEAM_SYNC_ENABLED: z.ZodPipe<z.ZodDefault<z.ZodEnum<{
        true: "true";
        false: "false";
    }>>, z.ZodTransform<boolean, "true" | "false">>;
    STEAM_SYNC_INTERVAL_SECONDS: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    STEAM_REQUEST_TIMEOUT_MS: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    NODE_ENV: z.ZodDefault<z.ZodEnum<{
        development: "development";
        test: "test";
        production: "production";
    }>>;
    PORT: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    DATABASE_URL: z.ZodString;
    FRONTEND_ORIGINS: z.ZodString;
    TRUST_PROXY: z.ZodPipe<z.ZodDefault<z.ZodEnum<{
        true: "true";
        false: "false";
    }>>, z.ZodTransform<boolean, "true" | "false">>;
    BODY_LIMIT: z.ZodDefault<z.ZodString>;
    SESSION_COOKIE_NAME: z.ZodDefault<z.ZodString>;
    SESSION_TTL_HOURS: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    SESSION_TOUCH_INTERVAL_MINUTES: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    IP_HASH_SECRET: z.ZodString;
    LOGIN_RATE_LIMIT_MAX: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    LOGIN_RATE_LIMIT_WINDOW_SECONDS: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    LOGIN_RATE_LIMIT_BLOCK_SECONDS: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    MEDIA_PUBLIC_BASE_URL: z.ZodString;
    API_PUBLIC_BASE_URL: z.ZodDefault<z.ZodString>;
    MEDIA_MAX_UPLOAD_BYTES: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    S3_ENDPOINT: z.ZodString;
    S3_REGION: z.ZodDefault<z.ZodString>;
    S3_BUCKET: z.ZodString;
    S3_ACCESS_KEY_ID: z.ZodString;
    S3_SECRET_ACCESS_KEY: z.ZodString;
    S3_FORCE_PATH_STYLE: z.ZodPipe<z.ZodDefault<z.ZodEnum<{
        true: "true";
        false: "false";
    }>>, z.ZodTransform<boolean, "true" | "false">>;
}, z.core.$strip>;
export type Environment = z.infer<typeof environmentSchema>;
export declare function validateEnvironment(input: Record<string, unknown>): Environment;
export {};
//# sourceMappingURL=environment.d.ts.map