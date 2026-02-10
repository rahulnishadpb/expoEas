import React from 'react';
import {FlatList, FlatListProps} from 'react-native';
import {KeyboardAwareFlatList} from 'react-native-keyboard-controller';

export interface PBListProps extends FlatListProps {
  /**
   * onClickFunction
   */
  onClickFunction: Function;
}

/**
 * List Flatlist
 * @param {*} props
 */
class PBList extends FlatList<PBList> {
  render() {
    return (
      <KeyboardAwareFlatList
        testID="FlatList"
        accessibilityLabel="FlatList"
        bottomOffset={80}
        keyboardShouldPersistTaps={'handled'}
        {...this.props}
      />
    );
  }
}

PBList.defaultProps = {
  horizontal: false,
  showsHorizontalScrollIndicator: false,
  numColumns: 1,
  keyExtractor: (item, index) => index.toString(),
};
export {PBList};
