const API_BASE = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export const api = {
  getProfile: () => request("/api/profile"),
  getExperience: () => request("/api/experience"),
  getSkills: () => request("/api/skills"),
  getProjects: (type = "all") =>
    request(type === "all" ? "/api/projects" : `/api/projects?type=${type}`),
  getContact: () => request("/api/contact"),
  sendMessage: (data) =>
    request("/api/messages", { method: "POST", body: JSON.stringify(data) }),
};
