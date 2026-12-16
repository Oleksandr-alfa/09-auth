
import axios from "axios";

const rawBaseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "";

export const nextServer = axios.create({
  baseURL: rawBaseUrl ? `${rawBaseUrl}/api` : "/api",
  withCredentials: true,
});