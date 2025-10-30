import http from "./http"; // uses baseURL = VITE_API_URL

export async function createUser(payload) {
  // payload = { name, age, job, city, mailid, phone }
  const form = new URLSearchParams();
  Object.entries(payload).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") form.append(k, v);
  });

  // backend expects application/x-www-form-urlencoded
  const { data } = await http.post("/users", form, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
  return data;
}



// GET /users/
export async function fetchUsers() {
  const { data } = await http.get("/users/");
  // Normalize shape: array OR { users: array }
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.users)) return data.users;
  return []; // fallback
}

// PUT /users/{id}  (application/x-www-form-urlencoded)
export async function updateUser(id, payload) {
  const form = new URLSearchParams();
  Object.entries(payload).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") form.append(k, v);
  });
  const { data } = await http.put(`/users/${id}`, form, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
  return data;
}

// DELETE /users/{id}?password=...
// If your backend expects password in the BODY instead of query,
// replace with: http.delete(`/users/${id}`, { data: { password } })
export async function deleteUser(id, password) {
  const { data } = await http.delete(`/users/${id}`, {
    params: { password },
  });
  return data;
}