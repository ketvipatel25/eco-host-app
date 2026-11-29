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
import {
  BlackSavedIcon,
  BookButton,
  images,
  LeftIcon,
  Location,
  NewLocationIcon,
  NewStarGreenIcon,
  RightIcon,
  SaveIcon,
  StarIcon,
} from '../../assets';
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
      <FlatList
        data={farmData}
        keyExtractor={item => item.id}
        // contentContainerStyle={{paddingBottom}}
        contentContainerStyle={{paddingBottom: hp(150)}}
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
                  borderTopLeftRadius: wp(12),
                  borderTopRightRadius: wp(12),
                }}
                style={{
                  width: '100%',
                  height: hp(192),
                }}>
                <View
                  style={{
                    width: hp(40),
                    height: hp(40),
                    borderRadius: 24,
                    backgroundColor: '#FFFFFFD9',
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
                    <BlackSavedIcon />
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
                  color: '#0B1C30',
                  fontFamily: fontFamily.poppins400,
                  fontSize: fontSize(18),
                }}>
                {item.name}
              </Text>
              <View
                style={{
                  alignItems: 'center',
                  flexDirection: 'row',
                  gap: wp(4),
                }}>
                <NewStarGreenIcon
                  style={{
                    includeFontPadding: false,
                    textAlignVertical: 'center',
                  }}
                />

                <Text
                  style={{
                    color: '#000',
                    fontFamily: fontFamily.poppins700,
                    fontSize: fontSize(14),
                    includeFontPadding: false,
                    textAlignVertical: 'center',
                  }}>
                  {item.rating}
                </Text>

                <Text
                  style={{
                    color: '#000',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(12),
                    includeFontPadding: false,
                    textAlignVertical: 'center',
                  }}>
                  ({item.reviews})
                </Text>
              </View>
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginLeft: wp(16),
              }}>
              <NewLocationIcon
                style={{
                  includeFontPadding: false,
                  marginRight: wp(4),
                  textAlignVertical: 'center',
                }}
              />
              <Text
                style={{
                  color: '#3D4A3D',
                  fontFamily: fontFamily.poppins400,
                  fontSize: fontSize(14),
                  // left: wp(16),
                }}>
                {item.location}
              </Text>
            </View>

            <View
              style={{
                marginHorizontal: wp(16),
                height: hp(1),
                backgroundColor: '#BCCBB9',
                marginTop: hp(16),
              }}
            />

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginHorizontal: wp(16),
                justifyContent: 'space-between',
                // backgroundColor: 'red',
                marginTop: hp(16),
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
                    fontFamily: fontFamily.poppins700,
                    fontSize: fontSize(16),
                  }}>
                  {item.price}{' '}
                </Text>
                <Text
                  style={{
                    color: '#3D4A3D',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(12),
                  }}>
                  each
                </Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => navigation.navigate('BookScreen')}>
                <BookButton />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </>
  );
};
export default NewlyAddedComponent;
