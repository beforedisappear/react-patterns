export const createApiClient = (baseURL: string) => {
  const request = async <B>(
    endpoint: string,
    {
      method = "GET",
      headers = {},
      body,
    }: Omit<RequestInit, "body"> & { body?: B } = {},
  ) => {
    const config: RequestInit = {
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
    };

    if (body) {
      config.body = JSON.stringify(body);
    }

    const response = await fetch(`${baseURL}${endpoint}`, config);

    if (!response.ok) {
      const error = await response
        .json()
        .catch(() => ({ message: response.statusText }));
      throw new Error(error.message || "An error occurred");
    }

    return response.json();
  };

  return {
    get: (endpoint: string, options = {}) =>
      request(endpoint, { ...options, method: "GET" }),
    post: <B>(endpoint: string, body: B, options = {}) =>
      request(endpoint, { ...options, method: "POST", body }),
    patch: <B>(endpoint: string, body: B, options = {}) =>
      request(endpoint, { ...options, method: "PATCH", body }),
    put: <B>(endpoint: string, body: B, options = {}) =>
      request(endpoint, { ...options, method: "PUT", body }),
    delete: (endpoint: string, options = {}) =>
      request(endpoint, { ...options, method: "DELETE" }),
  };
};
