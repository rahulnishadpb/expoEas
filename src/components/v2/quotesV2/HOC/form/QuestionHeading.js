import React from 'react';

import { Text } from 'react-native';
import { useDetailTab } from '../ProductWise_Json/TabsHOC';

const  QuestionHeading = ( { question, validation, isInteranl } ) =>  {
  const { ipData: { isInternalIp }, countryProductId } = useDetailTab();

  let isInternal = '';
  if ([7, 8].includes(countryProductId)) {
    isInternal = isInternalIp === isInteranl ? `internal` : '';
  }

  return (
    <Text>{question}
      {validation?.length === 0 && <Text>(Optional)</Text>}
    </Text>
  )
}

export default QuestionHeading;
