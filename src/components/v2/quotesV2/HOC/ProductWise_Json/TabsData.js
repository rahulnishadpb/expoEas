import {termPersonalDetails} from './5';
import {BikeInsurancePersonalDetails} from './6';
import {PersonalDetails, VehicleDetails} from './1';
import { HealthFamilyDetails, HealthMemberDetails, PersonalDetail } from './EditJsons';
import {COUNTRY_PRODUCT_IDS} from '../../../../../utilities/Constants';
import {
  beforeJourney10tripDetails,
  travelMemberDetails,
  travelPersonalDetails,
  tripDetails,
} from './2';
import { BasicDetail,CarDetails, EmploymentDetails } from './TabsJson';
import { investmentPersonalDetails } from './4';
import { coverageDetails, homeInsurancePersonalDetails, propertyDetails } from './14';

const commonTabData = countryProductId => [
  {
    id: 0,
    label: 'Basic Details',
    json: BasicDetail[countryProductId],
    isError: false,
    next: 1,
  },
  {
    id: 1,
    label: 'Employment Details',
    json: EmploymentDetails[countryProductId],
    isError: false,
    next: 2,
  },
];

export const TAB_DATA = {
  7: commonTabData(7),
  8: commonTabData(8),
  // Used for leads created from WhatsApp. JSON data is received from the API, refer handleFallbackQuestionPupup.
  3: [
    {
      id: 0,
      label: 'Basic Details',
      json: {},
      isError: false,
      next: null,
    },
  ],
  1: [
    {
      id: 0,
      label: 'Personal Details',
      json: BasicDetail[1],
      isError: false,
      next: 1,
    },
    {
      id: 1,
      label: 'Car Details',
      json: CarDetails[1],
      isError: false,
      next: 2,
    },
  ],
  4: [
    {
      id: 0,
      label: 'Personal Details',
      json: BasicDetail[4],
      isError: false,
      next: null,
    },
  ],
  2: [
    {
      id: 0,
      label: 'Trip Details',
      json: tripDetails,
      isError: false,
      next: null,
    },
  ],
};

export const EDIT_DETAIL_TAB_DATA = (
  countryProductId,
  clickedDetails,
  healthCategory,
  enquiry,
) => {
  let data = [];
  if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_3) {
    data.push({
      id: 0,
      label: 'Personal Details',
      json: PersonalDetail[3],
      isError: false,
      next: 1,
    });
    if (healthCategory == 1 || healthCategory == 4) {
      //family case
      data.push({
        id: 1,
        label: 'Insured Details',
        json: HealthFamilyDetails[countryProductId],
        isError: false,
        next: 2,
      });
    } else if (healthCategory != 4) {
      //domestic worker case
      data.push({
        id: 1,
        label: 'Member Details',
        json: HealthMemberDetails[countryProductId],
        isError: false,
        next: 2,
      });
    }
  } else if (countryProductId == COUNTRY_PRODUCT_IDS.PRODUCT_ID_1) {
    if (clickedDetails === 'carPersonalDetail') {
      data = [
        {
          id: 0,
          label: 'Personal Details',
          json: PersonalDetails,
          isError: false,
          next: null,
        },
      ];
    } else if (clickedDetails === 'carDetails') {
      data = [
        {
          id: 0,
          label: 'Car Details',
          json: VehicleDetails,
          isError: false,
          next: null,
        },
      ];
    } else {
      data = [
        {
          id: 0,
          label: 'Personal Details',
          json: PersonalDetails,
          isError: false,
          next: 1,
        },
        {
          id: 1,
          label: 'Car Details',
          json: VehicleDetails,
          isError: false,
          next: 2,
        },
      ];
    }
  } else if (
    countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_2
  ) {
    if (clickedDetails === 'travelPersonalDetails') {
      data = [
        {
          id: 0,
          label: 'Personal Details',
          json: travelPersonalDetails,
          isError: false,
          next: null,
        },
      ];
    } else if (clickedDetails === 'tripDetails') {
      data = [
        {
          id: 0,
          label: 'Trip Details',
          json: beforeJourney10tripDetails,
          isError: false,
          next: null,
        },
      ];
    } else {
      data = [
        {
          id: 0,
          label: 'Personal Details',
          json: travelPersonalDetails,
          isError: false,
          next: 1,
        },
      ];
      if (enquiry?.journeyType >= 10) {
        data.push({
          id: 1,
          label: 'Trip Details',
          json: tripDetails,
          isError: false,
          next: null,
        });
        data.push({
          id: 2,
          label: 'Member Details',
          json: travelMemberDetails,
          isError: false,
          next: null,
        });
      } else {
        data.push({
          id: 1,
          label: 'Trip Details',
          json: beforeJourney10tripDetails,
          isError: false,
          next: null,
        });
      }
    }
  } else if (
    countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 ) {
    data = [
      {
        id: 0,
        label: 'Personal Details',
        json: termPersonalDetails,
        isError: false,
        next: null,
      },
    ];
  } else if (
    countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_6
  ) {
    data = [
      {
        id: 0,
        label: 'Personal Details',
        json: BikeInsurancePersonalDetails,
        isError: false,
        next: null,
      },
    ];
  } else if (
    countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_4 ) {
    data = [
      {
        id: 0,
        label: 'Personal Details',
        json: investmentPersonalDetails,
        isError: false,
        next: null,
      },
    ];
  }  else if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_14) {
    if (clickedDetails === "personalDetails") {
      data = [{
        id: 0,
        label: 'Personal Details',
        json: homeInsurancePersonalDetails,
        isError: false,
        next: null,
      }]
    } else if (clickedDetails === "coverageDetails") {
      data = [{
        id: 0,
        label: 'Coverage Details',
        json: coverageDetails,
        isError: false,
        next: 1,
      },{
        id: 1,
        label: 'Property Details',
        json: propertyDetails,
        isError: false,
        next: null,
      }]
    } else {
      data = [
        {
          id: 0,
          label: 'Personal Details',
          json: homeInsurancePersonalDetails,
          isError: false,
          next: 1,
        },
        {
          id: 1,
          label: 'Coverage Details',
          json: coverageDetails,
          isError: false,
          next: 2,
        },{
          id: 2,
          label: 'Property Details',
          json: propertyDetails,
          isError: false,
          next: null,
        }
      ]
    }
  }
  return data;
};
