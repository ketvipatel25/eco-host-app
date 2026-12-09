import React from 'react';
import {Text, View} from 'react-native';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {GreenIcon, GreenStar, GreenStarIcon, GreyStar} from '../../assets';

const GuestRating = () => {
  return (
    <View
      style={{
        height: hp(109),
        borderWidth: 1,
        borderColor: '#F1F5F9',
      }}>
      <View style={{marginHorizontal: wp(20), marginTop: hp(20)}}>
        <Text
          style={{
            color: '#0F172A',
            fontFamily: fontFamily.poppins700,
            fontSize: fontSize(14),
          }}>
          Guest Rating
        </Text>
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginHorizontal: wp(20),
          justifyContent: 'space-between',
          marginTop: hp(12),
        }}>
        <View
          style={{
            width: wp(81),
            height: hp(36),
            borderWidth: 1,
            borderColor: '#E2E8F0',
            borderRadius: wp(12),
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text
            style={{
              color: '#475569',
              fontFamily: fontFamily.poppins600,
              fontSize: fontSize(12),
            }}>
            Any
          </Text>
        </View>

        <View
          style={{
            width: wp(81),
            height: hp(36),
            borderWidth: 1,
            borderColor: '#E2E8F0',
            borderRadius: wp(12),
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <GreyStar />

            <Text
              style={{
                color: '#475569',
                fontFamily: fontFamily.poppins600,
                fontSize: fontSize(12),
                includeFontPadding: false,
                textAlignVertical: 'center',
                marginLeft: wp(3),
              }}>
              4.0+
            </Text>
          </View>
        </View>

        <View
          style={{
            width: wp(81),
            height: hp(36),
            borderWidth: wp(2),
            borderColor: '#15803D',
            borderRadius: wp(12),
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <GreenStarIcon />

            <Text
              style={{
                color: '#166534',
                fontFamily: fontFamily.poppins600,
                fontSize: fontSize(12),
                includeFontPadding: false,
                textAlignVertical: 'center',
                marginLeft: wp(3),
              }}>
              4.0+
            </Text>
          </View>
        </View>
        <View
          style={{
            width: wp(81),
            height: hp(36),
            borderWidth: 1,
            borderColor: '#E2E8F0',
            borderRadius: wp(12),
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <GreyStar />

            <Text
              style={{
                color: '#475569',
                fontFamily: fontFamily.poppins600,
                fontSize: fontSize(12),
                includeFontPadding: false,
                textAlignVertical: 'center',
                marginLeft: wp(3),
              }}>
              4.0+
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};
export default GuestRating;
