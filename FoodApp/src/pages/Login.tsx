import {useState} from "react";import type {FormEvent} from "react";import {Link,useLocation,useNavigate} from "react-router-dom";import {useAuth} from "../context/AuthContext";
export default function Login(){
 const[email,setEmail]=useState("");const[password,setPassword]=useState("");const[error,setError]=useState("");const[busy,setBusy]=useState(false);const{login}=useAuth();const navigate=useNavigate();const location=useLocation();
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setError("");setBusy(true);try{await login(email,password);navigate(location.state?.from?.pathname||"/Home",{replace:true});}catch(err){setError(err instanceof Error?err.message:"Login failed");}finally{setBusy(false);}}
 return <div className="loginpage"><div className="loginbox"><h1>FoodIt Login</h1><p className="login-subtitle">Welcome back.</p><form onSubmit={submit}>
 <div className="InputGroup"><label htmlFor="email">Email</label><input id="email" type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></div>
 <div className="InputGroup"><label htmlFor="password">Password</label><input id="password" type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/></div>
 {error&&<p className="form-message error">{error}</p>}<div className="bottom"><button disabled={busy}>{busy?"Signing in…":"Login"}</button><p>New? <Link to="/Register">Register</Link></p></div></form></div></div>;
}
