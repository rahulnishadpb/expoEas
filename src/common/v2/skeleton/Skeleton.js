import React from 'react';
import {View, Dimensions} from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import getColors from '../../../utilities/Color';

const Skeleton = ({type}) => {
  const {width, height} = Dimensions.get('window');
  const Colors = getColors();

  const RenderSelectonType = ({type}) => {
    switch (type) {
      case 'selectionCard':
        return (
          <SkeletonPlaceholder
            backgroundColor={Colors.SKELETON_BACKGROUND}
            highlightColor={Colors.SKELETON_HIGHLIGHT}
            borderRadius={4}>
            <SkeletonPlaceholder.Item
              marginTop={5}
              flexDirection="row"
              alignItems="center">
              <SkeletonPlaceholder.Item marginLeft={10} marginTop={5}>
                <SkeletonPlaceholder.Item width={width * 0.4} height={50} />
              </SkeletonPlaceholder.Item>
              <SkeletonPlaceholder.Item marginLeft={10} marginTop={5}>
                <SkeletonPlaceholder.Item width={width * 0.4} height={50} />
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder.Item>
          </SkeletonPlaceholder>
        );
      case 'dropdown':
        return (
          <SkeletonPlaceholder
            backgroundColor={Colors.SKELETON_BACKGROUND}
            highlightColor={Colors.SKELETON_HIGHLIGHT}
            borderRadius={4}>
            <SkeletonPlaceholder.Item
              marginTop={5}
              flexDirection="row"
              alignItems="center">
              <SkeletonPlaceholder.Item marginLeft={10} marginTop={5}>
                <SkeletonPlaceholder.Item width={width * 0.8} height={50} />
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder.Item>
          </SkeletonPlaceholder>
        );
      case 'form':
        return (
          <SkeletonPlaceholder
            backgroundColor={Colors.SKELETON_BACKGROUND}
            highlightColor={Colors.SKELETON_HIGHLIGHT}
            borderRadius={4}>
            <SkeletonPlaceholder.Item
              backgroundColor={'#2c2c2c'}
              marginTop={8}
              alignItems="center">
              {Array.from(new Array(7)).map((item, i) => {
                return (
                  <SkeletonPlaceholder.Item
                    key={i.toString()}
                    marginLeft={10}
                    marginTop={8}
                    marginBottom={30}>
                    <SkeletonPlaceholder.Item width={width * 0.9} height={50} />
                  </SkeletonPlaceholder.Item>
                );
              })}
            </SkeletonPlaceholder.Item>
          </SkeletonPlaceholder>
        );

      case 'quoteCards':
        return (
          <SkeletonPlaceholder
            backgroundColor={Colors.SKELETON_BACKGROUND}
            highlightColor={Colors.SKELETON_HIGHLIGHT}
            borderRadius={4}>
            <SkeletonPlaceholder.Item marginTop={5} alignItems="center">
              {Array.from(new Array(2)).map((item, i) => {
                return (
                  <SkeletonPlaceholder.Item
                    key={i.toString()}
                    marginLeft={width * 0.005}
                    marginTop={5}
                    marginBottom={30}>
                    <SkeletonPlaceholder.Item
                      width={width * 0.95}
                      height={height * 0.3}
                    />
                  </SkeletonPlaceholder.Item>
                );
              })}
            </SkeletonPlaceholder.Item>
          </SkeletonPlaceholder>
        );

      case 'circle':
        return (
          <SkeletonPlaceholder
            backgroundColor={Colors.SKELETON_BACKGROUND}
            highlightColor={Colors.SKELETON_HIGHLIGHT}
            borderRadius={4}>
            <SkeletonPlaceholder.Item
              style={{colo: 'black'}}
              height={100}
              width={100}
              borderRadius={100}></SkeletonPlaceholder.Item>
          </SkeletonPlaceholder>
        );
      case 'strip':
        return (
          <SkeletonPlaceholder
            backgroundColor={Colors.SKELETON_BACKGROUND}
            highlightColor={Colors.SKELETON_HIGHLIGHT}
            borderRadius={4}>
            <SkeletonPlaceholder.Item
              marginTop={5}
              flexDirection="row"
              alignItems="center">
              <SkeletonPlaceholder.Item marginLeft={10} marginTop={5}>
                <SkeletonPlaceholder.Item width={width * 0.8} height={20} />
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder.Item>
          </SkeletonPlaceholder>
        );
      case 'headerStrip':
        return (
          <SkeletonPlaceholder
            backgroundColor={Colors.SKELETON_BACKGROUND}
            highlightColor={Colors.SKELETON_HIGHLIGHT}
            borderRadius={4}>
            <SkeletonPlaceholder.Item
              marginTop={5}
              flexDirection="row"
              alignItems="center">
              <SkeletonPlaceholder.Item
                marginLeft={width * 0.025}
                marginTop={5}>
                <SkeletonPlaceholder.Item width={width * 0.95} height={60} />
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder.Item>
          </SkeletonPlaceholder>
        );

      case 'policyCard':
        return (
          <SkeletonPlaceholder
            backgroundColor={Colors.SKELETON_BACKGROUND}
            highlightColor={Colors.SKELETON_HIGHLIGHT}
            borderRadius={8}>
            <SkeletonPlaceholder.Item
              marginHorizontal={16}
              marginVertical={8}
              padding={16}
              borderRadius={8}>
              {/* Header section with logo and status */}
              <SkeletonPlaceholder.Item
                flexDirection="row"
                alignItems="center"
                justifyContent="space-between"
                marginBottom={12}>
                <SkeletonPlaceholder.Item
                  flexDirection="row"
                  alignItems="center">
                  <SkeletonPlaceholder.Item
                    width={40}
                    height={40}
                    borderRadius={20}
                    marginRight={12}
                  />
                  <SkeletonPlaceholder.Item
                    width={60}
                    height={20}
                    borderRadius={10}
                  />
                </SkeletonPlaceholder.Item>
                <SkeletonPlaceholder.Item
                  width={50}
                  height={16}
                  borderRadius={8}
                />
              </SkeletonPlaceholder.Item>
              
              {/* Product name */}
              <SkeletonPlaceholder.Item
                width={width * 0.6}
                height={18}
                borderRadius={4}
                marginBottom={12}
              />
              
              {/* Row data section */}
              <SkeletonPlaceholder.Item
                flexDirection="row"
                justifyContent="space-between"
                alignItems="center">
                <SkeletonPlaceholder.Item
                  alignItems="flex-start">
                  <SkeletonPlaceholder.Item
                    width={60}
                    height={14}
                    borderRadius={4}
                    marginBottom={4}
                  />
                  <SkeletonPlaceholder.Item
                    width={80}
                    height={16}
                    borderRadius={4}
                  />
                </SkeletonPlaceholder.Item>
                
                <SkeletonPlaceholder.Item
                  width={1}
                  height={40}
                  backgroundColor={Colors.SKELETON_BACKGROUND}
                />
                
                <SkeletonPlaceholder.Item
                  alignItems="flex-end">
                  <SkeletonPlaceholder.Item
                    width={80}
                    height={14}
                    borderRadius={4}
                    marginBottom={4}
                  />
                  <SkeletonPlaceholder.Item
                    width={100}
                    height={16}
                    borderRadius={4}
                  />
                </SkeletonPlaceholder.Item>
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder.Item>
          </SkeletonPlaceholder>
        );

      case 'policyDetails':
        return (
          <SkeletonPlaceholder
            backgroundColor={Colors.SKELETON_BACKGROUND}
            highlightColor={Colors.SKELETON_HIGHLIGHT}
            borderRadius={8}>
            <SkeletonPlaceholder.Item padding={16}>
              {/* Product name skeleton */}
              <SkeletonPlaceholder.Item
                width={width * 0.7}
                height={24}
                borderRadius={4}
                marginBottom={20}
              />
              
              {/* Action buttons skeleton */}
              <SkeletonPlaceholder.Item
                flexDirection="row"
                justifyContent="space-around"
                marginBottom={20}>
                <SkeletonPlaceholder.Item
                  width={width * 0.4}
                  height={60}
                  borderRadius={8}
                />
                <SkeletonPlaceholder.Item
                  width={width * 0.4}
                  height={60}
                  borderRadius={8}
                />
              </SkeletonPlaceholder.Item>
              
              {/* Divider line */}
              <SkeletonPlaceholder.Item
                width={width * 0.9}
                height={1}
                borderRadius={1}
                marginBottom={20}
              />
              
              {/* Policy details section */}
              <SkeletonPlaceholder.Item
                flexDirection="row"
                alignItems="center"
                marginBottom={20}>
                <SkeletonPlaceholder.Item
                  width={60}
                  height={60}
                  borderRadius={8}
                  marginRight={12}
                />
                <SkeletonPlaceholder.Item
                  width={width * 0.5}
                  height={20}
                  borderRadius={4}
                />
              </SkeletonPlaceholder.Item>
              
              {/* Policy items skeleton */}
              {Array.from(new Array(4)).map((_, i) => (
                <SkeletonPlaceholder.Item
                  key={i.toString()}
                  flexDirection="row"
                  justifyContent="space-between"
                  alignItems="center"
                  marginBottom={12}>
                  <SkeletonPlaceholder.Item
                    width={width * 0.3}
                    height={16}
                    borderRadius={4}
                  />
                  <SkeletonPlaceholder.Item
                    width={width * 0.4}
                    height={16}
                    borderRadius={4}
                  />
                </SkeletonPlaceholder.Item>
              ))}
              
              {/* Divider line */}
              <SkeletonPlaceholder.Item
                width={width * 0.9}
                height={1}
                borderRadius={1}
                marginBottom={20}
              />
              
              {/* Member details skeleton */}
              <SkeletonPlaceholder.Item
                width={width * 0.4}
                height={20}
                borderRadius={4}
                marginBottom={12}
              />
              
              {/* Member details grid */}
              <SkeletonPlaceholder.Item
                flexDirection="row"
                flexWrap="wrap"
                justifyContent="space-between">
                {Array.from(new Array(6)).map((_, i) => (
                  <SkeletonPlaceholder.Item
                    key={i.toString()}
                    width={width * 0.45}
                    marginBottom={12}>
                    <SkeletonPlaceholder.Item
                      width="100%"
                      height={14}
                      borderRadius={4}
                      marginBottom={4}
                    />
                    <SkeletonPlaceholder.Item
                      width="80%"
                      height={16}
                      borderRadius={4}
                    />
                  </SkeletonPlaceholder.Item>
                ))}
              </SkeletonPlaceholder.Item>
              
              {/* Show more button skeleton */}
              <SkeletonPlaceholder.Item
                flexDirection="row"
                alignItems="center"
                justifyContent="center"
                marginTop={20}
                marginBottom={20}>
                <SkeletonPlaceholder.Item
                  width={100}
                  height={20}
                  borderRadius={4}
                  marginRight={8}
                />
                <SkeletonPlaceholder.Item
                  width={16}
                  height={16}
                  borderRadius={8}
                />
              </SkeletonPlaceholder.Item>
              
              {/* Payment summary skeleton */}
              <SkeletonPlaceholder.Item
                width={width * 0.5}
                height={20}
                borderRadius={4}
                marginBottom={12}
              />
              
              <SkeletonPlaceholder.Item
                flexDirection="row"
                flexWrap="wrap"
                justifyContent="space-between">
                {Array.from(new Array(4)).map((_, i) => (
                  <SkeletonPlaceholder.Item
                    key={i.toString()}
                    width={width * 0.45}
                    marginBottom={12}>
                    <SkeletonPlaceholder.Item
                      width="100%"
                      height={14}
                      borderRadius={4}
                      marginBottom={4}
                    />
                    <SkeletonPlaceholder.Item
                      width="80%"
                      height={16}
                      borderRadius={4}
                    />
                  </SkeletonPlaceholder.Item>
                ))}
              </SkeletonPlaceholder.Item>
              
              {/* Track status skeleton */}
              <SkeletonPlaceholder.Item
                width={width * 0.4}
                height={20}
                borderRadius={4}
                marginTop={20}
                marginBottom={12}
              />
              
              <SkeletonPlaceholder.Item
                flexDirection="row"
                justifyContent="space-between"
                alignItems="center"
                marginHorizontal={width * 0.025}>
                {Array.from(new Array(3)).map((_, i) => (
                  <SkeletonPlaceholder.Item
                    key={i.toString()}
                    alignItems="center"
                    width={width * 0.3}>
                    <SkeletonPlaceholder.Item
                      width={24}
                      height={24}
                      borderRadius={12}
                      marginBottom={8}
                    />
                    <SkeletonPlaceholder.Item
                      width={width * 0.25}
                      height={14}
                      borderRadius={4}
                    />
                  </SkeletonPlaceholder.Item>
                ))}
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder.Item>
          </SkeletonPlaceholder>
        );

      case 'PoliciesList':
        return (
          <SkeletonPlaceholder
            backgroundColor={Colors.SKELETON_BACKGROUND}
            highlightColor={Colors.SKELETON_HIGHLIGHT}
            borderRadius={8}>
            <SkeletonPlaceholder.Item marginTop={5} alignItems="center">
              {Array.from(new Array(3)).map((_, i) => (
                <SkeletonPlaceholder.Item
                  key={i.toString()}
                  marginHorizontal={16}
                  marginVertical={8}
                  padding={16}
                  borderRadius={8}
                  width={width * 0.92}>
                  {/* Header section with logo and status */}
                  <SkeletonPlaceholder.Item
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                    marginBottom={12}>
                    <SkeletonPlaceholder.Item
                      flexDirection="row"
                      alignItems="center">
                      <SkeletonPlaceholder.Item
                        width={40}
                        height={40}
                        borderRadius={20}
                        marginRight={12}
                      />
                      <SkeletonPlaceholder.Item
                        width={60}
                        height={20}
                        borderRadius={10}
                      />
                    </SkeletonPlaceholder.Item>
                    <SkeletonPlaceholder.Item
                      width={50}
                      height={16}
                      borderRadius={8}
                    />
                  </SkeletonPlaceholder.Item>
                  
                  {/* Product name */}
                  <SkeletonPlaceholder.Item
                    width={width * 0.6}
                    height={18}
                    borderRadius={4}
                    marginBottom={12}
                  />
                  
                  {/* Row data section */}
                  <SkeletonPlaceholder.Item
                    flexDirection="row"
                    justifyContent="space-between"
                    alignItems="center">
                    <SkeletonPlaceholder.Item
                      alignItems="flex-start">
                      <SkeletonPlaceholder.Item
                        width={60}
                        height={14}
                        borderRadius={4}
                        marginBottom={4}
                      />
                      <SkeletonPlaceholder.Item
                        width={80}
                        height={16}
                        borderRadius={4}
                      />
                    </SkeletonPlaceholder.Item>
                    
                    <SkeletonPlaceholder.Item
                      width={1}
                      height={40}
                      backgroundColor={Colors.SKELETON_BACKGROUND}
                    />
                    
                    <SkeletonPlaceholder.Item
                      alignItems="flex-end">
                      <SkeletonPlaceholder.Item
                        width={80}
                        height={14}
                        borderRadius={4}
                        marginBottom={4}
                      />
                      <SkeletonPlaceholder.Item
                        width={100}
                        height={16}
                        borderRadius={4}
                      />
                    </SkeletonPlaceholder.Item>
                  </SkeletonPlaceholder.Item>
                  
                  {/* View button */}
                  <SkeletonPlaceholder.Item
                    alignItems="flex-end"
                    marginTop={8}>
                    <SkeletonPlaceholder.Item
                      width={60}
                      height={16}
                      borderRadius={4}
                    />
                  </SkeletonPlaceholder.Item>
                </SkeletonPlaceholder.Item>
              ))}
            </SkeletonPlaceholder.Item>
          </SkeletonPlaceholder>
        );

      default:
        return (
          <SkeletonPlaceholder
            backgroundColor={Colors.SKELETON_BACKGROUND}
            highlightColor={Colors.SKELETON_HIGHLIGHT}
            borderRadius={4}>
            <SkeletonPlaceholder.Item
              marginTop={5}
              flexDirection="row"
              alignItems="center">
              <SkeletonPlaceholder.Item marginLeft={10} marginTop={5}>
                <SkeletonPlaceholder.Item width={width * 0.4} height={50} />
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder.Item>
          </SkeletonPlaceholder>
        );
    }
  };

  return (
    <View style={{marginTop:20}}>
      <RenderSelectonType type={type} />
    </View>
  );
};

export default Skeleton;
