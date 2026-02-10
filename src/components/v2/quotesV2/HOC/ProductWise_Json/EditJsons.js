import Configs from '../../../../../api/Configs';

const base_url = `${Configs.BASE_URL}/`;
export let PersonalDetail = {
  3: {
    forms: [
      {
        fieldsType: 'compound',
        fields: [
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
            validations: [],
            constraints: null,
            fetch: false,
            fetchOptions: null,
            dependentFields: null,
          },
        ],
      },
      {
        fields: [
          {
            fieldId: 'homeCountry',
            fieldType: 'dropdown',
            label: 'Nationality',
            info: 'Select Nationality',
            // question: "Nationality",
            value: '',
            error: null,
            attributes: {
              placeholder: 'Select Nationality',
              notFormMember: false,
              required: true,
              defaultError: 'Nationality is required',
              width: '100%',
              isFieldVisible: true,
              dynamicName: 'single--block',
            },
            fetch: true,
            fetchOptions: {
              url: base_url + 'user/nationalities',
              method: 'GET',
              params: null,
            },
            validations: [
              {
                type: 'required',
                errorMessage: 'Nationality is required',
              },
            ],
            constraints: null,
            dependentFields: null,
          },
          {
            fieldId: 'city',
            fieldType: 'dropdown',
            label: 'City (as per Visa)',
            info: 'Select City',
            // question: "City",
            value: '',
            error: null,
            attributes: {
              placeholder: 'Select City',
              notFormMember: false,
              required: true,
              defaultError: 'City is required',
              maxItems: 8,
              isFieldVisible: true,
              dynamicName: 'single--block',
            },
            fetch: true,
            fetchOptions: {
              url: base_url + 'user/cities',
              method: 'GET',
              params: null,
            },
            validations: [
              {
                type: 'required',
                errorMessage: 'City is required',
              },
            ],
            constraints: null,
            dependentFields: [],
          },
          {
            fieldId: 'income',
            fieldType: 'dropdown',
            label: 'Monthly Income (Self/ Sponsor)',
            info: 'Monthly Income (Self/ Sponsor)',
            // question: "Monthly income",
            displayFormat: '',
            isSearchable: true,
            fetch: true,
            fetchOptions: {
              url: base_url + 'user/salary',
              params: null,
              method: 'GET',
            },
            attributes: {
              required: true,
              disabled: false,
              placeholder: 'Monthly Income (Self/ Sponsor)',
              minlength: 1,
              maxlength: 12,
              pattern: 'numeric',
              keyboardType: 'numeric',
              width: '100%',
              isFieldVisible: true,
              dynamicName: 'single--block',
            },
            validations: [
              {
                type: 'required',
                errorMessage: 'Monthly income is required',
              },
            ],
            // constraints: null,
            constraints: {
              equations: [
                {
                  equation: 'healthCategory!= 3',
                  keys: [
                    {
                      type: 'string',
                      key: 'healthCategory',
                    },
                  ],
                  id: 'eq1',
                },
              ],
              masterEquation: 'eq1',
            },
          },
          {
            fieldId: 'dateOfBirth',
            fieldType: 'date',
            label: 'Date of Birth',
            info: '',
            displayFormat: '',
            attributes: {
              type: 'text',
              required: true,
              disabled: false,
              placeholder: 'DD/MM/YYYY',
              keyboardType: 'number-pad',
              isFieldVisible: true,
              width: '100%',
              dynamicName: 'single--block p-relative',
              calendarName: 'member--dt-wp',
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
            constraints: {
              equations: [
                {
                  equation: 'healthCategory==2',
                  keys: [
                    {
                      type: 'string',
                      key: 'healthCategory',
                    },
                  ],
                  id: 'eq1',
                },
              ],
              masterEquation: 'eq1',
            },
          },
          {
            fieldId: 'isIllnessMedicalCondition',
            fieldType: 'dropdown',
            label: 'Existing Medical Condition',
            info: '',
            // question: "Existing Medical Condition",
            value: '',
            error: null,
            attributes: {
              placeholder: 'Select Existing Medical Condition',
              notFormMember: false,
              required: true,
              defaultError: 'Existing Medical Conditionionality is required',
              isFieldVisible: true,
              dynamicName: 'single--block',
            },
            fetch: true,
            fetchOptions: {
              url: base_url + 'user/radio_options',
              method: 'GET',
              params: null,
            },
            validations: [
              {
                type: 'required',
                errorMessage: 'Existing Medical Condition is required',
              },
            ],
            constraints: null,
            dependentFields: null,
          },
          {
            fieldId: 'gender',
            fieldType: 'dropdown',
            label: 'Gender',
            info: '',
            value: '',
            error: null,
            attributes: {
              placeholder: 'Select Gender',
              notFormMember: false,
              required: false,
              defaultError: 'Gender is required',
              isFieldVisible: true,
              dynamicName: 'single--block',
            },
            fetch: true,
            fetchOptions: {
              url: base_url + 'user/genders',
              method: 'GET',
              params: null,
            },
            validations: [
              {
                type: 'required',
                errorMessage: 'Gender is required',
              },
            ],
            constraints: {
              equations: [
                {
                  equation: 'healthCategory==2',
                  keys: [
                    {
                      type: 'string',
                      key: 'healthCategory',
                    },
                  ],
                  id: 'eq1',
                },
              ],
              masterEquation: 'eq1',
            },
            dependentFields: null,
          },
          {
            fieldId: 'maritalStatus',
            trackingId: 'maritalStatus',
            fieldType: 'dropdown',
            label: 'Marital Status',
            info: 'Select Marital Status',
            // question: "Marital Status",
            value: '',
            error: null,
            attributes: {
              placeholder: 'Select Marital Status',
              notFormMember: false,
              required: true,
              defaultError: 'Marital Status is required',
              width: '100%',
              isFieldVisible: true,
              dynamicName: 'single--block',
            },
            fetch: true,
            fetchOptions: {
              url: base_url + 'user/marital_status',
              method: 'GET',
              params: null,
            },
            validations: [
              {
                type: 'required',
                errorMessage: 'Marital Status is required',
              },
            ],
            constraints: {
              equations: [
                {
                  equation:
                    'healthCategory==4||(healthCategory==1&&(healthSubCategory==1||healthSubCategory==3))',
                  keys: [
                    {
                      type: 'number',
                      key: 'healthCategory',
                    },
                    {
                      type: 'number',
                      key: 'healthSubCategory',
                    },
                  ],
                  id: 'eq1',
                },
              ],
              masterEquation: 'eq1',
            },
            dependentFields: null,
          },
          {
            fieldId: 'isExistingHealthPolicy',
            fieldType: 'dropdown',
            label: 'Do you have any existing health insurance in the UAE?',
            info: '',
            value: '',
            error: null,
            attributes: {
              placeholder: 'Select existing health insurance policy',
              notFormMember: false,
              required: true,
              defaultError: 'Existing health insurance policy is required',
              isFieldVisible: true,
              dynamicName: 'single--block',
            },
            fetch: true,
            fetchOptions: {
              url: base_url + 'user/existing_policy',
              method: 'GET',
              params: null,
            },
            validations: [
              {
                type: 'required',
                errorMessage: 'Existing health insurance policy is required',
              },
            ],
            constraints: null,
            dependentFields: ['previousInsurer'],
          },
          {
            fieldId: "isFemalePregnant",
            fieldType: "dropdown",
            label: "Is any member of the family currently pregnant ?",
            info: "",
            value: "",
            error: null,
            fieldDataTypeId: 2,
            attributes: {
              placeholder: "Select type",
              notFormMember: false,
              required: true,
              defaultError: "Sponsor ",
              isFieldVisible: true,
              dynamicName:"single--block"
            },
            fetch: true,
            fetchOptions: {
              url: base_url + "user/radio_options",
              method: "GET",
              params: null,
            },
            validations: [
              {
                type: "required",
                errorMessage: "Pregnant status is required",
              },
            ],
            "constraints": {
              "equations": [
                  {
                      "equation": "selfGender == 2 && selfMaritalStatus == 2 && dayjs().diff(dayjs('selfDateOfBirth', 'DD/MM/YYYY'),'year') >= 18",
                      "keys": [
                          {
                              "type": "string",
                              "key": "selfGender"
                          },
                          {
                              "type": "number",
                              "key": "selfMaritalStatus"
                          },
                          {
                              "type": "string",
                              "key": "selfDateOfBirth"
                          },
                          {
                              "type": "",
                              "key": "dayjs",
                              "wildCard": "dayjs"
                          }
                      ],
                      "id": "eq1"
                  },
                  {
                      "equation": "spouseGender == 2 && spouseMaritalStatus == 2 && dayjs().diff(dayjs('spouseDateOfBirth', 'DD/MM/YYYY'),'year') >= 18",
                      "keys": [
                          {
                              "type": "string",
                              "key": "spouseGender"
                          },
                          {
                              "type": "number",
                              "key": "spouseMaritalStatus"
                          },
                          {
                              "type": "string",
                              "key": "spouseDateOfBirth"
                          },
                          {
                              "type": "",
                              "key": "dayjs",
                              "wildCard": "dayjs"
                          }
                      ],
                      "id": "eq2"
                  },
                  {
                    "equation": "selfIsPregnant == 1 || spouseIsPregnant == 1",
                    "keys": [
                      {
                        "type": "number",
                        "key": "selfIsPregnant"
                      },  
                      {
                        "type": "number",
                        "key": "spouseIsPregnant"
                      }
                    ],
                    "id": "eq3"
                  }
              ],
              "masterEquation": "(eq1 || eq2 || eq3)"
          },
          dependentFields: ['selfGender', 'spouseGender', 'selfMaritalStatus', 'spouseMaritalStatus', 'selfDateOfBirth', 'spouseDateOfBirth'],
        },
          {
            fieldId: 'previousInsurer',
            fieldType: 'dropdown',
            label: 'Previous Insurer',
            info: '',
            value: '',
            error: null,
            attributes: {
              placeholder: 'Select Previous Insurer',
              notFormMember: false,
              required: false,
              defaultError: 'Previous Insurer is required',
              isFieldVisible: true,
              dynamicName: 'single--block',
              resetCache: true,
            },
            fetch: true,
            fetchOptions: {
              url: base_url + 'health/allInsurers',
              method: 'GET',
              params: null,
            },
            validations: [
              {
                type: 'required',
                errorMessage: 'Previous Insurer is required',
              },
            ],
            constraints: {
              equations: [
                {
                  equation:
                    'isExistingHealthPolicy==1||isExistingHealthPolicy==2||isExistingHealthPolicy==3',
                  keys: [
                    {
                      type: 'number',
                      key: 'isExistingHealthPolicy',
                    },
                  ],
                  id: 'eq1',
                },
              ],
              masterEquation: 'eq1',
            },
            dependentFields: null,
            dependencies: [
              {
                id: 'isExistingHealthPolicy',
                value: null,
              },
            ],
          },
        ],
      },
    ],
    next: {
      label: 'Update',
    },
  },
};

