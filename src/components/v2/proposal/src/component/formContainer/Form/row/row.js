import React, { memo, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { createPath } from '../../../../helper/form.helper';
import Fields from '../field/Field';
import { useForm } from '../FormContext';
import { View } from 'react-native';
import createStyles from './style';

const Row = React.forwardRef(({ rows, sectionIndex, rowIndex, formIndex, sectionId } , ref) => {
  const { constraints } = useForm();
  const isInternalIp = useSelector(state => state.enquiry.indianIp.isInternalIp);
  const styles = useMemo(() => createStyles(), []);


  return (
    <View style={styles.container}>
      {
        rows
          .fields
          .map(
            ( _field, index ) => {
              const path = createPath(sectionIndex, formIndex, rowIndex, index);

              if (_field.attributes.internal && !isInternalIp) {return null;}
              if (!constraints[path].valid) {return null;}
            
              const isMobileWidth = '100%'
              
              return (
                <View
                  data-path={path}
                  id={path}
                  style={[
                    styles.fieldContainer,
                    styles.fieldContainerMobile 
                  ]}
                  key={index}
                >
                  <Fields
                    path={path}
                    field={_field}
                    key={_field.fieldId}
                    sectionId={sectionId}
                    ref={ref}
                  />
                </View>
              );
            }
          )
      }
    </View>
  );
});

export default memo(Row);
