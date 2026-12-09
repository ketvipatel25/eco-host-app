import React from 'react';
import {
  Text,
  TextInput,
  View,
  ImageBackground,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {
  FilterButton,
  GradientIcon,
  NewSearchIcon,
  SearchIcon,
  TuneIcon,
} from '../../assets';
import FarmToursComponent from '../../components/farmTouseComponent';
import {useNavigation, useRoute} from '@react-navigation/native';
import NewlyAddedComponent from '../../components/newlyAddedComponent';
import {images, LeftIcon, RightIcon, SaveIcon, StarIcon} from '../../assets';
import {colors} from '../../utils/colors';
const SearchScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const selectedTitle = route.params?.title;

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
  ];
  return (
    <SafeAreaView style={{backgroundColor: colors.white}}>
      <View
        style={{
          height: hp(103),
          // backgroundColor: 'red',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          // marginHorizontal: wp(20),
        }}>
        <View
          style={{
            borderColor: '#BCCBB9',
            borderWidth: 1,
            borderRadius: wp(35),
            paddingHorizontal: wp(16),
            width: '100%',
            justifyContent: 'center',
            backgroundColor: '#EFF4FF',
            paddingVertical: hp(8),
            width: wp(294),
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <NewSearchIcon />

            <View style={{marginLeft: wp(13)}}>
              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(12),
                  color: '#006E2F',
                }}>
                Where to?
              </Text>

              <Text
                style={{
                  fontFamily: fontFamily.poppins400,
                  fontSize: fontSize(14),
                  color: '#3D4A3D',
                }}>
                Gandhinagar, Gujarat
              </Text>
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={{marginLeft: wp(16)}}
          onPress={() => navigation.navigate('FilterScreen')}>
          <FilterButton />
        </TouchableOpacity>
      </View>

      <View
        style={{
          width: '100%',
          borderWidth: hp(1),
          borderColor: '#BCCBB9',
          backgroundColor: '#F8F9FF',
        }}
      />

      <View style={{marginTop: hp(0)}}>
        <FarmToursComponent selectedTitle={selectedTitle} />
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginHorizontal: wp(20),
          marginTop: hp(18),
          justifyContent: 'space-between',
        }}>
        <Text
          style={{
            color: '#000',
            fontFamily: fontFamily.poppins600,
            fontSize: fontSize(16),
          }}>
          Explore Farm Tours
        </Text>
        <View
          style={{
            width: hp(40),
            height: hp(40),
            borderRadius: 25,
            borderColor: '#E1E1E1',
            backgroundColor: '#F9FAFB',
            borderWidth: 1,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <TuneIcon />
        </View>
      </View>

      <FlatList
        data={farmData}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(220)}}
        scrollEnabled={true}
        // contentContainerStyle={{paddingBottom: hp(200)}}
        renderItem={({item}) => (
          <View
            style={{
              // width: '100%',
              // height: hp(395),
              borderColor: '#BCCBB9',
              borderWidth: 1,
              marginTop: hp(24),
              marginHorizontal: wp(20),
              borderRadius: wp(12),
            }}>
            <View style={{}}>
              <ImageBackground
                source={images.jay_farm}
                imageStyle={{
                  borderTopLeftRadius: wp(12),
                  borderTopRightRadius: wp(12),
                }}
                style={{
                  width: '100%',
                  height: hp(261),
                }}>
                <TouchableOpacity
                  style={{
                    width: hp(40),
                    height: hp(40),
                    borderRadius: wp(24),
                    backgroundColor: '#00000033',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'absolute',
                    top: hp(12),
                    right: wp(12),
                  }}>
                  <SaveIcon />
                </TouchableOpacity>
              </ImageBackground>
            </View>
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
                  width: hp(90),
                  height: hp(20),
                  backgroundColor: '#E5EEFF',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: wp(8),
                }}>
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
                      fontFamily: fontFamily.poppins400,
                      fontSize: fontSize(12),
                      includeFontPadding: false,
                      textAlignVertical: 'center',
                    }}>
                    ({item.reviews})
                  </Text>
                </View>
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
                  width: hp(113),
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
                  Book Now
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
};
export default SearchScreen;
