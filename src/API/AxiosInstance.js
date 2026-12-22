import axios from "axios";

const AxiosInstance = axios.create({
    baseURL:"https://node-exp-tracker.onrender.com",
    headers: {
    "Content-Type": "application/json"
  }
});

export default AxiosInstance;