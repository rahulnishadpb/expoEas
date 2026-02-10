import * as ActionTypes from '../actions/ActionTypes';

/**
 *  Enquiry reducers to maintain state
 */
const INITIAL_STATE = {
  isLoading: false,
  plans: [],
  selectedPlan: null,
  memberPolicyDetail: [],
  memberDetail: [],
  policyDetail: [],
  enquiries: null,
  limitedPay: null,
  isPlanLoading: false,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case ActionTypes.SUCCESS_SELECTED_PLAN:
      return {
        ...state,
        isLoading: false,
        selectedPlan: action.payload,
        isPlanLoading: false,
      };
    case ActionTypes.SUCCESS_GET_ENQUIRY:
      const memberDetail = getMemberDetails(action.payload);
      console.log('action.payload111', action.payload);
      return {
        ...state,
        enquiries: action.payload,
        isLoading: false,
        memberDetail: memberDetail,
        memberPolicyDetail:
          state.policyDetail && state.policyDetail.length
            ? [memberDetail, ...state.policyDetail]
            : [memberDetail],
      };
    case ActionTypes.LOADING_GET_ENQUIRY:
      return {
        ...state,
        isLoading: true,
      };
    case ActionTypes.FAILURE_GET_ENQUIRY:
      return {
        ...state,
        isLoading: false,
      };
    case ActionTypes.SUCCESS_PLAN:
      const plan = getPlan(action.payload, state.plans);
      const policyDetail = getPolicyDetail(action.payload);

      return {
        ...state,
        isLoading: false,
        plans: plan ? [...state.plans, plan] : state.plans,
        policyDetail: policyDetail,
        memberPolicyDetail: state.memberDetail
          ? [state.memberDetail, ...policyDetail]
          : policyDetail,
        isPlanLoading: false,
      };
    case ActionTypes.LOADING_PLAN:
      return {
        ...state,
        isLoading: true,
        isPlanLoading: true,
      };
    case ActionTypes.FAILURE_PLAN:
      return {
        ...state,
        isLoading: false,
        isPlanLoading: false,
      };
    case ActionTypes.SUCCESS_SUBMIT_ENQUIRY:
      return {
        ...state,
        isLoading: false,
      };
    case ActionTypes.FAILURE_SUBMIT_ENQUIRY:
      return {
        ...state,
        isLoading: false,
      };
    case ActionTypes.LOADING_SUBMIT_ENQUIRY:
      return {
        ...state,
        isLoading: true,
      };
    case ActionTypes.EMPTY_ENQUIRIES:
      return {
        ...state,
        enquiries: null,
      };
    case ActionTypes.CLEAR_PLAN_DETAIL:
      return INITIAL_STATE;
    default:
      return state;
  }
};

function getPlan(payload, plan) {
  if (!payload) {
    return null;
  }
  let limits =
    payload.limits && payload.limits.length
      ? payload.limits
      : payload.subLimits;
  if (limits && limits.length > 4) {
    limits = limits.slice(0, 4);
  }
  return {
    ...payload,
    checkoutPlan: {
      planLogo: payload.providerLogo,
      planName: payload.planName,
      policyWording: payload.tncDocUrl,
      limits: limits,
    },
  };
}

function getMemberDetails(payload) {
  if (!payload) {
    return null;
  }
  const {enquiries} = payload;
  if (enquiries && enquiries.length) {
    const enquiry = enquiries[0];
    const memberDetail = {
      headerTitle: 'Insured Member Details',
      headerData: [
        {
          key: 'Full Name',
          value: createMemberName(
            enquiry.firstName,
            enquiry.middleName,
            enquiry.lastName,
          ),
        },
        {
          key: 'Gender',
          value: getValue(enquiry.gender),
        },
        {
          key: 'Marital Status',
          value: getValue(enquiry.maritalStatus),
        },
        {
          key: 'Date Of Birth',
          value: enquiry.dateOfBirth,
        },
        {
          key: 'Nationality',
          value: getValue(enquiry.homeCountry),
        },
        {
          key: 'Occupation',
          value: getValue(enquiry.employmentType),
        },
        {
          key: 'Nature Of Occupation',
          value: getValue(enquiry.professionType),
        },
        {
          key: `${
            enquiry?.incomeUnit == 'MONTHLY' ? 'Monthly' : 'Annual'
          } Income`,
          value: enquiry?.income,
        },
        {
          key: 'Smoker',
          value: getValue(enquiry.smoker),
        },
        {
          key: 'Email',
          value: enquiry.email,
        },
        {
          key: 'Mobile Number',
          value: enquiry.mobileNumber,
        },
        {
          key: 'City',
          value: getValue(enquiry.city),
        },
        {
          key: 'Zone',
          value: getValue(enquiry.zone),
        },
      ],
    };
    return memberDetail;
  }
  return null;
}

function getPolicyDetail(payload) {
  let policyDetail = [];
  if ((payload && !payload.tabs) || !payload) {
    return policyDetail;
  }
  const policyTabs = payload.tabs.filter(tab => {
    return tab.name == 'Policy Details';
  });
  if (policyTabs && policyTabs.length && policyTabs[0].content) {
    const content = policyTabs[0].content;
    for (let i = 0; i < content.length; i++) {
      const headerObj = {
        headerTitle: content[i].name,
      };
      let headerData = [];
      const subGroups = content[i].subGroups;
      if (subGroups) {
        for (let j = 0; j < subGroups.length; j++) {
          const features = subGroups[j].features;
          const subGroupName = subGroups[j].name;
          if (subGroupName) {
            const headerDataObj = {
              key: subGroupName,
            };
            let headerDataObjValue = null;
            for (let k = 0; k < features.length; k++) {
              const feature = features[k];
              if (feature.value && feature.key) {
                headerDataObjValue = `${feature.key}: ${feature.value}`;
              } else if (feature.value) {
                headerDataObjValue = `${feature.value}`;
              }
            }
            headerDataObj.value = headerDataObjValue;
            headerData.push(headerDataObj);
          } else {
            headerData.push(...features);
          }
        }
      }
      headerObj.headerData = headerData;
      policyDetail.push(headerObj);
    }
  }
  return policyDetail;
}

function getValue(key) {
  if (key && key.name) {
    return key.name;
  }
  return null;
}

function createMemberName(firstName, middleName, lastName) {
  let fullName = '';
  if (firstName) {
    fullName = `${firstName}`.trim();
  }
  if (middleName) {
    fullName = `${fullName} ${middleName}`.trim();
  }
  if (lastName) {
    fullName = `${fullName} ${lastName}`.trim();
  }
  return fullName;
}
