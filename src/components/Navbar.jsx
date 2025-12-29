import { Link  } from "react-router-dom";


function Navbar() {
    return (
        <nav style={{padding: "10px", background: "#aaa"}}>            
            <Link to="/">Home</Link> |{" "}
            <Link to="/about">About</Link> |{" "}
            <Link to="/users">Users</Link> |{" "}
            <Link to="/login">Login</Link>
        </nav>
    );
}

export default Navbar;