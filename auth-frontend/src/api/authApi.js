import axios from "axios";
const apiBaseUrl = "http://localhost:5000/api"

const API = axios.create({
    baseURL : apiBaseUrl
});
export const loginUser = (data) => {
  return API.post("/auth/login", data);
};

export const signupUser = (data) => {
  return API.post("/auth/register", data);
};
