import { useEffect, useState } from "react";
import api from "../api/client";

export default function Account() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get("/auth/me")
      .then((res) => setUser(res.data.data))
      .catch(() => setUser(null));
  }, []);

  const logout = async () => {
    await api.post("/auth/logout");
    window.location.href = "/login";
  };

  if (!user) {
    return (
      <div>
        <h1>Account</h1>
        <p>You are not logged in.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Account</h1>
      <p>Username: {user.username}</p>
      <p>Email: {user.email || "N/A"}</p>
      <p>Role: {user.role}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}