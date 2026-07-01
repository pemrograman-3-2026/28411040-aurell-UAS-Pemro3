import axios from "axios";

export const imageURL = 'http://localhost:3100'
const baseURL = `${imageURL}/api`

export const api = axios.create({
    baseURL,
    withCredentials: true
})

export default baseURL