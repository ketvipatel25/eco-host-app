import React from 'react';
import {View, Text, Button, Image, ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {fontFamily, fontSize, wp, hp} from '../../utils/helpers';
import {SafeAreaView} from 'react-native-safe-area-context';
import {TouchableOpacity} from 'react-native';
import {
  AlertIcon,
  BlackAlert,
  CurrencyIcon,
  HeplIcon,
  images,
  InfoIcon,
  LeftIcon,
  LogoutIcon,
  NotificationIcon,
  PaymentIcon,
  PrivacyIcon,
  ProfileInfo,
  ProfileLeftIcon,
  ReviewIcon,
  RightIcon,
  ShapeIcon,
  ShareIcon,
} from '../../assets';
export default function ProfileScreen() {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{backgroundColor: '#fff'}}>
      <View
        style={{
          marginHorizontal: wp(18),
          marginTop: hp(22),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          // backgroundColor: 'pink',
        }}>
        <Text
          style={{
            color: '#000',
            fontSize: fontSize(18),
            fontFamily: fontFamily.poppins600,
          }}>
          Profile
        </Text>

        <BlackAlert />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(53),
        }}>
        <View
          style={{
            // width: '100%',
            // height: hp(252),
            borderRadius: 18,
            borderWidth: 1,
            paddingVertical: hp(20),
            borderColor: '#DEDEDE',
            marginTop: hp(24),
            marginHorizontal: wp(18),
          }}>
          <View
            style={{
              // marginTop: hp(35),
              alignItems: 'center',
            }}>
            <Image
              source={images.profile_image}
              style={{width: wp(100), height: hp(100), resizeMode: 'contain'}}
            />
          </View>
          <View style={{alignItems: 'center', marginTop: hp(16)}}>
            <Text
              style={{
                color: '#000',
                fontSize: fontSize(24),
                fontFamily: fontFamily.poppins600,
              }}>
              Rahul Sharma
            </Text>
          </View>
          <View
            style={{
              alignItems: 'center',
              marginTop: hp(5),
              // marginBottom: hp(39),
            }}>
            <Text
              style={{
                color: '#7B7B7B',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
              }}>
              Not verified
            </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('Personalinfo')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            // justifyContent: 'space-between',
            marginHorizontal: wp(25),
            marginTop: hp(29),
          }}>
          <View>
            <InfoIcon />
          </View>
          <View style={{flex: 1, marginLeft: wp(21)}}>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(18),
                flex: 1,

                fontFamily: fontFamily.poppins400,
              }}>
              Personal info
            </Text>
          </View>
          <ProfileLeftIcon />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('LoginScreen')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            // justifyContent: 'space-between',
            marginHorizontal: wp(25),
            marginTop: hp(21),
          }}>
          <View>
            <ShapeIcon />
          </View>
          <View style={{flex: 1, marginLeft: wp(21)}}>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(18),
                flex: 1,

                fontFamily: fontFamily.poppins400,
              }}>
              Login & Security
            </Text>
          </View>
          <ProfileLeftIcon />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('NotificationScreen')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            // justifyContent: 'space-between',
            marginHorizontal: wp(25),
            marginTop: hp(21),
          }}>
          <View>
            <NotificationIcon />
          </View>
          <View style={{flex: 1, marginLeft: wp(21)}}>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(18),
                flex: 1,

                fontFamily: fontFamily.poppins400,
              }}>
              Notification
            </Text>
          </View>
          <ProfileLeftIcon />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('BankAccountScreen')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            // justifyContent: 'space-between',
            marginHorizontal: wp(25),
            marginTop: hp(21),
          }}>
          <View>
            <PaymentIcon />
          </View>
          <View style={{flex: 1, marginLeft: wp(21)}}>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(18),
                flex: 1,

                fontFamily: fontFamily.poppins400,
              }}>
              Payments
            </Text>
          </View>
          <ProfileLeftIcon />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('CurrencyScreen')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            // justifyContent: 'space-between',
            marginHorizontal: wp(25),
            marginTop: hp(21),
          }}>
          <View>
            <CurrencyIcon />
          </View>
          <View style={{flex: 1, marginLeft: wp(21)}}>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(18),
                flex: 1,

                fontFamily: fontFamily.poppins400,
              }}>
              Currency & Language
            </Text>
          </View>
          <ProfileLeftIcon />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('ReviewsScreen')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            // justifyContent: 'space-between',
            marginHorizontal: wp(25),
            marginTop: hp(21),
          }}>
          <View>
            <ReviewIcon />
          </View>
          <View style={{flex: 1, marginLeft: wp(21)}}>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(18),
                flex: 1,

                fontFamily: fontFamily.poppins400,
              }}>
              Reviews
            </Text>
          </View>
          <ProfileLeftIcon />
        </TouchableOpacity>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            // justifyContent: 'space-between',
            marginHorizontal: wp(25),
            marginTop: hp(21),
          }}>
          <View>
            <PrivacyIcon />
          </View>
          <View style={{flex: 1, marginLeft: wp(21)}}>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(18),
                flex: 1,

                fontFamily: fontFamily.poppins400,
              }}>
              Privacy
            </Text>
          </View>
          <ProfileLeftIcon />
        </View>
        <View
          style={{
            borderWidth: 0.6,
            borderColor: '#DBDBDB',
            marginHorizontal: wp(17),
            marginTop: hp(23),
          }}
        />

        <TouchableOpacity
          onPress={() => navigation.navigate('Hepl&Support')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            // justifyContent: 'space-between',
            marginHorizontal: wp(25),
            marginTop: hp(21),
          }}>
          <View>
            <HeplIcon />
          </View>
          <View style={{flex: 1, marginLeft: wp(21)}}>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(18),
                flex: 1,

                fontFamily: fontFamily.poppins400,
              }}>
              Help
            </Text>
          </View>
          <ProfileLeftIcon />
        </TouchableOpacity>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            // justifyContent: 'space-between',
            marginHorizontal: wp(25),
            marginTop: hp(21),
          }}>
          <View>
            <ShareIcon />
          </View>
          <View style={{flex: 1, marginLeft: wp(21)}}>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(18),
                flex: 1,

                fontFamily: fontFamily.poppins400,
              }}>
              Invite a friend
            </Text>
          </View>
          <ProfileLeftIcon />
        </View>
        <View
          style={{
            borderWidth: 0.6,
            borderColor: '#DBDBDB',
            marginHorizontal: wp(17),
            marginTop: hp(23),
          }}
        />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            // justifyContent: 'space-between',
            marginHorizontal: wp(25),
            marginTop: hp(21),
          }}>
          <View>
            <LogoutIcon />
          </View>
          <View style={{flex: 1, marginLeft: wp(21)}}>
            <Text
              style={{
                color: '#B01E1E',
                fontSize: fontSize(18),
                flex: 1,

                fontFamily: fontFamily.poppins400,
              }}>
              Logout
            </Text>
          </View>
          <ProfileLeftIcon />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
