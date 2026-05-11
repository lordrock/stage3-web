import { useEffect, useState } from "react";
import api from "../api/client";

export default function SavedQueries() {
  const [queries, setQueries] = useState([]);
  const [name, setName] = useState("");
  const [gender, setGender] = useState("female");
  const [country, setCountry] = useState("NG");
  const [favorite, setFavorite] = useState(false);
  const [results, setResults] = useState([]);

  const fetchQueries = async () => {
    const res = await api.get("/api/queries");
    setQueries(res.data.data);
  };

  const saveQuery = async (e) => {
    e.preventDefault();

    await api.post("/api/queries/save", {
      name,
      filters: {
        gender,
        country_id: country
      },
      favorite
    });

    setName("");
    setFavorite(false);
    fetchQueries();
  };

  const runQuery = async (id) => {
    const res = await api.post(`/api/queries/${id}/run`);
    setResults(res.data.results);
  };

  const deleteQuery = async (id) => {
    await api.delete(`/api/queries/${id}`);
    fetchQueries();
  };

  useEffect(() => {
    fetchQueries().catch(() => {});
  }, []);

  return (
    <div>
      <div className="card">
        <h1>Saved Queries</h1>
        <p>Save frequently used profile searches and rerun them later.</p>

        <form onSubmit={saveQuery} className="filters">
          <input
            placeholder="Query name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <select value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="female">female</option>
            <option value="male">male</option>
          </select>

          <input
            placeholder="Country code"
            value={country}
            onChange={(e) => setCountry(e.target.value.toUpperCase())}
            required
          />

          <label>
            <input
              type="checkbox"
              checked={favorite}
              onChange={(e) => setFavorite(e.target.checked)}
            />
            Favorite
          </label>

          <button type="submit">Save Query</button>
        </form>
      </div>

      <div className="card">
        <h2>Your Saved Queries</h2>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Filters</th>
                <th>Favorite</th>
                <th>Last Run</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {queries.map((query) => (
                <tr key={query.id}>
                  <td>{query.name}</td>
                  <td>
                    {query.filters.gender} / {query.filters.country_id}
                  </td>
                  <td>{query.favorite ? "Yes" : "No"}</td>
                  <td>{query.last_run_at || "-"}</td>
                  <td>
                    <button onClick={() => runQuery(query.id)}>Run</button>{" "}
                    <button onClick={() => deleteQuery(query.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {results.length > 0 && (
        <div className="card">
          <h2>Query Results</h2>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Gender</th>
                  <th>Age</th>
                  <th>Country</th>
                </tr>
              </thead>

              <tbody>
                {results.map((profile) => (
                  <tr key={profile.id}>
                    <td>{profile.name}</td>
                    <td>{profile.gender}</td>
                    <td>{profile.age}</td>
                    <td>{profile.country_name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}