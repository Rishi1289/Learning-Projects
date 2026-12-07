export const API_URL=import.meta.env.VITE_API_URL||"http://localhost:3001";
export type User={id:string;name:string;email:string;role:"customer"|"admin"};
export type Variant={id:string;dishId:string;type:string;price:number};
export type Dish={id:string;restaurantId:string;categoryId:string;name:string;description:string;image:string;variants:Variant[]};
export type Category={id:string;restaurantId:string;name:string;image:string;dishes:Dish[]};
export type Restaurant={id:string;name:string;description:string;cuisines:string[];specialty:string;image:string;categories:Category[]};
export async function apiRequest<T>(path:string,options:RequestInit={}):Promise<T>{
 const headers=new Headers(options.headers);const token=sessionStorage.getItem("foodit_token");
 if(options.body&&!headers.has("Content-Type"))headers.set("Content-Type","application/json");
 if(token)headers.set("Authorization","Bearer "+token);
 const response=await fetch(API_URL+path,{...options,headers});
 const data=await response.json().catch(()=>({}));
 if(!response.ok)throw new Error(data.message||"Request failed ("+response.status+")");
 return data as T;
}
export async function getRestaurants():Promise<Restaurant[]>{
 const [rs,cs,ds,vs]=await Promise.all([
 apiRequest<Omit<Restaurant,"categories">[]>("/restaurants"),
 apiRequest<Omit<Category,"dishes">[]>("/categories"),
 apiRequest<Omit<Dish,"variants">[]>("/dishes"),
 apiRequest<Variant[]>("/variants")]);
 return rs.map(r=>({...r,categories:cs.filter(c=>c.restaurantId===r.id).map(c=>({...c,dishes:ds.filter(d=>d.categoryId===c.id).map(d=>({...d,variants:vs.filter(v=>v.dishId===d.id)}))}))}));
}
export async function getRestaurant(id:string){return (await getRestaurants()).find(r=>r.id===id);}
