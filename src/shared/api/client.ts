import { createApiClient } from "./create-api-client.ts";

const API_BASE_URL = "http://localhost:3001";

export const apiClient = createApiClient(API_BASE_URL);
