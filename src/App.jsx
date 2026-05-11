import { Link, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profiles from "./pages/Profiles";
import ProfileDetail from "./pages/ProfileDetail";
import Search from "./pages/Search";
import Account from "./pages/Account";
import SavedQueries from "./pages/SavedQueries";
import "./App.css";

export default function App() {
  return (
    <div className="app-shell">
      <nav className="navbar">
        <Link className="brand" to="/">
          Insighta Labs+
        </Link>

        <div className="nav-links">
          <Link to="/">Dashboard</Link>
          <Link to="/profiles">Profiles</Link>
          <Link to="/search">Search</Link>
          <Link to="/account">Account</Link>
          <Link to="/queries">Saved Queries</Link>
        </div>
      </nav>

      <main className="page">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/profiles" element={<Profiles />} />
          <Route path="/profiles/:id" element={<ProfileDetail />} />
          <Route path="/search" element={<Search />} />
          <Route path="/account" element={<Account />} />
          <Route path="/auth/success" element={<Dashboard />} />
          <Route path="/queries" element={<SavedQueries />} />
        </Routes>
      </main>
    </div>
  );
}