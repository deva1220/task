import { useState, useEffect } from "react";

function App() {
  // state
  const [providers, setProviders] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // get data from the API once
   useEffect(() => {
    fetch("http://localhost:5000/providers")
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => setProviders(data))
      .catch(() => setError("Could not load providers. Is the server running?"))
      .finally(() => setLoading(false));
  }, []);

  // logic
  const categories = ["All", ...new Set(providers.map((p) => p.category))];

  const filtered = providers.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  // what shows on screen
  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  return (
    <div>
      <h1>Service Providers</h1>
      <p>Total providers: {filtered.length}</p>

      <input
        type="text"
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      {filtered.length === 0 && <p>No providers found</p>}

      <div className="grid">
        {filtered.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.category}</p>
            <p>{p.city}</p>
            <p>⭐ {p.rating}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;