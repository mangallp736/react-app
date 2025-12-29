import { useEffect, useState } from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Greeting from './Greeting'
import Header from './components/Header'
import Counter from './components/Counter'
import Message from './components/Message'
import Form from './components/Form'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from './pages/Home'
import About from './pages/About'
import Users from './pages/Users'
import Login from './pages/Login'
import Navbar from './components/Navbar'


function App() {

  const [msg, setMsg] = useState("Loading...........");
  const [name, setName] = useState("");
  const [finalName, setFinalName] = useState("");
  const [email, setEmail] = useState("");

  const dataSubmit = (e) => {
    e.preventDefault(); // page reload stop
    alert(email);
  };

  const handleSubmit = () => {
    setFinalName(name);
  };

  useEffect(() => {
    setMsg("Data Founded");
  }, []);
  return (
    <BrowserRouter>
      {/* <div className="container"> */}
        {/* Navigation */}
        {/* <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/users">Users</Link> |{" "}
          <Link to="/login">Login</Link>
        </nav> */}

        {/* <hr /> */}

        {/* Routes */}
        {/* <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/users" element={<Users />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div> */}

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/users" element={<Users />} />
          <Route path="/login" element={<Login />} />
      </Routes>
      <h1>{msg}</h1>

      {/* //////////////////////////////Next zxcbsd */}

      <div style={{ padding: "20px" }}>
        <p>=====================Input form=====================</p>
      <h1>React Form</h1>

      <input
        type="text"
        placeholder="Enter your name:"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>Your name is: {name}</p>
    </div>

    {/* =========================imput with button========== */}
    <div style={{ padding: "20px" }}>
      <h1>Simple Form</h1>

      <input
        type="text"
        placeholder="Naam likho"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleSubmit}>Submit</button>

      {finalName && <p>Hello {finalName}</p>}
    </div>

    <form onSubmit={dataSubmit}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">Login</button>
    </form>
    </BrowserRouter>

    
  );

  // ////////////// useEffect////////////////
  // const [msg, setMsg] = useState("Loading...");
  // useEffect(() => {
  //   console.log("Page is loaded");
  // }, []);

  // return (
  //   <h1 style={{ fontStyle: "italic", fontFamily: "serif", marginTop: "65%", marginRight: "65%"}}>Hello</h1>
  // );
}

export default App;
