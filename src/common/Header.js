import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Title } from '../components/dynamicForm/TabView';
import { PBTouchableOpacity } from './buttons/PBTouchableButton';
import { TouchableImageOrText } from './TouchableImage';
import { PBList } from './PBList';
import PropTypes from 'prop-types';
import Icons from '../utilities/Icons';
import { BaseStyleV2, InverseBaseStyleV2 } from '../utilities/Style';
import getColors from '../utilities/Color';
import { useSelector } from 'react-redux';
import { useMemo } from 'react';
import AppUtils from '../utilities/AppUtils';
const headerItemWidth = AppUtils.getWidth() / 2;
/**
 * Header with left text
 * @param {*} props
 */
const HeaderWithLeftText = props => {
  const style = useMemo(() => createStyles(), []);
  const InverseBaseStyle = useMemo(() => InverseBaseStyleV2(), []);

  const styles = style;
  return (
    <View style={[styles.viewStyle, props.style]}>
      <PBTouchableOpacity
        testID={props.testID || props.title}
        style={[styles.leftStyle, props.leftStyle]}
        onPress={props.onPress}
        {...props}>
        <Image source={props.img} style={[styles.imgStyle, props.imgStyle]} />
        <Title
          testID={props.testID || props.title}
          title={props.title}
          style={[InverseBaseStyle.textDisplayBold16, props.textStyle]}
        />
      </PBTouchableOpacity>
    </View>
  );
};

HeaderWithLeftText.propTypes = {
  title: PropTypes.string,
  onPress: PropTypes.func,
};

HeaderWithLeftText.defaultProps = {
  img: Icons.IC_BACKARROW,
};

/**
 * Header with left text
 * @param {*} props
 */
const HeaderWhiteWithLeftText = props => {
  const style = useMemo(() => createStyles(), []);
  const BaseStyle = useMemo(() => BaseStyleV2(), []);
  const styles = style;
  return (
    <View style={[styles.viewStyle2, props.style]}>
      <PBTouchableOpacity
        testID={props.testID}
        style={[styles.leftStyle, props.leftStyle]}
        onPress={props.onPress}>
        <Image
          source={Icons.IC_BACKARROW}
          style={[styles.blackImgStyle, props.imgStyle]}
        />
        <Title
          testID={props.testID}
          title={props.title}
          style={[BaseStyle.textDisplayDarkBlue, props.textStyle]}
        />
      </PBTouchableOpacity>
      {props.rightView ? props.rightView() : null}
    </View>
  );
};

HeaderWhiteWithLeftText.propTypes = {
  title: PropTypes.string,
  onPress: PropTypes.func,
};

HeaderWhiteWithLeftText.defaultProps = {
  img: Icons.IC_BACKARROW,
};

/**
 * Header with left text and right button
 * @param {*} props
 */
const HeaderWithLeftTextRightButton = props => {
  const style = useMemo(() => createStyles(), []);
  const BaseStyle = useMemo(() => BaseStyleV2(), []);
  const InverseBaseStyle = useMemo(() => InverseBaseStyleV2(), []);
  const styles = style;
  return (
    <View style={[styles.viewStyle1, props.style]}>
      <PBTouchableOpacity
        testID={props.testID}
        style={[styles.leftStyle, props.leftStyle]}
        onPress={props.onPress}
        {...props}>
        <Image source={props.img} style={[styles.imgStyle, props.imgStyle]} />
        <View>
          <Text
            style={[InverseBaseStyle.textDisplayBlue3_14, props.textStyle1]}>
            {props.title1}
          </Text>
          {props.title2 ? (
            <Text
              style={[InverseBaseStyle.textDisplay10White, props.textStyle2]}>
              {props.title2}
            </Text>
          ) : null}
        </View>
      </PBTouchableOpacity>
      {props.icon || props.rightText ? (
        <TouchableImageOrText
          image={props.icon}
          text={props.rightText}
          onPress={props.onRightPress}
          style={[styles.rightIconStyle]}
          textStyle={props.rightTextStyle}
        />
      ) : null}
    </View>
  );
};

HeaderWithLeftTextRightButton.propTypes = {
  title1: PropTypes.string,
  title2: PropTypes.string,
  onPress: PropTypes.func,
};
HeaderWithLeftTextRightButton.defaultProps = {
  img: Icons.IC_BACKARROW,
};

/**
 * Header with left text and view
 * @param {*} props
 */
