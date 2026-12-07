import {useState} from "react";import type {FormEvent,ChangeEvent} from "react";import {Link,useNavigate} from "react-router-dom";import {API_URL} from "../services/api";
export default function Register(){
 const navigate=useNavigate();const[form,setForm]=useState({name:"",email:"",password:"",confirmPassword:""});const[error,setError]=useState("");const[busy,setBusy]=useState(false);
 function change(e:ChangeEvent<HTMLInputElement>){setForm(old=>({...old,[e.target.name]:e.target.value}));}
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setError("");if(form.password.length<8)return setError("Password must contain at least 8 characters.");if(form.password!==form.confirmPassword)return setError("Passwords do not match.");setBusy(true);
 try{const res=await fetch(API_URL+"/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:form.name.trim(),email:form.email.trim().toLowerCase(),password:form.password})});const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data.message||"Registration failed. Email may already exist.");navigate("/Login",{replace:true,state:{registered:true}});}
 catch(err){setError(err instanceof Error?err.message:"Registration failed.");}finally{setBusy(false);}}
 return <div className="register-page"><div className="register-box"><header className="register-header"><h1>Create Account</h1><p className="register-subtitle">Join FoodIt and start ordering.</p></header><form onSubmit={submit} className="register-form">
 <div className="register-group"><label htmlFor="name">Full Name</label><input id="name" name="name" autoComplete="name" value={form.name} onChange={change} required/></div>
 <div className="register-group"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={change} required/></div>
 <div className="register-row"><div className="register-group"><label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="new-password" minLength={8} value={form.password} onChange={change} required/></div>
 <div className="register-group"><label htmlFor="confirmPassword">Confirm Password</label><input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" value={form.confirmPassword} onChange={change} required/></div></div>
 {error&&<p className="form-message error">{error}</p>}<button className="register-submit" disabled={busy}>{busy?"Creating…":"Create Account"}</button></form><footer className="register-footer"><p>Already registered? <Link to="/Login" className="register-link">Login</Link></p></footer></div></div>;
}
