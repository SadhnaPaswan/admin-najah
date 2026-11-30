const API_BASE = "https://server.najahacademy.in";

const getToken = () => localStorage.getItem("token") || "";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || data.success === false) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

export const getSystemConfig = () => request("/api/admin/system-config");

export const updateSystemConfig = (payload) =>
  request("/api/admin/system-config", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

export const getSystemConfigField = (field) =>
  request(`/api/admin/system-config/${field}`);

export const updateSystemConfigField = (field, value) =>
  request(`/api/admin/system-config/${field}`, {
    method: "PUT",
    body: JSON.stringify({ value }),
  });
