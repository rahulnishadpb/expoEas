const genderOptions = () => {
  return [
    {
      id: 1,
      name: 'Male',
      imageUri:
        'https://cdn.policybazaar.ae/pbuae/images/img-male-mobile-app.png',
    },
    {
      id: 2,
      name: 'Female',
      imageUri:
        'https://cdn.policybazaar.ae/pbuae/images/imh-female-mobile-app.png',
    },
  ];
};

export const form = [
  {
    fieldType: 'select',
    fieldDataType: 'number',
    placeholder: 'Select your Gender',
    label: 'Select your Gender',
    fieldId: 'gender',
    value: '',
    error: '',
    attributes: {},
    options: genderOptions(),
    optionLabel: 'name',
    optionValue: 'id',
    validations: [
      {
        type: 'required',
        errorMessage: 'Gender is Required',
      },
    ],
  },
  {
    fieldType: 'input',
    fieldDataType: 'string',
    placeholder: 'Enter your full name',
    label: 'Full Name',
    fieldId: 'name',
    value: '',
    error: '',
    attributes: {},
    fetch: false,
    validations: [
      {
        type: 'required',
        errorMessage: 'Full Name is Required',
      },
    ],
  },
  {
    fieldType: 'input',
    fieldDataType: 'string',
    placeholder: 'Enter your email',
    label: 'Email',
    fieldId: 'email',
    value: '',
    error: '',
    attributes: {
      // maxlength: 18,
      autoCapitalize: 'none',
    },
    fetch: false,
    validations: [
      {
        type: 'required',
        errorMessage: 'Email is required',
      },
      {
        errorMessage: 'Email is invalid',
        pattern:
          '^(([^<>()[\\]\\.,;:\\s@"]+(\\.[^<>()[\\]\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
        type: 'regex',
      },
    ],
  },
  {
    fieldType: 'dateView',
    fieldDataType: 'dateString',
    placeholder: 'DD/MM/YYYY',
    label: 'Date of Birth',
    fieldId: 'dateOfBirth',
    value: '',
    error: '',
    attributes: {},
    fetch: false,
    format: 'DD/MM/YYYY',
    validations: [
      {
        type: 'required',
        errorMessage: 'Date of Birth is required',
      },
      {
        type: 'range',
        subType: 'date',
        errorMessage: 'Date should be greater than today',
        minDate: 0,
        maxDate: 3650,
        minDateType: 'days',
        maxDateType: 'days',
      },
    ],
  },
];
