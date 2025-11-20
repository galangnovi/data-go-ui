import axios from "axios";

export const api = axios.create({
    baseURL: "data-go-ui-production.up.railway.app"
})