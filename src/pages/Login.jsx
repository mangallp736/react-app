import { useState } from "react";

function Login() {
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");

    const login = () => {
        if (email === "admin@test.com" && pass === "1234") {
            alert("Login Success");
        }else{
            alert("Email Or Passwors is Incorrect");
        }
    };

    return (
        <>
            <h3>Login</h3>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <br />

            <input type="password" placeholder="Password" onChange={e => setPass(e.target.value)} />

            <br />

            <button className="btn btn-danger" onClick={login}>Login</button>
        </>
    );
}

export default Login;