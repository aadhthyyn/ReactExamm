
import Axiosconfig from "./AxiosConfig";

const BASE_URL = "https://reqres.in/api/users";

export const getAllProducts = async () => {
  return await Axiosconfig("get", `${BASE_URL}?page=1`, "");
};

export const addProduct = async (reqBody) => {
  return await Axiosconfig("post", BASE_URL, reqBody);
};

export const updateProduct = async (id, reqBody) => {
  return await Axiosconfig("put", `${BASE_URL}/${id}`, reqBody);
};

export const deleteProduct = async (id) => {
  return await Axiosconfig("delete", `${BASE_URL}/${id}`, "");
};
