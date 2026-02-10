import moment from 'moment';

const calculateDateDifference = (date1, date2) =>
  Math.abs(moment(date1).diff(moment(date2), 'days'));

export const processPolicyData = (data, setActivePolicies, setInactivePolicies) => {
  // Handle different response structures
  let policiesData = data;

  // If data has a structure like { data: [...] } or { policies: [...] }
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    policiesData = data.data || data.policies || data.result || data;
  }

  if (!policiesData?.length) {
    return [];
  }

  const processedData = policiesData.map((item, index) => {
    const keyNames = ['plan', 'cover', 'premium', 'status'];
    const titleNameObj = {
      plan: 'Plan',
      cover: 'Cover',
      premium: 'Premium',
      status: 'Status',
    };

    const renderRowData = keyNames
      .filter(key => key in item)
      .map(key => ({
        title: titleNameObj[key],
        value: item[key],
      }));

    // Map product types to categories
    const getProductType = (countryProductId) => {
      const typeMap = {
        1: 'Car',
        2: 'Travel',
        3: 'Health',
        4: 'Investment',
        5: 'Term',
        6: 'Bike',
      };
      return typeMap[countryProductId] || 'Other';
    };

    const safeItem = {
      ...item,
      id: item.id || `policy-${index}`,
      pbMatrixLeadId: item.pbMatrixLeadId || `lead-${index}`,
      renderRowData,
      productType: getProductType(item.countryProductId),
      cover: item.cover || item.sumAssured || 'N/A',
      premium: item.premium || item.premiumAmount || 'N/A',
      vehicle: item.vehicleModel || item.vehicleNumber || null,
    };
    return safeItem;
  });

  const [activeResp, inActiveResp] = processedData.reduce(
    ([active, inactive], item) => {
      if (item.policyStatus === 'Active') {
        active.push(item);
      } else {
        inactive.push(item);
      }
      return [active, inactive];
    },
    [[], []],
  );

  const sortByDate = (a, b) => {
    const currentDate = moment();
    const daysDiffA = calculateDateDifference(
      moment(a.policyEndDate),
      currentDate,
    );
    const daysDiffB = calculateDateDifference(
      moment(b.policyEndDate),
      currentDate,
    );
    return daysDiffA - daysDiffB;
  };
  activeResp.sort(sortByDate);
  inActiveResp.sort(sortByDate);

  // Set active and inactive policies separately
  setActivePolicies(activeResp);
  setInactivePolicies(inActiveResp);

  return [...activeResp, ...inActiveResp];
};

export const processQueryData = (tickets) => {
  return tickets?.map(item => {
    const renderRowData = [];
    const keyNames = ['plan', 'ticketId', 'startedOn', 'ticketStatus'];
    const titleNameObj = {
      plan: 'Plan',
      ticketId: 'TicketId',
      startedOn: 'StartedOn',
      ticketStatus: 'Status',
    };

    keyNames?.forEach(key => {
      if (key in item) {
        renderRowData.push({
          title: titleNameObj[key],
          value: item[key],
        });
      }
    });

    return {...item, renderRowData};
  }) || [];
};

 export const processRecentSearchData = (data) => {
  // Handle different response structures
  let recentSearchData = data;

  // If data has a structure like { data: [...] } or { recentSearches: [...] }
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    recentSearchData = data.data || data.recentSearches || data.result || data;
  }

  if (!recentSearchData?.length) {
    return [];
  }

  // Process and sort by date (most recent first)
  const processedData = recentSearchData
    .map((item, index) => {
      const safeItem = {
        ...item,
        id: item.id || `recent-search-${index}`,
        url: item.url || item.deepLink || null,
        text: item.text || item.title || item.productName || '',
        subText: item.subText || item.productName || item.supplierName || '',
        productName: item.productName || '',
        date: item.bookedOn || item.visitedOn || item.date || new Date().toISOString(),
        countryProductId: item.countryProductId || null,
      };
      return safeItem;
    })
    .sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateB - dateA; // Most recent first
    });

  return processedData;
};

