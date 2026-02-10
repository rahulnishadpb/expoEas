import moment from 'moment/moment';
import Configs from '../../../../../api/Configs';

export let personalDetailJson = {
  //CAR Insurance
  1: {
    jsonData: {
      metaData: {
        countryProductId: 1,
        metaTags: [
          {
            tag: 'title',
            attributes: null,
            value: 'International Tele-consultation Policybazaar',
          },
          {
            tag: 'meta',
            attributes: [
              {
                key: 'name',
                value: 'keywords',
              },
              {
                key: 'content',
                value: '',
              },
            ],
          },
          {
            tag: 'meta',
            attributes: [
              {
                key: 'name',
                value: 'description',
              },
              {
                key: 'content',
                value: '',
              },
            ],
          },
          {
            tag: 'link',
            attributes: [
              {
                key: 'rel',
                value: 'canonical',
              },
              {
                key: 'href',
                value:
                  'https://www.policybazaar.ae/international-tele-consultation/',
              },
            ],
          },
        ],
      },
      userForm: {
        key: '1',
        name: 'Personal Details',
        mobileTitle: 'Personal Details',
        sections: [
          {
            key: 'section1',
            name: '',
            forms: [
              {
                rows: [
                  {
                    fields: [
                      {
                        fieldId: 'name',
                        fieldType: 'input',
                        label: 'Your Name',
                        info: 'your name',
                        displayFormat: '',
                        attributes: {
                          keyboardType: 'default',
                          required: true,
                          disabled: false,
                          placeholder: 'Your Name',
                          width: '100%',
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
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'email',
                        fieldType: 'input',
                        label: 'Email',
                        info: 'Email',
                        displayFormat: '',
                        attributes: {
                          type: 'email',
                          required: true,
                          disabled: false,
                          placeholder: 'Email',
                          keyboardType: 'email-address',
                          width: '100%',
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
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'mobileNumber',
                        fieldType: 'input',
                        label: 'Mobile Number',
                        info: 'mobile number',
                        displayFormat: '',
                        attributes: {
                          type: 'text',
                          isCountryFixed: true,
                          countryCode: '+971',
                          required: true,
                          disabled: true,
                          placeholder: 'Mobile Number',
                          maxlength: 9,
                          pattern: 'numeric',
                          keyboardType: 'phone-pad',
                          width: '100%',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Mobile number is required',
                          },
                          {
                            type: 'regex',
                            pattern: '(5){1}(0|2|4|5|6|8){1}[0-9]{7}$',
                            errorMessage: 'Mobile number is invalid',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'field1',
                        fieldType: 'compound',
                        fields: [
                          {
                            attributes: {
                              type: 'text',
                              required: true,
                              disabled: false,
                              placeholder: '',
                              pattern: 'altNumber',
                              width: '80%',
                            },
                            constraints: null,
                            displayFormat: '',
                            fetchOptions: {
                              url:
                                `${Configs.BASE_URL}` +
                                '/user/countries/calling_codes',
                              async: false,
                              idKey: 'id',
                              param: [],
                              valueKey: 'name',
                            },
                            fieldId: 'altMobileNumber',
                            fieldType: 'altMobile',
                            info: '',
                            label: 'Get updates on WhatsApp',
                            validations: [
                              {
                                type: 'required',
                                errorMessage:
                                  'WhatsApp mobile number is required',
                              },
                            ],
                          },
                          {
                            fieldId: 'isWhatsappEnabled',
                            fieldType: 'switchButton',
                            displayFormat: '',
                            attributes: {
                              required: false,
                              notFormMember: false,
                              width: '20%',
                            },
                            validations: [],
                            constraints: null,
                          },
                        ],
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'homeCountry',
                        fieldType: 'dropdown',
                        label: 'Nationality',
                        info: 'select nationality',
                        attributes: {
                          placeholder: 'Select Nationality',
                          notFormMember: false,
                          required: true,
                          defaultError: 'Nationality is required',
                          width: '100%',
                        },
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'user/nationalities',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'dateOfBirth',
                        fieldType: 'date',
                        label: 'Date of Birth (DD/MM/YYYY)',
                        info: 'Date of Birth (DD/MM/YYYY)',
                        displayFormat: '',
                        attributes: {
                          type: 'text',
                          required: true,
                          disabled: false,
                          placeholder: 'DD/MM/YYYY',
                          keyboardType: 'number-pad',
                          width: '100%',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Date of birth is required',
                          },
                          {
                            type: 'regex',
                            pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                            errorMessage: 'Date of birth is invalid',
                          },
                          {
                            type: 'date',
                            pattern: 'DD/MM/YYYY',
                            errorMessage: 'Date of birth is invalid',
                          },
                          {
                            type: 'range',
                            subType: 'age',
                            min: 18,
                            max: 90,
                            errorMessage: 'Age should be between 18 to 90',
                          },
                        ],
                        constraints: null,
                        dependentFields: [
                          'uaeDrivingExperience',
                          'isClaimMade',
                          'proofType',
                        ],
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'uaeDrivingExperience',
                        fieldType: 'dropdown',
                        label: 'UAE Driving Exp.',
                        info: 'Select UAE Driving Experience',
                        attributes: {
                          placeholder: 'Select UAE Driving Experience',
                          notFormMember: false,
                          required: true,
                          defaultError: 'UAE Driving Experience is required',
                          maxItems: 10,
                          width: '100%',
                        },
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url:
                            Configs.BASE_URL +
                            '/' +
                            'user/uae_driving_experience' +
                            '/:dateOfBirth',
                          param: ['dateOfBirth'],
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        constraints: null,
                        dependsOn: ['dateOfBirth'],
                        dependentFields: ['isClaimMade', 'proofType'],
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'internationalDrivingExperience',
                        fieldType: 'dropdown',
                        label: 'International Driving Exp.',
                        info: 'Select International Driving Experience',
                        attributes: {
                          placeholder:
                            'Select International Driving Experience',
                          notFormMember: false,
                          required: true,
                          defaultError:
                            'International Driving Experience is required',
                          maxItems: 10,
                          width: '100%',
                        },
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url:
                            Configs.BASE_URL +
                            '/' +
                            'user/international_driving_experience',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'isClaimMade',
                        fieldType: 'dropdown',
                        dependentFields: ['proofType'],
                        dependsOn: ['uaeDrivingExperience', 'dateOfBirth'],
                        label: 'How many months without any Accident?',
                        info: 'Select months without any Accident',
                        attributes: {
                          required: true,
                          placeholder: 'Select months without any Accident',
                          notFormMember: false,
                          defaultError: 'Claim Made is required',
                          width: '100%',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Claim Made is required',
                          },
                        ],
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url:
                            Configs.BASE_URL +
                            '/' +
                            'user/last_claim_made' +
                            '/:uaeDrivingExperience',
                          param: ['uaeDrivingExperience'],
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        constraints: {
                          equations: [
                            {
                              equation:
                                '(isBrandNew!=1  || haveOtherVehicle==1)',
                              keys: [
                                {
                                  type: 'number',
                                  key: 'isBrandNew',
                                },
                                {
                                  type: 'number',
                                  key: 'haveOtherVehicle',
                                },
                              ],
                              id: 'eq1',
                            },
                          ],
                          masterEquation: 'eq1',
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'proofType',
                        fieldType: 'dropdown',
                        label:
                          'Do you have a No Claims Certificate from the insurer ?',
                        info: 'Select No Claims Certificate from the insurer',
                        attributes: {
                          placeholder:
                            'Select No Claims Certificate from the insurer',
                          notFormMember: false,
                          required: true,
                          defaultError: 'Proof type is required',
                          maxItems: 10,
                          width: '100%',
                        },
                        dependsOn: [
                          'isClaimMade',
                          'uaeDrivingExperience',
                          'dateOfBirth',
                        ],
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url:
                            Configs.BASE_URL +
                            '/' +
                            'user/no_claim_certificate/:isClaimMade' +
                            '/:uaeDrivingExperience',
                          param: ['isClaimMade', 'uaeDrivingExperience'],
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Proof type is required',
                          },
                        ],
                        constraints: {
                          equations: [
                            {
                              equation:
                                '(isBrandNew!=1 || haveOtherVehicle==1) && isClaimMade!=1  && (uaeDrivingExperience /12 == 1 || uaeDrivingExperience / 12 > 1)',
                              keys: [
                                {
                                  type: 'number',
                                  key: 'isBrandNew',
                                },
                                {
                                  type: 'number',
                                  key: 'haveOtherVehicle',
                                },
                                {
                                  type: 'number',
                                  key: 'isClaimMade',
                                },
                                {
                                  type: 'number',
                                  key: 'uaeDrivingExperience',
                                },
                              ],
                              id: 'eq1',
                            },
                          ],
                          masterEquation: 'eq1',
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'haveOtherVehicle',
                        fieldType: 'dropdown',
                        label: 'Do you have another Car?',
                        info: 'Select yes/no',
                        attributes: {
                          required: true,
                          placeholder: 'Select yes/no',
                          notFormMember: false,
                          defaultError: 'Required',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'user/radio_options',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        constraints: {
                          equations: [
                            {
                              equation: `'isBrandNew' == 1 || 'isSecondHand' == 1`,
                              keys: [
                                {
                                  type: 'number',
                                  key: 'isBrandNew',
                                },
                                {
                                  type: 'number',
                                  key: 'isSecondHand',
                                },
                              ],
                              id: 'eq1',
                            },
                          ],
                          masterEquation: 'eq1',
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'isCovidSavior',
                        fieldType: 'dropdown',
                        label: 'Are you a Covid Warrior ?',
                        info: 'Select yes/no',
                        attributes: {
                          required: true,
                          placeholder: 'Select yes/no',
                          notFormMember: false,
                          defaultError: 'Required',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'user/radio_options',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'isCompanyOwnedVehicle',
                        fieldType: 'dropdown',
                        label:
                          'Are you using a company vehicle for personal use?',
                        info: 'Select yes/no',
                        attributes: {
                          required: false,
                          placeholder: 'Select yes/no',
                          notFormMember: false,
                          defaultError: 'Required',
                        },
                        validations: null,
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'user/radio_options',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'drivingLiscenceIssueDate',
                        fieldType: 'date',
                        label: 'UAE Driving License Issue Date (DD/MM/YYYY)',
                        info: 'UAE Driving License Issue Date',
                        displayFormat: '',
                        attributes: {
                          type: 'text',
                          required: false,
                          disabled: false,
                          placeholder: 'DD/MM/YYYY',
                        },
                        validations: [
                          {
                            type: 'regex',
                            pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                            errorMessage:
                              'UAE Driving License Issue Date is invalid',
                          },
                          {
                            type: 'date',
                            pattern: 'DD/MM/YYYY',
                            errorMessage:
                              'UAE Driving License Issue Date is invalid',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                ],
                multiple: false,
                constraints: null,
              },
            ],
          },
        ],
        nextButton: {
          label: 'Update',
          action: {
            method: 'PUT',
            url: Configs.BASE_URL + '/' + 'user/enquiry',
          },
          params: [],
        },
      },
      data: null,
    },
  },
  5: {
    jsonData: {
      metaData: {
        countryProductId: 5,
      },
      userForm: {
        key: '1',
        name: '<p>Smartest investment and life plans in UAE</p>',
        mobileTitle: 'Personal Details',
        headerText: 'Smartest investment and life plans in UAE',
        sections: [
          {
            key: 'section1',
            name: '',
            forms: [
              {
                rows: [
                  {
                    fields: [
                      {
                        fieldId: 'gender',
                        trackingId: 'gender',
                        fieldType: 'selection',
                        label: 'Gender',
                        info: 'Please select your Gender',
                        fetch: true,
                        fetchOptions: {
                          url: `${Configs.BASE_URL}/user/genders`,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        attributes: {
                          required: true,
                          notFormMember: false,
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Please select your gender.',
                          },
                        ],
                        constraints: null,
                        options: [
                          {
                            name: 'Male',
                            id: 1,
                            img: '',
                          },
                          {
                            name: 'Female',
                            id: 2,
                            img: '',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'name',
                        fieldType: 'input',
                        label: 'Your Name',
                        info: 'your name',
                        displayFormat: '',
                        attributes: {
                          keyboardType: 'default',
                          required: true,
                          disabled: false,
                          placeholder: 'Your Name',
                          width: '100%',
                          maxlength: 70,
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
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'smoker',
                        trackingId: 'smoker',
                        fieldType: 'selection',
                        label: 'Do You Smoke?',
                        info: 'Do You Smoke?',
                        attributes: {
                          placeholder: 'Do You Smoke?',
                          notFormMember: false,
                          required: true,
                          defaultError: 'required',
                        },
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url: `${Configs.BASE_URL}/user/smoker_meta`,
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'email',
                        fieldType: 'input',
                        label: 'Email',
                        info: 'Email',
                        displayFormat: '',
                        attributes: {
                          type: 'email',
                          required: true,
                          disabled: false,
                          placeholder: 'Email',
                          keyboardType: 'email-address',
                          width: '100%',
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
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'income',
                        fieldType: 'input',
                        label: 'Monthly Income(AED)',
                        info: 'Monthly income',
                        displayFormat: '',
                        attributes: {
                          keyboardType: 'numeric',
                          required: true,
                          disabled: false,
                          placeholder: 'Monthly Income',
                          minlength: 1,
                          maxlength: 12,
                          pattern: 'numeric',
                          width: '100%',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Monthly income is required',
                          },
                          {
                            type: 'regex',
                            pattern: '^[0-9]+$',
                            errorMessage: 'Monthly income is invalid',
                          },
                          {
                            type: 'range',
                            min: 1000,
                            max: 100000,
                            errorMessage:
                              'Monthly income should be between 1000 to 100,000',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'dateOfBirth',
                        fieldType: 'date',
                        label: 'Date of Birth (DD/MM/YYYY)',
                        info: 'Date of Birth (DD/MM/YYYY)',
                        displayFormat: '',
                        attributes: {
                          keyboardType: 'number-pad',
                          required: true,
                          disabled: false,
                          placeholder: 'DD/MM/YYYY',
                          type: 'text',
                          width: '100%',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Date of birth is required',
                          },
                          {
                            type: 'regex',
                            pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                            errorMessage: 'Date of birth is invalid',
                          },
                          {
                            type: 'date',
                            pattern: 'DD/MM/YYYY',
                            errorMessage: 'Date of birth is invalid',
                          },
                          {
                            type: 'range',
                            subType: 'age',
                            min: 18,
                            max: 76,
                            errorMessage: 'Age should be between 18 to 75',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'mobileNumber',
                        fieldType: 'mobile',
                        label: 'Mobile Number',
                        info: 'mobile number',
                        displayFormat: '',
                        fieldIcon:
                          'https://static.pbcdn.ae/pbuae/images/input-phone-field.svg',
                        attributes: {
                          type: 'text',
                          isCountryFixed: true,
                          countryCode: '+971',
                          required: true,
                          disabled: true,
                          placeholder: 'Mobile Number',
                          maxlength: 9,
                          pattern: 'numeric',
                          keyboardType: 'phone-pad',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Mobile number is required',
                          },
                          {
                            type: 'regex',
                            pattern: '(5){1}(0|2|4|5|6|8){1}[0-9]{7}$',
                            errorMessage: 'Mobile number is invalid',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'field1',
                        fieldType: 'compound',
                        fields: [
                          {
                            attributes: {
                              type: 'text',
                              required: false,
                              disabled: false,
                              placeholder: '',
                              pattern: 'altNumber',
                              width: '80%',
                            },
                            constraints: null,
                            displayFormat: '',
                            fetchOptions: {
                              url:
                                `${Configs.BASE_URL}` +
                                '/user/countries/calling_codes',
                              async: false,
                              idKey: 'id',
                              param: [],
                              valueKey: 'name',
                            },
                            fieldId: 'altMobileNumber',
                            fieldType: 'altMobile',
                            info: '',
                            label: 'Get updates on WhatsApp',
                            validations: [],
                          },
                          {
                            fieldId: 'isWhatsappEnabled',
                            fieldType: 'switchButton',
                            displayFormat: '',
                            attributes: {
                              required: false,
                              notFormMember: false,
                              width: '20%',
                            },
                            validations: [],
                            constraints: null,
                          },
                        ],
                      },
                    ],
                  },

                  {
                    fields: [
                      {
                        fieldId: 'maritalStatus',
                        trackingId: 'maritalStatus',
                        fieldType: 'dropdown',
                        label: 'Marital Status (optional)',
                        info: 'Marital Status',
                        attributes: {
                          placeholder: 'Select Marital Status',
                          notFormMember: false,
                          required: false,
                          defaultError: 'Marital status is not required',
                        },
                        isSearchable: true,
                        fetch: true,
                        validations: [],
                        constraints: null,
                        fetchOptions: {
                          url: `${Configs.BASE_URL}/user/marital_status`,
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'employmentType',
                        trackingId: 'employmentType',
                        fieldType: 'dropdown',
                        label: 'Employment Type (optional)',
                        info: 'Employment Type',
                        attributes: {
                          placeholder: 'Select Employment Type',
                          notFormMember: false,
                          required: false,
                          defaultError: 'Employment Type is not required',
                        },
                        isSearchable: true,
                        fetch: true,
                        validations: [],
                        constraints: null,
                        fetchOptions: {
                          url: `${Configs.BASE_URL}/user/employment_types`,
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'homeCountry',
                        trackingId: 'homeCountry',
                        fieldType: 'dropdown',
                        label: 'Nationality (optional)',
                        info: 'Nationality Status',
                        attributes: {
                          placeholder: 'Select Nationality',
                          notFormMember: false,
                          required: false,
                          defaultError: 'Nationality is not required',
                        },
                        isSearchable: true,
                        fetch: true,
                        validations: [],
                        constraints: null,
                        fetchOptions: {
                          url: `${Configs.BASE_URL}/user/nationalities`,
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'languageId',
                        trackingId: 'languageId',
                        fieldType: 'dropdown',
                        label: 'Language (optional)',
                        info: 'Language Id',
                        attributes: {
                          placeholder: 'Select Language Id',
                          notFormMember: false,
                          required: false,
                          defaultError: 'Language id is not required',
                        },
                        isSearchable: true,
                        fetch: true,
                        validations: [],
                        constraints: null,
                        fetchOptions: {
                          url: `${Configs.BASE_URL}/user/languages`,
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'professionType',
                        trackingId: 'professionType',
                        fieldType: 'dropdown',
                        label: 'Profession Type (optional)',
                        info: 'Profession Type',
                        attributes: {
                          placeholder: 'Profession Type (optional)',
                          notFormMember: false,
                          required: false,
                          defaultError: 'Profession Type is not required',
                        },
                        isSearchable: true,
                        fetch: true,
                        validations: [],
                        constraints: null,
                        fetchOptions: {
                          url: `${Configs.BASE_URL}/user/profession_types`,
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                      },
                    ],
                  },
                ],
                multiple: false,
                constraints: null,
              },
            ],
          },
        ],
        nextButton: {
          label: 'Save',
          action: {
            method: 'PUT',
            url: `${Configs.BASE_URL}/user/enquiry`,
            urlParams: [],
          },
          events: [],
        },
        showIndividualFields: false,
      },
    },
  },
  4: {
    jsonData: {
      metaData: {
        countryProductId: 5,
      },
      userForm: {
        key: '1',
        name: '<p>Smartest investment and life plans in UAE</p>',
        mobileTitle: 'Personal Details',
        headerText: 'Smartest investment and life plans in UAE',
        sections: [
          {
            key: 'section1',
            name: '',
            forms: [
              {
                rows: [
                  {
                    fields: [
                      {
                        fieldId: 'investmentFrequency',
                        trackingId: 'investmentFrequency',
                        fieldType: 'dropdown',
                        label: 'Investment Frequency',
                        info: 'Investment Frequency',
                        attributes: {
                          placeholder: 'Select Investment Frequency',
                          notFormMember: false,
                          required: false,
                          defaultError: 'Investment Frequency is not required',
                          width: '100%',
                        },
                        isSearchable: true,
                        fetch: false,
                        validations: [],
                        constraints: null,
                        fetchOptions: {
                          url: `${Configs.BASE_URL}/user/marital_status`,
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        values: [
                          {id: 1, name: 'Annually'},
                          {id: 12, name: 'Monthly'},
                          {id: 2, name: 'Half Yearly'},
                          {id: 4, name: 'Quaterly'},
                          {id: 20, name: 'One-time'},
                        ],
                      },
                    ],
                  },

                  {
                    fields: [
                      {
                        fieldId: 'investmentAmount',
                        fieldType: 'input',
                        label: 'Investment Amount (AED)',
                        info: 'Investment Amount',
                        displayFormat: '',
                        attributes: {
                          keyboardType: 'numeric',
                          required: true,
                          disabled: false,
                          placeholder: 'Investment Amount',
                          minlength: 1,
                          maxlength: 12,
                          pattern: 'numeric',
                          width: '100%',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Investment Amount is required',
                          },
                          {
                            type: 'regex',
                            pattern: '^[0-9]+$',
                            errorMessage: 'Investment Amount is invalid',
                          },
                          {
                            type: 'range',
                            min: 1000,
                            max: 100000,
                            errorMessage:
                              'Investment Amount should be between 1000 to 100,000',
                          },
                        ],
                        dependsOn: ['investmentFrequency'],
                        constraints: null,
                      },
                    ],
                  },

                  {
                    fields: [
                      {
                        fieldId: 'investmentTerm',
                        trackingId: 'investmentTerm',
                        fieldType: 'dropdown',
                        label: 'Invest For (years)',
                        info: 'Invest For (years)',
                        attributes: {
                          placeholder: 'Select Invest For (years)',
                          notFormMember: false,
                          required: false,
                          defaultError: 'Invest For (years) is not required',
                          width: '100%',
                        },
                        isSearchable: true,
                        fetch: false,
                        validations: [],
                        constraints: null,
                        fetchOptions: {
                          url: `${Configs.BASE_URL}/user/marital_status`,
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        values: [
                          {name: '6', id: 6},
                          {name: '7', id: 7},
                          {name: '8', id: 8},
                          {name: '9', id: 9},
                          {name: '10', id: 10},
                          {name: '11', id: 11},
                          {name: '12', id: 12},
                          {name: '13', id: 13},
                          {name: '14', id: 14},
                          {name: '15', id: 15},
                          {name: '16', id: 16},
                          {name: '17', id: 17},
                          {name: '18', id: 18},
                          {name: '19', id: 19},
                          {name: '20', id: 20},
                        ],
                      },
                    ],
                  },
                ],
                multiple: false,
                constraints: null,
              },
            ],
          },
        ],
        nextButton: {
          label: 'Done',
          action: {
            method: 'PUT',
            url: `${Configs.BASE_URL}/user/enquiry`,
            urlParams: [],
          },
          events: [],
        },
        showIndividualFields: false,
      },
    },
  },
  2: {
    jsonData: {
      metaData: {
        countryProductId: 2,
      },
      userForm: {
        key: '1',
        name: 'Personal Details',
        mobileTitle: 'Personal Details',
        sections: [
          {
            key: 'section1',
            name: '',
            forms: [
              {
                rows: [
                  {
                    fields: [
                      {
                        fieldId: 'name',
                        fieldType: 'input',
                        label: 'Your Name',
                        info: 'your name',
                        displayFormat: '',
                        attributes: {
                          keyboardType: 'default',
                          required: true,
                          disabled: false,
                          placeholder: 'Your Name',
                          width: '100%',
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
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'email',
                        fieldType: 'input',
                        label: 'Email',
                        info: 'Email',
                        displayFormat: '',
                        attributes: {
                          keyboardType: 'email-address',
                          type: 'email',
                          required: true,
                          disabled: false,
                          placeholder: 'Email',
                          width: '100%',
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
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'mobileNumber',
                        fieldType: 'mobile',
                        label: 'Mobile Number',
                        info: 'mobile number',
                        displayFormat: '',
                        attributes: {
                          type: 'text',
                          isCountryFixed: true,
                          countryCode: '+971',
                          required: true,
                          disabled: true,
                          placeholder: 'Mobile Number',
                          maxlength: 9,
                          pattern: 'numeric',
                          keyboardType: 'phone-pad',
                          width: '100%',
                        },
                        validations: null,
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'dateOfBirth',
                        fieldType: 'date',
                        label: 'Date of Birth (DD/MM/YYYY)(Optional)',
                        info: 'Date of Birth (DD/MM/YYYY)(Optional)',
                        displayFormat: '',
                        attributes: {
                          type: 'text',
                          required: false,
                          disabled: false,
                          placeholder: 'DD/MM/YYYY',
                          keyboardType: 'number-pad',
                          width: '100%',
                        },
                        validations: [
                          {
                            type: 'regex',
                            pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                            errorMessage: 'Date of birth is invalid',
                          },
                          {
                            type: 'date',
                            pattern: 'DD/MM/YYYY',
                            errorMessage: 'Date of birth is invalid',
                          },
                          {
                            type: 'range',
                            subType: 'age',
                            min: 18,
                            max: 99,
                            errorMessage: 'Age should be between 18 to 99',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'field1',
                        fieldType: 'compound',
                        fields: [
                          {
                            attributes: {
                              type: 'text',
                              required: true,
                              disabled: false,
                              placeholder: '',
                              pattern: 'altNumber',
                              width: '80%',
                            },
                            constraints: null,
                            displayFormat: '',
                            fetchOptions: {
                              url:
                                `${Configs.BASE_URL}` +
                                '/user/countries/calling_codes',
                              async: false,
                              idKey: 'id',
                              param: [],
                              valueKey: 'name',
                            },
                            fieldId: 'altMobileNumber',
                            fieldType: 'altMobile',
                            info: '',
                            label: 'Get updates on WhatsApp',
                            validations: [
                              {
                                type: 'required',
                                errorMessage:
                                  'WhatsApp mobile number is required',
                              },
                            ],
                          },
                          {
                            fieldId: 'isWhatsappEnabled',
                            fieldType: 'switchButton',
                            displayFormat: '',
                            attributes: {
                              required: false,
                              notFormMember: false,
                              width: '20%',
                            },
                            validations: [],
                            constraints: null,
                          },
                        ],
                      },
                    ],
                  },
                  // {
                  //   fields: [
                  //     {
                  //       fieldId: 'income',
                  //       fieldType: 'input',
                  //       label: 'Monthly Income',
                  //       info: 'Monthly income',
                  //       displayFormat: '',
                  //       attributes: {
                  //         required: true,
                  //         disabled: false,
                  //         placeholder: 'Monthly Income',
                  //         minlength: 1,
                  //         maxlength: 12,
                  //         pattern: 'numeric',
                  //         keyboardType: 'numeric',
                  //         width: '100%',
                  //       },
                  //       validations: [
                  //         {
                  //           type: 'required',
                  //           errorMessage: 'Monthly income is required',
                  //         },
                  //         {
                  //           type: 'regex',
                  //           pattern: '^[0-9]+$',
                  //           errorMessage: 'Monthly income is invalid',
                  //         },
                  //         {
                  //           type: 'range',
                  //           min: 100,
                  //           max: 999999,
                  //           errorMessage:
                  //             'Monthly income should be between AED 100 to AED 999,999',
                  //         },
                  //       ],
                  //       constraints: null,
                  //     },
                  //   ],
                  // },
                  // {
                  //   fields: [
                  //     {
                  //       fieldId: 'emiratesId',
                  //       fieldType: 'input',
                  //       label: 'Emirates ID Number',
                  //       content: null,
                  //       attributes: {
                  //         required: false,
                  //         disabled: false,
                  //         maxlength: 18,
                  //         pattern: 'emiratesId',
                  //         type: 'emiratesId',
                  //         img: 'https://cdn.policybazaar.ae/tooltip/emirates_id.png',
                  //       },
                  //       validations: [
                  //         {
                  //           type: 'regex',
                  //           pattern: '^784\\d{4}\\d{7}\\d{1}',
                  //           errorMessage: 'Emirates ID is invalid',
                  //         },
                  //         {
                  //           type: 'emiratesId',
                  //           errorMessage: 'Emirates ID is invalid',
                  //           subType: '',
                  //           minDate: '',
                  //         },
                  //         {
                  //           type: 'required',
                  //           errorMessage: 'Emirates ID is required',
                  //         },
                  //       ],
                  //       fieldDataType: 'number',
                  //       defaultValue: null,
                  //       fieldDataTypeId: 2,
                  //       constraints: null,
                  //     },
                  //   ],
                  // },
                  // {
                  //   fields: [
                  //     {
                  //       fieldId: 'designationIdDD',
                  //       fieldDataType: 'number',
                  //       fieldDataTypeId: 2,
                  //       fieldType: 'dropdown',
                  //       label: 'Select your Designation',
                  //       info: 'select designation',
                  //       attributes: {
                  //         placeholder: 'Select designation',
                  //         notFormMember: false,
                  //         required: false,
                  //         defaultError: 'Designation is required',
                  //         maxItems: 8,
                  //       },
                  //       isSearchable: true,
                  //       fetch: true,
                  //       fetchOptions: {
                  //         url: Configs.BASE_URL + '/' + 'user/designations',
                  //         param: null,
                  //         idKey: 'id',
                  //         valueKey: 'name',
                  //         async: false,
                  //       },
                  //       validations: [
                  //         {
                  //           type: 'required',
                  //           errorMessage: 'error',
                  //         },
                  //       ],
                  //       constraints: null,
                  //     },
                  //   ],
                  // },
                  // {
                  //   fields: [
                  //     {
                  //       fieldId: 'designationNameDD',
                  //       fieldType: 'input',
                  //       fieldDataType: 'string',
                  //       fieldDataTypeId: 1,
                  //       label: 'Please enter your Designation',
                  //       info: 'Please enter your Designation',
                  //       attributes: {
                  //         placeholder: 'Please enter your Designation',
                  //         notFormMember: false,
                  //         required: true,
                  //         defaultError: 'Designation is required',
                  //       },
                  //       isSearchable: true,
                  //       fetchOptions: null,
                  //       validations: [
                  //         {
                  //           type: 'required',
                  //           errorMessage: 'error',
                  //         },
                  //       ],
                  //       constraints: {
                  //         equations: [
                  //           {
                  //             equation: 'designationIdDD == 305',
                  //             keys: [
                  //               {
                  //                 type: 'number',
                  //                 key: 'designationIdDD',
                  //               },
                  //             ],
                  //             id: 'eq1',
                  //           },
                  //         ],
                  //         masterEquation: 'eq1',
                  //       },
                  //     },
                  //   ],
                  // },
                  // {
                  //   fields: [
                  //     {
                  //       fieldId: 'currentExperience',
                  //       fieldType: 'monthyear',
                  //       label:
                  //         'Since when have you been employed in the company?',
                  //       info: null,
                  //       content: null,
                  //       attributes: {
                  //         required: false,
                  //         notFormMember: false,
                  //         maxYear: '${CURRENT_YEAR}',
                  //         minYear: '1970',
                  //       },
                  //       validations: [
                  //         {
                  //           type: 'required',
                  //           errorMessage: 'Required',
                  //         },
                  //       ],
                  //       fieldDataType: 'dateString',
                  //       defaultValue: null,
                  //       fieldDataTypeId: 5,
                  //       constraints: null,
                  //     },
                  //   ],
                  // },
                  // {
                  //   fields: [
                  //     {
                  //       fieldId: 'companyEmail',
                  //       fieldType: 'input',
                  //       label: 'Official Email Address',
                  //       info: 'Official Email Address',
                  //       displayFormat: '',
                  //       attributes: {
                  //         keyboardType: 'email-address',
                  //         type: 'email',
                  //         required: false,
                  //         disabled: false,
                  //         placeholder: 'Email',
                  //       },
                  //       validations: [
                  //         {
                  //           type: 'required',
                  //           errorMessage: 'Official Email Address is required',
                  //         },
                  //         {
                  //           type: 'regex',
                  //           pattern:
                  //             '^(([^<>()[\\]\\.,;:\\s@"]+(\\.[^<>()[\\]\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
                  //           errorMessage: 'Official Email Address is invalid',
                  //         },
                  //         {
                  //           type: 'omitEmail',
                  //           errorMessage: 'Official Email Address is invalid',
                  //         },
                  //       ],
                  //       constraints: null,
                  //     },
                  //   ],
                  // },
                ],
                multiple: false,
                constraints: null,
              },
            ],
          },
        ],
        nextButton: {
          label: 'Update',
          action: {
            method: 'PUT',
            url: Configs.BASE_URL + '/' + 'user/enquiry',
          },
          params: [],
        },
      },
    },
  },
  //Health
  3: {
    jsonData: {
      metaData: {
        countryProductId: 3,
      },
      userForm: {
        key: '1',
        name: 'Personal Details',
        mobileTitle: 'Personal Details',
        sections: [
          {
            key: 'section1',
            name: '',
            forms: [
              {
                rows: [
                  {
                    fields: [
                      {
                        fieldId: 'name',
                        fieldType: 'input',
                        label: 'Your Name',
                        info: 'your name',
                        displayFormat: '',
                        attributes: {
                          keyboardType: 'default',
                          required: true,
                          disabled: false,
                          placeholder: 'Your Name',
                          width: '100%',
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
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'email',
                        fieldType: 'input',
                        label: 'Email',
                        info: 'Email',
                        displayFormat: '',
                        attributes: {
                          type: 'email',
                          required: true,
                          disabled: true,
                          placeholder: 'Email',
                          keyboardType: 'email-address',
                          width: '100%',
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
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'mobileNumber',
                        fieldType: 'input',
                        label: 'Mobile Number',
                        info: 'mobile number',
                        displayFormat: '',
                        attributes: {
                          type: 'text',
                          isCountryFixed: true,
                          countryCode: '+971',
                          required: true,
                          disabled: true,
                          placeholder: 'Mobile Number',
                          maxlength: 9,
                          pattern: 'numeric',
                          keyboardType: 'phone-pad',
                          width: '100%',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Mobile number is required',
                          },
                          {
                            type: 'regex',
                            pattern: '(5){1}(0|2|4|5|6|8){1}[0-9]{7}$',
                            errorMessage: 'Mobile number is invalid',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'field1',
                        fieldType: 'compound',
                        fields: [
                          {
                            attributes: {
                              type: 'text',
                              required: true,
                              disabled: false,
                              placeholder: '',
                              pattern: 'altNumber',
                              width: '80%',
                            },
                            constraints: null,
                            displayFormat: '',
                            fetchOptions: {
                              url:
                                `${Configs.BASE_URL}` +
                                '/user/countries/calling_codes',
                              async: false,
                              idKey: 'id',
                              param: [],
                              valueKey: 'name',
                            },
                            fieldId: 'altMobileNumber',
                            fieldType: 'altMobile',
                            info: '',
                            label: 'Get updates on WhatsApp',
                            validations: [
                              {
                                type: 'required',
                                errorMessage:
                                  'WhatsApp mobile number is required',
                              },
                            ],
                          },
                          {
                            fieldId: 'isWhatsappEnabled',
                            fieldType: 'switchButton',
                            displayFormat: '',
                            attributes: {
                              required: false,
                              notFormMember: false,
                              width: '20%',
                            },
                            validations: [],
                            constraints: null,
                          },
                        ],
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'income',
                        fieldType: 'dropdown',
                        label: 'Monthly Income',
                        info: 'Monthly income',
                        displayFormat: '',
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'user/salary',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        attributes: {
                          required: true,
                          disabled: false,
                          placeholder: 'Monthly Income',
                          minlength: 1,
                          maxlength: 12,
                          pattern: 'numeric',
                          keyboardType: 'numeric',
                          width: '100%',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Monthly income is required',
                          },
                          // {
                          //   type: 'regex',
                          //   pattern: '^[0-9]+$',
                          //   errorMessage: 'Monthly income is invalid',
                          // },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'homeCountry',
                        fieldType: 'dropdown',
                        label: 'Nationality (Self)',
                        info: 'select nationality',
                        attributes: {
                          placeholder: 'Select Nationality',
                          notFormMember: false,
                          required: false,
                          defaultError: 'Nationality is required',
                          width: '100%',
                        },
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'user/nationalities',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },

                  {
                    fields: [
                      {
                        fieldId: 'city',
                        fieldType: 'dropdown',
                        label: 'City (as per Visa)',
                        info: 'select City',
                        attributes: {
                          placeholder: 'Select City',
                          notFormMember: false,
                          required: true,
                          defaultError: 'City is required',
                          maxItems: 8,
                          width: '100%',
                        },
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'user/cities',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },

                  {
                    fields: [
                      {
                        fieldId: 'dateOfBirth',
                        fieldType: 'date',
                        label: 'Date of Birth (Self)',
                        attributes: {
                          required: true,
                          disabled: false,
                          isConstraint: true,
                          placeholder: 'Self Date of birth',
                          notFormMember: false,
                          defaultError: '',
                          width: '100%',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        constraints: {
                          equations: [
                            {
                              equation: 'healthSubCategory!=2',
                              keys: [
                                {
                                  type: 'string',
                                  key: 'healthSubCategory',
                                },
                              ],
                              id: 'eq1',
                            },
                          ],
                          masterEquation: 'eq1',
                        },
                        isSearchable: true,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'gender',
                        trackingId: 'gender',
                        fieldType: 'selection',
                        label: 'Gender (Self)',
                        attributes: {
                          required: true,
                          disabled: true,
                          isConstraint: true,
                          placeholder: 'Select Gender',
                          notFormMember: false,
                          defaultError: '',
                          width: '100%',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'user/genders',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        constraints: {
                          equations: [
                            {
                              equation: "`'gender'!='null'`",
                              keys: [
                                {
                                  type: 'string',
                                  key: 'gender',
                                },
                              ],
                              id: 'eq1',
                            },
                          ],
                          masterEquation: 'eq1',
                        },
                        isSearchable: true,
                      },
                    ],
                  },
                ],
                multiple: false,
                constraints: null,
              },
            ],
          },
        ],
        nextButton: {
          label: 'Update',
          action: {
            method: 'PUT',
            url: Configs.BASE_URL + '/' + 'user/enquiry',
          },
          params: [],
        },
      },
    },
  },
};
export let otherDetailJson = {
  1: {
    jsonData: {
      metaData: {
        countryProductId: 1,
        metaTags: [
          {
            tag: 'title',
            attributes: null,
            value: 'International Tele-consultation Policybazaar',
          },
          {
            tag: 'meta',
            attributes: [
              {
                key: 'name',
                value: 'keywords',
              },
              {
                key: 'content',
                value: '',
              },
            ],
          },
          {
            tag: 'meta',
            attributes: [
              {
                key: 'name',
                value: 'description',
              },
              {
                key: 'content',
                value: '',
              },
            ],
          },
          {
            tag: 'link',
            attributes: [
              {
                key: 'rel',
                value: 'canonical',
              },
              {
                key: 'href',
                value:
                  'https://www.policybazaar.ae/international-tele-consultation/',
              },
            ],
          },
        ],
      },
      userForm: {
        key: '3',
        name: '<p>Vehicle Details</p>',
        mobileTitle: 'Vehicle Details',
        sections: [
          {
            key: 'section1',
            name: '',
            forms: [
              {
                rows: [
                  {
                    fields: [
                      {
                        fieldId: 'field2',
                        fieldType: 'compound',
                        fields: [
                          {
                            fieldId: 'modelYear',
                            fieldType: 'dropdown',
                            label: 'Model Year',
                            info: 'Select Model Year',
                            attributes: {
                              required: true,
                              disabled: true,
                              readonly: true,
                              placeholder: 'Select Model Year',
                              notFormMember: false,
                              defaultError: 'Model Year is required',
                              width: '45%',
                            },
                            validations: [
                              {
                                type: 'required',
                                errorMessage: 'error',
                              },
                            ],
                            dependentFields: ['makeId', 'modelId', 'variantId'],
                            constraints: null,
                            isSearchable: true,
                            fetch: true,
                            fetchOptions: {
                              url: Configs.BASE_URL + '/' + 'user/model_years',
                              param: null,
                              idKey: 'id',
                              valueKey: 'name',
                              async: false,
                            },
                          },
                          {
                            fieldId: 'makeId',
                            fieldType: 'dropdown',
                            label: 'Car Make',
                            info: 'Select Make',
                            attributes: {
                              required: true,
                              placeholder: 'Select Make',
                              disabled: true,
                              readonly: true,
                              notFormMember: false,
                              defaultError: 'Make is required',
                              width: '45%',
                            },
                            validations: [
                              {
                                type: 'required',
                                errorMessage: 'error',
                              },
                            ],
                            dependsOn: ['modelYear'],
                            constraints: null,
                            isSearchable: true,
                            fetch: true,
                            fetchOptions: {
                              url:
                                Configs.BASE_URL +
                                '/' +
                                'user/carmakes/:modelYear',
                              param: ['modelYear'],
                              idKey: 'id',
                              valueKey: 'name',
                              async: false,
                            },
                          },
                        ],
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'registrationDate',
                        fieldType: 'date',
                        label: 'Registration Date',
                        info: 'Registration Date',
                        displayFormat: '',
                        attributes: {
                          type: 'text',
                          required: true,
                          disabled: false,
                          defaultError: 'RegDate is required',
                          placeholder: 'Registrtion Date',
                        },
                        defaultError: 'Registration Date is required',
                        constraints: null,
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'field1',
                        fieldType: 'compound',
                        fields: [
                          {
                            fieldId: 'modelId',
                            fieldType: 'dropdown',
                            label: 'Car Model',
                            info: 'Select Model',
                            attributes: {
                              required: true,
                              placeholder: 'Select Model',
                              disabled: true,
                              readonly: true,
                              notFormMember: false,
                              defaultError: 'Model is required',
                              width: '47%',
                            },
                            validations: [
                              {
                                type: 'required',
                                errorMessage: 'error',
                              },
                            ],
                            constraints: null,
                            isSearchable: true,
                            fetch: true,
                            dependsOn: ['modelYear', 'makeId'],
                            fetchOptions: {
                              url:
                                Configs.BASE_URL +
                                '/' +
                                'user/carmodels/:modelYear/:makeId',
                              param: ['modelYear', 'makeId'],
                              idKey: 'id',
                              valueKey: 'name',
                              async: false,
                            },
                          },
                          {
                            fieldId: 'variantId',
                            fieldType: 'dropdown',
                            label: 'Car Variant',
                            info: 'Select Variant',
                            attributes: {
                              required: true,
                              placeholder: 'Select Variant',
                              notFormMember: false,
                              defaultError: 'Variant is required',
                              width: '47%',
                            },
                            validations: [
                              {
                                type: 'required',
                                errorMessage: 'error',
                              },
                            ],
                            dependsOn: ['modelYear', 'makeId', 'modelId'],
                            constraints: null,
                            isSearchable: true,
                            fetch: true,
                            fetchOptions: {
                              url:
                                Configs.BASE_URL +
                                '/' +
                                'user/carvariants/:modelYear/:makeId/:modelId',
                              param: ['modelYear', 'makeId', 'modelId'],
                              idKey: 'id',
                              valueKey: 'name',
                              async: false,
                            },
                          },
                        ],
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'isClaimMade',
                        fieldType: 'dropdown',
                        dependentFields: ['proofType'],
                        dependsOn: ['uaeDrivingExperience'],
                        label: 'How many months without any Accident?',
                        info: 'Select months without any Accident',
                        attributes: {
                          required: true,
                          placeholder: 'Select months without any Accident',
                          notFormMember: false,
                          defaultError: 'Claim Made is required',
                          width: '100%',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Claim Made is required',
                          },
                        ],
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url:
                            Configs.BASE_URL +
                            '/' +
                            'user/last_claim_made' +
                            '/:uaeDrivingExperience',
                          param: ['uaeDrivingExperience'],
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        constraints: {
                          equations: [
                            {
                              equation:
                                '(isBrandNew!=1  || haveOtherVehicle==1)',
                              keys: [
                                {
                                  type: 'number',
                                  key: 'isBrandNew',
                                },
                                {
                                  type: 'number',
                                  key: 'haveOtherVehicle',
                                },
                              ],
                              id: 'eq1',
                            },
                          ],
                          masterEquation: 'eq1',
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'proofType',
                        fieldType: 'dropdown',
                        label:
                          'Do you have a No Claims Certificate from the insurer ?',
                        info: 'Select No Claims Certificate from the insurer',
                        attributes: {
                          placeholder:
                            'Select No Claims Certificate from the insurer',
                          notFormMember: false,
                          required: true,
                          defaultError: 'Proof type is required',
                          maxItems: 10,
                          width: '100%',
                        },
                        dependsOn: ['isClaimMade', 'uaeDrivingExperience'],
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url:
                            Configs.BASE_URL +
                            '/' +
                            'user/no_claim_certificate/:isClaimMade/:uaeDrivingExperience',
                          param: ['isClaimMade', 'uaeDrivingExperience'],
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Proof type is required',
                          },
                        ],
                        constraints: {
                          equations: [
                            {
                              equation:
                                '(isBrandNew!=1 || haveOtherVehicle==1) && isClaimMade!=1 && (uaeDrivingExperience /12 == 1 || uaeDrivingExperience / 12 > 1)',
                              keys: [
                                {
                                  type: 'number',
                                  key: 'isBrandNew',
                                },
                                {
                                  type: 'number',
                                  key: 'haveOtherVehicle',
                                },
                                {
                                  type: 'number',
                                  key: 'isClaimMade',
                                },
                                {
                                  type: 'number',
                                  key: 'uaeDrivingExperience',
                                },
                              ],
                              id: 'eq1',
                            },
                          ],
                          masterEquation: 'eq1',
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'chassisNumber',
                        fieldType: 'input',
                        label: 'Chassis Number (optinal)',
                        info: 'Chassis Number (optinal)',
                        attributes: {
                          placeholder: 'Chassis Number',
                          notFormMember: false,
                          required: false,
                          defaultError: 'Chassis Number Invalid',
                          width: '100%',
                          maxlength: 17,
                        },
                        isSearchable: true,
                        fetch: false,
                        constraints: null,
                        validations: [
                          {
                            type: 'regex',
                            pattern:
                              '^(?=.*[A-HJ-NPR-Za-hj-npr-z])(?=.*[0-9])[A-HJ-NPR-Za-hj-npr-z0-9]{12}[0-9]{5}$',
                            errorMessage: 'Please enter valid Chassis Number',
                          },
                        ],
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'carTypeId',
                        fieldType: 'dropdown',
                        label: 'Car Type',
                        info: 'Select car Type',
                        attributes: {
                          placeholder: 'Select car Type',
                          notFormMember: false,
                          required: true,
                          defaultError: 'car Type Is Required',
                          maxItems: 10,
                          width: '100%',
                        },
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'user/car_types',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'seatingCapacity',
                        fieldType: 'dropdown',
                        label: 'Seating capacity',
                        info: 'Seating capacity',
                        displayFormat: '',
                        attributes: {
                          type: 'number',
                          placeholder: 'Seating capacity',
                          notFormMember: false,
                          required: true,
                          defaultError: 'Seating capacity is required',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Seating capacity is required',
                          },
                        ],
                        constraints: null,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'user/seatingCapacity',
                          param: ['enquiryId'],
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'cylinderNumber',
                        fieldType: 'dropdown',
                        label: 'Cylinder Number',
                        info: 'Cylinder Number',
                        displayFormat: '',
                        attributes: {
                          type: 'number',
                          placeholder: 'Cylinder Number',
                          notFormMember: false,
                          required: true,
                          defaultError: 'Cylinder Number is required',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Cylinder Number is required',
                          },
                        ],
                        constraints: null,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'user/cylinderNumber',
                          param: ['enquiryId'],
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'previousInsurer',
                        fieldType: 'dropdown',
                        label: 'Previous Insurer',
                        info: 'Select Previous Insurer',
                        attributes: {
                          required: true,
                          placeholder: 'Select Previous Insurer',
                          notFormMember: false,
                          defaultError: 'Previous Insurer is required',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        constraints: {
                          equations: [
                            {
                              equation: '(isBrandNew!=1 && isSecondHand!=1)',
                              keys: [
                                {
                                  type: 'number',
                                  key: 'isBrandNew',
                                },
                                {
                                  type: 'number',
                                  key: 'isSecondHand',
                                },
                              ],
                              id: 'eq1',
                            },
                          ],
                          masterEquation: 'eq1',
                        },
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'car/insurers/',
                          param: [],
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'registrationCity',
                        fieldType: 'dropdown',
                        label: 'Where do you want to register your car?',
                        info: 'Select Registration City',
                        attributes: {
                          placeholder: 'Select Registration City',
                          notFormMember: false,
                          required: true,
                          defaultError: 'Registration city is required',
                          maxItems: 8,
                          width: '100%',
                        },
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'user/cities',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'isModified',
                        fieldType: 'dropdown',
                        label: "What is Your Vehicle's Specification?",
                        info: "Cars built for the GCC are made specially to withstand the hot and dusty environment. Only select 'No' if the car was imported privately or has been modified after sale. This can affect the number of quotes you get!",
                        attributes: {
                          required: true,
                          placeholder: 'Select Gcc Spec/Non-Gcc Spec/Modified',
                          notFormMember: false,
                          defaultError: 'Required',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: "Error Vehicle's Specification",
                          },
                        ],
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url:
                            Configs.BASE_URL + '/' + 'user/gcc_specs_options',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'isPreviousPolicyExpired',
                        fieldType: 'dropdown',
                        label: 'Has your Previous Policy Expired?',
                        info: 'Select yes/no',
                        attributes: {
                          required: true,
                          placeholder: 'Select yes/no',
                          notFormMember: false,
                          defaultError: 'Required',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'user/radio_options',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        constraints: {
                          equations: [
                            {
                              equation: 'isBrandNew!=1',
                              keys: [
                                {
                                  type: 'number',
                                  key: 'isBrandNew',
                                },
                              ],
                              id: 'eq1',
                            },
                          ],
                          masterEquation: 'eq1',
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'previousPolicyType',
                        fieldType: 'dropdown',
                        label: 'Previous policy type',
                        info: 'Select previous policy type',
                        attributes: {
                          placeholder: 'Select previous policy type',
                          notFormMember: false,
                          required: true,
                          defaultError: 'Previous policy type Is Required',
                          maxItems: 10,
                          width: '100%',
                        },
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'car/repair_types/0',
                          param: [],
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        constraints: {
                          equations: [
                            {
                              equation: 'isBrandNew!=1',
                              keys: [
                                {
                                  type: 'number',
                                  key: 'isBrandNew',
                                },
                              ],
                              id: 'eq1',
                            },
                          ],
                          masterEquation: 'eq1',
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'previousPolicyExpiryDate',
                        fieldType: 'date',
                        label:
                          'Previous Policy Expiry Date (DD/MM/YYYY)(optinal)',
                        info: 'Previous Policy Expiry Date (DD/MM/YYYY)(optinal)',
                        displayFormat: '',
                        attributes: {
                          type: 'text',
                          required: false,
                          disabled: false,
                          placeholder: 'DD/MM/YYYY',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage:
                              'Previous Policy Expiry Date is required',
                          },
                          {
                            type: 'regex',
                            pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                            errorMessage:
                              'Previous Policy Expiry Date is invalid',
                          },
                          {
                            type: 'date',
                            pattern: 'DD/MM/YYYY',
                            errorMessage:
                              'Previous Policy Expiry Date is invalid',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'newPolicyStartDate',
                        fieldType: 'date',
                        label:
                          'When do you want to register your car? (DD/MM/YYYY)',
                        info: 'When do you want to register your car?',
                        displayFormat: '',
                        attributes: {
                          type: 'text',
                          required: true,
                          disabled: false,
                          placeholder: 'DD/MM/YYYY',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage:
                              'Enter date less than 90 days from today',
                          },
                          {
                            type: 'regex',
                            pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                            errorMessage:
                              'Enter date less than 90 days from today',
                          },
                          {
                            type: 'date',
                            pattern: 'DD/MM/YYYY',
                            errorMessage:
                              'Enter date less than 90 days from today',
                          },
                          {
                            type: 'range',
                            subType: 'date',
                            min: 'CURRENT_DATE',
                            max: `${moment()
                              .add(90, 'days')
                              .format('DD/MM/YYYY')}`,
                            errorMessage:
                              'Enter date less than 90 days from today',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'drivingLicenseUrls',
                        fieldType: 'upload',
                        label: 'Driving License (Front & Back)(optional)',
                        info: null,
                        content: null,
                        attributes: {required: false, doctype: 3, docLimit: 2},
                        validations: null,
                        fieldDataType: 'array',
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'mulkiyaUrls',
                        fieldType: 'upload',
                        label: 'Mulkiya (Front & Back)(optional)',
                        info: null,
                        content: null,
                        attributes: {required: false, doctype: 4, docLimit: 2},
                        validations: null,
                        fieldDataType: 'array',
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'emiratesIdUrls',
                        fieldType: 'upload',
                        label: 'Emirates ID (Front & Back)(optional)',
                        info: null,
                        content: null,
                        attributes: {required: false, doctype: 2, docLimit: 2},
                        validations: null,
                        fieldDataType: 'array',
                        constraints: null,
                      },
                    ],
                  },
                ],
                multiple: false,
                constraints: null,
              },
            ],
          },
        ],
        nextButton: {
          label: 'Update',
          action: {
            method: 'PUT',
            url: Configs.BASE_URL + '/' + 'user/enquiry',
          },
          params: [],
        },
      },
      data: null,
    },
  },
  2: {
    jsonData: {
      metaData: {
        countryProductId: 2,
      },
      userForm: {
        key: '2',
        name: '<p>Trip Details</p>',
        mobileTitle: 'Trip Details',
        sections: [
          {
            key: 'section1',
            name: '',
            forms: [
              {
                rows: [
                  {
                    fields: [
                      {
                        fieldId: 'isAnnualTrip',
                        fieldType: 'dropdown',
                        label: 'Travelling multiple times in a year?',
                        info: 'Select yes/no',
                        attributes: {
                          required: true,
                          placeholder: 'Select yes/no',
                          notFormMember: false,
                          defaultError: 'Required',
                          width: '100%',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          url: Configs.BASE_URL + '/' + 'user/radio_options',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        constraints: {
                          equations: [
                            {
                              equation:
                                'fromCountry==undefined || fromCountry == 53',
                              keys: [
                                {
                                  type: 'number',
                                  key: 'fromCountry',
                                },
                              ],
                              id: 'eq1',
                            },
                          ],
                          masterEquation: 'eq1',
                        },
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'travelStartDate',
                        dependentFields: ['travelEndDate'],
                        fieldType: 'date',
                        label: 'Trip Start Date (DD/MM/YYYY)',
                        info: 'Trip Start Date',
                        displayFormat: '',
                        attributes: {
                          type: 'text',
                          required: true,
                          disabled: false,
                          placeholder: 'DD/MM/YYYY',
                          keyboardType: 'number-pad',
                          width: '100%',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Trip Start Date is required',
                          },
                          {
                            type: 'regex',
                            pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                            errorMessage: 'Trip Start Date is invalid',
                          },
                          {
                            type: 'date',
                            pattern: 'DD/MM/YYYY',
                            errorMessage: 'Trip Start Date is invalid',
                          },
                          {
                            type: 'range',
                            subType: 'date',
                            min: `${moment(new Date()).format('DD/MM/YYYY')}`,
                            max: `${moment()
                              .add(180, 'days')
                              .format('DD/MM/YYYY')}`,
                            errorMessage: 'Trip Start Date is Invalid',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'travelEndDate',
                        dependsOn: ['travelStartDate'],
                        fieldType: 'date',
                        label: 'Trip End Date (DD/MM/YYYY)',
                        info: 'Trip End Date',
                        attributes: {
                          placeholder: 'DD/MM/YYYY',
                          required: true,
                          width: '48%',
                          type: 'text',
                          disabled: false,
                          keyboardType: 'number-pad',
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'Trip End Date is required',
                          },
                          {
                            type: 'regex',
                            pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                            errorMessage: 'Trip End Date is invalid',
                          },
                          {
                            type: 'date',
                            pattern: 'DD/MM/YYYY',
                            errorMessage: 'Trip End Date is invalid',
                          },
                        ],
                        constraints: {
                          equations: [
                            {
                              equation: "'isAnnualTrip' != 1 ",
                              keys: [
                                {
                                  type: 'number',
                                  key: 'isAnnualTrip',
                                },
                              ],
                              id: 'eq1',
                            },
                            {
                              equation:
                                'fromCountry!=undefined && fromCountry != 53',
                              keys: [
                                {
                                  type: 'number',
                                  key: 'fromCountry',
                                },
                              ],
                              id: 'eq2',
                            },
                          ],
                          masterEquation: 'eq1 || eq2',
                        },
                        displayFormat: '',
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'fromCountry',
                        fieldType: 'dropdown',
                        label: 'Select Country Of Origin',
                        info: 'Select Country Of Origin',
                        attributes: {
                          placeholder: 'Select Country Of Origin',
                          notFormMember: false,
                          required: true,
                          defaultError: 'Country Of Origin is required',
                        },
                        dependentFields: ['destinationCountries'],
                        isSearchable: true,
                        fetch: true,
                        fetchOptions: {
                          isKeyValueAreInUse: true,
                          url: Configs.BASE_URL + '/' + 'user/countries',
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        constraints: null,
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        fieldId: 'destinationCountries',
                        fieldType: 'customDropdown',
                        label: 'Travelling To',
                        optionsTitle: 'Most popular country from UAE',
                        info: '',
                        showCompactOptions: true,
                        attributes: {
                          required: true,
                          placeholder: 'Select Destination Country(s)',
                          notFormMember: false,
                          defaultError: 'Destination Country(s) is required',
                        },
                        nextButton: {
                          title: 'Next',
                          action: null,
                        },
                        validations: [
                          {
                            type: 'required',
                            errorMessage: 'error',
                          },
                        ],
                        dependsOn: ['fromCountry'],
                        isSearchable: true,
                        fetch: true,
                        constraints: {
                          equations: [
                            {
                              equation: "'fromCountry' == 1",
                              id: 'eq1',
                              keys: [
                                {
                                  type: 'number',
                                  key: 'fromCountry',
                                },
                              ],
                            },
                          ],
                          masterEquation: 'eq1',
                        },
                        fetchOptions: {
                          url:
                            Configs.BASE_URL +
                            '/' +
                            'user/countries/:fromCountry',
                          isKeyValueAreInUse: true,
                          param: null,
                          idKey: 'id',
                          valueKey: 'name',
                          async: false,
                        },
                      },
                    ],
                  },
                ],
                multiple: false,
                constraints: null,
              },
            ],
          },
        ],
        nextButton: {
          label: 'Update',
          action: {
            method: 'PUT',
            url: Configs.BASE_URL + '/' + 'user/enquiry',
          },
          params: [],
        },
      },
    },
  },
  // 3: {
  //   jsonData: {
  //     metaData: {
  //       countryProductId: 3,
  //     },
  //     userForm: {
  //       key: '2',
  //       name: '<p>Other Details</p>',
  //       mobileTitle: 'Member Details',
  //       sections: [
  //         {
  //           key: 'section2',
  //           name: '',
  //           forms: [
  //             {
  //               rows: [
  //                 {
  //                   fields: [
  //                     {
  //                       fieldId: 'fatherDateOfBirth',
  //                       fieldType: 'date',
  //                       label: 'Father',
  //                       attributes: {
  //                         required: true,
  //                         disabled: false,
  //                         placeholder: 'Father Date of birth',
  //                         notFormMember: false,
  //                         defaultError: '',
  //                         width: '100%',
  //                       },
  //                       validations: [
  //                         {
  //                           type: 'required',
  //                           errorMessage: 'error',
  //                         },
  //                       ],
  //                       constraints: {
  //                         equations: [
  //                           {
  //                             equation: "`'fatherDateOfBirth'!='null'`",
  //                             keys: [
  //                               {
  //                                 type: 'string',
  //                                 key: 'fatherDateOfBirth',
  //                               },
  //                             ],
  //                             id: 'eq1',
  //                           },
  //                         ],
  //                         masterEquation: 'eq1',
  //                       },
  //                       isSearchable: true,
  //                     },
  //                     {
  //                       fieldId: 'motherDateOfBirth',
  //                       fieldType: 'date',
  //                       label: 'Mother',
  //                       attributes: {
  //                         required: true,
  //                         disabled: false,
  //                         placeholder: 'Mother Date of birth',
  //                         notFormMember: false,
  //                         defaultError: '',
  //                         width: '100%',
  //                       },
  //                       validations: [
  //                         {
  //                           type: 'required',
  //                           errorMessage: 'error',
  //                         },
  //                       ],
  //                       constraints: {
  //                         equations: [
  //                           {
  //                             equation: "`'motherDateOfBirth'!='null'`",
  //                             keys: [
  //                               {
  //                                 type: 'string',
  //                                 key: 'motherDateOfBirth',
  //                               },
  //                             ],
  //                             id: 'eq1',
  //                           },
  //                         ],
  //                         masterEquation: 'eq1',
  //                       },
  //                       isSearchable: true,
  //                     },
  //                   ],
  //                 },
  //               ],
  //               multiple: false,
  //               constraints: null,
  //             },
  //           ],
  //         },
  //       ],
  //       // close: {
  //       //   label: 'Close',
  //       // }
  //       nextButton: {
  //         label: 'Update',
  //         action: {
  //           method: 'PUT',
  //           url: Configs.BASE_URL + '/' + 'user/enquiry',
  //         },
  //         params: [],
  //       },
  //     },
  //     data: null,
  //   },
  // },
};
