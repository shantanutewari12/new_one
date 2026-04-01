export const getApi = async <T>(endpoint: string) => {
    const response = await fetch(endpoint);
    if (!response.ok) {
        throw new Error("Failed to fetch");
    }
    return (await response.json()) as T;
};

export const postApi = async <T, K>(endpoint: string, data: K) => {
    const response = await fetch(endpoint, {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error("Failed to create");
    }

    return (await response.json()) as T;
};

export const putApi = async <T, K>(endpoint: string, data: K) => {
    const response = await fetch(endpoint, {
        method: "PUT",
        body: JSON.stringify(data),
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error("Failed to update");
    }

    return (await response.json()) as T;
};

export const postFormDataApi = async <T>(endpoint: string, data: FormData) => {
    const response = await fetch(endpoint, {
        method: "POST",
        body: data,
        // NOTE: Content-Type header intentionally omitted — browser sets it
        // automatically with the correct multipart/form-data boundary
    });

    if (!response.ok) {
        throw new Error("Failed to create");
    }

    return (await response.json()) as T;
};

export const withSearchParams = (url: string, params?: Record<string, unknown>) => {
    if (!params) return url;

    const searchParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            searchParams.append(key, value.toString());
        }
    });

    return searchParams.toString() ? `${url}?${searchParams.toString()}` : url;
};
