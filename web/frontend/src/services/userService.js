import api from "./api";

export const getUsers = (
  endpoint = "users/",
) => {
  return api.get(endpoint);
};

export const deleteUser = (id) => {
  return api.delete(
    `users/delete/${id}/`,
  );
};

export const updateUser = (
  id,
  data,
) => {
  const isFormData =
    typeof FormData !== "undefined" &&
    data instanceof FormData;

  return api.patch(
    `users/${id}/`,
    data,
    {
      headers: isFormData
        ? {
            "Content-Type":
              "multipart/form-data",
          }
        : undefined,
    },
  );
};

export const restoreUser = (id) => {
  return api.post(
    `users/restore/${id}/`,
  );
};
