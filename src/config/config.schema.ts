import { z } from 'zod';

export const configSchema = z.object({
  system: z.object({
    port: z.coerce.number().default(3000),
    nodeEnv: z
      .enum(['development', 'production', 'test'])
      .default('development'),
  }),
  database: z.object({
    url: z.string().url(),
  }),
});

export type AppConfig = z.infer<typeof configSchema>;

export const validateConfig = (env: Record<string, unknown>): AppConfig => {
  const result = configSchema.safeParse({
    system: {
      port: env.PORT,
      nodeEnv: env.NODE_ENV,
    },
    database: {
      url: env.DATABASE_URL,
    },
  });

  if (!result.success) {
    throw new Error(result.error.toString());
  }

  return result.data;
};
