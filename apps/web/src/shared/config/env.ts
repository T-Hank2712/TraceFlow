import { parseFrontendEnvironment } from '@/shared/config/environment-schema';

const environment = parseFrontendEnvironment({
    VITE_CONTROL_API_BASE_URL: import.meta.env.VITE_CONTROL_API_BASE_URL,
    VITE_ENABLE_DEVTOOLS: import.meta.env.VITE_ENABLE_DEVTOOLS,
});

export const env = {
    controlApiBaseUrl: environment.VITE_CONTROL_API_BASE_URL,
    enableDevtools: environment.VITE_ENABLE_DEVTOOLS,
};