import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const LivenessResponseSchema = z.object({
  status: z.literal('ok'),
});

export const ReadinessResponseSchema = z.object({
  status: z.enum(['ok', 'error']),
  database: z.enum(['ok', 'unreachable']),
});

export class LivenessResponseDto extends createZodDto(LivenessResponseSchema) {}
export class ReadinessResponseDto extends createZodDto(ReadinessResponseSchema) {}

export type LivenessResponse = z.infer<typeof LivenessResponseSchema>;
export type ReadinessResponse = z.infer<typeof ReadinessResponseSchema>;