export const processPaymentData = (data) => {
  // Handle different response structures
  let paymentData = data;

  // If data has a structure like { data: [...] }
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    paymentData = data.data || data.payments || data.result || data;
  }

  if (!paymentData?.length) {
    return [];
  }

  // Filter valid payments (must have cardDetails, pgOrderId, pbLeadId)
  const validPayments = paymentData.filter(
    item => item?.cardDetails && item?.pgOrderId && item?.pbLeadId,
  );

  // Process payment data
  const processedData = validPayments.map((item, index) => {
    const safeItem = {
      ...item,
      id: item.id || `payment-${index}`,
      pgOrderId: item.pgOrderId,
      pbLeadId: item.pbLeadId,
      countryProductId: item.countryProductId,
      planName: item.planName || 'N/A',
      product: item.product || 'N/A',
      cover: item.cover,
      supplierLogo: item.supplierLogo || '',
      cardDetails: item.cardDetails,
    };
    return safeItem;
  });

  return processedData;
};

export const processAdvisorData = (data) => {
  // Handle null or undefined
  if (!data) {
    return [];
  }

  // Handle case where data has callHistory and chatHistory properties (like DUMMY_DATA)
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    // Check if it has callHistory or chatHistory properties
    if (data.callHistory || data.chatHistory) {
      const callHistory = data.callHistory || [];
      const chatHistory = data.chatHistory || [];

      if (callHistory.length === 0 && chatHistory.length === 0) {
        return [];
      }

      // Process calls and chats
      const calls = callHistory.map(item => ({
        ...item,
        id: item.id || `call-${item.callDate || Date.now()}`,
        countryProductId: item.countryProductId || 1,
        date: item.callDate || item.date,
        agentName: item.agentName || 'N/A',
        isCall: true,
      }));

      const chats = chatHistory.map(item => ({
        ...item,
        id: item.id || `chat-${item.receivedOn || Date.now()}`,
        countryProductId: item.countryProductId || 1,
        date: item.receivedOn || item.date,
        agentName: item.userName || 'N/A',
        isCall: false,
      }));

      // Sort by closest date to today
      const allItems = [...calls, ...chats];
      const sortedItems = allItems.sort((a, b) => {
        const now = moment();
        return Math.abs(moment(a.date).diff(now, 'days')) - Math.abs(moment(b.date).diff(now, 'days'));
      });

      return sortedItems;
    }

    // Handle other object structures like { data: [...] } or { communicationData: [...] }
    const extractedData = data.data || data.communicationData || data.result;
    if (extractedData) {
      return processAdvisorData(extractedData);
    }
  }

  // Handle array response
  if (Array.isArray(data) && data.length > 0) {
    return data.map((item, index) => ({
      ...item,
      id: item.id || `advisor-${index}`,
      countryProductId: item.countryProductId || 1,
      date: item.date || item.callDate || item.receivedOn,
      isCall: item.isCall !== undefined ? item.isCall : !!item.callDate,
    }));
  }

  return [];
};

export const processRaiseQueryData = (data) => {
  // Handle different response structures
  let policiesData = data;

  // If data has a structure like { data: [...] } or { policies: [...] }
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    policiesData = data.data || data.policies || data.result || data;
  }

  if (!policiesData?.length) {
    return [];
  }

  // Process policy data
  const processedData = policiesData.map((item, index) => {
    const keyNames = ['planName', 'cover', 'premium', 'status'];
    const titleNameObj = {
      planName: 'Plan',
      cover: 'Cover',
      premium: 'Premium',
      status: 'Status',
    };

    const renderRowData = keyNames
      .filter(key => key in item)
      .map(key => ({
        title: titleNameObj[key],
        value: item[key],
      }));

    return {
      ...item,
      id: item.id || `policy-${index}`,
      renderRowData,
    };
  });

  return processedData;
};