const HeaderWithLeftTextAndView = props => {
  const style = useMemo(() => createStyles(), []);
  const BaseStyle = useMemo(() => BaseStyleV2(), []);
  const styles = style;
  return (
    <View style={[styles.viewStyle3, props.style]}>
      {props.onPress ? (
        <PBTouchableOpacity
          testID={props.testID}
          style={[styles.leftStyle1, props.leftStyle]}
          onPress={props.onPress}
          {...props}>
          <Image
            source={props.img}
            style={[styles.tintImgStyle, props.imgStyle]}
          />
        </PBTouchableOpacity>
      ) : null}
      {renderList(props)}
    </View>
  );

  function renderList() {
    const { headerData } = props;
    if (headerData && headerData.length) {
      return <PBList data={headerData} renderItem={renderItem} horizontal />;
    } else if (props.item) {
      return renderItem({ item: props.item, index: 0 });
    }
    return null;
  }

  function renderItem({ item, index }) {
    const { title1, title2, onPress } = item;
    return (
      <PBTouchableOpacity
        key={index}
        onPress={onPress.bind(null, item.key, item.content, item.value)}
        style={[
          styles.flexRowCenter,
          styles.blueView,
          { width: headerItemWidth },
        ]}>
        <View style={styles.flexRowCenter}>
          <Title
            title={title1}
            numberOfLines={1}
            style={[BaseStyle.font12Blue10Medium]}
          />
          {title2 ? (
            <>
              {title1 ? <View style={styles.blueDot} /> : null}
              <Title
                title={title2}
                numberOfLines={1}
                style={[BaseStyle.font12Blue10Medium, styles.flex1]}
              />
            </>
          ) : null}
        </View>
        <Image source={Icons.IC_DOWNARROW} style={styles.arrowImage} />
      </PBTouchableOpacity>
    );
  }
};
HeaderWithLeftTextAndView.defaultProps = {
  img: Icons.IC_BACKARROW,
};

/**
 * Header with left text and view
 * @param {*} props
 */
const HeaderWithLeftTextAndRightView = props => {
  const style = useMemo(() => createStyles(), []);
  const BaseStyle = useMemo(() => BaseStyleV2(), []);

  const styles = style;
  return (
    <View style={[styles.viewStyle3, styles.height48, props.style]}>
      {props.onPress ? (
        <PBTouchableOpacity
          testID={props.testID}
          style={[styles.leftStyle1, props.leftStyle]}
          onPress={props.onPress}
          {...props}>
          <Image
            source={props.img}
            style={[styles.tintImgStyle, props.imgStyle]}
          />
          <Title
            title={props.title}
            style={[BaseStyle.textDisplayBlue5_12, props.textStyle]}
          />
        </PBTouchableOpacity>
      ) : null}
      {renderRightView()}
    </View>
  );

  function renderRightView() {
    return (
      <View>
        <View style={styles.flexRowCenter}>
          <PBTouchableOpacity
            style={[
              styles.flexDirectionRow,
              styles.alignCenter,
              styles.editView,
            ]}
            onPress={props.onEditInfo}>
            <Title
              title={'Edit Info'}
              numberOfLines={1}
              style={[BaseStyle.font12Blue10Medium]}
            />
            <Image source={Icons.IC_DOWN} style={styles.arrowImage1} />
          </PBTouchableOpacity>
          <View style={styles.lineView} />
          {renderSocialButtons()}
        </View>
      </View>
    );
  }

  /**
   * Render social buttons
   */
  function renderSocialButtons() {
    return (
      <>
        {renderRightButton(
          Icons.IC_PB_CALL,
          dialNumber.bind(null),
          styles.callIcon,
        )}
        {renderRightButton(
          Icons.IC_PB_WHATSAPP,
          sendWhatsapp.bind(null),
          styles.whatsappIcon,
        )}
      </>
    );
  }

  function renderRightButton(icon, onPress, style) {
    return (
      <PBTouchableOpacity style={style} onPress={onPress}>
        <Image source={icon} style={styles.heightWidth20} />
      </PBTouchableOpacity>
    );
  }

  /**
   * Send message on whatsapp
   */
  function sendWhatsapp() {
    AppUtils.openWhatsApp(
      'Hi, I need to consult an expert to select the plan/ option best suited for my requirement.',
      '971561454543',
    );
  }

  /**
   * Dial number
   */
  function dialNumber() {
    AppUtils.callNumber('800800001');
  }
};
HeaderWithLeftTextAndRightView.defaultProps = {
  img: Icons.IC_BACKARROW,
};

/**
 * Header with center text
 * @param {*} props
 */
