import axios from "axios";

const Axiosconfig = async (method, url, reqBody) => {
  return await axios({
    method: method,
    url: url,
    data: reqBody,
  });
};

export default Axiosconfig;
