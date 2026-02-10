/**
 * @author Rahul Nishad
 * @file Contain useFetch custom hook for handle HTTP request
 */

import { useEffect, useReducer } from "react";
import Service from '../../../services/service';

const ACTIONS = {
    START: 'start',
    SUCCESS: 'success',
    FAILED: 'failed'
};

const initialState = {
    isLoading: false,
    data: null,
    err: null,
};

const reducer = (state, { type = "", payload }) => {
    switch (type) {
        case ACTIONS.START:
            return {
                ...initialState,
                isLoading: true,
            };
        case ACTIONS.SUCCESS:
            return {
                ...initialState,
                data: payload
            };
        case ACTIONS.FAILED:
            return {
                ...initialState,
                err: payload
            };
        default:
            return state;
    }
};

/**
 * A React hook to easily handle HTTP request
 * @param {string | undefined} url
 * @param { object | undefined } fetchOptions
 * @returns { [ object, Function] }
 * @example Inside a React function component :
 *  const [ {isLoading, data, err }, fetchData] = useClientFetch();
 */
const useClientFetch = (url = '', fetchOptions = {}) => {

    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        /**
         * @note initiate auto http request on first render only when url argument is provided while calling useClientFetch hook.
         */
        if (url) fetchData(url, fetchOptions);
    }, [])

    function fetchData(url, options) {
        if (!url) return;
        dispatch({
            type: ACTIONS.START,
        });
        Service.getInstance({
            url, ...options
        }).then((response) => {
            dispatch({
                type: ACTIONS.SUCCESS,
                payload: response?.data
            });
        }).catch((e) => {
            dispatch({
                type: ACTIONS.FAILED,
                payload: e
            });
        })
    }

    return [state, fetchData];
};

export default useClientFetch;