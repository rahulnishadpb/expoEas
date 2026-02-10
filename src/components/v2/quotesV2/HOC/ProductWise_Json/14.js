import Configs from '../../../../../api/Configs';

const base_url = `${Configs.BASE_URL}/`;

export let homeInsurancePersonalDetails = {
  forms: [
    {
      fields: [
        {
          fieldId: 'name',
          fieldType: 'input',
          label: 'Your Name',
          info: 'your name',
          displayFormat: '',
          value: '',
          error: null,
          fetch: false,
          fetchOptions: null,
          attributes: {
            type: 'text',
            required: true,
            disabled: false,
            placeholder: 'Your Name',
            keyboardType: 'default',
            width: '100%',
            isFieldVisible: true,
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Name is required',
            },
            {
              type: 'regex',
              pattern: '^[a-zA-Z]+(\\s{0,1}[a-zA-Z ])*$',
              errorMessage: 'Name is invalid',
            },
          ],
          constraints: null,
          dependentFields: null,
        },
        {
          fieldId: 'email',
          fieldType: 'input',
          label: 'Email',
          info: 'Email',
          displayFormat: '',
          value: '',
          error: null,
          fetch: false,
          fetchOptions: null,
          attributes: {
            type: 'email',
            required: true,
            disabled: false,
            placeholder: 'Email',
            keyboardType: 'email-address',
            width: '100%',
            isFieldVisible: true,
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Email is required',
            },
            {
              type: 'regex',
              pattern:
                '^(([^<>()[\\]\\.,;:\\s@"]+(\\.[^<>()[\\]\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
              errorMessage: 'Email is invalid',
            },
          ],
          constraints: null,
          dependentFields: null,
        },
        {
          fieldId: 'mobileNumber',
          fieldType: 'input',
          label: 'Mobile Number',
          info: 'mobile number',
          value: '',
          error: null,
          attributes: {
            type: 'text',
            isCountryFixed: true,
            countryCode: '+971',
            required: true,
            disabled: true,
            placeholder: 'Mobile Number',
            maxlength: 9,
            keyboardType: 'phone-pad',
            width: '100%',
            isFieldVisible: true,
          },
          fetch: false,
          fetchOptions: null,
          validations: [],
          constraints: null,
          dependentFields: [],
        },
        {
          fieldId: 'altMobileNumber',
          fieldType: 'altMobile',
          value: '',
          error: null,
          attributes: {
            type: 'text',
            required: true,
            disabled: false,
            placeholder: '',
            width: '83%',
            isFieldVisible: true,
          },
          constraints: null,
          displayFormat: '',
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/countries/calling_codes',
            method: 'GET',
          },
          info: '',
          label: 'Get updates on WhatsApp',
          validations: [
            {
              type: 'required',
              errorMessage: 'WhatsApp mobile number is required',
            },
          ],
          dependentFields: null,
          customData: [
            {
              countryCode: '',
            },
          ],
        },
        {
          fieldId: 'isWhatsappEnabled',
          fieldType: 'switchButton',
          displayFormat: '',
          attributes: {
            required: true,
            notFormMember: false,
            width: '16%',
            isFieldVisible: true,
          },
          value: '',
          error: null,
          constraints: null,
          fetch: false,
          fetchOptions: null,
          validations: [
            {
              type: 'required',
              errorMessage: 'WhatsApp mobile number is required',
            },
          ],
          dependentFields: null,
        },
      ],
    },
  ],
  next: {
    label: 'Update',
  },
};

