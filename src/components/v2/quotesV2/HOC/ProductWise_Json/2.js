import moment from "moment";
import Configs from "../../../../../api/Configs";


const base_url = `${Configs.BASE_URL}/`;

export let travelPersonalDetails = {
    forms: [
        {
            fields: [
                {
                    fieldId: "name",
                    fieldType: "input",
                    label: "Your Name",
                    info: "your name",
                    displayFormat: "",
                    value: "",
                    error: null,
                    fetch: false,
                    fetchOptions: null,
                    attributes: {
                        type: "text",
                        required: true,
                        disabled: false,
                        placeholder: "Your Name",
                        keyboardType: "default",
                        width: "100%",
                        isFieldVisible: true,
                    },
                    validations: [
                        {
                            type: "required",
                            errorMessage: "Name is required"
                        },
                        {
                            type: "regex",
                            pattern: "^[a-zA-Z]+(\\s{0,1}[a-zA-Z ])*$",
                            errorMessage: "Name is invalid"
                        }
                    ],
                    constraints: null,
                    dependentFields: null,
                },
                {
                    fieldId: "email",
                    fieldType: "input",
                    label: "Email",
                    info: "Email",
                    displayFormat: "",
                    value: "",
                    error: null,
                    fetch: false,
                    fetchOptions: null,
                    attributes: {
                        type: "email",
                        required: true,
                        disabled: false,
                        placeholder: "Email",
                        keyboardType: "email-address",
                        width: "100%",
                        isFieldVisible: true,
                    },
                    validations: [
                        {
                            type: "required",
                            errorMessage: "Email is required",
                        },
                        {
                            type: "regex",
                            pattern:
                                '^(([^<>()[\\]\\.,;:\\s@"]+(\\.[^<>()[\\]\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
                            errorMessage: "Email is invalid",
                        },
                    ],
                    constraints: null,
                    dependentFields: null,
                },
                {
                    fieldId: "mobileNumber",
                    fieldType: "input",
                    label: "Mobile Number",
                    info: "mobile number",
                    value: "",
                    error: null,
                    attributes: {
                        type: "text",
                        isCountryFixed: true,
                        countryCode: "+971",
                        required: true,
                        disabled: true,
                        placeholder: "Mobile Number",
                        maxlength: 9,
                        keyboardType: "phone-pad",
                        width: "100%",
                        isFieldVisible: true,
                    },
                    fetch: false,
                    fetchOptions: null,
                    validations: [],
                    constraints: null,
                    dependentFields: [],
                },
                {
                    fieldId: "altMobileNumber",
                    fieldType: "altMobile",
                    value: "",
                    error: null,
                    attributes: {
                        type: "text",
                        required: true,
                        disabled: false,
                        placeholder: "",
                        width: "83%",
                        isFieldVisible: true,
                    },
                    constraints: null,
                    displayFormat: "",
                    fetch: true,
                    fetchOptions: {
                        url: base_url + "user/countries/calling_codes",
                        method: "GET",
                    },
                    info: "",
                    label: "Get updates on WhatsApp",
                    validations: [
                        {
                            type: "required",
                            errorMessage: "WhatsApp mobile number is required",
                        },
                    ],
                    dependentFields: null,
                    customData: [
                        {
                            countryCode: "",
                        },
                    ],
                },
                {
                    fieldId: "isWhatsappEnabled",
                    fieldType: "switchButton",
                    displayFormat: "",
                    attributes: {
                        required: true,
                        notFormMember: false,
                        width: "16%",
                        isFieldVisible: true,
                    },
                    value: "",
                    error: null,
                    constraints: null,
                    fetch: false,
                    fetchOptions: null,
                    validations: [
                        {
                            type: "required",
                            errorMessage: "WhatsApp mobile number is required",
                        },
                    ],
                    dependentFields: null,
                },
                {
                    fieldId: "dateOfBirth",
                    fieldType: "dateOfBirth",
                    label: "Date of Birth (DD/MM/YYYY)",
                    // info: "Date of Birth (DD/MM/YYYY)",
                    displayFormat: "",
                    fetch: false,
                    attributes: {
                        type: "text",
                        required: false,
                        disabled: false,
                        placeholder: "DD/MM/YYYY",
                        keyboardType: "number-pad",
                        isFieldVisible: true,
                        width: "100%",
                        calendarName: "car--calander-in"
                    },
                    validations: [
                        {
                            type: "required",
                            errorMessage: "Date of birth is required",
                        },
                        {
                            type: "regex",
                            pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                            errorMessage: "Date of birth is invalid",
                        },
                        {
                            type: "date",
                            pattern: "DD/MM/YYYY",
                            errorMessage: "Date of birth is invalid",
                        },
                        {
                            type: "range",
                            subType: "age",
                            min: 18,
                            max: 90,
                            errorMessage: "Age should be between 18 to 90",
                        },
                    ],
                    constraints: null,
                    dependentFields: null,
                },
                {
                    fieldId: "homeCountry",
                    fieldType: "dropdown",
                    label: "Nationality",
                    info: "Nationality",
                    value: "",
                    error: null,
                    attributes: {
                        placeholder: "Select Nationality",
                        notFormMember: false,
                        required: true,
                        defaultError: "Nationality is required",
                        width: "100%",
                        isFieldVisible: true,
                    },
                    fetch: true,
                    fetchOptions: {
                        url: base_url + "user/nationalities",
                        method: "GET",
                        params: null,
                    },
                    validations: [
                        {
                            type: "required",
                            errorMessage: "Nationality is required",
                        },
                    ],
                    constraints: null,
                    dependentFields: null,
                },
            ],
        },
    ],
    next: {
        label: "Update",
    },
}

