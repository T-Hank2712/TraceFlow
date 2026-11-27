import { z } from 'zod';

type EnvironmentInput = {
    VITE_CONTROL_API_BASE_URL?: string;
    VITE_ENABLE_DEVTOOLS?: string;
};

const environmentSchema = z.object({
    VITE_CONTROL_API_BASE_URL: z
        .string()
        .trim()
        .min(1, 'VITE_CONTROL_API_BASE_URL is required.')
        .refine(
            isControlApiBaseUrl,
            'VITE_CONTROL_API_BASE_URL must be a relative path or an absolute HTTP(S) URL.',
        )
        .transform(normalizeControlApiBaseUrl),

    VITE_ENABLE_DEVTOOLS: z
        .enum(['true', 'false'])
        .optional()
        .default('false')
        .transform((value) => value === 'true'),
});

export type FrontendEnvironment = z.infer<typeof environmentSchema>;

export function parseFrontendEnvironment(
    input: EnvironmentInput,
): FrontendEnvironment {
    const result = environmentSchema.safeParse(input);

    if (!result.success) {
        const details = result.error.issues
            .map((issue) => `- ${issue.message}`)
            .join('\n');

        throw new Error(
            `Invalid frontend environment configuration:\n${details}`,
        );
    }

    return result.data;
}

function isControlApiBaseUrl(value: string): boolean {
    if (value.startsWith('/')) {
        return !value.startsWith('//');
    }

    try {
        const url = new URL(value);

        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
        return false;
    }
}

function normalizeControlApiBaseUrl(value: string): string {
    if (value === '/') {
        return '';
    }

    return value.replace(/\/+$/, '');
}