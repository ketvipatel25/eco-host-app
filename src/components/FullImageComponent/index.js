import React from 'react';
import {Image, ImageBackground, View, FlatList} from 'react-native';
import {images} from '../../assets';
import {hp, wp} from '../../utils/helpers';
import {useState} from 'react';
import {Dimensions} from 'react-native';
const FullImageComponent = () => {
  const imagesData = [
    images.large_image,
    images.jay_farm,
    images.large_image,
    images.jay_farm,
    images.large_image,
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const SCREEN_WIDTH = Dimensions.get('window').width;
  return (
    <View>
      <FlatList
        data={imagesData}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={e => {
          const index = Math.round(
            e.nativeEvent.contentOffset.x / SCREEN_WIDTH,
          );

          setActiveIndex(index);
        }}
        renderItem={({item}) => (
          <ImageBackground
            source={item}
            style={{
              width: SCREEN_WIDTH,
              height: hp(375),
            }}
          />
        )}
      />

      <View
        style={{
          position: 'absolute',
          bottom: hp(22),
          alignSelf: 'center',
          flexDirection: 'row',
          gap: wp(10),
        }}>
        {imagesData.map((_, index) => (
          <Image
            key={index}
            source={
              activeIndex === index
                ? images.white_image
                : images.pagination_image
            }
            style={{
              width: hp(15),
              height: hp(15),
            }}
          />
        ))}
      </View>
    </View>
  );
};
export default FullImageComponent;
