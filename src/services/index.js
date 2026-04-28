import { api } from "../api";

export const getUsers = async ()=>{
const res = await api.get("/userss");
return res.data.users
}

export const getProducts = async ()=>{
const res = await api.get("/products");
return res.data.products
}