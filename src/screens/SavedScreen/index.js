import React from 'react';
import {
  View,
  Text,
  Button,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Touchable} from '../../utils/helpers';
import {FlatList} from 'react-native';
import {
  CreateNewWishlistButton,
  images,
  NewMainEcoHostIcon,
} from '../../assets';
export default function SavedScreen() {
  const navigation = useNavigation();
  const collections = [
    // {
    //   id: '1',
    //   type: 'grid',
    //   title: 'My Favourite Farms',
    //   count: '3 saved',
    // },
    {
      id: '2',
      type: 'single',
      image: images.hero_image,
      title: 'Weekend Getaways',
      count: '5 saved',
    },
    {
      id: '3',
      type: 'single',
      image: images.hero_image,
      title: 'Luxury Stays',
      count: '2 saved',
    },
    {
      id: '4',
      type: 'single',
      image: images.hero_image,
      title: 'Eco Retreats',
      count: '8 saved',
    },
    {
      id: '5',
      type: 'single',
      image: images.hero_image,
      title: 'Eco Retreats',
      count: '8 saved',
    },
    {
      id: '6',
      type: 'single',
      image: images.hero_image,
      title: 'Eco Retreats',
      count: '8 saved',
    },
    {
      id: '7',
      type: 'single',
      image: images.hero_image,
      title: 'Eco Retreats',
      count: '8 saved',
    },
  ];

  return (
    <SafeAreaView style={{backgroundColor: '#fff'}}>
      <View
        style={{
          // width: '100%',
          height: hp(89),
          backgroundColor: '#F8F9FF',
          paddingHorizontal: wp(20),
          alignItems: 'center',
          justifyContent: 'space-between',
          flexDirection: 'row',
        }}>
        <NewMainEcoHostIcon />

        <View>
          <Image
            source={images.profile_image}
            style={{width: hp(38), height: hp(38)}}
          />
        </View>
      </View>

      <View
        style={{width: '100%', height: hp(1), backgroundColor: '#BCCBB9'}}
      />

      <ScrollView
        // style={{flex: 1}}
        contentContainerStyle={{paddingBottom: hp(70)}}
        showsVerticalScrollIndicator={false}>
        <View style={{marginLeft: wp(20), marginTop: hp(40)}}>
          <Text
            style={{
              color: '#0B1C30',
              fontSize: fontSize(24),
              fontFamily: fontFamily.poppins700,
            }}>
            My Wishlist
          </Text>

          <Text
            style={{
              color: '#3D4A3D',
              fontSize: fontSize(15),
              fontFamily: fontFamily.poppins400,
            }}>
            Curated collections of your favorite sustainable retreats and scenic
            escapes.
          </Text>

          <View style={{marginTop: hp(30), marginBottom: hp(10)}}>
            <CreateNewWishlistButton />
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginHorizontal: wp(20),
          }}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('SavedStack', {
                screen: 'MyFavouriteFarms',
              });
            }}
            style={{
              width: wp(167),
              height: hp(263),
              borderColor: '#BCCBB9',
              borderWidth: 1,
              borderRadius: wp(12),
              // marginHorizontal: wp(20),
            }}>
            <View
              style={{
                width: wp(165),
                height: hp(165),
                alignItems: 'center',
                justifyContent: 'space-between',
                flexDirection: 'row',
              }}>
              <Image
                source={images.jay_farm}
                style={{
                  width: wp(70),
                  height: hp(70),
                  borderTopLeftRadius: wp(8),
                  borderTopRightRadius: wp(8),
                }}
              />
              <Image
                source={images.jay_farm}
                style={{
                  width: wp(70),
                  height: hp(70),
                  borderTopLeftRadius: wp(8),
                  borderTopRightRadius: wp(8),
                }}
              />
            </View>

            <View
              style={{
                marginTop: hp(16),
                marginLeft: wp(16),
                marginBottom: hp(36),
              }}>
              <Text
                style={{
                  fontSize: fontSize(15),
                  fontFamily: fontFamily.poppins400,
                  color: '#0B1C30',
                }}>
                My Favourite Farms
              </Text>

              <Text
                style={{
                  fontSize: fontSize(13),
                  fontFamily: fontFamily.poppins400,
                  color: '#3D4A3D',
                  marginTop: hp(4),
                }}>
                8 saved
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              width: wp(167),
              // height: hp(263),
              borderColor: '#BCCBB9',
              borderWidth: 1,
              borderRadius: wp(12),
              marginHorizontal: wp(20),
            }}>
            <Image
              source={images.jay_farm}
              style={{
                width: wp(165),
                height: hp(165),
                borderTopLeftRadius: wp(12),
                borderTopRightRadius: wp(12),
              }}
            />

            <View
              style={{
                marginTop: hp(16),
                marginLeft: wp(16),
                marginBottom: hp(36),
              }}>
              <Text
                style={{
                  fontSize: fontSize(15),
                  fontFamily: fontFamily.poppins400,
                  color: '#0B1C30',
                }}>
                Mountain Cabins
              </Text>

              <Text
                style={{
                  fontSize: fontSize(13),
                  fontFamily: fontFamily.poppins400,
                  color: '#3D4A3D',
                  marginTop: hp(4),
                }}>
                8 saved
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginHorizontal: wp(20),
            paddingTop: hp(16),
          }}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('SavedStack', {
                screen: 'MyFavouriteFarms',
              });
            }}
            style={{
              width: wp(167),
              // height: hp(263),
              borderColor: '#BCCBB9',
              borderWidth: 1,
              borderRadius: wp(12),
              // marginHorizontal: wp(20),
            }}>
            <Image
              source={images.jay_farm}
              style={{
                width: wp(165),
                height: hp(165),
                borderTopLeftRadius: wp(12),
                borderTopRightRadius: wp(12),
              }}
            />

            <View
              style={{
                marginTop: hp(16),
                marginLeft: wp(16),
                marginBottom: hp(36),
              }}>
              <Text
                style={{
                  fontSize: fontSize(15),
                  fontFamily: fontFamily.poppins400,
                  color: '#0B1C30',
                }}>
                Lakeside Sanctuaries
              </Text>

              <Text
                style={{
                  fontSize: fontSize(13),
                  fontFamily: fontFamily.poppins400,
                  color: '#3D4A3D',
                  marginTop: hp(4),
                }}>
                8 saved
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              navigation.navigate('SavedStack', {
                screen: 'MyFavouriteFarms',
              });
            }}
            style={{
              width: wp(167),
              // height: hp(263),
              borderColor: '#BCCBB9',
              borderWidth: 1,
              borderRadius: wp(12),
              marginHorizontal: wp(20),
            }}>
            <Image
              source={images.jay_farm}
              style={{
                width: wp(165),
                height: hp(165),
                borderTopLeftRadius: wp(12),
                borderTopRightRadius: wp(12),
              }}
            />

            <View
              style={{
                marginTop: hp(16),
                marginLeft: wp(16),
                marginBottom: hp(36),
              }}>
              <Text
                style={{
                  fontSize: fontSize(15),
                  fontFamily: fontFamily.poppins400,
                  color: '#0B1C30',
                }}>
                Lakeside Sanctuaries
              </Text>

              <Text
                style={{
                  fontSize: fontSize(13),
                  fontFamily: fontFamily.poppins400,
                  color: '#3D4A3D',
                  marginTop: hp(4),
                }}>
                8 saved
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
