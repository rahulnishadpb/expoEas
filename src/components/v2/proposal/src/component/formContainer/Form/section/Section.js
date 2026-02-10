import React, { memo, forwardRef } from 'react';
import { useForm } from '../FormContext';
import Row from '../row/row';
import Title from './Title';
import { View } from 'react-native';


const Section = React.forwardRef(({ sections }, ref) => {
  const { constraints } = useForm();

  function getRowName( uuid ) {
    return Object.values(constraints).some(field => field.sectionId === uuid && field.valid);
  }

  return (
    <>
      {
        sections.map(
          ( { forms, name, uuid }, sectionIndex ) => (
            <View key={uuid}>
              {
                !!name && getRowName(uuid) &&
                <Title
                  title={name}
                  forms={forms}
                />
              }
              {
                forms.map(
                  ( form, formIndex ) => {
                    return (
                      <View key={form.uuid ? form.uuid : formIndex} style={{}}>
                        {
                          form.rows.map(
                            ( row, rowIndex ) => (
                              <Row
                                sectionIndex={sectionIndex}
                                formIndex={formIndex}
                                rowIndex={rowIndex}
                                key={`${name}-${rowIndex}`}
                                rows={row}
                                sectionId={uuid}
                                ref={ref}
                              />
                            )
                          )
                        }
                      </View>
                    );
                  }
                )
              }
            </View>
          ))
      }
    </>
  );
});

export default memo(Section);

