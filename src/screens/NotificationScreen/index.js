import React from 'react';
import {Text, View, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontFamily, fontSize, hp, Touchable, wp} from '../../utils/helpers';
import {useNavigation} from '@react-navigation/native';
import {
  Arrow_icon,
  EmptyModeIcon,
  MessIcon,
  ModeIcon,
  NotificationIcon,
  NotiIcon,
} from '../../assets';

const NotificationScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView>
      <View
        style={{
          flexDirection: 'row',
          marginLeft: wp(18),
          marginTop: hp(22),
          alignItems: 'center',
        }}>
        <Touchable onPress={() => navigation.goBack()}>
          <Arrow_icon />
        </Touchable>
        <View style={{alignItems: 'center', flex: 1}}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(15),

              fontFamily: fontFamily.poppins400,
            }}>
            Notifications
          </Text>
        </View>
      </View>
      <View
        style={{
          width: '100%',
          borderWidth: 0.6,
          borderColor: '#E3E3E3',
          marginTop: hp(21),
        }}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(60),
        }}>
        <View style={{marginTop: hp(20), marginHorizontal: wp(22)}}>
          <Text
            style={{
              color: '#3D4A3D',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins700,
            }}>
            TRAVEL UPDATES
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            // paddingHorizontal: wp(24),
            marginTop: hp(20),
            marginHorizontal: wp(20),
          }}>
          <View
            style={{
              width: hp(29),
              height: hp(29),
              borderRadius: 20,
              backgroundColor: '#F6F0FF',
              alignItems: 'center',
              justifyContent: 'center',
              // flexDirection: 'row',
            }}>
            <NotiIcon />
          </View>

          <View
            style={{
              // width: wp(223),

              // height: hp(68),
              // backgroundColor: 'pink',
              flex: 1,
              marginLeft: wp(15),
              marginRight: wp(6),
            }}>
            <Text
              style={{
                color: '#0B1C30',
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
              }}>
              TRAVEL UPDATES
            </Text>

            <Text
              style={{
                color: '#0B1C30',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
              }}>
              Get sustainable travel tips and exclusive eco-friendly deals.
            </Text>
          </View>
          <ModeIcon />
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            // paddingHorizontal: wp(24),
            marginTop: hp(20),
            marginHorizontal: wp(20),
          }}>
          <View
            style={{
              width: hp(29),
              height: hp(29),
              borderRadius: 20,
              backgroundColor: '#F6F0FF',
              alignItems: 'center',
              justifyContent: 'center',
              // flexDirection: 'row',
            }}>
            <NotiIcon />
          </View>

          <View
            style={{
              // width: wp(223),

              // height: hp(68),
              // backgroundColor: 'pink',
              flex: 1,
              marginLeft: wp(15),
              marginRight: wp(6),
            }}>
            <Text
              style={{
                color: '#0B1C30',
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
              }}>
              Trip planning
            </Text>

            <Text
              style={{
                color: '#0B1C30',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
              }}>
              Alerts about your bookings, flight changes, and stays.
            </Text>
          </View>
          <EmptyModeIcon />
        </View>

        <View style={{marginTop: hp(47), marginHorizontal: wp(22)}}>
          <Text
            style={{
              color: '#3D4A3D',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins700,
            }}>
            COMMUNITY & SAFETY
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            // paddingHorizontal: wp(24),
            marginTop: hp(20),
            marginHorizontal: wp(20),
          }}>
          <View
            style={{
              width: hp(29),
              height: hp(29),
              borderRadius: 20,
              backgroundColor: '#F6F0FF',
              alignItems: 'center',
              justifyContent: 'center',
              // flexDirection: 'row',
            }}>
            <NotiIcon />
          </View>

          <View
            style={{
              // width: wp(223),

              // height: hp(68),
              // backgroundColor: 'pink',
              flex: 1,
              marginLeft: wp(15),
              marginRight: wp(6),
            }}>
            <Text
              style={{
                color: '#0B1C30',
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
              }}>
              News and programs
            </Text>

            <Text
              style={{
                color: '#0B1C30',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
              }}>
              EcoHost news, sustainability reports,and eco-credit rewards.
            </Text>
          </View>
          <ModeIcon />
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            // paddingHorizontal: wp(24),
            marginTop: hp(20),
            marginHorizontal: wp(20),
          }}>
          <View
            style={{
              width: hp(29),
              height: hp(29),
              borderRadius: 20,
              backgroundColor: '#F6F0FF',
              alignItems: 'center',
              justifyContent: 'center',
              // flexDirection: 'row',
            }}>
            <NotiIcon />
          </View>

          <View
            style={{
              // width: wp(223),

              // height: hp(68),
              // backgroundColor: 'pink',
              flex: 1,
              marginLeft: wp(15),
              marginRight: wp(6),
            }}>
            <Text
              style={{
                color: '#0B1C30',
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
              }}>
              Travel regulations
            </Text>

            <Text
              style={{
                color: '#0B1C30',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
              }}>
              Important updates on health, visa, and local eco-laws.
            </Text>
          </View>
          <ModeIcon />
        </View>

        <View
          style={{
            marginTop: hp(38),
            // marginHorizontal: wp(10),
            alignItems: 'center',
          }}>
          <Text
            style={{
              color: '#3D4A3D',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins400,
              textAlign: 'center',
              width: wp(300),
            }}>
            You can unsubscribe from these emails at any time by clicking the
            link in the footer of our emails.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default NotificationScreen;
