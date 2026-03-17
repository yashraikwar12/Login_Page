import { useState } from "react";
import "./App.css";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  const [toggle, setToggle] = useState(false);
  return (
    <>
      {toggle ? (
        <Login toggle={toggle} setToggle={setToggle} />
      ) : (
        <Register toggle={toggle} setToggle={setToggle} />
      )}
    </>
  );
}

export default App;
