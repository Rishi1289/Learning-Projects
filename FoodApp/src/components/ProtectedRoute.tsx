import {Navigate,Outlet,useLocation} from "react-router-dom";
import {useAuth} from "../context/AuthContext";
export default function ProtectedRoute({adminOnly=false}:{adminOnly?:boolean}){
 const{user,loading}=useAuth();const location=useLocation();
 if(loading)return <p className="route-status">Checking session…</p>;
 if(!user)return <Navigate to="/Login" replace state={{from:location}}/>;
 if(adminOnly&&user.role!=="admin")return <Navigate to="/Home" replace/>;
 return <Outlet/>;
}