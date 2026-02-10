import React from 'react';
import {FlatList} from 'react-native';

const AccordionFieldsList = React.memo(({
  fields,
  renderFormField,
  listKey,
}) => (
  <FlatList
    data={fields}
    keyExtractor={(field) => field.fieldId}
    renderItem={({item: field}) => renderFormField({field})}
    scrollEnabled={false}
    listKey={listKey}
  />
));

export default AccordionFieldsList;

