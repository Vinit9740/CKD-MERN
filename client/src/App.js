import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import "./styles.css";

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("login");

  if (!user) {
    return view === "login" ? (
      <Login setUser={setUser} setView={setView} />
    ) : (
      <Register setView={setView} />
    );
  }

  return <Dashboard user={user} setUser={setUser} />;
}

export default App;
