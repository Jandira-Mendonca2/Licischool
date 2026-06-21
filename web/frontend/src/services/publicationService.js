import api from "./api";

export const getPublicacoes = (
  scope = "active",
) => {
  return api.get("publications/", {
    params:
      scope && scope !== "active"
        ? { scope }
        : undefined,
  });
};

export const updatePublicacao = (
  tipo,
  id,
  data,
) => {
  return api.patch(
    `publications/${tipo}/${id}/`,
    data,
  );
};

export const deletePublicacao = (
  tipo,
  id,
) => {
  return api.delete(
    `publications/${tipo}/${id}/`,
  );
};

export const restorePublicacao = (
  tipo,
  id,
) => {
  return api.post(
    `publications/${tipo}/${id}/restore/`,
  );
};

export const getExplicacoes = () => {
  return api.get("explicacoes/");
};

export const createExplicacao = (
  data,
) => {
  return api.post("explicacoes/", data);
};

export const deleteExplicacao = (
  id,
) => {
  return api.delete(
    `explicacoes/${id}/`,
  );
};
