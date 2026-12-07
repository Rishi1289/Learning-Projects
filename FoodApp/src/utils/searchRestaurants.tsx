import type {Restaurant} from "../services/api";
import {buildSearchableText} from "./searchHelper";
export function searchRestaurants(restaurants:Restaurant[],query:string):Restaurant[]{
 const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 if(!terms.length)return [];
 return restaurants.filter(restaurant=>{const searchable=buildSearchableText(restaurant);return terms.every(term=>searchable.includes(term));});
}
