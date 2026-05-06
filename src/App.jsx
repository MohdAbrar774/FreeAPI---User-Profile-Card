import { useEffect, useState } from "react";
import "./App.css";
import UserCard from "../component/UserCard";

const url = "https://api.freeapi.app/api/v1/public/randomusers";
const options = { method: "GET", headers: { accept: "application/json" } };

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getUser = async () => {
      try {
        const response = await fetch(url, options);
        if (!response.ok) {
          throw new Error("Unable to fetch users");
        }

        const data = await response.json();
        setUsers(data?.data?.data || []);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, []);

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

        {loading && <p className="status-message">Loading users...</p>}
        {error && <p className="status-message error-message">{error}</p>}

        {!loading && !error && (
          <div className="cards-grid">
            {users.map((user) => (
              <UserCard
                key={user.login?.uuid || user.email}
                userinfo={user}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
