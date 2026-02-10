import React from 'react';import { COUNTRY_PRODUCT_IDS } from '../../../../lib/constant';
import { isLeadPosp } from '../../../../lib/utils';
import { Image, Text, View } from 'react-native';
import { Link } from '@react-navigation/native';
import createStyles from './style';
import {SvgUri} from 'react-native-svg';



const PB_CARS24 = 'pbcars24';
const style = createStyles();
const carNextStep = {
  point1: "Upload the required documents and ensure all fields are validated before submitting the form.",
  point2: "Our advisor and insurer will carefully review the uploaded documents. If any additional information is needed, our team will contact you.",
  point3: " Your insurance policy will be issued and sent to you within 24 hours."
}

function NextStep({ enquiry, tat }) {

  let otherNextStep = {
    point1: "Upload the documents required by the insurer for issuing your policy.",
    point2: "Fill in the additional required details and check the ones that are already filled.",
    point3: `Your Insurance policy will be issued and sent to you within${tat}. 
    In case there is a delay due to any exception or need for any additional details, 
    our team wil get in touch with you.`,
  }


  const { utmSource = "", userSelections = [], supplierId, planId, countryProductId } = enquiry;
  const isReferral = !!userSelections[0]?.isReferral || false;

  if (isLeadPosp(utmSource)) return;
  const showExtraSteps = utmSource !== 'PB_CARS24';
  const isProduct1 = countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1;

  return (
    <View style={style.container}>
      <Text style={style.title}>What to expect next?</Text>

      <View style={style.stepWrapper}>
        {showExtraSteps && (
          <View style={style.step}>
              <SvgUri
              width="24"
              style={style.icon}
              height="24"
              uri={'https://cdnqa.policybazaar.ae/proposal/new/static/media/upload-doc-icon.f9cf750946dcf97169b50f435afd2741.svg' }
            />
            {/* <Image source={require('./icons/upload-doc.png')} style={style.icon} /> */}
            <Text style={style.stepText}>
              {isProduct1 ? carNextStep.point1 : otherNextStep.point1}
            </Text>
          </View>
        )}

        {showExtraSteps && (
          <View style={style.step}>
             <SvgUri
              width="24"
              height="24"
              style={style.icon}
              uri={ 'https://cdnqa.policybazaar.ae/proposal/new/static/media/additional-detail.bff733525c992a1ac910c79d4ee0981b.svg' }
            />
            <Text style={style.stepText}>
              {isProduct1 ? carNextStep.point2 : otherNextStep.point2}
            </Text>
          </View>
        )}

        <View style={style.step}>
           <SvgUri
              width="24"
              height="14"
              style={style.icon}
              uri={'https://cdnqa.policybazaar.ae/proposal/new/static/media/icon-phone.9ae715a8bd24b984a84e7bbe77be09e2.svg' }
            />
          <Text style={style.stepText}>
            {
              isReferral
                ? "Post successful underwriting, if your case is accepted you will receive your final policy copy via email."
                : (supplierId === 64 && planId === 846)
                  ? "You can download your insurance policy instantly. In case there is a delay due to any exception or need for any additional details, our team will get in touch with you."
                  : showExtraSteps
                    ? (isProduct1 ? carNextStep.point3 : otherNextStep.point3)
                    : "Your Insurance policy will be issued and emailed to you shortly. For any further support, please email us at cars24@policybazaar.ae."
            }
          </Text>
        </View>
      </View>
    </View>
  )
}

export default NextStep;
