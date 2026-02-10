import axios from "axios";
import config from "../config/config";
import { reqHandler, resErrorHandler, resHandler } from "./serverInstance.service.helper";

/**
 * Axios Instance
 * @type {AxiosInstance}
 */
const ServerInstance = axios.create({
   timeout: 10000, // 10 seconds
   headers: {
      refererUrl: `${config.API.HOME_URL}`,
   },
});

ServerInstance.interceptors.request.use(reqHandler);

ServerInstance.interceptors.response.use(resHandler, resErrorHandler);

export default ServerInstance;
