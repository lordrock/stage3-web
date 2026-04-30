import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";

export default function Profiles() {
  const [profiles, setProfiles] = useState([]);
  const [gender, setGender] = useState("");
  const [country, setCountry] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchProfiles = async () => {
    const res = await api.get("/api/profiles", {
      params: {
        gender: gender || undefined,
        country_id: country || undefined,
        page,
        limit: 10
      }
    });

    setProfiles(res.data.data);
    setTotalPages(res.data.total_pages);
  };

  useEffect(() => {
    fetchProfiles().catch(() => {});
  }, [page]);

  return (
    <div>
      <h1>Profiles</h1>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          placeholder="gender"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        />
        <input
          placeholder="country code e.g NG"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />
        <button onClick={() => { setPage(1); fetchProfiles(); }}>
          Filter
        </button>
      </div>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Gender</th>
            <th>Age</th>
            <th>Country</th>
            <th>View</th>
          </tr>
        </thead>
        <tbody>
          {profiles.map((profile) => (
            <tr key={profile.id}>
              <td>{profile.name}</td>
              <td>{profile.gender}</td>
              <td>{profile.age}</td>
              <td>{profile.country_name}</td>
              <td>
                <Link to={`/profiles/${profile.id}`}>Open</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 16 }}>
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>
        <span style={{ margin: "0 12px" }}>
          Page {page} of {totalPages}
        </span>
        <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}