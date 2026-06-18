import React from 'react';
import {Text, View, StatusBar, Image, ScrollView, FlatList} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {DirectionIcon, images, Location} from '../../../../assets';
import {
  fontFamily,
  fontSize,
  hp,
  Touchable,
  wp,
} from '../../../../utils/helpers';
import GradientButton from '../../../../components/GradientButton';
import {colors} from '../../../../utils/colors';
const bookings = [
  {
    id: '1',
    title: 'Sustaina-Lodge Retreat',
    location: 'Eco-Valley, Himachal Pradesh, India',
    bookingId: '#D EH-884212',
    date: 'Dec 01 - Dec 05, 2025',
    guests: '2 Guests (Couple)',
    status: 'CONFIRMED',
    image: images.stay_image,
  },
  {
    id: '2',
    title: 'Green Valley Resort',
    location: 'Manali, Himachal Pradesh, India',
    bookingId: '#D EH-884213',
    date: 'Jan 10 - Jan 15, 2026',
    guests: '4 Guests (Family)',
    status: 'CONFIRMED',
    image: images.stay_image,
  },
];
const UpcommingScreen = () => {
  return (
    // <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
    //   <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
    <>
      {/* <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(90),
        }}> */}
      <FlatList
        data={bookings}
        keyExtractor={item => item.id}
        contentContainerStyle={{paddingBottom: hp(100)}}
        showsVerticalScrollIndicator={false}
        renderItem={({item}) => (
          <View
            style={{
              // height: hp(444),
              borderRadius: 16,
              borderColor: '#39772c',
              borderWidth: 1,
              marginHorizontal: wp(21),
              marginTop: hp(25),
              overflow: 'hidden',
              // width: '100%',
            }}>
            <View>
              <Image
                source={images.stay_image}
                style={{
                  width: '100%',
                  height: hp(224),
                  resizeMode: 'cover',
                }}
              />

              <View
                style={{
                  position: 'absolute',
                  // top: hp(16),
                  // left: wp(16),
                  right: 13,
                  top: hp(13),

                  backgroundColor: '#006E2F',
                  width: wp(89),
                  height: hp(20),
                  borderRadius: 30,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins600,
                    color: '#FFFFFF',
                  }}>
                  {item.status}
                </Text>
              </View>
            </View>
            <View style={{marginTop: hp(24), marginHorizontal: wp(24)}}>
              <Text
                style={{
                  fontSize: fontSize(20),
                  fontFamily: fontFamily.poppins600,
                  color: '#1A1A1A',
                }}>
                {item.title}
              </Text>
              <View
                style={{flexDirection: 'row', alignItems: 'center', gap: 4}}>
                <Location />
                <Text
                  style={{
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                    color: '#1A1A1A',
                    lineHeight: 24,
                  }}>
                  {item.location}
                </Text>
              </View>
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginHorizontal: wp(24),
                marginTop: hp(24),
              }}>
              <View>
                <Text
                  style={{
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins400,
                    color: '#6D7B6C',
                  }}>
                  BOOKING ID
                </Text>

                <Text
                  style={{
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins700,
                    color: '#0B1C30',
                  }}>
                  #D EH-884212
                </Text>
              </View>

              <View>
                <Text
                  style={{
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins400,
                    color: '#6D7B6C',
                    textAlign: 'right',
                  }}>
                  CONFIRMED DATE
                </Text>

                <Text
                  style={{
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins700,
                    color: '#0B1C30',
                    textAlign: 'right',
                  }}>
                  Dec 01 - Dec 05,2025
                </Text>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginHorizontal: wp(24),
                marginTop: hp(16),
              }}>
              <View>
                <Text
                  style={{
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins400,
                    color: '#6D7B6C',
                  }}>
                  GUESTS
                </Text>

                <Text
                  style={{
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins700,
                    color: '#0B1C30',
                  }}>
                  2 Guests (Couple)
                </Text>
              </View>
            </View>
            <View style={{marginTop: hp(40), marginHorizontal: wp(17)}}>
              <GradientButton
                title={'View Details'}
                textStyle={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins700,
                }}
              />
            </View>

            <Touchable
              style={{
                marginTop: hp(8),
                marginHorizontal: wp(17),
                borderWidth: 1,
                borderColor: '#03C14A',
                height: hp(42),
                borderRadius: 25,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins700,
                  color: '#03C14A',
                }}>
                Modify or Cancel
              </Text>
            </Touchable>

            <Touchable
              style={{
                marginTop: hp(8),
                marginHorizontal: wp(17),
                backgroundColor: '#DCE9FF',
                height: hp(42),
                borderRadius: 25,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: hp(24),
              }}>
              <View
                style={{flexDirection: 'row', alignItems: 'center', gap: 4}}>
                <DirectionIcon />
                <Text
                  style={{
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins700,
                    color: '#0B1C30',
                  }}>
                  Get Direction
                </Text>
              </View>
            </Touchable>
          </View>
        )}
      />
      {/* </ScrollView> */}
      {/* </SafeAreaView> */}
    </>
  );
};
export default UpcommingScreen;
