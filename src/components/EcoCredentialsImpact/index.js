import React, {useState} from 'react';
import {Text, View} from 'react-native';
import {
  CheckBoxIcon,
  Eco_Credentials,
  GreenCheckBox,
  InputBorderIcon,
  SolarIcon,
  VegetableIcon,
  WaterIcon,
  ZeroWasteIcon,
} from '../../assets';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
const EcoCredentialsImpact = () => {
  const [selectedEco, setSelectedEco] = useState('solar');
  return (
    <View
      style={{
        backgroundColor: '#F0FDF466',
        paddingBottom: hp(20),
      }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginHorizontal: wp(20),
          marginTop: hp(20),
        }}>
        <View>
          <Eco_Credentials />
        </View>

        <View>
          <Text
            style={{
              color: '#0F172A',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(14),
              marginLeft: wp(8),
            }}>
            Eco Credentials & Impact
          </Text>
        </View>
      </View>
      <View style={{marginLeft: wp(20), marginTop: hp(8)}}>
        <Text
          style={{
            color: '#64748B',
            fontFamily: fontFamily.poppins400,
            fontSize: fontSize(11),
          }}>
          Verified environmentally conscious practices.
        </Text>
      </View>

      <View
        style={{
          marginHorizontal: wp(20),
          height: hp(62),
          borderWidth: 1,
          borderColor: '#E2E8F0',
          backgroundColor: '#FFFFFF',
          borderRadius: wp(12),
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: wp(10),
          marginTop: hp(14),
        }}>
        <View>
          <SolarIcon />
        </View>

        <View style={{paddingLeft: wp(12)}}>
          <Text
            style={{
              color: '#1E293B',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(12),
            }}>
            100% Solar & Renewable
          </Text>
          <Text
            style={{
              color: '#94A3B8',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(11),
            }}>
            Off-grid clean energy power
          </Text>
        </View>
        <View style={{marginLeft: 'auto'}}>
          <GreenCheckBox />
        </View>
      </View>

      <View
        style={{
          marginHorizontal: wp(20),
          height: hp(62),
          borderWidth: 1,
          borderColor: '#E2E8F0',
          backgroundColor: '#FFFFFF',
          borderRadius: wp(12),
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: wp(10),
          marginTop: hp(14),
        }}>
        <View>
          <ZeroWasteIcon />
        </View>

        <View style={{paddingLeft: wp(12)}}>
          <Text
            style={{
              color: '#1E293B',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(12),
            }}>
            Zero-Waste & Composting
          </Text>
          <Text
            style={{
              color: '#94A3B8',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(11),
            }}>
            Strict plastic-free policy
          </Text>
        </View>
        <View style={{marginLeft: 'auto'}}>
          <InputBorderIcon />
        </View>
      </View>

      <View
        style={{
          marginHorizontal: wp(20),
          height: hp(62),
          borderWidth: 1,
          borderColor: '#E2E8F0',
          backgroundColor: '#FFFFFF',
          borderRadius: wp(12),
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: wp(10),
          marginTop: hp(14),
        }}>
        <View>
          <VegetableIcon />
        </View>

        <View style={{paddingLeft: wp(12)}}>
          <Text
            style={{
              color: '#1E293B',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(12),
            }}>
            Organic Farm-to-Table
          </Text>
          <Text
            style={{
              color: '#94A3B8',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(11),
            }}>
            Grown locally without chemicals
          </Text>
        </View>
        <View style={{marginLeft: 'auto'}}>
          <GreenCheckBox />
        </View>
      </View>

      <View
        style={{
          marginHorizontal: wp(20),
          height: hp(62),
          borderWidth: 1,
          borderColor: '#E2E8F0',
          backgroundColor: '#FFFFFF',
          borderRadius: wp(12),
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: wp(10),
          marginTop: hp(14),
        }}>
        <View>
          <WaterIcon />
        </View>

        <View style={{paddingLeft: wp(12)}}>
          <Text
            style={{
              color: '#1E293B',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(12),
            }}>
            Rainwater Harvesting
          </Text>
          <Text
            style={{
              color: '#94A3B8',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(11),
            }}>
            Natural chemical-free water system
          </Text>
        </View>
        <View style={{marginLeft: 'auto'}}>
          <GreenCheckBox />
        </View>
      </View>
    </View>
  );
};
export default EcoCredentialsImpact;
