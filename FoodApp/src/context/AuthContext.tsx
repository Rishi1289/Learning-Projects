import {createContext,useContext,useEffect,useMemo,useState} from "react";
import type {ReactNode} from "react";
import {API_URL,apiRequest,type User} from "../services/api";
type AuthValue={user:User|null;loading:boolean;login:(email:string,password:string)=>Promise<void>;logout:()=>void};
const AuthContext=createContext<AuthValue|undefined>(undefined);
export function AuthProvider({children}:{children:ReactNode}){
 const[user,setUser]=useState<User|null>(null);const[loading,setLoading]=useState(true);
 useEffect(()=>{if(!sessionStorage.getItem("foodit_token")){setLoading(false);return;}
 apiRequest<User>("/auth/me").then(setUser).catch(()=>{sessionStorage.removeItem("foodit_token");setUser(null);}).finally(()=>setLoading(false));},[]);
 async function login(email:string,password:string){
 const res=await fetch(API_URL+"/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:email.trim().toLowerCase(),password})});
 const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data.message||"Email or password is incorrect");
 sessionStorage.setItem("foodit_token",data.accessToken);setUser(data.user as User);
 }
 function logout(){sessionStorage.removeItem("foodit_token");setUser(null);}
 const value=useMemo(()=>({user,loading,login,logout}),[user,loading]);
 return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth(){const value=useContext(AuthContext);if(!value)throw new Error("useAuth must be used inside AuthProvider");return value;}
