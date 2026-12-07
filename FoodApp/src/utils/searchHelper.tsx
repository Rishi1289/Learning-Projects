import type {Restaurant} from "../services/api";
export function buildSearchableText(restaurant:Restaurant):string{
 const parts=[restaurant.name,restaurant.specialty,...restaurant.cuisines];
 restaurant.categories.forEach(category=>{parts.push(category.name);category.dishes.forEach(dish=>{parts.push(dish.name,dish.description);dish.variants.forEach(variant=>parts.push(variant.type));});});
 return parts.filter(Boolean).join(" ").toLowerCase();
}
