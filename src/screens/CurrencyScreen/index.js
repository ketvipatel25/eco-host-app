import React from 'react';
import {Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  Arrow_icon,
  Currency,
  EarthIcon,
  Icon,
  TimeZoneIcon,
} from '../../assets';
import {fontSize, fontFamily, hp, wp, Touchable} from '../../utils/helpers';
import {useNavigation} from '@react-navigation/native';

const CurrencyScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <View
        style={{
          flexDirection: 'row',
          marginHorizontal: wp(18),
          marginTop: hp(23),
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
            Language & Currency
          </Text>
        </View>
      </View>

      <View
        style={{
          width: '100%',
          height: 1,
          backgroundColor: '#E3E3E3',
          marginTop: hp(21),
        }}
      />

      <View
        style={{
          // width: '100%',
          // height: hp(44),
          paddingVertical: hp(26),
          // backgroundColor: 'pink',
          flexDirection: 'row',
          marginHorizontal: wp(18),
        }}>
        <View style={{width: wp(36), height: hp(36)}}>
          <EarthIcon />
        </View>
        <View style={{marginLeft: 24, flex: 1}}>
          <Text
            style={{
              color: '#3D4A3D',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins700,
            }}>
            Preferred Language
          </Text>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                color: '#3D4A3D',
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
              }}>
              English (United States)
            </Text>

            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
              }}>
              Edit
            </Text>
          </View>
        </View>
      </View>

      <View
        style={{
          // width: '100%',
          marginHorizontal: wp(18),
          // borderWidth: 0.8,
          height: 1,
          backgroundColor: '#E3E3E3',
          // marginTop: hp(21),
        }}
      />

      <View
        style={{
          // width: '100%',
          // height: hp(44),
          paddingVertical: hp(26),
          // backgroundColor: 'pink',
          flexDirection: 'row',
          marginHorizontal: wp(18),
        }}>
        <View
          style={{
            width: hp(38),
            height: hp(32),
            backgroundColor: '#F1F1F1',
            borderRadius: 8,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Currency />
        </View>
        <View style={{marginLeft: 24, flex: 1}}>
          <Text
            style={{
              color: '#3D4A3D',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins700,
            }}>
            Preferred Currency
          </Text>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                color: '#3D4A3D',
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
              }}>
              Indian Rupee (INR)
            </Text>

            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
              }}>
              Edit
            </Text>
          </View>
        </View>
      </View>

      <View
        style={{
          // width: '100%',
          marginHorizontal: wp(18),
          // borderWidth: 0.8,
          height: 1,
          backgroundColor: '#E3E3E3',
          // marginTop: hp(21),
        }}
      />

      <View
        style={{
          // width: '100%',
          // height: hp(44),
          paddingVertical: hp(26),
          // backgroundColor: 'pink',
          flexDirection: 'row',
          marginHorizontal: wp(18),
        }}>
        <View
          style={{
            width: hp(36),
            height: hp(36),
            backgroundColor: '#F1F1F1',
            borderRadius: 8,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <TimeZoneIcon />
        </View>
        <View style={{marginLeft: 24, flex: 1}}>
          <Text
            style={{
              color: '#3D4A3D',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins700,
            }}>
            Time Zone
          </Text>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                color: '#3D4A3D',
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
              }}>
              GMT +5:30 (Kolkata)
            </Text>

            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
              }}>
              Edit
            </Text>
          </View>
        </View>
      </View>

      <View
        style={{
          // width: '100%',
          marginHorizontal: wp(18),
          height: 1,
          backgroundColor: '#E3E3E3',
          // marginTop: hp(21),
        }}
      />

      <View
        style={{
          marginHorizontal: wp(18),
          // height: hp(132),
          marginTop: hp(26),
          backgroundColor: '#EFF4FF',
          paddingVertical: hp(16),
          borderRadius: 12,
        }}>
        <View
          style={{
            flexDirection: 'row',
          }}>
          <Icon style={{marginLeft: 10}} />

          <View
            style={{
              // width: wp(277),
              marginLeft: 16,
              // marginRight: 27,
              marginRight: 10,
              flex: 1,
              // height: hp(100),
              // backgroundColor: 'pink',
            }}>
            <Text
              style={{
                color: '#3D4A3D',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
                lineHeight: 24,
              }}>
              Your language and currency settings will update how you see prices
              and descriptions across EcoHost. Some hosts may only offer content
              in their local language.
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default CurrencyScreen;