export let tripDetails = {
    forms: [
      {
        fieldsType: "compound",
        classname: 'p-relative swap-destination',
        fields: [
          {
            fieldId: "fromCountry",
            fieldType: "dropdown",
            label: "Source",
            attributes: {
                placeholder: "Select Source",
                notFormMember: false,
                required: true,
                defaultError: "Source is required",
                disabled: true,
            },
            isSearchable: true,
            fetch: true,
            fetchOptions: {
                url: base_url + "user/countries",
                param: null,
                idKey: "id",
                valueKey: "name",
                async: false,
                method: "GET"
            },
            validations: [
                {
                    type: "required",
                    errorMessage: "error"
                }
            ],
            constraints: {
                equations: [
                    {
                        equation: "'travelOrigin'==1",
                        keys: [
                            {
                                type: "number",
                                key: "travelOrigin"
                            }
                        ],
                        id: "eq1"
                    }
                ],
                masterEquation: "eq1"
            },
            defaultValue: {
              "id": 53,
              "name": "United Arab Emirates (UAE)",
            }
          },
          {
            fieldId: "fromCountry",
            fieldType: "dropdown",
            label: "Source",
            attributes: {
                placeholder: "Select Source",
                notFormMember: false,
                required: true,
                defaultError: "Source is required"
            },
            isSearchable: true,
            fetch: true,
            fetchOptions: {
                url: base_url + "user/countries",
                param: null,
                idKey: "id",
                valueKey: "name",
                async: false,
                method: "GET"
            },
            validations: [
                {
                    type: "required",
                    errorMessage: "error"
                }
            ],
            constraints: {
                equations: [
                    {
                        equation: "'travelOrigin'==0",
                        keys: [
                            {
                                type: "number",
                                key: "travelOrigin"
                            }
                        ],
                        id: "eq1"
                    }
                ],
                masterEquation: "eq1"
            },
        },
        {
          fieldId: "travelOrigin",
          fieldType: "swap",
          label: "",
          info: "",
          attributes: {
            required: false,
            disabled: false,
            placeholder: "Traveller",
            width: "100%",
            isFieldVisible: true,
          },
          dependentFields: [
            "destinationCountries",
            "fromCountry",
          ],
          validations: [],
          constraints: null
        },
        {
            fieldId: "destinationCountries",
            fieldType: "dropdown",
            label: "Destination",
            info: "Destination",
            attributes: {
                placeholder: "Select Destination",
                notFormMember: false,
                required: true,
                defaultError: "Destination is required",
                disabled: true,
            },
            isSearchable: true,
            validations: [
                {
                    type: "required",
                    errorMessage: "error"
                }
            ],
            constraints: {
                equations: [
                    {
                        equation: "'travelOrigin'==0",
                        keys: [
                            {
                                type: "number",
                                key: "travelOrigin"
                            }
                        ],
                        id: "eq1"
                    }
                ],
                masterEquation: "eq1"
            },
            defaultValue: [
              {
                "id": 53,
                "name": "United Arab Emirates (UAE)",
              }
            ]
        },
        {
            fieldId: "destinationCountries",
            fieldType: "multiSelectDropdown",
            label: "Destination",
            info: "Destination",
            attributes: {
                placeholder: "Select Destination",
                notFormMember: false,
                required: true,
                defaultError: "Destination is required"
            },
            isSearchable: true,
            fetch: true,
            fetchOptions: {
                url: base_url + "user/countries/53",
                idKey: "id",
                valueKey: "name",
                async: false,
                method: "GET"
            },
            validations: [
                {
                    type: "required",
                    errorMessage: "error"
                }
            ],
            constraints: {
                equations: [
                    {
                        equation: "'travelOrigin'==1",
                        keys: [
                            {
                                type: "number",
                                key: "travelOrigin"
                            }
                        ],
                        id: "eq1"
                    }
                ],
                masterEquation: "eq1"
            },
        }
        ]
      },
        {
            fields: [
                {
                    fieldId: "isAnnualTrip",
                    fieldType: "dropdown",
                    label: "Select Plan Type",
                    info: "Select Plan Type",
                    attributes: {
                        required: true,
                        placeholder: "Select Plan Type",
                        notFormMember: false,
                        defaultError: "Required",
                        width: "100%"
                    },
                    validations: [
                        {
                            type: "required",
                            errorMessage: "error"
                        }
                    ],
                    isSearchable: true,
                    options: [
                        {
                            id: 0,
                            name: 'Single Trip Plan',
                        },
                        {
                            id: 1,
                            name: 'Multi-Trip Plan',
                        }
                    ],
                    constraints: null
                },
                {
                    fieldId: "travelStartDate",
                    dependentFields: ["travelEndDate"],
                    fieldType: "date",
                    label: "Trip Start Date (DD/MM/YYYY)",
                    info: "Trip Start Date",
                    displayFormat: "",
                    attributes: {
                        type: "text",
                        required: true,
                        disabled: false,
                        placeholder: "DD/MM/YYYY",
                        keyboardType: "number-pad",
                        width: "100%"
                    },
                    validations: [
                        {
                            type: "required",
                            errorMessage: "Trip Start Date is required"
                        },
                        {
                            type: "regex",
                            pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                            errorMessage: "Trip Start Date is invalid"
                        },
                        {
                            type: "date",
                            pattern: "DD/MM/YYYY",
                            errorMessage: "Trip Start Date is invalid"
                        },
                        {
                            type: "range",
                            subType: "date",
                            min: `${moment().format('DD/MM/YYYY')}`,
                            max: `${moment().add(180, 'days').format('DD/MM/YYYY')}`,
                            errorMessage: "Trip Start Date is Invalid"
                        }
                    ],
                    constraints: null
                },
                {
                    fieldId: "travelEndDate",
                    dependencies: [
                        {
                            id: "travelStartDate",
                            value: null,
                        },
                    ],
                    fieldType: "date",
                    label: "Trip End Date (DD/MM/YYYY)",
                    info: "date",
                    attributes: {
                        placeholder: "DD/MM/YYYY",
                        required: true,
                        width: "100%",
                        type: "text",
                        disabled: false,
                        keyboardType: "number-pad"
                    },
                    validations: [
                        {
                            type: "required",
                            errorMessage: "Trip End Date is required"
                        },
                        {
                            type: "regex",
                            pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                            errorMessage: "Trip End Date is invalid"
                        },
                        {
                            type: "date",
                            pattern: "DD/MM/YYYY",
                            errorMessage: "Trip End Date is invalid"
                        },
                        {
                            type: "range",
                            subType: "date",
                            min: `${moment().format('DD/MM/YYYY')}`,
                            errorMessage: "Trip End Date is Invalid"
                        }
                    ],
                    constraints: {
                        equations: [
                            {
                                equation: "'isAnnualTrip' != 1",
                                keys: [
                                    {
                                        type: "number",
                                        key: "isAnnualTrip"
                                    }
                                ],
                                id: "eq1"
                            },
                            {
                                equation: "fromCountry != undefined && fromCountry != 53",
                                keys: [
                                    {
                                        type: "number",
                                        key: "fromCountry"
                                    }
                                ],
                                id: "eq2"
                            }
                        ],
                        masterEquation: "eq1 || eq2"
                    },
                    displayFormat: ""
                }
            ],
        },
    ],
    next: {
        label: "Update",
    },
}

