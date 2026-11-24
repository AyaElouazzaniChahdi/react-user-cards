import React from "react";
import { user } from "./components/model/User";
import Mycard from "./components/mycard/Mycard";
import "./App.css";

function App() {
  return (
    <div className="page">
      <h1 className="pageTitle">Our Users</h1>

      <div className="cardsContainer">
        {user.map((u) => (
          <Mycard key={u.id} user={u} />
        ))}
      </div>
    </div>
  );
}

export default App;