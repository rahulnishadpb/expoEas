import moment from "moment";
import Configs from "../../../../api/Configs";

const base_url = `${Configs.BASE_URL}/`;
const additionQuestions = {
    forms: [
        {
            fields: [
                {
                    fieldId: "isSecondHand",
                    fieldType: "dropdown",
                    label: "Buying a Second Hand Car ?",
                    info: "",
                    attributes: {
                        placeholder: "Select yes/no",
                        notFormMember: false,
                        required: true,
                        defaultError: "Required",
                        isFieldVisible: true,
                        width: "50",
                    },
                    isSearchable: true,
                    fetch: true,
                    options: [
                        {
                            name: "No",
                            id: 0,
                        },
                        {
                            name: "Yes",
                            id: 1,
                        },
                    ],
                    validations: [
                        {
                            type: "required",
                            errorMessage: "Second Hand Car value is required",
                        },
                    ],
                    dependentFields: [
                        "previousInsurer",
                    ],
                },
                {
                    fieldId: "registrationYear",
                    fieldType: "dropdown",
                    dataType: "number",
                    label: "First Registration Year",
                    info: "Select First Registration Year",
                    attributes: {
                        placeholder: "Select First Registration Year",
                        notFormMember: false,
                        required: true,
                        defaultError: "First Registration Year is required",
                        isFieldVisible: true,
                        width: "50",
                    },
                    isSearchable: true,
                    fetch: true,
                    fetchOptions: {
                        url: `${base_url}user/registration_years/:modelYear`,
                        params: [
                            {
                                id: "modelYear",
                                value: null,
                            },
                        ],
                        idKey: "id",
                        valueKey: "name",
                        async: false,
                        method: "GET",
                    },
                    dependencies: [
                        {
                            id: "modelYear",
                            value: null,
                        },
                        {
                            id: "isBrandNew",
                            value: null,
                        },
                        {
                            id: "isSecondHand",
                            value: null,
                        },
                    ],
                    validations: [
                        {
                            type: "required",
                            errorMessage: "First Registration Year is required",
                        },
                    ],
                    constraints: {
                        equations: [
                            {
                                equation: "(isBrandNew==0||isBrandNew==null)",
                                keys: [
                                    {
                                        type: "number",
                                        key: "isBrandNew",
                                    },
                                ],
                                id: "eq1",
                            },
                        ],
                        masterEquation: "eq1",
                    },
                },
                {
                    fieldId: "isClaimMade",
                    fieldType: "dropdown",
                    dependentFields: ["proofType"],
                    dependencies: [
                        {
                          id: "uaeDrivingExperience",
                          value: null,
                        },
                      ],
                    label: "How many months without any Accident?",
                    info: "Select months without any Accident",
                    attributes: {
                        required: true,
                        placeholder: "Select months without any Accident",
                        notFormMember: false,
                        defaultError: "Claim Made is required",
                        width: "50"
                    },
                    validations: [
                        {
                            type: "required",
                            errorMessage: "Claim Made is required"
                        }
                    ],
                    isSearchable: true,
                    fetch: true,
                    fetchOptions: {
                        url: base_url + "user/last_claim_made/uaeDrivingExperience",
                        params: [
                            {
                                id: "uaeDrivingExperience",
                                value: null,
                            },
                        ],
                        idKey: "id",
                        valueKey: "name",
                        async: false,
                        method: 'GET',
                    },
                    constraints: {
                        equations: [
                            {
                                equation: "(isBrandNew!=1)",
                                keys: [
                                    {
                                        type: "number",
                                        key: "isBrandNew"
                                    },
                                ],
                                id: "eq1"
                            },
                        ],
                        masterEquation: "eq1"
                    }
                },
                {
                    fieldId: "previousInsurer",
                    lineBreak: true,
                    fieldType: "dropdown",
                    dataType: "number",
                    label: "Previous Insurer",
                    info: "Select Previous Insurer",
                    attributes: {
                      placeholder: "Select Previous Insurer",
                      notFormMember: false,
                      required: true,
                      defaultError: "Previous Insurer is required",
                      isFieldVisible: true,
                      width: "50",
                    },
                    isSearchable: true,
                    fetch: true,
                    fetchOptions: {
                      url: base_url + "car/insurers",
                      param: null,
                      idKey: "id",
                      valueKey: "name",
                      async: false,
                      method: "GET",
                    },
                    validations: [
                      {
                        type: "required",
                        errorMessage: "error",
                      },
                    ],
                    constraints: {
                      equations: [
                        {
                          equation: "(isBrandNew!=1&&isSecondHand!=1)",
                          keys: [
                            {
                              type: "number",
                              key: "isBrandNew",
                            },
                            {
                              type: "number",
                              key: "isSecondHand",
                            },
                          ],
                          id: "eq1",
                        },
                      ],
                      masterEquation: "eq1",
                    },
                    dependencies: [
                      {
                        id: "isBrandNew",
                        value: null,
                      },
                      {
                        id: "isSecondHand",
                        value: null,
                      },
                    ],
                  },
                {
                    fieldId: "newPolicyStartDate",
                    fieldType: "date",
                    label: "When do you want to register your car? (DD/MMM/YYYY)",
                    formate: "DD/MM/YYYY",
                    info: "",
                    custumInfo: "",
                    displayFormat: "",
                    attributes: {
                        type: "text",
                        required: true,
                        disabled: false,
                        placeholder: "DD/MM/YYYY",
                        keyboardType: "number-pad",
                        isFieldVisible: true,
                        width: "50",
                        calendarName: "car--calander-in",
                    },
                    validations: [
                        {
                            type: "required",
                            errorMessage: "This is required",
                        },
                        {
                            type: "regex",
                            pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                            errorMessage: "Please enter a valid format",
                        },
                        {
                            type: "date",
                            pattern: "DD/MM/YYYY",
                            errorMessage: "Please enter a valid format",
                        },
                        {
                            type: "range",
                            subType: "date",
                            min: "CURRENT_DATE",
                            max: `${moment().add(90, "days").format("DD/MM/YYYY")}`,
                            errorMessage: "Enter date less than 90 days from today",
                        },
                    ],
                    constraints: null,
                },
                {
                    fieldId: "proofType",
                    fieldType: "dropdown",
                    label: "Do you have a No Claims Certificate from the insurer ?",
                    info: "",
                    attributes: {
                        placeholder: "Select No Claims Certificate from the insurer",
                        notFormMember: false,
                        required: true,
                        defaultError: "No Claims Certificate from the insurer required",
                        isFieldVisible: true,
                        width: "50",
                    },
                    isSearchable: true,
                    fetch: true,
                    fetchOptions: {
                        url: `${base_url}user/no_claim_certificate/:isClaimMade/:uaeDrivingExperience`,
                        params: [
                            {
                                id: "isClaimMade",
                                value: null,
                            },
                            {
                                id: "uaeDrivingExperience",
                                value: null,
                            },
                        ],
                        idKey: "id",
                        valueKey: "name",
                        async: false,
                        method: "GET",
                    },
                    validations: [
                        {
                            type: "required",
                            errorMessage: "Proof Type is required",
                        },
                    ],
                    constraints: {
                        equations: [
                            {
                                equation:
                                    "(isBrandNew!=1||haveOtherVehicle==1)&&isClaimMade!=1&&(uaeDrivingExperience/12==1||uaeDrivingExperience/12>1)",
                                keys: [
                                    {
                                        type: "number",
                                        key: "isBrandNew",
                                    },
                                    {
                                        type: "number",
                                        key: "haveOtherVehicle",
                                    },
                                    {
                                        type: "number",
                                        key: "isClaimMade",
                                    },
                                    {
                                        type: "number",
                                        key: "uaeDrivingExperience",
                                    },
                                ],
                                id: "eq1",
                            },
                        ],
                        masterEquation: "eq1",
                    },
                    dependencies: [
                        {
                            id: "uaeDrivingExperience",
                            value: null,
                        },
                        {
                            id: "isClaimMade",
                            value: null,
                        },
                        {
                            id: "isBrandNew",
                            value: null,
                        },
                        {
                            id: "haveOtherVehicle",
                            value: null,
                        },
                    ],
                },
                {
                    fieldId: "previousPolicyType",
                    lineBreak: true,
                    fieldType: "dropdown",
                    dataType: "number",
                    label: "Your previous policy repair type",
                    info: "Select previous policy repair type",
                    attributes: {
                        placeholder: "Select Previous policy repair type",
                        notFormMember: false,
                        required: true,
                        defaultError: "Previous policy repair type is required",
                        isFieldVisible: true,
                        width: "50",
                    },
                    isSearchable: true,
                    fetch: true,
                    fetchOptions: {
                        url: `${base_url}car/repair_types/:enquiryId`,
                        params: [
                            {
                                id: "enquiryId",
                                value: null,
                            },
                        ],
                        idKey: "id",
                        valueKey: "name",
                        async: false,
                        method: "GET",
                    },
                    validations: [
                        {
                            type: "required",
                            errorMessage: "Previous policy repair type is required",
                        },
                    ],
                    constraints: {
                        equations: [
                            {
                                equation: "isBrandNew!=1",
                                keys: [
                                    {
                                        type: "string",
                                        key: "isBrandNew",
                                    },
                                ],
                                id: "eq1",
                            },
                        ],
                        masterEquation: "eq1",
                    },
                    dependencies: [
                        {
                            id: "isBrandNew",
                            value: null,
                        },
                    ],
                },
                {
                    fieldId: "isPreviousPolicyExpired",
                    fieldType: "dropdown",
                    dataType: "number",
                    label: "Has your existing policy expired?",
                    info: "",
                    attributes: {
                        placeholder: "Has your existing policy expired",
                        notFormMember: false,
                        required: true,
                        defaultError: "Existing policy expired is required",
                        isFieldVisible: true,
                        width: "50",
                    },
                    isSearchable: true,
                    fetch: true,
                    fetchOptions: {
                        url: `${base_url}user/radio_options`,
                        param: null,
                        idKey: "id",
                        valueKey: "name",
                        async: false,
                        method: "GET",
                    },
                    validations: [
                        {
                            type: "required",
                            errorMessage: "Existing policy expired is required",
                        },
                    ],
                    constraints: {
                        equations: [
                            {
                                equation: "isBrandNew!=1",
                                keys: [
                                    {
                                        type: "string",
                                        key: "isBrandNew",
                                    },
                                ],
                                id: "eq1",
                            },
                        ],
                        masterEquation: "eq1",
                    },
                    dependencies: [
                        {
                            id: "isBrandNew",
                            value: null,
                        },
                    ],
                },
            ],
        }
    ],
    next: {
        label: "Submit Details",
        type: "SUBMIT",
        config: {
            method: "PUT",
            url: `${base_url}user/enquiry`,
        },
        params: [],
    },
};

const additionQueJson = [{
    id: 0,
    label: 'Additional Details',
    json: additionQuestions,
    isError: false,
    next: null,
}];

export default additionQueJson;