export let beforeJourney10tripDetails = {
  forms: [
      {
          fields: [
              {
                  fieldId: "isAnnualTrip",
                  fieldType: "dropdown",
                  label: "Travelling multiple times in a year?",
                  info: "Select yes/no",
                  attributes: {
                      required: true,
                      placeholder: "Select yes/no",
                      notFormMember: false,
                      defaultError: "Required",
                      width: "100%"
                  },
                  validations: [
                      {
                          type: "required",
                          errorMessage: "error"
                      }
                  ],
                  isSearchable: true,
                  fetch: true,
                  fetchOptions: {
                      url: base_url + "user/radio_options",
                      param: null,
                      method: "GET"
                  },
                  constraints: {
                      equations: [
                          {
                              equation: "fromCountry==undefined || fromCountry == 53",
                              keys: [
                                  {
                                      type: "number",
                                      key: "fromCountry"
                                  }
                              ],
                              id: "eq1"
                          }
                      ],
                      masterEquation: "eq1"
                  }
              },
              {
                  fieldId: "travelStartDate",
                  dependentFields: ["travelEndDate"],
                fieldType: "date",
                  label: "Trip Start Date (DD/MM/YYYY)",
                  info: "Trip Start Date",
                  displayFormat: "",
                  attributes: {
                      type: "text",
                      required: true,
                      disabled: false,
                      placeholder: "DD/MM/YYYY",
                      keyboardType: "number-pad",
                      width: "100%"
                  },
                  validations: [
                      {
                          type: "required",
                          errorMessage: "Trip Start Date is required"
                      },
                      {
                          type: "regex",
                          pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                          errorMessage: "Trip Start Date is invalid"
                      },
                      {
                          type: "date",
                          pattern: "DD/MM/YYYY",
                          errorMessage: "Trip Start Date is invalid"
                      },
                      {
                          type: "range",
                          subType: "date",
                          min: `${moment().format('DD/MM/YYYY')}`,
                          max: `${moment().add(180, 'days').format('DD/MM/YYYY')}`,
                          errorMessage: "Trip Start Date is Invalid"
                      }
                  ],
                  constraints: null
              },
              {
                  fieldId: "travelEndDate",
                  dependencies: [
                      {
                          id: "travelStartDate",
                          value: null,
                      },
                  ],
                  fieldType: "date",
                  label: "Trip End Date (DD/MM/YYYY)",
                  info: "Trip End Date",
                  attributes: {
                      placeholder: "DD/MM/YYYY",
                      required: true,
                      width: "100%",
                      type: "text",
                      disabled: false,
                      keyboardType: "number-pad"
                  },
                  validations: [
                      {
                          type: "required",
                          errorMessage: "Trip End Date is required"
                      },
                      {
                          type: "regex",
                          pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                          errorMessage: "Trip End Date is invalid"
                      },
                      {
                          type: "date",
                          pattern: "DD/MM/YYYY",
                          errorMessage: "Trip End Date is invalid"
                      },
                      {
                          type: "range",
                          subType: "date",
                          min: `${moment().format('DD/MM/YYYY')}`,
                          errorMessage: "Trip End Date is Invalid"
                      }
                  ],
                  constraints: {
                      equations: [
                          {
                              equation: "'isAnnualTrip' != 1",
                              keys: [
                                  {
                                      type: "number",
                                      key: "isAnnualTrip"
                                  }
                              ],
                              id: "eq1"
                          },
                          {
                              equation: "fromCountry != undefined && fromCountry != 53",
                              keys: [
                                  {
                                      type: "number",
                                      key: "fromCountry"
                                  }
                              ],
                              id: "eq2"
                          }
                      ],
                      masterEquation: "eq1 || eq2"
                  },
                  displayFormat: ""
              },
              {
                  fieldId: "fromCountry",
                  fieldType: "dropdown",
                  label: "Select Country Of Origin",
                  attributes: {
                      placeholder: "Select Country Of Origin",
                      notFormMember: false,
                      required: true,
                      defaultError: "Country Of Origin is required"
                  },
                  dependentFields: ["destinationCountries"],
                  isSearchable: true,
                  fetch: true,
                  fetchOptions: {
                      url: base_url + "user/countries",
                      param: null,
                      idKey: "id",
                      valueKey: "name",
                      async: false,
                      method: "GET"
                  },
                  validations: [
                      {
                          type: "required",
                          errorMessage: "error"
                      }
                  ],
                  constraints: null
              },
              {
                  fieldId: "destinationCountries",
                  fieldType: "multiSelectDropdown",
                  label: "Select Destination Countries",
                  info: "Select Destination Countries",
                  attributes: {
                      placeholder: "Select Destination Countries",
                      notFormMember: false,
                      required: true,
                      defaultError: "Destination Countries is required"
                  },
                  isSearchable: true,
                  fetch: true,
                  dependencies: [
                      {
                          id: "fromCountry",
                          value: null,
                      },
                  ],
                  fetchOptions: {
                      url: base_url + "user/countries/fromCountry",
                      params: [{
                          id: "fromCountry",
                          value: null,
                      }],
                      idKey: "id",
                      valueKey: "name",
                      async: false,
                      method: "GET"
                  },
                  validations: [
                      {
                          type: "required",
                          errorMessage: "error"
                      }
                  ],
                  constraints: null
              }
          ],
      },
  ],
  next: {
      label: "Update",
  },
}

