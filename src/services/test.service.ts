import API from "../app/api/axios";

export const testAPI = async () => {
  try {
    const res = await API.get("/Account/ReactTestGet");
    return res.data;
  } catch (err) {
    console.log(err);
  }
};
