import Configs from '../../../../api/Configs';
import {getRequestHeaders} from '../../../../api/MobileDeviceService';
import Service from '../../../../api/Services';
export const fetchOptions = async (
  Prop = {
    async: false,
    idKey: 'id',
    param: null,
    url: `${Configs.BASE_URL}/user/model_years`,
    valueKey: 'name',
  },
  refUrl,
) => {
  try {
    let headers = {...(getRequestHeaders())};
    const url = Prop.url;
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }
    return Service.getInstance.get(url, {
      isHandlerEnabled: true,
      headers: {...headers},
    });
  } catch (error) {
    console.log(error);
  }
};

export const callAPI = async (
  method,
  url,
  params,
  additional_data_required_header = false,
  refUrl,
) => {
  try {
    let headers = {
      ...(getRequestHeaders()),
      ...(additional_data_required_header && {
        'additional-data-required': additional_data_required_header,
      }),
    };
    params = {
      ...params,
    };

    delete params['currentIndex'];
    delete params['Content-Type'];
    delete params['deviceType'];
    delete params['refererUrl'];
    if (url.includes('/account/user/create')) {
      delete params['countryProductId'];
      delete params['deviceUuid'];
    }
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }
    switch (method) {
      case 'GET':
        return Service.getInstance.get(url, {
          isHandlerEnabled: true,
          headers: {...headers},
        });

      case 'POST':
        return Service.getInstance.post(url, params, {
          isHandlerEnabled: true,
          headers: {...headers},
        });
      case 'PUT':
        return Service.getInstance.put(url, params, {
          isHandlerEnabled: true,
          headers: {...headers},
        });
    }
  } catch (error) {
    console.log(error);
  }
};

export const enquiry = async (
  method,
  url,
  params,
  additional_data_required_header = false,
  refUrl,
) => {
  try {
    let headers = {
      ...(getRequestHeaders()),
      ...(additional_data_required_header && {
        'additional-data-required': additional_data_required_header,
      }),
    };
    params = {
      ...params,
      ...headers,
    };

    delete params['currentIndex'];
    delete params['Content-Type'];
    delete params['deviceType'];
    delete params['refererUrl'];
    if (url.includes('/account/user/create')) {
      delete params['countryProductId'];
      delete params['deviceUuid'];
    }
    if (refUrl && headers) {
      headers.refererUrl = refUrl;
    }
    switch (method) {
      case 'GET':
        return Service.getInstance.get(url, {
          isHandlerEnabled: true,
          headers: {...headers},
        });

      case 'POST':
        return Service.getInstance.post(url, params, {
          isHandlerEnabled: true,
          headers: {...headers},
        });
      case 'PUT':
        return Service.getInstance.put(url, params, {
          isHandlerEnabled: true,
          headers: {...headers},
        });
    }
  } catch (error) {
    console.log(error);
  }
};

export const getNextJson = async (
  Prop = {
    async: false,
    idKey: 'id',
    param: null,
    url: `${Configs.BASE_URL}/user/model_years`,
    valueKey: 'name',
    refUrl,
  },
) => {
  try {
    const url = Prop.url;

    let headers = {...(getRequestHeaders())};
    if (headers && Prop.refUrl) {
      headers.refererUrl = Prop.refUrl;
    }
    return Service.getInstance.get(url, {
      isHandlerEnabled: true,
      headers: {...headers},
    });
  } catch (error) {
    console.log(error);
  }
};