export let travelMemberDetails = {
    forms: [
        {
            fields: [
                {
                    fieldId: "travelCategory",
                    fieldType: "dropdown",
                    label: "How are you traveling?",
                    info: "",
                    attributes: {
                        required: true,
                        placeholder: "How are you traveling?",
                        notFormMember: false,
                        defaultError: "Required",
                        width: "100%",
                    },
                    validations: [
                        {
                            type: "required",
                            errorMessage: "error"
                        }
                    ],
                    isSearchable: true,
                    "dependentFields": [
                        "memberCheckbox",
                        "familyCheckbox",
                    ],
                    "options": [
                        {
                            "id": 5,
                            "name": "Individual/Group"
                        },
                        {
                            "id": 1,
                            "name": "With family"
                        }
                    ],
                    constraints: null
                },
                {
                    fieldId: "memberCheckbox",
                    fieldType: "compoundCheckbox",
                    label: "Traveller",
                    info: "",
                    question: "",
                    displayFormat: "",
                    fetchOptions: null,
                    attributes: {
                      required: true,
                      disabled: false,
                      placeholder: "Traveller",
                      width: "100%",
                      isFieldVisible: true,
                    },
                    isCompoundCheckboxSelected: false,
                    compoundCounter: 1,
                    childFields: [
                      {
                        fieldId: "member1",
                        label: "Traveller 1",
                        attributes: {
                        },
                        fields: [
                          {
                            fieldId: "member1DateOfBirth",
                            fieldType: "date",
                            label: "",
                            attributes: {
                              placeholder: 'Date of birth',
                              calendarName:"calendar--member-bod",
                              required: true,
                            },
                            validations: [
                              {
                                type: "required",
                                errorMessage: "Date of birth is required",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                type: "regex",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "DD/MM/YYYY",
                                type: "date",
                              },
                              {
                                errorMessage: "Age should be between 1 to 99",
                                max: 99,
                                min: 1,
                                subType: "age",
                                type: "range",
                              },
                            ],
                          }
                        ],
                      },
                      {
                        fieldId: "member2",
                        label: "Traveller 2",
                        attributes: {},
                        fields: [
                          {
                            fieldId: "member2DateOfBirth",
                            fieldType: "date",
                            label: "",
                            attributes: {
                              placeholder: 'Date of birth',
                              calendarName:"calendar--member-bod",
                              required: true,
                            },
                            validations: [
                              {
                                type: "required",
                                errorMessage: "Date of birth is required",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                type: "regex",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "DD/MM/YYYY",
                                type: "date",
                              },
                              {
                                errorMessage: "Age should be between 1 to 99",
                                max: 99,
                                min: 1,
                                subType: "age",
                                type: "range",
                              },
                            ],
                          }
                        ],
                      },
                      {
                        fieldId: "member3",
                        label: "Traveller 3",
                        attributes: {},
                        fields: [
                          {
                            fieldId: "member3DateOfBirth",
                            fieldType: "date",
                            label: "",
                            attributes: {
                              placeholder: 'Date of birth',
                              calendarName:"calendar--member-bod",
                              required: true,
                            },
                            validations: [
                              {
                                type: "required",
                                errorMessage: "Date of birth is required",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                type: "regex",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "DD/MM/YYYY",
                                type: "date",
                              },
                              {
                                errorMessage: "Age should be between 1 to 99",
                                max: 99,
                                min: 1,
                                subType: "age",
                                type: "range",
                              },
                            ],
                          }
                        ],
                      },
                      {
                        fieldId: "member4",
                        label: "Traveller 4",
                        attributes: {
                        },
                        fields: [
                          {
                            fieldId: "member4DateOfBirth",
                            fieldType: "date",
                            label: "",
                            attributes: {
                              placeholder: 'Date of birth',
                              calendarName:"calendar--member-bod",
                              required: true,
                            },
                            validations: [
                              {
                                type: "required",
                                errorMessage: "Date of birth is required",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                type: "regex",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "DD/MM/YYYY",
                                type: "date",
                              },
                              {
                                errorMessage: "Age should be between 1 to 99",
                                max: 99,
                                min: 1,
                                subType: "age",
                                type: "range",
                              },
                            ],
                          }
                        ],
                      },
                      {
                        fieldId: "member5",
                        label: "Traveller 5",
                        attributes: {},
                        fields: [
                          {
                            fieldId: "member5DateOfBirth",
                            fieldType: "date",
                            label: "",
                            attributes: {
                              placeholder: 'Date of birth',
                              calendarName:"calendar--member-bod",
                              required: true,
                            },
                            validations: [
                              {
                                type: "required",
                                errorMessage: "Date of birth is required",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                type: "regex",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "DD/MM/YYYY",
                                type: "date",
                              },
                              {
                                errorMessage: "Age should be between 1 to 99",
                                max: 99,
                                min: 1,
                                subType: "age",
                                type: "range",
                              },
                            ],
                          }
                        ],
                      },
                      {
                        fieldId: "member6",
                        label: "Traveller 6",
                        attributes: {},
                        fields: [
                          {
                            fieldId: "member6DateOfBirth",
                            fieldType: "date",
                            label: "",
                            attributes: {
                              placeholder: 'Date of birth',
                              calendarName:"calendar--member-bod",
                              required: true,
                            },
                            validations: [
                              {
                                type: "required",
                                errorMessage: "Date of birth is required",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                type: "regex",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "DD/MM/YYYY",
                                type: "date",
                              },
                              {
                                errorMessage: "Age should be between 1 to 99",
                                max: 99,
                                min: 1,
                                subType: "age",
                                type: "range",
                              },
                            ],
                          }
                        ],
                      },
                      {
                        fieldId: "member7",
                        label: "Traveller 7",
                        attributes: {},
                        fields: [
                          {
                            fieldId: "member7DateOfBirth",
                            fieldType: "date",
                            label: "",
                            attributes: {
                              placeholder: 'Date of birth',
                              calendarName:"calendar--member-bod",
                              required: true,
                            },
                            validations: [
                              {
                                type: "required",
                                errorMessage: "Date of birth is required",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                type: "regex",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "DD/MM/YYYY",
                                type: "date",
                              },
                              {
                                errorMessage: "Age should be between 1 to 99",
                                max: 99,
                                min: 1,
                                subType: "age",
                                type: "range",
                              },
                            ],
                          }
                        ],
                      },
                      {
                        fieldId: "member8",
                        label: "Traveller 8",
                        attributes: {},
                        fields: [
                          {
                            fieldId: "member8DateOfBirth",
                            fieldType: "date",
                            label: "",
                            attributes: {
                              placeholder: 'Date of birth',
                              calendarName:"calendar--member-bod",
                              required: true,
                            },
                            validations: [
                              {
                                type: "required",
                                errorMessage: "Date of birth is required",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                type: "regex",
                              },
                              {
                                errorMessage: "Date of birth is invalid",
                                pattern: "DD/MM/YYYY",
                                type: "date",
                              },
                              {
                                errorMessage: "Age should be between 1 to 99",
                                max: 99,
                                min: 1,
                                subType: "age",
                                type: "range",
                              },
                            ],
                          },
                        ],
                      },
                    ],
                    "constraints": {
                        "equations": [
                            {
                                "equation": "'travelCategory'==5",
                                "id": "eq1",
                                "keys": [
                                    {
                                        "type": "number",
                                        "key": "travelCategory"
                                    }
                                ]
                            }
                        ],
                        "masterEquation": "eq1"
                    },
                },
                {
                  fieldId: "familyCheckbox",
                  fieldType: "familyCheckbox",
                  label: "",
                  info: "",
                  question: "",
                  displayFormat: "",
                  fetchOptions: null,
                  attributes: {
                    required: true,
                    disabled: false,
                    placeholder: "",
                    width: "100%",
                    isFieldVisible: true,
                  },
                  fields: [
                    {
                      fieldId: "selfCheckbox",
                      fieldType: "compoundCheckbox",
                      label: "Self",
                      info: "",
                      question: "",
                      displayFormat: "",
                      fetchOptions: null,
                      attributes: {
                        required: true,
                        disabled: false,
                        placeholder: "Self",
                        width: "100%",
                        isFieldVisible: true,
                      },
                      isCompoundCheckboxSelected: false, //default Value, but might set to true if value exists in enquiry
                      compoundCounter: 1,
                      childFields: [
                        {
                          fieldId: "",
                          label: "Self",
                          attributes: {
                          },
                          fields: [
                            {
                              fieldId: "selfGender",
                              fieldType: "dropdown",
                              attributes: {
                                required: true,
                              },
                              fetch: true,
                              dependentFields: ['spouseGender'],
                              fetchOptions: {
                                url: base_url + "user/genders",
                                method: "GET",
                                params: null,
                              },
                              validations: [
                                {
                                  type: "required",
                                  errorMessage: "Gender is required",
                                },
                              ],
                            },
                            {
                              fieldId: "selfDateOfBirth",
                              fieldType: "date",
                              label: "",
                              attributes: {
                                placeholder: 'Date of birth',
                                calendarName:"sp--calendar-member",
                                required: true,
                              },
                              validations: [
                                {
                                  type: "required",
                                  errorMessage: "Date of birth is required",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                  type: "regex",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "DD/MM/YYYY",
                                  type: "date",
                                },
                                {
                                  errorMessage: "Age should be between 18 to 99",
                                  max: 99,
                                  min: 18,
                                  subType: "age",
                                  type: "range",
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    
                    },
                    {
                      fieldId: "spouseCheckbox",
                      fieldType: "compoundCheckbox",
                      label: "Spouse",
                      info: "",
                      question: "",
                      displayFormat: "",
                      fetchOptions: null,
                      attributes: {
                        required: true,
                        disabled: false,
                        placeholder: "Spouse",
                        width: "100%",
                        isFieldVisible: true,
                      },
                      isCompoundCheckboxSelected: false, //default Value, but might set to true if value exists in enquiry
                      compoundCounter: 1,
                      childFields: [
                        {
                          fieldId: "",
                          label: "Spouse",
                          attributes: {},
                          fields: [
                            {
                              fieldId: "spouseGender",
                              fieldType: "dropdown",
                              attributes: {
                                required: true,
                              },
                              fetch: true,
                              dependencies: [
                                {
                                    id: "selfGender",
                                    value: null,
                                },
                            ],
                              fetchOptions: {
                                url: base_url + "user/genders",
                                method: "GET",
                                params: null,
                                queryParams: [
                                  {
                                      id: "selfGender",
                                      value: null,
                                  },
                              ],
                              },
                              validations: [
                                {
                                  type: "required",
                                  errorMessage: "Gender is required",
                                },
                              ],
                            },
                            {
                              fieldId: "spouseDateOfBirth",
                              fieldType: "date",
                              label: "",
                              attributes: {
                                placeholder: 'Date of birth',
                                calendarName:"sp--calendar-member",
                                required: true,
                              },
                              validations: [
                                {
                                  type: "required",
                                  errorMessage: "Date of birth is required",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                  type: "regex",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "DD/MM/YYYY",
                                  type: "date",
                                },
                                {
                                  errorMessage: "Age should be between 18 to 99",
                                  max: 99,
                                  min: 18,
                                  subType: "age",
                                  type: "range",
                                },
                              ],
                            },
                          ],
                        },
                      ],
                     
                    },
                    {
                        fieldId: "daughterCheckbox",
                        fieldType: "compoundCheckbox",
                        label: "Daughter",
                        info: "",
                        question: "",
                        displayFormat: "",
                        fetchOptions: null,
                        attributes: {
                          required: true,
                          disabled: false,
                          placeholder: "Son",
                          width: "100%",
                          isFieldVisible: true,
                        },
                        isCompoundCheckboxSelected: false, //default Value, but might set to true if value exists in enquiry
                        compoundCounter: 1,
                        childFields: [
                          {
                            fieldId: "daughter1",
                            label: "Daughter 1",
                            attributes: {
                            },
                            fields: [
                              {
                                fieldId: "daughter1DateOfBirth",
                                fieldType: "date",
                                label: "",
                                attributes: {
                                  placeholder: 'Date of birth',
                                  calendarName:"sp--calendar-member",
                                  required: true,
                                },
                                validations: [
                                  {
                                    type: "required",
                                    errorMessage: "Date of birth is required",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                    type: "regex",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "DD/MM/YYYY",
                                    type: "date",
                                  },
                                  {
                                    errorMessage: "Age should be between 1 to 30",
                                    max: 30,
                                    min: 0,
                                    subType: "age",
                                    type: "range",
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            fieldId: "daughter2",
                            label: "Daughter 2",
                            attributes: {
                            },
                            fields: [
                              {
                                fieldId: "daughter2DateOfBirth",
                                fieldType: "date",
                                label: "",
                                attributes: {
                                  placeholder: 'Date of birth',
                                  calendarName:"sp--calendar-member",
                                  required: true,
                                },
                                validations: [
                                  {
                                    type: "required",
                                    errorMessage: "Date of birth is required",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                    type: "regex",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "DD/MM/YYYY",
                                    type: "date",
                                  },
                                  {
                                    errorMessage: "Age should be between 1 to 30",
                                    max: 30,
                                    min: 0,
                                    subType: "age",
                                    type: "range",
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            fieldId: "daughter3",
                            label: "Daughter 3",
                            attributes: {},
                            fields: [
                              {
                                fieldId: "daughter3DateOfBirth",
                                fieldType: "date",
                                label: "",
                                attributes: {
                                  placeholder: 'Date of birth',
                                  calendarName:"sp--calendar-member",
                                  required: true,
                                },
                                validations: [
                                  {
                                    type: "required",
                                    errorMessage: "Date of birth is required",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                    type: "regex",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "DD/MM/YYYY",
                                    type: "date",
                                  },
                                  {
                                    errorMessage: "Age should be between 1 to 30",
                                    max: 30,
                                    min: 0,
                                    subType: "age",
                                    type: "range",
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            fieldId: "daughter4",
                            label: "Daughter 4",
                            attributes: {},
                            fields: [
                              {
                                fieldId: "daughter4DateOfBirth",
                                fieldType: "date",
                                label: "",
                                attributes: {
                                  placeholder: 'Date of birth',
                                  calendarName:"sp--calendar-member",
                                  required: true,
  
                                },
                                validations: [
                                  {
                                    type: "required",
                                    errorMessage: "Date of birth is required",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                    type: "regex",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "DD/MM/YYYY",
                                    type: "date",
                                  },
                                  {
                                    errorMessage: "Age should be between 1 to 30",
                                    max: 30,
                                    min: 0,
                                    subType: "age",
                                    type: "range",
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            fieldId: "daughter5",
                            label: "Daughter 5",
                            attributes: {},
                            fields: [
                              {
                                fieldId: "daughter5DateOfBirth",
                                fieldType: "date",
                                label: "",
                                attributes: {
                                  placeholder: 'Date of birth',
                                  calendarName:"sp--calendar-member",
                                  required: true,
                                },
                                validations: [
                                  {
                                    type: "required",
                                    errorMessage: "Date of birth is required",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                    type: "regex",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "DD/MM/YYYY",
                                    type: "date",
                                  },
                                  {
                                    errorMessage: "Age should be between 1 to 30",
                                    max: 30,
                                    min: 0,
                                    subType: "age",
                                    type: "range",
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            fieldId: "daughter6",
                            label: "Daughter 6",
                            attributes: {},
                            fields: [
                              {
                                fieldId: "daughter6DateOfBirth",
                                fieldType: "date",
                                label: "",
                                attributes: {
                                  placeholder: 'Date of birth',
                                  calendarName:"sp--calendar-member",
                                  required: true,
                                },
                                validations: [
                                  {
                                    type: "required",
                                    errorMessage: "Date of birth is required",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                    type: "regex",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "DD/MM/YYYY",
                                    type: "date",
                                  },
                                  {
                                    errorMessage: "Age should be between 1 to 30",
                                    max: 30,
                                    min: 0,
                                    subType: "age",
                                    type: "range",
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            fieldId: "daughter7",
                            label: "Daughter 7",
                            attributes: {},
                            fields: [
                              {
                                fieldId: "daughter7DateOfBirth",
                                fieldType: "date",
                                label: "",
                                attributes: {
                                  placeholder: 'Date of birth',
                                  calendarName:"sp--calendar-member",
                                  required: true,
                                },
                                validations: [
                                  {
                                    type: "required",
                                    errorMessage: "Date of birth is required",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                    type: "regex",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "DD/MM/YYYY",
                                    type: "date",
                                  },
                                  {
                                    errorMessage: "Age should be between 1 to 30",
                                    max: 30,
                                    min: 0,
                                    subType: "age",
                                    type: "range",
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            fieldId: "daughter8",
                            label: "Daughter 8",
                            attributes: {},
                            fields: [
                              {
                                fieldId: "daughter8DateOfBirth",
                                fieldType: "date",
                                label: "",
                                attributes: {
                                  placeholder: 'Date of birth',
                                  calendarName:"sp--calendar-member",
                                  required: true,
                                },
                                validations: [
                                  {
                                    type: "required",
                                    errorMessage: "Date of birth is required",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                    type: "regex",
                                  },
                                  {
                                    errorMessage: "Date of birth is invalid",
                                    pattern: "DD/MM/YYYY",
                                    type: "date",
                                  },
                                  {
                                    errorMessage: "Age should be between 1 to 30",
                                    max: 30,
                                    min: 0,
                                    subType: "age",
                                    type: "range",
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                       
                    },
                    {
                      fieldId: "sonCheckbox",
                      fieldType: "compoundCheckbox",
                      label: "Son",
                      info: "",
                      question: "",
                      displayFormat: "",
                      fetchOptions: null,
                      attributes: {
                        required: true,
                        disabled: false,
                        placeholder: "Son",
                        width: "100%",
                        isFieldVisible: true,
                      },
                      isCompoundCheckboxSelected: false,
                      compoundCounter: 1,
                      childFields: [
                        {
                          fieldId: "son1",
                          label: "Son 1",
                          attributes: {},
                          fields: [
                            {
                              fieldId: "son1DateOfBirth",
                              fieldType: "date",
                              label: "",
                              attributes: {
                                placeholder: 'Date of birth',
                                calendarName:"sp--calendar-member",
                                required: true,
                              },
                              validations: [
                                {
                                  type: "required",
                                  errorMessage: "Date of birth is required",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                  type: "regex",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "DD/MM/YYYY",
                                  type: "date",
                                },
                                {
                                  errorMessage: "Age should be between 1 to 30",
                                  max: 30,
                                  min: 0,
                                  subType: "age",
                                  type: "range",
                                },
                              ],
                            },
                          ],
                        },
                        {
                          fieldId: "son2",
                          label: "Son 2",
                          attributes: {},
                          fields: [
                            {
                              fieldId: "son2DateOfBirth",
                              fieldType: "date",
                              label: "",
                              attributes: {
                                placeholder: 'Date of birth',
                                calendarName:"sp--calendar-member",
                                required: true,
                              },
                              validations: [
                                {
                                  type: "required",
                                  errorMessage: "Date of birth is required",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                  type: "regex",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "DD/MM/YYYY",
                                  type: "date",
                                },
                                {
                                  errorMessage: "Age should be between 1 to 30",
                                  max: 30,
                                  min: 0,
                                  subType: "age",
                                  type: "range",
                                },
                              ],
                            },
                          ],
                        },
                        {
                          fieldId: "son3",
                          label: "Son 3",
                          attributes: {},
                          fields: [
                            {
                              fieldId: "son3DateOfBirth",
                              fieldType: "date",
                              label: "",
                              attributes: {
                                placeholder: 'Date of birth',
                                calendarName:"sp--calendar-member",
                                required: true,
                              },
                              validations: [
                                {
                                  type: "required",
                                  errorMessage: "Date of birth is required",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                  type: "regex",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "DD/MM/YYYY",
                                  type: "date",
                                },
                                {
                                  errorMessage: "Age should be between 1 to 30",
                                  max: 30,
                                  min: 0,
                                  subType: "age",
                                  type: "range",
                                },
                              ],
                            },
                          ],
                        },
                        {
                          fieldId: "son4",
                          label: "Son 4",
                          attributes: {},
                          fields: [
                            {
                              fieldId: "son4DateOfBirth",
                              fieldType: "date",
                              label: "",
                              attributes: {
                                placeholder: 'Date of birth',
                                calendarName:"sp--calendar-member",
                                required: true,
                              },
                              validations: [
                                {
                                  type: "required",
                                  errorMessage: "Date of birth is required",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                  type: "regex",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "DD/MM/YYYY",
                                  type: "date",
                                },
                                {
                                  errorMessage: "Age should be between 1 to 30",
                                  max: 30,
                                  min: 0,
                                  subType: "age",
                                  type: "range",
                                },
                              ],
                            },
                          ],
                        },
                        {
                          fieldId: "son5",
                          attributes: {},
                          label: "Son 5",
                          fields: [
                            {
                              fieldId: "son5DateOfBirth",
                              fieldType: "date",
                              label: "",
                              attributes: {
                                placeholder: 'Date of birth',
                                calendarName:"sp--calendar-member",
                                required: true,
                              },
                              validations: [
                                {
                                  type: "required",
                                  errorMessage: "Date of birth is required",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                  type: "regex",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "DD/MM/YYYY",
                                  type: "date",
                                },
                                {
                                  errorMessage: "Age should be between 1 to 30",
                                  max: 30,
                                  min: 0,
                                  subType: "age",
                                  type: "range",
                                },
                              ],
                            },
                          ],
                        },
                        {
                          fieldId: "son6",
                          label: "Son 6",
                          attributes: {},
                          fields: [
                            {
                              fieldId: "son6DateOfBirth",
                              fieldType: "date",
                              label: "",
                              attributes: {
                                placeholder: 'Date of birth',
                                calendarName:"sp--calendar-member",
                                required: true,
                              },
                              validations: [
                                {
                                  type: "required",
                                  errorMessage: "Date of birth is required",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                  type: "regex",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "DD/MM/YYYY",
                                  type: "date",
                                },
                                {
                                  errorMessage: "Age should be between 1 to 30",
                                  max: 30,
                                  min: 0,
                                  subType: "age",
                                  type: "range",
                                },
                              ],
                            },
                          ],
                        },
                        {
                          fieldId: "son7",
                          label: "Son 7",
                          attributes: {},
                          fields: [
                            {
                              fieldId: "son7DateOfBirth",
                              fieldType: "date",
                              label: "",
                              attributes: {
                                placeholder: 'Date of birth',
                                calendarName:"sp--calendar-member",
                                required: true,
                              },
                              validations: [
                                {
                                  type: "required",
                                  errorMessage: "Date of birth is required",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                  type: "regex",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "DD/MM/YYYY",
                                  type: "date",
                                },
                                {
                                  errorMessage: "Age should be between 1 to 30",
                                  max: 30,
                                  min: 0,
                                  subType: "age",
                                  type: "range",
                                },
                              ],
                            },
                          ],
                        },
                        {
                          fieldId: "son8",
                          label: "Son 8",
                          attributes: {},
                          fields: [
                            {
                              fieldId: "son8DateOfBirth",
                              fieldType: "date",
                              label: "",
                              attributes: {
                                placeholder: 'Date of birth',
                                calendarName:"sp--calendar-member",
                                required: true,
                              },
                              validations: [
                                {
                                  type: "required",
                                  errorMessage: "Date of birth is required",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                                  type: "regex",
                                },
                                {
                                  errorMessage: "Date of birth is invalid",
                                  pattern: "DD/MM/YYYY",
                                  type: "date",
                                },
                                {
                                  errorMessage: "Age should be between 1 to 30",
                                  max: 30,
                                  min: 0,
                                  subType: "age",
                                  type: "range",
                                },
                              ],
                            },
                          ],
                        },
                      
                      ],
                     
                    },
                  ],
                  "constraints": {
                    "equations": [
                        {
                            "equation": "'travelCategory'==1",
                            "id": "eq1",
                            "keys": [
                                {
                                    "type": "number",
                                    "key": "travelCategory"
                                }
                            ]
                        }
                    ],
                    "masterEquation": "eq1"
                },
                }
            ],
        }
    ],
    next: {
        label: "Update",
    },
}