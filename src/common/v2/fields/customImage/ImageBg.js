import React, {useState, useEffect} from 'react';
import {View, Image} from 'react-native';

const ImageBg = ({logoUrl, logoSkeletonStyle, imageLogoStyle}) => {
  const [imageLoadError, setImageLoadError] = useState(false);

  useEffect(() => {
    setImageLoadError(false);
  }, [logoUrl]);
  return (
    <>
      {(() => {
        const trimmedLogoUrl =
          typeof logoUrl === 'string' ? logoUrl.trim() : logoUrl;
        const hasValidLogo =
          trimmedLogoUrl &&
          typeof trimmedLogoUrl === 'string' &&
          trimmedLogoUrl !== '' &&
          trimmedLogoUrl !== 'null' &&
          trimmedLogoUrl !== 'undefined';

        // If image failed to load or no valid logo, show skeleton
        if (!hasValidLogo || imageLoadError) {
          return <View style={logoSkeletonStyle} />;
        }

        // Only render image if we have valid logo from API
        return (
          <Image
            resizeMode="contain"
            style={imageLogoStyle}
            source={{
              uri: trimmedLogoUrl,
            }}
            onError={() => {
              console.warn(
                'QueryListingCard: Failed to load logo:',
                trimmedLogoUrl,
              );
              setImageLoadError(true);
            }}
          />
        );
      })()}
    </>
  );
};
export default React.memo(ImageBg);
