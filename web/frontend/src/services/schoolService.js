import api from "./api";

export const getSchools = () => {
  return api.get("schools/");
};
