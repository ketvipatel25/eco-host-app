import React from 'react';
import {Text, View} from 'react-native';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {
  GreenCheckBox,
  GreenIcon,
  GreenStar,
  GreenStarIcon,
  GreyStar,
  InputBorderIcon,
} from '../../assets';

const EssentialComponent = () => {
  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: '#F1F5F9',
        paddingVertical: hp(20),
      }}>
      <View style={{marginHorizontal: wp(20), marginTop: hp(0)}}>
        <Text
          style={{
            color: '#0F172A',
            fontFamily: fontFamily.poppins700,
            fontSize: fontSize(14),
          }}>
          Essential Amenities
        </Text>
      </View>

      <View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginLeft: wp(20),
            marginTop: hp(12),
          }}>
          <GreenCheckBox />
          <Text
            style={{
              color: '#334155',
              fontFamily: fontFamily.poppins500,
              fontSize: fontSize(12),
              marginLeft: wp(12),
            }}>
            Fresh Farm Breakfast Included
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginLeft: wp(20),
            marginTop: hp(12),
          }}>
          <GreenCheckBox />
          <Text
            style={{
              color: '#334155',
              fontFamily: fontFamily.poppins500,
              fontSize: fontSize(12),
              marginLeft: wp(12),
            }}>
            Fruit & Vegetable Harvesting Tours
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginLeft: wp(20),
            marginTop: hp(12),
          }}>
          <InputBorderIcon />
          <Text
            style={{
              color: '#334155',
              fontFamily: fontFamily.poppins500,
              fontSize: fontSize(12),
              marginLeft: wp(12),
            }}>
            EV Charging Station (Solar powered)
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginLeft: wp(20),
            marginTop: hp(12),
          }}>
          <GreenCheckBox />
          <Text
            style={{
              color: '#334155',
              fontFamily: fontFamily.poppins500,
              fontSize: fontSize(12),
              marginLeft: wp(12),
            }}>
            Pet Friendly Accommodations
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginLeft: wp(20),
            marginTop: hp(12),
          }}>
          <InputBorderIcon />
          <Text
            style={{
              color: '#334155',
              fontFamily: fontFamily.poppins500,
              fontSize: fontSize(12),
              marginLeft: wp(12),
            }}>
            Workation Fast Wi-Fi
          </Text>
        </View>
      </View>
    </View>
  );
};
export default EssentialComponent;
