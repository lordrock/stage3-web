import { useState } from "react";
import api from "../api/client";

export default function Search() {
  const [query, setQuery] = useState("young males from nigeria");
  const [profiles, setProfiles] = useState([]);

  const search = async () => {
    const res = await api.get("/api/profiles/search", {
      params: {
        q: query,
        page: 1,
        limit: 10
      }
    });

    setProfiles(res.data.data);
  };

  return (
    <div>
      <h1>Natural Language Search</h1>

      <input
        style={{ width: 320 }}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={search}>Search</button>

      <ul>
        {profiles.map((profile) => (
          <li key={profile.id}>
            {profile.name} — {profile.gender}, {profile.age}, {profile.country_name}
          </li>
        ))}
      </ul>
    </div>
  );
}