import React, {useState} from 'react';
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
// import {icons} from '../../../assets';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {colors} from '../../utils/colors';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {StyleSheet} from 'react-native';
import {
  Arrow_icon,
  BottomArrow,
  HomeBlack,
  RightIcon,
  SearchIcon,
} from '../../assets';
import {useTranslation} from 'react-i18next';

const HelpSupportScreen = () => {
  const navigation = useNavigation();
  const {t} = useTranslation();
  const [openIndex, setOpenIndex] = useState(null);

  const DATA = [
    {id: 1, key: 'Booking Issues', screen: 'BookingIssueScreen'},
    {id: 2, key: 'Payment&Refunds', screen: 'Payment&Refunds'},
    {id: 3, key: 'Provider Feedback', screen: 'ProviderFeedback'},
    {id: 4, key: 'Account Access', screen: 'AccountAccess'},
  ];

  const FAQ_DATA = [
    {id: 1, q: 'How do I cancel my booking?', a: 'faq1_answer'},
    {id: 2, q: 'When will I received my refund?', a: 'faq2_answer'},
    {id: 3, q: 'Can I change my service provider?', a: 'faq3_answer'},
    {id: 4, q: 'Is there a cancellation fee', a: 'faq4_answer'},
  ];

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      {/* Header */}
      <View
        style={{
          height: hp(50),
          justifyContent: 'center',
          alignItems: 'center',
          // backgroundColor: 'pink',
        }}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            position: 'absolute',
            left: 0,
            // backgroundColor: 'pink',
            width: wp(50),
            height: '100%',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Arrow_icon />
        </TouchableOpacity>

        <Text
          style={{
            color: colors.pureBlack,
            fontSize: fontSize(16),
            fontFamily: fontFamily.poppins500,
          }}>
          Help & Support
        </Text>
      </View>

      <View
        style={{width: '100%', height: hp(1), backgroundColor: '#E3E3E3'}}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            paddingHorizontal: wp(18),
            marginTop: hp(15),
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#F9FAFB',
              borderRadius: hp(16),
              paddingHorizontal: wp(12),
              height: hp(50),
              borderWidth: 1,
              borderColor: '#E1E1E1',
            }}>
            {/* Search Icon */}
            <SearchIcon />

            {/* TextInput */}
            <TextInput
              placeholder={t('How can we help you?')}
              placeholderTextColor="black"
              style={{
                flex: 1,
                marginLeft: wp(10),
                fontSize: fontSize(15),
                fontFamily: fontFamily.poppins400,
                color: colors.pureBlack,
                top: 3,
              }}
            />
          </View>
        </View>

        <View style={{marginHorizontal: wp(18), marginTop: hp(20)}}>
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
            }}>
            {DATA.map((item, index) => (
              <TouchableOpacity
                key={index}
                activeOpacity={0.7}
                onPress={() => navigation.navigate(item.screen)}
                style={{
                  width: '48%', // ✅ responsive (important fix)
                  aspectRatio: 1.4, // ✅ keeps same height proportion
                  borderWidth: 1,
                  borderColor: '#E9E9E9',
                  backgroundColor: '#FAFAFA', // slight gray like design
                  borderRadius: hp(14),
                  marginBottom: hp(15),
                  padding: hp(15),
                  // alignItems: 'center',
                  // justifyContent: 'center', // ✅ center everything
                }}>
                {/* Icon Box */}
                <View
                  style={{
                    width: hp(40),
                    height: hp(40),
                    backgroundColor: '#F1F1F1',
                    borderRadius: hp(10),
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: hp(10),
                  }}>
                  <HomeBlack />
                </View>

                {/* Title */}
                <Text
                  style={{
                    color: colors.pureBlack,
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins600,
                    // textAlign: 'center',
                  }}>
                  {t(item.key)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <Text
          style={{
            color: colors.pureBlack,
            marginHorizontal: wp(18),
            fontSize: fontSize(16),
            fontFamily: fontFamily.poppins600,
          }}>
          Frequently Asked Questions
        </Text>

        <View style={{marginHorizontal: wp(18), marginTop: hp(10)}}>
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <View key={index}>
                {/* Question Row */}
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => setOpenIndex(isOpen ? null : index)}
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingVertical: hp(14),
                  }}>
                  <Text
                    style={{
                      flex: 1,
                      color: colors.pureBlack,
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins400,
                    }}>
                    {t(item.q)}
                  </Text>
                  {/* 
                  <Image
                    source={icons.bottom_Arrow_Icon}
                    style={{
                      width: hp(9),
                      height: hp(6),
                      resizeMode: 'contain',
                      transform: [{rotate: isOpen ? '180deg' : '0deg'}],
                    }}
                  /> */}

                  <BottomArrow
                    style={{transform: [{rotate: isOpen ? '180deg' : '0deg'}]}}
                  />
                </TouchableOpacity>

                {/* ✅ When OPEN → show answer + divider BELOW */}
                {isOpen ? (
                  <>
                    <Text
                      style={{
                        color: '#6B7280',
                        fontSize: fontSize(12),
                        fontFamily: fontFamily.poppins400,
                        marginBottom: hp(12),
                        lineHeight: hp(18),
                      }}>
                      {t(item.a)}
                    </Text>

                    {/* Divider AFTER answer */}
                    <View
                      style={{
                        height: 1,
                        backgroundColor: '#E5E5E5',
                      }}
                    />
                  </>
                ) : (
                  /* ✅ When CLOSED → only divider */
                  <View
                    style={{
                      height: 1,
                      backgroundColor: '#E5E5E5',
                    }}
                  />
                )}
              </View>
            );
          })}
        </View>

        <Text
          style={{
            color: '#828282',
            marginTop: hp(26),
            textAlign: 'center',
            fontSize: fontSize(12),
            fontFamily: fontFamily.poppins400,
          }}>
          {t('Still Need help? Our team is available 24/7')}
        </Text>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginHorizontal: wp(18),
            marginTop: hp(22),
            marginBottom: hp(22),
          }}>
          {/* Chat Button */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              width: '48%',
              height: hp(66),
              borderRadius: hp(14),
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: colors.primaryColor, // base color
            }}>
            {/* Gradient Effect */}
            <View
              style={{
                ...StyleSheet.absoluteFillObject,
                borderRadius: hp(14),
                backgroundColor: '#22C55E',
                // borderWidth: 1,
                // borderColor: '#22C55E',
              }}
            />

            <Text
              style={{
                color: colors.white,
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins500,
              }}>
              {t('Chat with')}
            </Text>
            <Text
              style={{
                color: colors.white,
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins500,
              }}>
              {t('Support')}
            </Text>
          </TouchableOpacity>

          {/* Call Button */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              width: '48%',
              height: hp(66),
              borderRadius: hp(14),
              justifyContent: 'center',
              alignItems: 'center',
              borderWidth: 1,
              borderColor: '#22C55E',
              backgroundColor: colors.white,
            }}>
            <Text
              style={{
                color: '#22C55E',
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins500,
              }}>
              {t('Call Us')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HelpSupportScreen;
