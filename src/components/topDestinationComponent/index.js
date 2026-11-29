import React from 'react';
import {View, Text, Image, ImageBackground, FlatList} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {images, RightGreenIcon} from '../../assets';
const TopDestinationComponent = () => {
  const destinations = [
    {
      id: '1',
      title: 'Wooden Cabin',
      location: 'Gandhinagar',
      image: images.top22_image,
    },
    {
      id: '2',
      title: 'Farm Stay',
      location: 'Gujarat',
      image: images.gujarat_image,
    },
    {
      id: '3',
      title: 'Mountain Retreat',
      location: 'Diu-Daman',
      image: images.top_image,
    },
    {
      id: '4',
      title: 'Eco Resort',
      location: 'Saputara',
      image: images.top22_image,
    },
  ];
  return (
    // <SafeAreaView>
    <>
      <View
        style={{
          marginTop: hp(40),
          paddingHorizontal: wp(20),
        }}>
        <Text
          style={{
            fontSize: fontSize(24),
            fontFamily: fontFamily.poppins700,
            color: '#000',
            lineHeight: hp(30),
          }}>
          Top Destinations
        </Text>
      </View>

      <View
        style={{
          // marginTop: hp(24),
          paddingHorizontal: wp(20),
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <View>
          <Text
            style={{
              fontSize: fontSize(24),
              fontFamily: fontFamily.poppins700,
              color: '#000',
              lineHeight: hp(30),
            }}>
            Among Tourists
          </Text>
        </View>

        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Text
            style={{
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins700,
              color: '#006E2F',
              // alignSelf: 'flex-end',
              // marginBottom: hp(4),
            }}>
            View all
          </Text>
          <RightGreenIcon />
        </View>
      </View>

      <View style={{marginHorizontal: wp(20), marginTop: hp(25)}}>
        <ImageBackground
          source={images.top_image}
          imageStyle={{borderRadius: 12}}
          style={{
            width: '100%',
            height: hp(240),
            // justifyContent: 'flex-end',
          }}>
          <View style={{position: 'absolute', bottom: hp(16)}}>
            <Text
              style={{
                fontSize: fontSize(20),
                fontFamily: fontFamily.poppins600,
                color: '#fff',
                marginLeft: wp(16),
              }}>
              Mountain Retreat
            </Text>
            <Text
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins400,
                color: '#fff',
                marginLeft: wp(16),
              }}>
              Diu-Daman
            </Text>
          </View>
        </ImageBackground>
      </View>
      <FlatList
        data={destinations}
        numColumns={2}
        keyExtractor={item => item.id}
        columnWrapperStyle={{
          justifyContent: 'space-between',
          marginHorizontal: wp(20),
          // marginLeft: wp(20),
          // marginRight: wp(20),
        }}
        renderItem={({item}) => (
          <ImageBackground
            source={item.image}
            imageStyle={{borderRadius: 12}}
            style={{
              width: wp(165),
              height: hp(200),
              marginTop: hp(16),
            }}>
            <View
              style={{
                position: 'absolute',
                bottom: hp(16),
              }}>
              <Text
                style={{
                  fontSize: fontSize(16),
                  fontFamily: fontFamily.poppins400,
                  color: '#fff',
                  marginLeft: wp(12),
                }}>
                {item.title}
              </Text>

              <Text
                style={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins400,
                  color: '#fff',
                  marginLeft: wp(12),
                }}>
                {item.location}
              </Text>
            </View>
          </ImageBackground>
        )}
      />
    </>
    // </SafeAreaView>
  );
};
export default TopDestinationComponent;
