/**
 * @file Contains log handlers
 */


import Service from '../../../../../api/Services';
import { config } from '../config';

/**
 * Save error logs to the server.
 *
 * @param {Object} error - The error object containing error details.
 * @param {Object} error.headers - The headers of the request.
 * @param {string} error.body - The body of the request.
 * @param {string} error.method - The HTTP method used.
 * @param {string} error.url - The URL of the request.
 * @param {Object} error.data - The response data.
 * @param {number} error.status - The HTTP status code.
 * @param {string} error.statusText - The status text of the response.
 */
const dumpLog = ( error = {} ) => {
  const { headers = {}, data = "", method = "", url = "" } = error;
  if (typeof window !== "undefined" && window.location?.hostname === "localhost") return; // restrict dump logs for localhost

  let reqBody = {
    req: JSON.stringify({
      body: data,
      headers,
      method,
      url,
    }),
    res: JSON.stringify({
      "data": error.data,
      "status": error.status,
      "statusText": error.statusText,
      "headers": error.headers,
    }),
  };


  const { _url, endpoints } = config.api;
  const api = _url + endpoints.dumpLogs;

  Service.getInstance.post(api, reqBody)
    .then(response => {
    })
    .catch(error => console.error("Error while saving logs", error));
};


export default dumpLog;