const HeaderWhiteWithCenterText = props => {
  const style = useMemo(() => createStyles(), []);
  const BaseStyle = useMemo(() => BaseStyleV2(), []);

  const styles = style;
  return (
    <View style={[styles.viewStyle2, props.style, styles.justifyContentCenter]}>
      <Title
        testID={props.testID}
        title={props.title}
        style={[BaseStyle.textDisplayDarkBlue, props.textStyle]}
      />
      <PBTouchableOpacity
        testID={props.testID}
        style={[styles.leftStyle1, styles.right0]}
        onPress={props.onPress}>
        <Image
          source={props.img}
          style={[
            styles.blackImgStyle,
            styles.marginRight8,
            styles.tintColorGray,
            props.imgStyle,
          ]}
        />
      </PBTouchableOpacity>
    </View>
  );
};

HeaderWhiteWithCenterText.propTypes = {
  title: PropTypes.string,
  onPress: PropTypes.func,
};

HeaderWhiteWithCenterText.defaultProps = {
  img: Icons.IC_CLOSE,
};

export {
  HeaderWithLeftText,
  HeaderWithLeftTextRightButton,
  HeaderWhiteWithLeftText,
  HeaderWithLeftTextAndView,
  HeaderWithLeftTextAndRightView,
  HeaderWhiteWithCenterText,
};

/**
 * Default style
 */
const createStyles = () => {
  const Colors = getColors();
  return StyleSheet.create({
    leftStyle: {
      paddingVertical: 12,
      paddingLeft: 16,
      paddingRight: 20,
      flexDirection: 'row',
      alignItems: 'center',
    },
    leftStyle1: {
      paddingVertical: 12,
      paddingLeft: 16,
      paddingRight: 8,
      flexDirection: 'row',
      alignItems: 'center',
    },
    viewStyle: {
      flexDirection: 'row',
      backgroundColor: Colors.GRADIENT_BLUE1,
      justifyContent: 'space-between',
      height: 42,
      alignItems: 'center',
      zIndex: 1000,
    },
    viewStyle1: {
      flexDirection: 'row',
      backgroundColor: Colors.GRADIENT_BLUE1,
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    viewStyle2: {
      flexDirection: 'row',
      backgroundColor: Colors.WHITE,
      justifyContent: 'space-between',
      height: 46,
      alignItems: 'center',
      borderBottomWidth: 1,
      borderBottomColor: Colors.GRAY9,
    },
    viewStyle3: {
      flexDirection: 'row',
      backgroundColor: Colors.WHITE,
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottomWidth: 1,
      borderBottomColor: Colors.GRAY9,
      zIndex: 6,
    },
    imgStyle: {
      marginRight: 8,
      height: 16,
      width: 16,
    },
    tintImgStyle: {
      tintColor: Colors.BLACK,
      marginRight: 8,
      height: 16,
      width: 16,
    },
    blackImgStyle: {
      tintColor: Colors.BLACK,
      marginRight: 21,
      height: 14,
      width: 14,
    },
    rightIconStyle: {
      borderWidth: 1,
      padding: 6,
      marginRight: 21,
      borderColor: Colors.WHITE,
      borderRadius: 3,
      alignItems: 'center',
      justifyContent: 'center',
    },
    flex1: {
      flex: 1,
    },
    flexDirectionRow: {
      flexDirection: 'row',
    },
    flexRowCenter: { flex: 1, flexDirection: 'row', alignItems: 'center' },
    blueDot: {
      height: 5,
      width: 5,
      borderRadius: 2.5,
      backgroundColor: Colors.BLUE10,
      marginHorizontal: 8,
    },
    blueView: {
      borderRadius: 20,
      marginRight: 11,
      marginVertical: 9,
      paddingVertical: 10,
      paddingHorizontal: 13,
      backgroundColor: Colors.BLUE13,
    },
    arrowImage: { tintColor: Colors.BLUE10, marginLeft: 14 },
    arrowImage1: {
      marginHorizontal: 10,
      height: 8,
      width: 13,
      tintColor: Colors.BLUE10,
    },
    alignCenter: { alignItems: 'center' },
    colorBlue21: { color: Colors.BLUE21 },
    lineView: { width: 1, height: 12, backgroundColor: Colors.LIGHT_GRAY },
    heightWidth20: { height: 22, width: 22 },
    height48: { height: 46 },
    callIcon: {
      marginLeft: 10,
      marginRight: 5,
    },
    whatsappIcon: {
      marginLeft: 5,
      marginRight: 10,
    },
    editView: { height: 38, paddingLeft: 10 },
    justifyContentCenter: { justifyContent: 'center' },
    right0: { position: 'absolute', right: -8 },
    marginRight8: { marginRight: 8 },
    tintColorGray: {
      tintColor: Colors.GRAY11,
      marginRight: 16,
      height: 12,
      width: 12,
    },
  });
}
