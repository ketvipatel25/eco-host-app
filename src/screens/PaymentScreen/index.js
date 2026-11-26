import React from 'react';
import {View, Text, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontSize, fontFamily, hp, wp, Touchable} from '../../utils/helpers';
import {
  Arrow_icon,
  GreenIcon,
  PhotoIcon,
  RecordIcon,
  RightIcon,
  SecureIcon,
  SelfieIcon,
  WhiteArrow,
  WhitRight,
} from '../../assets';
import GradientButton from '../../components/GradientButton';
import GreenButton from '../../components/GreenButton';
import {useNavigation} from '@react-navigation/native';
const PaymentScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <View
        style={{
          flexDirection: 'row',
          marginHorizontal: wp(22),
          marginTop: hp(23),
          // backgroundColor: 'pink',
          alignItems: 'center',
        }}>
        <Touchable onPress={() => navigation.goBack()}>
          <Arrow_icon />
        </Touchable>
        <View style={{alignItems: 'center', flex: 1}}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(16),
              fontFamily: fontFamily.poppins500,
            }}>
            Verify Your Identity
          </Text>
        </View>
      </View>
      <View
        style={{
          width: '100%',
          borderWidth: 0.8,
          borderColor: '#E3E3E3',
          marginTop: hp(21),
        }}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(60),
        }}>
        <View style={{marginLeft: wp(18), marginTop: hp(22)}}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(18),
              fontFamily: fontFamily.poppins600,
            }}>
            Identity Verification
          </Text>
        </View>

        <View style={{marginHorizontal: wp(19), marginTop: hp(15)}}>
          <Text
            style={{
              color: '#989898',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
            }}>
            Help us keep our community safe by verifying your identity with
            official documents 
          </Text>
        </View>

        <View
          style={{
            // height: 288,
            borderWidth: 1,
            borderColor: '#E0E0E0',
            borderRadius: 18,
            marginHorizontal: wp(18),
            marginTop: hp(21),
          }}>
          <View style={{marginLeft: wp(25), marginTop: hp(30)}}>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins600,
              }}>
              Upload Government IDs 
            </Text>

            <Text
              style={{
                color: '#989898',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
                marginTop: hp(22),
              }}>
              Upload a clear photo of your Passport, Driver’s License, or
              National Identity Card.
            </Text>
          </View>

          <View
            style={{
              borderWidth: 1.5,
              borderColor: '#D6D6D6',
              backgroundColor: '#FAFAFA',
              borderStyle: 'dashed',
              height: hp(138),
              marginHorizontal: wp(19),
              borderRadius: 18,
              marginTop: hp(19),
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: hp(18),
            }}>
            <PhotoIcon />
          </View>
        </View>

        <View
          style={{
            borderWidth: 1,
            borderColor: '#E0E0E0',
            // width: '100%',
            height: hp(454),
            marginHorizontal: wp(18),
            marginTop: hp(16),
            borderRadius: 18,
          }}>
          <View style={{marginTop: hp(30), marginHorizontal: wp(18)}}>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins700,
              }}>
              Take a Video Selfie
            </Text>
          </View>

          <View
            style={{
              borderWidth: 1.5,
              borderColor: '#D6D6D6',
              backgroundColor: '#FAFAFA',
              borderStyle: 'dashed',
              // height: hp(176),
              paddingVertical: hp(32),
              marginHorizontal: wp(19),
              borderRadius: 18,
              marginTop: hp(32),
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: hp(18),
            }}>
            <SelfieIcon />
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins700,
                paddingTop: hp(13),
              }}>
              5 sec Clip
            </Text>
          </View>
          <View style={{marginTop: hp(5), marginHorizontal: wp(19)}}>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins700,
              }}>
              Instructions :
            </Text>
          </View>
          <View
            style={{
              marginTop: hp(15),
              marginHorizontal: wp(19),
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <GreenIcon />
            <Text
              style={{
                color: '#646464',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
                left: 15,
              }}>
              Hold camera at eye level
            </Text>
          </View>

          <View
            style={{
              marginTop: hp(10),
              marginHorizontal: wp(19),
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <GreenIcon />
            <Text
              style={{
                color: '#646464',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
                left: 15,
              }}>
              Looks straight and fun your head slowly
            </Text>
          </View>
          <View
            style={{
              height: hp(40),
              backgroundColor: '#000000',
              borderRadius: 30,
              marginHorizontal: wp(19),
              marginTop: hp(23),
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: wp(13),
            }}>
            <RecordIcon />
            <Text
              style={{
                color: '#FFFFFF',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
                // left: 15,
              }}>
              Record 5s Video
            </Text>
          </View>
        </View>

        <View style={{marginTop: hp(24), marginHorizontal: wp(18)}}>
          <GreenButton title={'Submit For Review'} />
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: hp(27),
            gap: 4,
          }}>
          <SecureIcon />

          <Text
            style={{
              color: '#3D4A3D',
              fontSize: fontSize(13),
              fontFamily: fontFamily.poppins700,
              // left: 15,
            }}>
            Secure & Encrypted
          </Text>
        </View>

        <View
          style={{
            marginHorizontal: wp(13),
            width: '80%',
            height: hp(60),
            // backgroundColor: 'pink',
            marginTop: hp(8),
            alignSelf: 'center', // Add this
          }}>
          <Text
            style={{
              color: '#3D4A3D',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
              textAlign: 'center',
              // left: 15,
            }}>
            Your data is processed in compliance with global privacy regulations
            and only{'\n'} used for verification purposes.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default PaymentScreen;