export let coverageDetails = {
  forms: [
    {
      fields: [
        {
          fieldId: 'insuredUserType',
          fieldHeading: '',
          fieldType: 'dropdown',
          dataType: 'number',
          changeEnquiry: true,
          info: '',
          label: 'Select Ownership status',
          attributes: {
            required: true,
            placeholder: 'Select Ownership status',
            width: '100%',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Ownership status is required',
            },
          ],
          dependentFields: ['insuredCategoryType'],
          dependsOn: [],
          constraints: null,
          fetch: false,
          fetchOptions: {
            url: '',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
          },
          options: [
            {
              id: 1,
              name: 'Home Owner',
              img: `${Configs.BASE_URL}/pbuae/images/landlord-icon.svg`,
            },
            {
              id: 2,
              name: 'Tenant',
              img: `${Configs.BASE_URL}/pbuae/images/tenant-icon.svg`,
              payloadFields: {
                insuredCategoryType: 2,
              },
            },
          ],
        },
        {
          fieldId: 'insuredCategoryType',
          trackingId: 'insuredCategoryType',
          fieldType: 'dropdown',
          dataType: 'number',
          changeEnquiry: true,
          label: 'Coverage Type',
          info: '',
          attributes: {
            required: true,
            name: 'insuredCategoryType',
            width: '100%',
          },
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/insuredCategoryType',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Coverage type is required',
            },
          ],
          constraints: {
            equations: [
              {
                equation: "'insuredUserType' == 1",
                keys: [
                  {
                    type: 'number',
                    key: 'insuredUserType',
                  },
                ],
                id: 'eq1',
              },
            ],
            masterEquation: 'eq1',
          },
          dependencies: [
            {
              id: 'insuredUserType',
              value: null,
            },
          ],
          dependentFields: [
            'buildingWorth',
            'contentWorth',
            'personalBelongingWorth',
          ],
          isAutoProceed: true,
        },
        {
          fieldHeading: 'Building Value (AED)',
          fieldId: 'buildingWorth',
          trackingId: 'buildingWorth',
          fieldType: 'input',
          dataType: 'number',
          changeEnquiry: true,
          label: 'Building Value (AED)',
          attributes: {
            type: 'number',
            placeholder: 'Select Building Value',
            showRequiredStar: true,
            required: true,
            defaultError: 'Building Value is required',
            width: '100%',
            isSelectBtnStyleDisable: true,
            maxlength: 8,
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Building Value is required',
            },
            {
              type: 'regex',
              pattern: '^[0-9]+$',
              errorMessage: 'Building Value is invalid',
            },
            {
              type: 'range',
              subType: 'number',
              min: 200000,
              max: 99999999,
              errorMessage:
                'Building Value should be between 200,000 to 99,999,999',
            },
          ],
          constraints: {
            equations: [
              {
                equation:
                  "'insuredCategoryType' == 1 || 'insuredCategoryType' == 3",
                keys: [
                  {
                    type: 'number',
                    key: 'insuredCategoryType',
                  },
                ],
                id: 'eq1',
              },
            ],
            masterEquation: 'eq1',
          },
          dependencies: [
            {
              id: 'insuredCategoryType',
              value: null,
            },
          ],
        },
        {
          fieldId: 'contentWorth',
          trackingId: 'contentWorth',
          fieldType: 'dropdown',
          dataType: 'number',
          changeEnquiry: true,
          label: 'Contents Value',
          info: 'Household items for which you are legally responsible or that belong to resident domestic helpers while inside your home include furniture, TVs, computers, and other electrical appliances. Personal items such as laptops, watches, and jewelry are not classified as "contents." If you wish to insure these, please select "personal belongings" coverage as well.',
          attributes: {
            placeholder: 'Select Contents Value',
            required: true,
            defaultError: 'Contents Value is required',
            width: '100%',
          },
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/getContentMasterData',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Contents Value is required',
            },
          ],
          constraints: {
            equations: [
              {
                equation:
                  "'insuredCategoryType' == 2 || 'insuredCategoryType' == 3",
                keys: [
                  {
                    type: 'number',
                    key: 'insuredCategoryType',
                  },
                ],
                id: 'eq1',
              },
            ],
            masterEquation: 'eq1',
          },
          dependencies: [
            {
              id: 'insuredCategoryType',
              value: null,
            },
          ],
        },
        {
          fieldId: 'personalBelongingWorth',
          trackingId: 'personalBelongingWorth',
          fieldType: 'dropdown',
          dataType: 'number',
          changeEnquiry: true,
          label: 'Personal Possessions Value',
          info: 'Luggage, clothing, watches, mobile phones, jewellery and articles of personal use; normally worn, used or carried by the person, belonging to you or for which you are held legally responsible.',
          attributes: {
            placeholder: 'Select Personal Possessions value',
            required: true,
            defaultError: 'Personal Possessions Value is required',
            width: '100%',
          },
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/getPersonalBelongingMasterData',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Personal Possessions Value is required',
            },
          ],
          constraints: {
            equations: [
              {
                equation:
                  "'insuredCategoryType' == 2 || 'insuredCategoryType' == 3",
                keys: [
                  {
                    type: 'number',
                    key: 'insuredCategoryType',
                  },
                ],
                id: 'eq1',
              },
            ],
            masterEquation: 'eq1',
          },
          dependencies: [
            {
              id: 'insuredCategoryType',
              value: null,
            },
          ],
        },
        {
          fieldId: 'contentValueDD',
          trackingId: 'contentValueDD',
          fieldType: 'dropdown',
          dataType: 'number',
          fieldDataTypeId: 2,
          changeEnquiry: true,
          label: 'Do you own a single content above AED 40,000?',
          info: '',
          attributes: {
            placeholder: 'single content above AED 40,000?',
            required: true,
            defaultError: 'Single Content Value is required',
            width: '100%',
          },
          fetch: false,
          fetchOptions: null,
          options: [
            {
              id: 1,
              name: 'Yes',
            },
            {
              id: 2,
              name: 'No',
            },
          ],
          validations: [
            {
              type: 'required',
              errorMessage: 'Single Content Value is required',
            },
          ],
          constraints: {
            equations: [
              {
                equation:
                  "'insuredCategoryType' == 2 || 'insuredCategoryType' == 3",
                keys: [
                  {
                    type: 'number',
                    key: 'insuredCategoryType',
                  },
                ],
                id: 'eq1',
              },
            ],
            masterEquation: 'eq1',
          },
          dependencies: [
            {
              id: 'insuredCategoryType',
              value: null,
            },
          ],
        },
        {
          fieldId: 'propertyLeasedDurationDD',
          trackingId: 'propertyLeasedDurationDD',
          fieldType: 'dropdown',
          dataType: 'number',
          fieldDataTypeId: 2,
          changeEnquiry: true,
          label: 'Property leased for less than 12 months?',
          attributes: {
            placeholder: 'Property leased for less than 12 months?',
            required: true,
            defaultError: 'Property leased for less than 12 months?',
            width: '100%',
          },
          fetch: false,
          fetchOptions: null,
          options: [
            {
              id: 1,
              name: 'Yes',
            },
            {
              id: 2,
              name: 'No',
            },
          ],
          validations: [
            {
              type: 'required',
              errorMessage: 'Property leased duration is required',
            },
          ],
          constraints: null,
        },
        {
          fieldId: 'liabilityAmount',
          trackingId: 'liabilityAmount',
          fieldType: 'dropdown',
          dataType: 'number',
          changeEnquiry: true,
          label: 'Liability',
          info: '',
          attributes: {
            placeholder: 'Select Liability',
            required: false,
            defaultError: 'Liability is required',
            width: '100%',
          },
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/getLiaBilityMasterData',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          validations: [],
          constraints: {
            equations: [
              {
                equation: "'insuredUserType' == 2",
                keys: [
                  {
                    type: 'number',
                    key: 'insuredUserType',
                  },
                ],
                id: 'eq1',
              },
            ],
            masterEquation: 'eq1',
          },
          dependsOn: ['insuredUserType'],
        },
        {
          fieldHeading: 'Domestic Helpers',
          fieldId: 'domesticServantsCount',
          trackingId: 'domesticServantsCount',
          fieldType: 'dropdown',
          dataType: 'number',
          changeEnquiry: true,
          label: 'Domestic Helpers',
          info: '',
          attributes: {
            placeholder: 'Select Domestic Helpers',
            required: false,
            defaultError: 'Domestic Servants Value is required',
            width: '100%',
          },
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/getDomesticServantsMasterData',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          validations: [],
          constraints: null,
        },
      ],
    },
  ],
  next: {
    label: 'Update',
  },
};

