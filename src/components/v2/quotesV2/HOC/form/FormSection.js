import React, {useMemo} from 'react';
import {View, Text, ScrollView} from 'react-native';
import QuestionHeading from './QuestionHeading';
import FormFields from './FormFields';
import {useSelector} from 'react-redux';
import createStyles from './FormStyle';

const FormSection = props => {
  if (!props?.tab?.json) {
    return null;
  }
  const {
    tab: {json},
  } = props;
  const style = useMemo(() => createStyles(), []);
  // ===============
  const groupFieldsByRow = fields => {
    const rows = [];
    let currentRow = [];
    let currentWidth = 0;

    fields.forEach(field => {
      const width = parseFloat(
        field?.attributes?.width?.replace('%', '') || '100',
      );

      if (currentWidth + width > 100) {
        rows.push(currentRow);
        currentRow = [field];
        currentWidth = width;
      } else {
        currentRow.push(field);
        currentWidth += width;
      }
    });

    if (currentRow.length) {
      rows.push(currentRow);
    }

    return rows;
  };
  // ===============
  return (
    <ScrollView style={{flex: 1}} nestedScrollEnabled={true}>
      <View style={[{flex: 1}, style.formSection]}>
        {json?.forms?.map((item, index) => {
          return (
            <React.Fragment key={index}>
              {item.question && (
                <QuestionHeading
                  question={item.question}
                  isInteranl={item.attributes?.isInternal || null}
                />
              )}
              {groupFieldsByRow(item?.fields)?.map((row, rowIndex) => (
                <View
                  key={`row_${index}_${rowIndex}`}
                  style={{
                    flexDirection: 'row',
                    flexWrap: 'nowrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    marginBottom: 1,
                  }}>
                  {row.map((field, fieldIndex) => (
                    <React.Fragment key={`${index}_${fieldIndex}`}>
                      {!!field?.attributes?.isFieldVisible && (
                        <View
                          style={{
                            width: field?.attributes?.width || '100%',
                            paddingHorizontal: 4,
                            marginTop: field?.attributes?.marginTop || 0, // ✅ Read from JSON
                          }}>
                          {!!field.question && (
                            <QuestionHeading
                              question={field.question}
                              validation={field.validations}
                              isInteranl={field.attributes?.isInternal || null}
                            />
                          )}
                          <FormFields field={field} refUrl={props.refUrl}/>
                        </View>
                      )}
                    </React.Fragment>
                  ))}
                </View>
              ))}
            </React.Fragment>
          );
        })}
      </View>
    </ScrollView>
  );
};

export default FormSection;
