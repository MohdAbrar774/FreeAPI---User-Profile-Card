import { useEffect, useState } from "react";
import "./App.css";
import UserCard from "../component/UserCard";

const url = "https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/randomusers?page=1&limit=10";
const options = { method: "GET", headers: { accept: "application/json" } };

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    const getUser = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          throw new Error("Unable to fetch users");
        }

        const data = await response.json();
        if (isActive) {
          setUsers(data?.data?.data || []);
        }
      } catch (error) {
        if (isActive) {
          setError(error.message);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    getUser();

    return () => {
      isActive = false;
    };
  }, [refreshKey]);

  const normalizedSearch = search.trim().toLowerCase();
  const filteredUsers = users.filter((user) => {
    const searchableDetails = [
      `${user.name?.first || ""} ${user.name?.last || ""}`,
      user.email,
      user.location?.city,
      user.location?.country,
      user.gender,
    ];

    return searchableDetails.some((detail) =>
      detail?.toLowerCase().includes(normalizedSearch),
    );
  });

  return (
    <main className="app">
      <section className="profile-section">
        <div className="section-heading">
          <p className="eyebrow">FreeAPI Profiles</p>
          <h1>User Profile Cards</h1>
          <p>
            A simple directory of people from the FreeAPI random users feed.
          </p>
        </div>

        <div className="directory-controls">
          <label className="search-field">
            <span className="visually-hidden">Search profiles</span>
            <input
              type="search"
              placeholder="Search by name, email, or location"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <button
            className="refresh-button"
            type="button"
            onClick={() => setRefreshKey((key) => key + 1)}
            disabled={loading}
          >
            {loading ? "Loading..." : "Refresh profiles"}
          </button>
        </div>

        {loading && <p className="status-message">Loading users...</p>}
        {error && (
          <div className="status-message error-message">
            <p>{error}</p>
            <button
              className="retry-button"
              type="button"
              onClick={() => setRefreshKey((key) => key + 1)}
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <p className="results-count" aria-live="polite">
              Showing {filteredUsers.length} of {users.length} profiles
            </p>
            {filteredUsers.length > 0 ? (
              <div className="cards-grid">
                {filteredUsers.map((user) => (
                  <UserCard
                    key={user.login?.uuid || user.email}
                    userinfo={user}
                  />
                ))}
              </div>
            ) : (
              <p className="status-message">
                {users.length
                  ? "No profiles match your search."
                  : "No profiles are available right now."}
              </p>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default App;
