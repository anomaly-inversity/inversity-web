import axios from "axios";
import { BACKEND_URL } from "$app/env/public";

class NetworkApi {
  client = axios.create({
    baseURL: BACKEND_URL,
    withCredentials: true,
  });

  token: string = "";

  setToken(value: string) {
    this.token = value;

    this.client.defaults.headers["Authorization"] = this.token
      ? `Bearer ${this.token}`
      : "";
  }
}

export const api = new NetworkApi();