export let propertyDetails = {
  forms: [
    {
      fields: [
        {
          fieldId: 'unoccupiedDays',
          label: 'Number Of Consecutive days the property is left unoccupied?',
          trackingId: 'unoccupiedDays',
          fieldType: 'dropdown',
          dataType: 'number',
          changeEnquiry: true,
          info: '',
          attributes: {
            required: true,
            name: 'unoccupiedDays',
            width: '100%',
          },
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/consecutiveDaysOptions',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'required',
            },
          ],
          constraints: null,
          isAutoProceed: false,
        },
        {
          fieldId: 'insuredPropertyType',
          label: 'Please select Property type',
          trackingId: 'insuredPropertyType',
          fieldType: 'dropdown',
          dataType: 'number',
          changeEnquiry: true,
          info: '',
          attributes: {
            required: true,
            name: 'insuredPropertyType',
            width: '100%',
            customClass: 'option--card',
            isSearchFieldDisable: true,
          },
          fetch: true,
          fetchOptions: {
            method: 'GET',
            url: base_url + 'user/insuredPropertyType',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Property type is required',
            },
          ],
          constraints: null,
        },
        {
          fieldId: 'previousInsurer',
          label: 'Have you suffered any claim in last 3 years?',
          trackingId: 'previousInsurer',
          fieldType: 'dropdown',
          dataType: 'number',
          changeEnquiry: true,
          info: '',
          attributes: {
            required: true,
            name: 'previousInsurer',
            width: '100%',
            customClass: '',
          },
          fetch: true,
          fetchOptions: {
            method: 'GET',
            url: base_url + 'user/claimHistoryOptions',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'required',
            },
          ],
          constraints: null,
          isAutoProceed: false,
        },
      ],
    },
  ],
  next: {
    label: 'Update',
  },
};
