import axios from "axios";

const Userapi = axios.create({
  baseURL: "http://localhost:3000",
});


//  Request Interceptor
Userapi.interceptors.request.use(
  (config) => {
    console.log("Request Sent:", config);

    // Example: add token
    // config.headers.Authorization = "Bearer token";

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


// 🔥 Response Interceptor
Userapi.interceptors.response.use(
  (response) => {
    console.log("Response Received:", response);
    return response;
  },
  (error) => {
    console.log("Error:", error);

    if (error.response) {
      if (error.response.status === 404) {
        alert("API not found");
      }
      if (error.response.status === 500) {
        alert("Server error");
      }
    }

    return Promise.reject(error);
  }
);

export default Userapi;