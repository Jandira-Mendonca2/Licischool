import api from "./api";

export const getStats = () => {
  return api.get("dashboard/stats/");
};

export const getUsers = () => {
  return api.get("dashboard/users/");
};

export const getActivities = () => {
  return api.get("activities/");
};