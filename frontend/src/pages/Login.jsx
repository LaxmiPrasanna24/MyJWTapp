import {useState} from "react";
import { loginUser } from "../api/auth";
import { getDashboard } from "../api/auth";
import { useNavigate } from "react-router-dom";

export default function Login(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await loginUser({
            username,
            password
        });
        const token = res.data.token;
        localStorage.setItem("token", token);

        const dashboardRes = await getDashboard(token);
        console.log("DASHBOARD DATA:", dashboardRes.data);

        console.log("LOGIN SUCCESS");
        console.log("TOKEN:", token);

  // 🔥 REDIRECT HERE
        navigate("/dashboard");
    };

    return (
        <div>
            <h2> Login Page</h2>

            <form onSubmit = {handleSubmit}>
                <div>
                    <input
                    type="text"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e)=>setUsername(e.target.value)}/>
                </div>

                <div>
                    <input 
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}/>
                </div>

                <button type="submit">Login</button>
            </form>
        </div>
    );
}