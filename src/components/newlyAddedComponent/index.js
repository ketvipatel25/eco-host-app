import React from 'react';
import {
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  ImageBackground,
  FlatList,
} from 'react-native';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {images, LeftIcon, RightIcon, SaveIcon, StarIcon} from '../../assets';
import GradientButton from '../GradientButton';
import {useNavigation} from '@react-navigation/native';
const farmData = [
  {
    id: '1',
    name: 'Jay Farm',
    location: 'Gandhinagar, Gujarat',
    price: '240',
    rating: '4.3',
    reviews: '123',
    image: images.jay_farm,
  },
  {
    id: '2',
    name: 'Green Farm',
    location: 'Ahmedabad, Gujarat',
    price: '350',
    rating: '4.5',
    reviews: '98',
    image: images.top_image,
  },
  {
    id: '3',
    name: 'Nature Farm',
    location: 'Surat, Gujarat',
    price: '500',
    rating: '4.8',
    reviews: '210',
    image: images.top22_image,
  },
  {
    id: '4',
    name: 'Nature Farm',
    location: 'Surat, Gujarat',
    price: '500',
    rating: '4.8',
    reviews: '210',
    image: images.top22_image,
  },
  {
    id: '5',
    name: 'Nature Farm',
    location: 'Surat, Gujarat',
    price: '500',
    rating: '4.8',
    reviews: '210',
    image: images.top22_image,
  },
];
const NewlyAddedComponent = () => {
  const navigation = useNavigation();
  return (
    <>
      {/* <View
        style={{
          marginHorizontal: wp(20),
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <Text
          style={{
            color: '#000',
            fontFamily: fontFamily.poppins700,
            fontSize: fontSize(24),
          }}>
          Newly Added
        </Text>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: wp(12),
          }}>
          <TouchableOpacity
            style={{
              width: hp(32),
              height: hp(32),
              borderRadius: 20,
              borderColor: '#6D7B6C',
              borderWidth: 1,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <LeftIcon />
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              width: hp(32),
              height: hp(32),
              borderRadius: 20,
              borderColor: '#6D7B6C',
              borderWidth: 1,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <RightIcon />
          </TouchableOpacity>
        </View>
      </View> */}
      <FlatList
        data={farmData}
        keyExtractor={item => item.id}
        // contentContainerStyle={{paddingBottom}}
        contentContainerStyle={{paddingBottom: 70}}
        showsVerticalScrollIndicator={false}
        renderItem={({item}) => (
          <View
            style={{
              // width: '100%',
              // height: hp(395),
              borderColor: '#BCCBB9',
              borderWidth: 1,
              marginTop: hp(24),
              marginHorizontal: wp(20),
              borderRadius: 12,
            }}>
            <TouchableOpacity
              style={{}}
              onPress={() => navigation.navigate('FullDetailsScreen')}
              activeOpacity={0.6}>
              <ImageBackground
                source={images.jay_farm}
                imageStyle={{
                  borderTopLeftRadius: 12,
                  borderTopRightRadius: 12,
                }}
                style={{
                  width: '100%',
                  height: hp(261),
                }}>
                <View
                  style={{
                    width: hp(40),
                    height: hp(40),
                    borderRadius: 24,
                    backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'absolute',
                    top: hp(12),
                    right: wp(12),
                  }}>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('SavedStack', {
                        screen: 'SavedScreen',
                      })
                    }>
                    <SaveIcon />
                  </TouchableOpacity>
                </View>
              </ImageBackground>
            </TouchableOpacity>
            <View
              style={{
                marginTop: hp(16),
                marginHorizontal: wp(16),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  color: '#000',
                  fontFamily: fontFamily.poppins600,
                  fontSize: fontSize(20),
                }}>
                {item.name}
              </Text>
              <View
                style={{
                  alignItems: 'center',
                  flexDirection: 'row',
                  gap: wp(4),
                }}>
                <StarIcon
                  style={{
                    includeFontPadding: false,
                    textAlignVertical: 'center',
                  }}
                />

                <Text
                  style={{
                    color: '#000',
                    fontFamily: fontFamily.poppins700,
                    fontSize: fontSize(12),
                    includeFontPadding: false,
                    textAlignVertical: 'center',
                  }}>
                  {item.rating}
                </Text>

                <Text
                  style={{
                    color: '#000',
                    fontFamily: fontFamily.poppins700,
                    fontSize: fontSize(12),
                    includeFontPadding: false,
                    textAlignVertical: 'center',
                  }}>
                  ({item.reviews})
                </Text>
              </View>
            </View>
            <Text
              style={{
                color: '#000',
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(14),
                left: wp(16),
              }}>
              {item.location}
            </Text>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginHorizontal: wp(16),
                justifyContent: 'space-between',
                // backgroundColor: 'red',
                marginTop: hp(15),
                marginBottom: hp(16),
              }}>
              {/* Left Side */}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'baseline',
                }}>
                <Text
                  style={{
                    color: '#006E2F',
                    fontFamily: fontFamily.poppins600,
                    fontSize: fontSize(20),
                  }}>
                  ₹ {item.price}
                </Text>
                <Text
                  style={{
                    color: '#3D4A3D',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(12),
                  }}>
                  / person
                </Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => navigation.navigate('BookScreen')}
                style={{
                  width: hp(81),
                  height: hp(32),
                  backgroundColor: '#006E2F',
                  borderRadius: 25,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    color: '#FFFFFF',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(12),
                  }}>
                  Book
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </>
  );
};
export default NewlyAddedComponent;
