import React from 'react';
import {View, Text} from 'react-native';
import Strings from '../../../../utilities/Strings';

export const AttachmentsSection = ({queryDetailsData, style}) => {
  const attachments = queryDetailsData?.attachments || [];
  const hasAttachments = queryDetailsData?.hasAttachments || false;

  const getAttachmentsText = () => {
    if (attachments.length > 0) {
      return `${attachments.length} ${Strings.ATTACHMENT_PLURAL}`;
    }
    if (hasAttachments) {
      return Strings.ATTACHMENTS_AVAILABLE;
    }
    return Strings.NO_ATTACHMENTS;
  };

  return (
    <View style={style.attachmentsSection}>
      <Text style={style.attachmentsLabel}>{Strings.ATTACHMENTS}</Text>
      <Text style={style.attachmentsValue}>{getAttachmentsText()}</Text>
    </View>
  );
};

