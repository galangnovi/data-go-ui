import axios from "axios";

export const api = axios.create({
    baseURL: "https://data-go-ui-production.up.railway.app"
})