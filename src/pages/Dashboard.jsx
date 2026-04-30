import { useEffect, useState } from "react";
import api from "../api/client";

export default function Dashboard() {
  const [total, setTotal] = useState(0);
  const [sample, setSample] = useState([]);

  useEffect(() => {
    api.get("/api/profiles?page=1&limit=5")
      .then((res) => {
        setTotal(res.data.total);
        setSample(res.data.data);
      })
      .catch(() => {
        setTotal(0);
      });
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Total profiles: {total}</p>

      <h3>Recent Profiles</h3>
      <ul>
        {sample.map((profile) => (
          <li key={profile.id}>
            {profile.name} — {profile.gender}, {profile.age}, {profile.country_name}
          </li>
        ))}
      </ul>
    </div>
  );
}