import api from "./api";

export const login = (data) => {
  return api.post("login/", data);
};

export const register = (data) => {
  return api.post("register/", data);
};

export const verifyOTP = (data) => {
  return api.post("verify-otp/", data);
};