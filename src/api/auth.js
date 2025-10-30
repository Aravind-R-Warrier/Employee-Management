import http from "./http";

// POST /login  { username, password }  -> returns string on 200
export async function loginApi({ username, password }) {
  const { data } = await http.post("/login", { username, password });
  console.log(data)
  return data; // e.g. "Login successful"
}
