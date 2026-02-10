import React from 'react';
import {View, Text} from 'react-native';
import {
  getTicketId,
  NO_VALUE,
} from '../utils/queryDetailsUtils';
import Strings from '../../../../utilities/Strings';
import {CommentSection} from './CommentSection';
import {AttachmentsSection} from './AttachmentsSection';

export const QueryDetailsContent = ({
  queryDetailsData,
  isShowMore,
  onShowMore,
  onShowLess,
  style,
}) => {
  const queryId = getTicketId(queryDetailsData);
  const startedOn =
    queryDetailsData?.queries?.[0]?.grid?.[1]?.value ||
    queryDetailsData?.startedOn ||
    queryDetailsData?.createdDate ||
    NO_VALUE;
  const lastUpdated =
    queryDetailsData?.queries?.[0]?.grid?.[2]?.value ||
    queryDetailsData?.lastUpdated ||
    queryDetailsData?.updatedDate ||
    NO_VALUE;
  const status =
    queryDetailsData?.queries?.[0]?.grid?.[3]?.value ||
    queryDetailsData?.status ||
    queryDetailsData?.ticketStatus ||
    NO_VALUE;
  const concern =
    queryDetailsData?.queries?.[0]?.concern ||
    queryDetailsData?.concern ||
    NO_VALUE;
  const issue =
    queryDetailsData?.queries?.[0]?.issue ||
    queryDetailsData?.issueName ||
    NO_VALUE;

  return (
    <View style={style.queryDetailsContent}>
      <View style={style.detailsGrid}>
        <View style={style.detailRow}>
          <Text style={style.detailLabel}>{Strings.QUERY_ID}</Text>
          <Text style={style.detailValue}>{queryId || NO_VALUE}</Text>
        </View>
        <View style={style.detailRow}>
          <Text style={style.detailLabel}>{Strings.STARTED_ON}</Text>
          <Text style={style.detailValue}>{startedOn}</Text>
        </View>
        <View style={style.detailRow}>
          <Text style={style.detailLabel}>{Strings.LAST_UPDATED_ON}</Text>
          <Text style={style.detailValue}>{lastUpdated}</Text>
        </View>
        <View style={style.detailRow}>
          <Text style={style.detailLabel}>{Strings.STATUS}</Text>
          <Text style={style.detailValue}>{status}</Text>
        </View>
        <View style={style.detailRow}>
          <Text style={style.detailLabel}>{Strings.CONCERN}</Text>
          <Text style={style.detailValue}>{concern}</Text>
        </View>
        <View style={style.detailRow}>
          <Text style={style.detailLabel}>{Strings.ISSUE}</Text>
          <Text style={style.detailValue}>{issue}</Text>
        </View>
      </View>

      <CommentSection
        queryDetailsData={queryDetailsData}
        isShowMore={isShowMore}
        onShowMore={onShowMore}
        onShowLess={onShowLess}
        style={style}
      />

      <AttachmentsSection queryDetailsData={queryDetailsData} style={style} />
    </View>
  );
};

