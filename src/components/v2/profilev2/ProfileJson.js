import Configs from '../../../api/Configs';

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

// Personal Details Tab Fields
export const personalDetailsForm = [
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
    placeholder: 'Enter your Name',
    label: 'Name',
    fieldId: 'name',
    value: '',
    error: '',
    attributes: {},
    fetch: false,
    validations: [
      {
        type: 'required',
        errorMessage: 'Name is Required',
      },
      {
        type: 'regex',
        pattern: '^[a-zA-Z]+(\\s{0,1}[a-zA-Z ])*$',
        errorMessage: 'Name is invalid',
      },
    ],
  },
  {
    fieldType: 'date',
    fieldDataType: 'date',
    fieldId: 'dateOfBirth',
    label: 'Date of Birth',
    placeholder: 'Select your date of birth',
    value: '',
    error: '',
    attributes: {
      width: '50%',
      type: 'text',
    },
    fetch: false,
    validations: [
      {
        type: 'range',
        subType: 'date',
        message: 'Date of birth should be in the past',
        maxDateType: 'macro',
        maxDate: 'today',
      },
    ],
  },
  {
    fieldType: 'dropdown',
    fieldDataType: 'number',
    placeholder: 'Enter your nationality',
    label: 'Nationality',
    fieldId: 'nationality',
    value: {},
    error: '',
    attributes: {
      optional: true,
    },
    optionLabel: 'name',
    optionValue: 'id',
    fetch: true,
    fetchOptions: {
      url: `${Configs.BASE_URL}/user/nationalities`,
      idKey: 'id',
      valueKey: 'name',
    },
    validations: [],
  },
  {
    fieldType: 'dropdown',
    fieldDataType: 'number',
    placeholder: 'Select your marital status',
    label: 'Marital Status',
    fieldId: 'maritalStatus',
    value: {},
    error: '',
    attributes: {},
    optionLabel: 'name',
    optionValue: 'id',
    fetch: true,
    fetchOptions: {
      url: `${Configs.BASE_URL}/user/marital_status`,
      idKey: 'id',
      valueKey: 'name',
    },
    validations: [
      {
        type: 'required',
        errorMessage: 'Marital Status is Required',
      },
    ],
  },
  {
    fieldType: 'dropdown',
    fieldDataType: 'number',
    placeholder: 'Enter your city',
    label: 'City',
    fieldId: 'city',
    value: {},
    error: '',
    attributes: {},
    optionLabel: 'name',
    optionValue: 'id',
    fetch: true,
    fetchOptions: {
      url: `${Configs.BASE_URL}/account/cities`,
      idKey: 'id',
      valueKey: 'name',
    },
    validations: [
      {
        type: 'required',
        errorMessage: 'City is Required',
      },
    ],
  },
];

// Contact Details Tab Fields
export const contactDetailsForm = [
  {
    fieldType: 'input',
    fieldDataType: 'string',
    placeholder: 'Enter your mobile number',
    label: 'Mobile Number',
    fieldId: 'mobileNumber',
    value: '',
    error: '',
    attributes: {
      keyboardType: 'phone-pad',
      maxLength: 9,
    },
    fetch: false,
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
  },
  {
    fieldType: 'input',
    fieldDataType: 'string',
    placeholder: 'Enter your email',
    label: 'Email Address',
    fieldId: 'contactEmail',
    value: '',
    error: '',
    attributes: {
      autoCapitalize: 'none',
      keyboardType: 'email-address',
    },
    fetch: false,
    validations: [
      {
        type: 'required',
        errorMessage: 'Email is required',
      },
      {
        errorMessage: 'Email is invalid',
        pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
        type: 'regex',
      },
    ],
  },
  {
    fieldType: 'input',
    fieldDataType: 'string',
    placeholder: 'Enter your address',
    label: 'Address',
    fieldId: 'address',
    value: '',
    error: '',
    attributes: {
      optional: true,
    },
    fetch: false,
    validations: [],
  },
];

// Contact Settings Tab Fields
export const contactSettingsForm = [
  {
    fieldType: 'toggle',
    fieldDataType: 'boolean',
    label: 'Receive notifications via WhatsApp',
    fieldId: 'whatsappEnabled',
    value: false,
    error: '',
    attributes: {},
    validations: [],
  },
  {
    fieldType: 'toggle',
    fieldDataType: 'boolean',
    label: 'Receive promotional emails',
    fieldId: 'emailPromotions',
    value: false,
    error: '',
    attributes: {},
    validations: [],
  },
  {
    fieldType: 'toggle',
    fieldDataType: 'boolean',
    label: 'Receive SMS notifications',
    fieldId: 'smsEnabled',
    value: false,
    error: '',
    attributes: {},
    validations: [],
  },
];

// Profile tabs configuration
export const profileTabs = [
  {
    id: 0,
    label: 'Personal Details',
    form: personalDetailsForm,
    type: 'PERSONAL_DETAILS',
  },
  {
    id: 1,
    label: 'Contact Details',
    form: contactDetailsForm,
    type: 'CONTACT_DETAILS',
  },
  {
    id: 2,
    label: 'Contact Settings',
    form: contactSettingsForm,
    type: 'CONTACT_SETTINGS',
  },
];

// API Configuration
export const profileApiConfig = {
  getProfile: {
    method: 'GET',
    url: `${Configs.BASE_URL}/account/profile`,
  },
  updateProfile: {
    method: 'POST',
    url: `${Configs.BASE_URL}/account/profile`,
  },
};
