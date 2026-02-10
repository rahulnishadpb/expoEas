import React from 'react';
import {View, Text} from 'react-native';
import {COMMENT_PREVIEW_LENGTH} from '../utils/queryDetailsUtils';
import Strings from '../../../../utilities/Strings';

export const CommentSection = ({
  queryDetailsData,
  isShowMore,
  onShowMore,
  onShowLess,
  style,
}) => {
  const comment =
    queryDetailsData?.queries?.[0]?.comment || queryDetailsData?.comment;

  const renderComment = () => {
    if (!comment) {
      return <Text>{Strings.NO_COMMENTS_AVAILABLE}</Text>;
    }

    if (!isShowMore && comment.length > COMMENT_PREVIEW_LENGTH) {
      return (
        <>
          {comment.substring(0, COMMENT_PREVIEW_LENGTH)}...{' '}
          <Text onPress={onShowMore} style={style.readMoreText}>
            {Strings.READ_MORE}
          </Text>
        </>
      );
    }

    return (
      <>
        {comment}{' '}
        {comment.length > COMMENT_PREVIEW_LENGTH && (
          <Text onPress={onShowLess} style={style.readMoreText}>
            {Strings.READ_LESS}
          </Text>
        )}
      </>
    );
  };

  return (
    <View style={style.commentSection}>
      <Text style={style.commentLabel}>{Strings.COMMENT}</Text>
      <View style={style.commentContainer}>
        <Text style={style.commentText}>{renderComment()}</Text>
      </View>
    </View>
  );
};

