import {useState} from "react";
import {Navigate,Route,Routes} from "react-router-dom";
import Login from "./pages/Login";import Register from "./pages/Register";import Cart from "./pages/Cart";import NotFound from "./pages/NotFound";
import Home from "./Home/Home";import Layout from "./pages/Layout";import RestaurantDetailspage from "./pages/RestaurantDetailspage";import Restaurants from "./pages/Restaurants";import Fooddetail from "./pages/Fooddetail";
import ProtectedRoute from "./components/ProtectedRoute";import AdminDashboard from "./pages/AdminDashboard";import {useAuth} from "./context/AuthContext";
export type CartItem={id:number;name:string;image:string;type:string;price:number};
export default function App(){
 const[cart,setCart]=useState<CartItem[]>([]);const{user}=useAuth();
 const addToCart=(food:{id:number;name:string;image:string},variant:{type:string;price:number})=>setCart(old=>[...old,{...food,...variant}]);
 return <Routes>
 <Route path="/Login" element={user?<Navigate to="/Home" replace/>:<Login/>}/><Route path="/Register" element={user?<Navigate to="/Home" replace/>:<Register/>}/>
 <Route element={<Layout cartCount={cart.length}/>}>
 <Route index element={<Navigate to="/Home" replace/>}/><Route path="/Home" element={<Home/>}/><Route path="/Restaurants" element={<Restaurants/>}/>
 <Route path="/Cart" element={<Cart cart={cart} clearCart={()=>setCart([])} removeFromCart={i=>setCart(old=>old.filter((_,n)=>n!==i))}/>}/>
 <Route path="/RestaurantDetailspage/:id" element={<RestaurantDetailspage/>}/><Route path="/Fooddetail/:id" element={<Fooddetail addToCart={addToCart}/>}/>
 <Route element={<ProtectedRoute/>}><Route path="/MyProfile" element={<div className="route-status">Signed in as {user?.name} ({user?.email})</div>}/><Route path="/MyOrders" element={<div className="route-status">Your orders will appear here.</div>}/></Route>
 <Route element={<ProtectedRoute adminOnly/>}><Route path="/Admin" element={<AdminDashboard/>}/></Route><Route path="*" element={<NotFound/>}/>
 </Route></Routes>;
}
