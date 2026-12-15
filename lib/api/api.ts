
import axios from "axios";

export const nextServer = axios.create({
  baseURL: 'https://09-auth-black-kappa.vercel.app/api',
  withCredentials: true,
});
