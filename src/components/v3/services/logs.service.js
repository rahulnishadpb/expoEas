/**
 * @author Ankit Gupta
 * @file Contains log handlers
 */
import Service from "./service";
import { URL_CONSTANT } from "../utils/urls";
import StorageUtils from "../../../utilities/StorageUtils";

const saveErrorLogs = (error = {}) => {
    const { config: { headers = {}, data = "", method = "", url = "" } = {} } =
        error;

    let countryProductId = StorageUtils.getCountryProductId();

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

    Service.getInstance
        .post(URL_CONSTANT.SAVE_LOGS, reqBody, { headers: { countryProductId: parseInt(countryProductId) } })
        .then((res) => {
            // console.log(res);
        })
        .catch((err) => {
            console.error("[...saveErrorLogs]", err);
        });
};

module.exports = {
    saveErrorLogs,
};
