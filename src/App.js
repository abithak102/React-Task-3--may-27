import React, { useState } from "react";

import Login from "./components/Login";

import Home from "./components/Home";

function App() {

  const [isLoggedIn] = useState(true);

  return (
    <div>

      {isLoggedIn ? <Home /> : <Login />}

    </div>
  );
}

export default App;