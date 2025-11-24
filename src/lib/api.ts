import axios from "axios";
import { API_BASE_URL } from "./constants";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const sleep = (ms = 500) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

