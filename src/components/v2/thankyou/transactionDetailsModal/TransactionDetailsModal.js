import React, {useState, useEffect, useMemo} from 'react';
import {View, Text, ScrollView, TouchableOpacity} from 'react-native';
import moment from 'moment';
import {getTransactionDetails} from '../api/thankYouApiCall';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';
import getColors from '../../../../utilities/Color';

const TransactionDetailsModal = ({
  planData,
  enquiries,
  paymentHanlder,
  enquiryId,
  refUrl,
  ...props
}) => {
  console.log(paymentHanlder, 'paymentHanlderpaymentHanlder');
  const style = useMemo(() => createStyles(), []);
  const [transactionData, setTransactionData] = useState();
  const [openTab, setOpenTab] = useState([]);
  const [groupedData, setGroupedData] = useState([]);
  const Colors = getColors();

  const tHeading = [
    'Installment',
    'TransactionDate & Time',
    'Paid Premium',
    'Pay at',
    'Status',
    'Action',
  ];

  useEffect(() => {
    if (enquiryId && refUrl) {
      let params = {
        enquiryId: enquiryId,
      };
      getTransactionDetails(params, refUrl)
        .then(res => {
          setTransactionData(res);
        })
        .catch(err => {
          console.log(err, 'error');
        });
    }
  }, []);

  useEffect(() => {
    if (transactionData) {
      createData();
    }
  }, [transactionData]);

  const createData = () => {
    const groupByRenewalYear = transactionData?.installments.reduce(
      (acc, curr, index) => {
        if (!acc.pbmatrixArray.includes(curr.pbMatrixLeadId)) {
          acc.pbmatrixArray.push(curr.pbMatrixLeadId);
        }
        if (acc.pbmatrixObj[curr.pbMatrixLeadId]) {
          acc.pbmatrixObj[curr.pbMatrixLeadId].push(curr);
        } else {
          acc.pbmatrixObj[curr.pbMatrixLeadId] = [curr];
        }
        return acc;
      },
      {
        pbmatrixArray: [],
        pbmatrixObj: {},
      },
    );
    setGroupedData(groupByRenewalYear);
    setOpenTab([groupByRenewalYear?.pbmatrixArray.length - 1]);
  };

  const handleTab = index => {
    if (openTab?.includes(index)) {
      setOpenTab(openTab?.filter(i => i != index));
    } else setOpenTab([...openTab, index]);
  };

  const ordinal_suffix_of = i => {
    var j = i % 10,
      k = i % 100;
    if (j == 1 && k != 11) {
      return i + 'st';
    }
    if (j == 2 && k != 12) {
      return i + 'nd';
    }
    if (j == 3 && k != 13) {
      return i + 'rd';
    }
    return i + 'th';
  };

  const checkStatus = isPaid => {
    if (isPaid) return 'Success';
    return '-';
  };

  const payAt = deductedBy => {
    if (deductedBy === 'PB') return 'Policybazaar';
    if (deductedBy === null) return '-';
    return deductedBy;
  };

  const returnDateAndTime = paymentAt => {
    if (!paymentAt) return '-';
    const formatstr = 'DD-MMM-YY  h:mm:ss a';
    let dt = moment(paymentAt);
    dt = dt.format(formatstr);
    return dt;
  };

  const redirectToPG = details => {
    return transactionData?.settlementIds?.includes(details.settlementId)
      ? props.onSubmit()
      : null;
  };

  const returnPayText = details => {
    const payText = details.isPaid
      ? 'Paid'
      : details.settlementId
      ? 'Pay Now'
      : '-';
    const payButton = transactionData?.settlementIds?.includes;
    details.settlementId ? 'paid-now' : details.isPaid ? 'paid-text' : 'box';
    return (
      <TouchableOpacity onPress={() => redirectToPG(details)}>
        <Text style={style.payButton}>{payText}</Text>
      </TouchableOpacity>
    );
  };

  const returnHeaderDetails = (title, type, value) => {
    return (
      <View>
        <Text style={style.subtitleText}>{title}</Text>
        <View style={style.viewPolicyContainer}>
          <Text style={style.typeText}>{type}</Text>
          <Text>{value}</Text>
        </View>
      </View>
    );
  };

  const calculateWidth = text => {
    // You might use a more accurate width calculation method
    // Here's a simple example based on text length
    return text.length * 12; // Adjust this multiplier as needed
  };
  let newWidthsArray = [];
  let count = 0;
  return (
    <View style={{backgroundColor: 'white'}}>
      <Text style={style.subtitleText}>{Strings.TRANSACTION_DETAILS}</Text>
      <View style={style.greyline}></View>
      <View style={style.transactionDetailsContainer}>
        <View>
          {returnHeaderDetails(
            'LeadID',
            transactionData?.installments?.[0]?.pbMatrixLeadId,
          )}
          {returnHeaderDetails(
            'Payment Frequency',
            planData?.paymentFrequency?.unit,
          )}
          {returnHeaderDetails(
            'Due Date',
            returnDateAndTime(transactionData?.dueDate)?.split(/ (.*)/)?.[0],
          )}
        </View>
      </View>
      <View style={{maxHeight: '50%'}}>
        <ScrollView
          indicatorStyle={'black'}>
          <View style={style.transactionDetailsContainer}>
            {groupedData.pbmatrixArray?.map((item, index) => {
              return (
                <View>
                  <View style={style.installmentYearSection}>
                    <Text style={style.installYearText}>
                      {ordinal_suffix_of(index + 1)}
                      {Strings.YEAR} ({item}){' '}
                    </Text>
                    <TouchableOpacity
                      style={style.checkmarkContainer}
                      onPress={() => handleTab(index)}>
                      <Text style={style.checkmark}>+</Text>
                    </TouchableOpacity>
                  </View>

                  {openTab?.includes(index) && (
                    <View style={style.installmentTableContainer}>
                      <ScrollView
                        indicatorStyle={'black'}
                        horizontal
                        showsHorizontalScrollIndicator={false}>
                        <View>
                          {groupedData.pbmatrixObj[item].map(
                            (details, index) => {
                              count += 1;
                              return (
                                <View>
                                  <View style={{flexDirection: 'row'}}>
                                    {index == 0 &&
                                      tHeading.map((title, i) => {
                                        newWidthsArray.push(
                                          calculateWidth(title),
                                        );
                                        return (
                                          <>
                                            <View
                                              style={[
                                                style.headingContainer,
                                                {
                                                  width: calculateWidth(title),
                                                },
                                              ]}>
                                              <Text
                                                style={style.headingTitleText}
                                                key={i}>
                                                {title}
                                              </Text>
                                            </View>
                                          </>
                                        );
                                      })}
                                  </View>
                                  <View
                                    style={[
                                      style.tableRowSection,
                                      {
                                        backgroundColor:
                                          index % 2 == 0
                                            ? Colors.WHITE
                                            : Colors.LIGHT_GRAY,
                                      },
                                    ]}
                                    key={index}>
                                    <View
                                      style={[
                                        style.headingContainer,
                                        {width: newWidthsArray[0]},
                                      ]}>
                                      <Text style={style.text1}>
                                        {ordinal_suffix_of(count)}
                                        {Strings.INSTALLMENT}
                                      </Text>
                                    </View>
                                    <View
                                      style={[
                                        style.headingContainer,
                                        {width: newWidthsArray[1]},
                                      ]}>
                                      <Text style={style.text1}>
                                        {returnDateAndTime(details?.paymentAt)}
                                      </Text>
                                    </View>
                                    <View
                                      style={[
                                        style.headingContainer,
                                        {width: newWidthsArray[2]},
                                      ]}>
                                      <Text style={style.text1}>
                                        {details?.installmentAmount
                                          ? `AED ${details?.installmentAmount}`
                                          : '-'}
                                      </Text>
                                    </View>
                                    <View
                                      style={[
                                        style.headingContainer,
                                        {width: newWidthsArray[3]},
                                      ]}>
                                      <Text style={style.text1}>
                                        {payAt(details?.deductedBy)}
                                      </Text>
                                    </View>
                                    <View
                                      style={[
                                        style.headingContainer,
                                        {width: newWidthsArray[4]},
                                      ]}>
                                      <Text style={style.text1}>
                                        {checkStatus(details?.isPaid)}
                                      </Text>
                                    </View>
                                    <View
                                      style={[
                                        style.headingContainer,
                                        {width: newWidthsArray[4]},
                                      ]}>
                                      <View>
                                        <Text style={style.paidText}>
                                          {returnPayText(details)}
                                        </Text>
                                      </View>
                                    </View>
                                  </View>
                                </View>
                              );
                            },
                          )}
                        </View>
                      </ScrollView>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        </ScrollView>
        <View>
          <TouchableOpacity
            style={style.bottomPremiumButton}
            onPress={() => {
              paymentHanlder();
            }}>
            <Text style={style.bottomPremiumButtonText}>{Strings.PAY_NOW}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default TransactionDetailsModal;