export let HealthFamilyDetails = {
  3: {
    forms: [
      {
        fields: [
          {
            fieldId: 'selfCheckbox',
            fieldType: 'compoundCheckbox',
            label: 'Self',
            info: '',
            question: '',
            displayFormat: '',
            fetchOptions: null,
            attributes: {
              required: true,
              disabled: false,
              placeholder: 'Self',
              width: '100%',
              isFieldVisible: true,
              isHeadingAvailable: true,
            },
            isCompoundCheckboxSelected: false, //default Value, but might set to true if value exists in enquiry
            compoundCounter: 1,
            childFields: [
              {
                fieldId: '',
                label: 'Self',
                attributes: {},
                fields: [
                  {
                    fieldId: 'selfGender',
                    fieldType: 'dropdown',
                    attributes: {
                      placeholder: 'Gender'
                    },
                    fetch: true,
                    fetchOptions: {
                      url: base_url + 'user/genders',
                      method: 'GET',
                      params: null,
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Gender is required',
                      },
                    ],
                    dependentFields: ['spouseGender'],
                  },
                  {
                    fieldId: 'selfDateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 18 to 99',
                        max: 99,
                        min: 18,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
            ],
            constraints: null,
          },
          {
            fieldId: 'spouseCheckbox',
            fieldType: 'compoundCheckbox',
            label: 'Spouse',
            info: '',
            question: '',
            displayFormat: '',
            fetchOptions: null,
            attributes: {
              required: true,
              disabled: false,
              placeholder: 'Spouse',
              width: '100%',
              isFieldVisible: true,
              isHeadingAvailable: false,
            },
            isCompoundCheckboxSelected: false, //default Value, but might set to true if value exists in enquiry
            compoundCounter: 1,
            childFields: [
              {
                fieldId: '',
                label: 'Spouse',
                attributes: {},
                fields: [
                  {
                    fieldId: 'spouseGender',
                    fieldType: 'dropdown',
                    attributes: {},
                    fetch: true,
                    dependencies: [
                      {
                        id: 'selfGender',
                        value: null,
                      },
                    ],
                    fetchOptions: {
                      url: base_url + 'user/genders',
                      method: 'GET',
                      params: null,
                      queryParams: [
                        {
                          id: 'selfGender',
                          value: null,
                        },
                      ],
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Gender is required',
                      },
                    ],
                  },
                  {
                    fieldId: 'spouseDateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 18 to 99',
                        max: 99,
                        min: 18,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
            ],
            constraints: {
              equations: [
                {
                  equation: 'healthCategory!=4',
                  keys: [
                    {
                      type: 'string',
                      key: 'healthCategory',
                    },
                  ],
                  id: 'eq1',
                },
              ],
              masterEquation: 'eq1',
            },
          },
          {
            fieldId: 'sonCheckbox',
            fieldType: 'compoundCheckbox',
            label: 'Son',
            info: '',
            question: '',
            displayFormat: '',
            fetchOptions: null,
            attributes: {
              required: true,
              disabled: false,
              placeholder: 'Son',
              width: '100%',
              isFieldVisible: true,
            },
            isCompoundCheckboxSelected: false, //default Value, but might set to true if value exists in enquiry
            compoundCounter: 1,
            childFields: [
              {
                fieldId: 'son1',
                label: 'Son 1',
                attributes: {},
                fields: [
                  {
                    fieldId: 'son1DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'son2',
                label: 'Son 2',
                attributes: {},
                fields: [
                  {
                    fieldId: 'son2DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'son3',
                label: 'Son 3',
                attributes: {},
                fields: [
                  {
                    fieldId: 'son3DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'son4',
                label: 'Son 4',
                attributes: {},
                fields: [
                  {
                    fieldId: 'son4DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'son5',
                attributes: {},
                label: 'Son 5',
                fields: [
                  {
                    fieldId: 'son5DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'son6',
                label: 'Son 6',
                attributes: {},
                fields: [
                  {
                    fieldId: 'son6DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'son7',
                label: 'Son 7',
                attributes: {},
                fields: [
                  {
                    fieldId: 'son7DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'son8',
                label: 'Son 8',
                attributes: {},
                fields: [
                  {
                    fieldId: 'son8DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'son9',
                label: 'Son 9',
                attributes: {},
                fields: [
                  {
                    fieldId: 'son10DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'son10',
                label: 'Son 10',
                attributes: {},
                fields: [
                  {
                    fieldId: 'son10DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'son11',
                label: 'Son 11',
                attributes: {},
                fields: [
                  {
                    fieldId: 'son11DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
            ],
            constraints: {
              equations: [
                {
                  equation: 'healthCategory!=4',
                  keys: [
                    {
                      type: 'string',
                      key: 'healthCategory',
                    },
                  ],
                  id: 'eq1',
                },
              ],
              masterEquation: 'eq1',
            },
          },
          {
            fieldId: 'daughterCheckbox',
            fieldType: 'compoundCheckbox',
            label: 'Daughter',
            info: '',
            question: '',
            displayFormat: '',
            fetchOptions: null,
            attributes: {
              required: true,
              disabled: false,
              placeholder: 'Son',
              width: '100%',
              isFieldVisible: true,
            },
            isCompoundCheckboxSelected: false, //default Value, but might set to true if value exists in enquiry
            compoundCounter: 1,
            childFields: [
              {
                fieldId: 'daughter1',
                label: 'Daughter 1',
                attributes: {},
                fields: [
                  {
                    fieldId: 'daughter1DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'daughter2',
                label: 'Daughter 2',
                attributes: {},
                fields: [
                  {
                    fieldId: 'daughter2DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'daughter3',
                label: 'Daughter 3',
                attributes: {},
                fields: [
                  {
                    fieldId: 'daughter3DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'daughter4',
                label: 'Daughter 4',
                attributes: {},
                fields: [
                  {
                    fieldId: 'daughter4DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'daughter5',
                label: 'Daughter 5',
                attributes: {},
                fields: [
                  {
                    fieldId: 'daughter5DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'daughter6',
                label: 'Daughter 6',
                attributes: {},
                fields: [
                  {
                    fieldId: 'daughter6DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'daughter7',
                label: 'Daughter 7',
                attributes: {},
                fields: [
                  {
                    fieldId: 'daughter7DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'daughter8',
                label: 'Daughter 8',
                attributes: {},
                fields: [
                  {
                    fieldId: 'daughter8DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'daughter9',
                label: 'Daughter 9',
                attributes: {},
                fields: [
                  {
                    fieldId: 'daughter9DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'daughter10',
                label: 'Daughter 10',
                attributes: {},
                fields: [
                  {
                    fieldId: 'daughter10DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'daughter11',
                label: 'Daughter 11',
                attributes: {},
                fields: [
                  {
                    fieldId: 'daughter11DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 1 to 30',
                        max: 30,
                        min: 0,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
            ],
            constraints: {
              equations: [
                {
                  equation: 'healthCategory!=4',
                  keys: [
                    {
                      type: 'string',
                      key: 'healthCategory',
                    },
                  ],
                  id: 'eq1',
                },
              ],
              masterEquation: 'eq1',
            },
          },
          {
            fieldId: 'fatherCheckbox',
            fieldType: 'compoundCheckbox',
            label: 'Father',
            info: '',
            question: '',
            displayFormat: '',
            fetchOptions: null,
            attributes: {
              required: true,
              disabled: false,
              placeholder: 'Father',
              width: '100%',
              isFieldVisible: true,
            },
            isCompoundCheckboxSelected: false, //default Value, but might set to true if value exists in enquiry
            compoundCounter: 1,
            childFields: [
              {
                fieldId: '',
                label: 'Father',
                attributes: {},
                fields: [
                  {
                    fieldId: 'fatherDateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 18 to 99',
                        max: 99,
                        min: 18,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
            ],
            constraints: {
              equations: [
                {
                  equation: 'healthCategory!=4',
                  keys: [
                    {
                      type: 'string',
                      key: 'healthCategory',
                    },
                  ],
                  id: 'eq1',
                },
              ],
              masterEquation: 'eq1',
            },
          },
          {
            fieldId: 'motherCheckbox',
            fieldType: 'compoundCheckbox',
            label: 'Mother',
            info: '',
            question: '',
            displayFormat: '',
            fetchOptions: null,
            attributes: {
              required: true,
              disabled: false,
              placeholder: 'Mother',
              width: '100%',
              isFieldVisible: true,
            },
            isCompoundCheckboxSelected: false, //default Value, but might set to true if value exists in enquiry
            compoundCounter: 1,
            childFields: [
              {
                fieldId: '',
                label: 'Mother',
                attributes: {},
                fields: [
                  {
                    fieldId: 'motherDateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'sp--calendar-member',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 18 to 99',
                        max: 99,
                        min: 18,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
            ],
            constraints: {
              equations: [
                {
                  equation: 'healthCategory!=4',
                  keys: [
                    {
                      type: 'string',
                      key: 'healthCategory',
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
    ],
    next: {
      label: 'Update',
    },
  },
};

export let HealthMemberDetails = {
  3: {
    forms: [
      {
        fields: [
          {
            fieldId: 'memberCheckbox',
            fieldType: 'compoundCheckbox',
            label: 'Member',
            info: '',
            question: '',
            displayFormat: '',
            fetchOptions: null,
            attributes: {
              required: true,
              disabled: false,
              placeholder: 'Member',
              width: '100%',
              isFieldVisible: true,
              isHeadingAvailable: true,
            },
            isCompoundCheckboxSelected: false, //default Value, but might set to true if value exists in enquiry,
            compoundCounter: 1,
            childFields: [
              {
                fieldId: 'member1',
                label: 'Member 1',
                attributes: {},
                fields: [
                  {
                    fieldId: 'member1Gender',
                    fieldType: 'dropdown',
                    // label: "Gender",
                    attributes: {},
                    fetch: true,
                    fetchOptions: {
                      url: base_url + 'user/genders',
                      method: 'GET',
                      params: null,
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Gender is required',
                      },
                    ],
                  },
                  {
                    fieldId: 'member1DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'calendar--member-bod',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 18 to 99',
                        max: 99,
                        min: 18,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'member2',
                label: 'Member 2',
                attributes: {},
                fields: [
                  {
                    fieldId: 'member2Gender',
                    fieldType: 'dropdown',
                    // label: "Gender",
                    attributes: {},
                    fetch: true,
                    fetchOptions: {
                      url: base_url + 'user/genders',
                      method: 'GET',
                      params: null,
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Gender is required',
                      },
                    ],
                  },
                  {
                    fieldId: 'member2DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'calendar--member-bod',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 18 to 99',
                        max: 99,
                        min: 18,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'member3',
                label: 'Member 3',
                attributes: {},
                fields: [
                  {
                    fieldId: 'member3Gender',
                    fieldType: 'dropdown',
                    // label: "Gender",
                    attributes: {},
                    fetch: true,
                    fetchOptions: {
                      url: base_url + 'user/genders',
                      method: 'GET',
                      params: null,
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Gender is required',
                      },
                    ],
                  },
                  {
                    fieldId: 'member3DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'calendar--member-bod',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 18 to 99',
                        max: 99,
                        min: 18,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'member4',
                label: 'Member 4',
                attributes: {},
                fields: [
                  {
                    fieldId: 'member4Gender',
                    fieldType: 'dropdown',
                    // label: "Gender",
                    attributes: {},
                    fetch: true,
                    fetchOptions: {
                      url: base_url + 'user/genders',
                      method: 'GET',
                      params: null,
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Gender is required',
                      },
                    ],
                  },
                  {
                    fieldId: 'member4DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'calendar--member-bod',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 18 to 99',
                        max: 99,
                        min: 18,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'member5',
                label: 'Member 5',
                attributes: {},
                fields: [
                  {
                    fieldId: 'member5Gender',
                    fieldType: 'dropdown',
                    // label: "Gender",
                    attributes: {},
                    fetch: true,
                    fetchOptions: {
                      url: base_url + 'user/genders',
                      method: 'GET',
                      params: null,
                    },
                    validations: [
                      {
                        type: 'required',
                      },
                    ],
                  },
                  {
                    fieldId: 'member5DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'calendar--member-bod',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 18 to 99',
                        max: 99,
                        min: 18,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'member6',
                label: 'Member 6',
                attributes: {},
                fields: [
                  {
                    fieldId: 'member6Gender',
                    fieldType: 'dropdown',
                    // label: "Gender",
                    attributes: {},
                    fetch: true,
                    fetchOptions: {
                      url: base_url + 'user/genders',
                      method: 'GET',
                      params: null,
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Gender is required',
                      },
                    ],
                  },
                  {
                    fieldId: 'member6DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'calendar--member-bod',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 18 to 99',
                        max: 99,
                        min: 18,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'member7',
                label: 'Member 7',
                attributes: {},
                fields: [
                  {
                    fieldId: 'member7Gender',
                    fieldType: 'dropdown',
                    // label: "Gender",
                    attributes: {},
                    fetch: true,
                    fetchOptions: {
                      url: base_url + 'user/genders',
                      method: 'GET',
                      params: null,
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Gender is required',
                      },
                    ],
                  },
                  {
                    fieldId: 'member7DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'calendar--member-bod',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 18 to 99',
                        max: 99,
                        min: 18,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
              {
                fieldId: 'member8',
                label: 'Member 8',
                attributes: {},
                fields: [
                  {
                    fieldId: 'member8Gender',
                    fieldType: 'dropdown',
                    // label: "Gender",
                    attributes: {},
                    fetch: true,
                    fetchOptions: {
                      url: base_url + 'user/genders',
                      method: 'GET',
                      params: null,
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Gender is required',
                      },
                    ],
                  },
                  {
                    fieldId: 'member8DateOfBirth',
                    fieldType: 'date',
                    label: '',
                    attributes: {
                      placeholder: 'Date of birth',
                      calendarName: 'calendar--member-bod',
                    },
                    validations: [
                      {
                        type: 'required',
                        errorMessage: 'Date of birth is required',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
                        type: 'regex',
                      },
                      {
                        errorMessage: 'Date of birth is invalid',
                        pattern: 'DD/MM/YYYY',
                        type: 'date',
                      },
                      {
                        errorMessage: 'Age should be between 18 to 99',
                        max: 99,
                        min: 18,
                        subType: 'age',
                        type: 'range',
                      },
                    ],
                  },
                ],
              },
            ],
            constraints: null,
          },
        ],
      },
    ],
    next: {
      label: 'Update',
    },
  },
};
