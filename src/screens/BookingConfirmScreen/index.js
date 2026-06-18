import React from 'react';
import {Text, View, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors} from '../../utils/colors';
import {Touchable} from '../../utils/helpers';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {
  AlertIcon,
  CalIcon,
  InboxGreen,
  LeftGrey,
  LeftIcon,
  MessIcon,
  SubIcon,
  TreeIcon,
  WhitRight,
} from '../../assets';
import {StatusBar} from 'react-native';
const BookingConfirmScreen = () => {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={{marginTop: hp(18), alignItems: 'center'}}>
        <Text
          style={{
            fontSize: fontSize(16),
            fontFamily: fontFamily.poppins500,
            color: '#1A1A1A',
          }}>
          Booking Confirmation
        </Text>
      </View>

      <View
        style={{
          borderColor: '#F3F4F6',
          borderWidth: 1,
          width: '100%',
          marginTop: hp(18),
        }}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(60),
        }}>
        <View
          // activeOpacity={0.6}
          // onPress={() => navigation.navigate('BookingConfirmScreen')}
          style={{
            backgroundColor: '#22C55E',
            width: wp(112),
            // height: hp(24),
            paddingVertical: hp(4),
            borderRadius: 30,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: hp(24),
            marginBottom: hp(16),
            marginHorizontal: wp(20),
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              // backgroundColor: 'pink',
              gap: 4,
            }}>
            <WhitRight />
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins600,
                color: colors.white,
                includeFontPadding: false,
                textAlignVertical: 'center',
              }}>
              CONFIRMED
            </Text>
          </View>
        </View>

        <View style={{marginTop: hp(0), marginLeft: wp(20)}}>
          <Text
            style={{
              fontSize: fontSize(20),
              fontFamily: fontFamily.poppins700,
              color: '#1A1A1A',
            }}>
            Payment successful — your{'\n'}eco-stay is reserved.
          </Text>
        </View>

        <View
          style={{
            // width: '100%',
            // height: hp(422),
            borderColor: '#BCCBB9',
            borderWidth: 1,
            borderRadius: 8,
            marginTop: hp(22),
            marginHorizontal: wp(16),
          }}>
          <View
            style={{
              flexDirection: 'row',
              // alignItems: 'center',
              marginHorizontal: wp(24),
              marginTop: hp(24),
              justifyContent: 'space-between',
            }}>
            <View>
              <Text
                style={{
                  fontSize: fontSize(20),
                  fontFamily: fontFamily.poppins600,
                  color: '#1A1A1A',
                  lineHeight: 23,
                }}>
                Indroda Nature Park
              </Text>

              <Text
                style={{
                  fontSize: fontSize(13),
                  fontFamily: fontFamily.poppins400,
                  color: '#1A1A1A',
                }}>
                Dholakuva, Gandhinagar, Gujarat
              </Text>
            </View>
            <View
              style={{
                width: hp(36),
                height: hp(36),
                backgroundColor: '#DCE9FF',
                borderRadius: 8,
                alignItems: 'center',
                justifyContent: 'center',
                // marginTop: hp(22),
                // marginHorizontal: wp(16),
              }}>
              <TreeIcon />
            </View>
          </View>
          <View
            style={{
              borderWidth: 0.8,
              borderColor: '#BCCBB9',
              marginHorizontal: wp(24),
              marginTop: hp(24),
            }}
          />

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
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins700,
                  color: '#6D7B6C',
                }}>
                DATE
              </Text>

              <Text
                style={{
                  fontSize: fontSize(14.5),
                  fontFamily: fontFamily.poppins600,
                  color: '#0B1C30',
                }}>
                Nov 12 - 14, 2024
              </Text>
            </View>

            <View>
              <Text
                style={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins700,
                  color: '#6D7B6C',
                  textAlign: 'right',
                }}>
                GUESTS
              </Text>

              <Text
                style={{
                  fontSize: fontSize(14.5),
                  fontFamily: fontFamily.poppins600,
                  color: '#0B1C30',
                  textAlign: 'right',
                }}>
                2 Guests (Family)
              </Text>
            </View>
          </View>

          <View style={{marginHorizontal: wp(24), marginTop: hp(24)}}>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins700,
                color: '#6D7B6C',
              }}>
              GUESTS
            </Text>

            <Text
              style={{
                fontSize: fontSize(14.5),
                fontFamily: fontFamily.poppins600,
                color: '#0B1C30',
              }}>
              2 Guests (Family)
            </Text>
          </View>

          <View
            style={{
              borderWidth: 0.8,
              borderColor: '#BCCBB9',
              marginHorizontal: wp(24),
              marginTop: hp(24),
            }}
          />

          <Touchable
            activeOpacity={0.6}
            // onPress={() => navigation.navigate('BookingConfirmScreen')}
            style={{
              backgroundColor: '#006E2F',
              // width: wp(204),
              height: hp(48),
              borderRadius: 8,
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: hp(16),
              marginHorizontal: wp(24),
              // marginBottom: hp(16),
            }}>
            <Text
              style={{
                fontSize: fontSize(13),
                fontFamily: fontFamily.poppins700,
                color: colors.white,
              }}>
              View Booking
            </Text>
          </Touchable>

          <Touchable
            activeOpacity={0.6}
            // onPress={() => navigation.navigate('BookingConfirmScreen')}
            style={{
              borderColor: '#006E2F',
              // width: wp(204),
              borderWidth: 1,
              height: hp(48),
              borderRadius: 8,
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: hp(16),
              marginHorizontal: wp(24),
              marginBottom: hp(24),
              // marginBottom: hp(16),
            }}>
            <Text
              style={{
                fontSize: fontSize(13),
                fontFamily: fontFamily.poppins700,
                color: '#006E2F',
              }}>
              View Booking
            </Text>
          </Touchable>
        </View>

        <View
          style={{
            backgroundColor: '#F8F9FF',
            // width: '100%',
            marginHorizontal: wp(24),
            borderWidth: 1.5,
            borderColor: '#BCCBB9',
            marginTop: hp(22),
            // height: hp(146),
            borderRadius: 12,
          }}>
          <View style={{marginHorizontal: wp(24), marginTop: hp(24)}}>
            <Text
              style={{
                fontSize: fontSize(20),
                fontFamily: fontFamily.poppins600,
                color: '#0B1C30',
              }}>
              Payment Summary
            </Text>
          </View>

          <View
            style={{
              marginHorizontal: wp(24),
              marginTop: hp(16),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins400,
                color: '#3D4A3D',
              }}>
              Total Amount Paid
            </Text>

            <View>
              <Text
                style={{
                  fontSize: fontSize(16),
                  fontFamily: fontFamily.poppins700,
                  color: '#006E2F',
                }}>
                $720.00
              </Text>
            </View>
          </View>

          <View
            style={{
              marginHorizontal: wp(24),
              marginBottom: hp(24),
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
                color: '#3D4A3D',
              }}>
              Payment Method
            </Text>

            <View>
              <Text
                style={{
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins400,
                  color: '#3D4A3D',
                }}>
                ****4332
              </Text>
            </View>
          </View>
        </View>

        <View style={{marginHorizontal: wp(24), marginTop: hp(22)}}>
          <Text
            style={{
              fontSize: fontSize(20),
              fontFamily: fontFamily.poppins600,
              color: '#0B1C30',
            }}>
            What's Next
          </Text>
          {/* First */}
          <View
            style={{
              width: '100%',
              // height: hp(74),
              backgroundColor: '#EFF4FF',
              borderRadius: 12,
              marginTop: hp(16),
              paddingVertical: hp(16), // top & bottom space
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: hp(40),
                  height: hp(40),
                  backgroundColor: '#B1F2BE',
                  borderRadius: 25,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginHorizontal: wp(16),
                  // marginTop: hp(16),
                  flexDirection: 'row',
                }}>
                <InboxGreen style={{}} />
              </View>
              <View
                style={{
                  flex: 1,
                  marginRight: wp(16),
                }}>
                <Text
                  style={{
                    color: '#3D4A3D',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                    includeFontPadding: false,
                    textAlignVertical: 'center',
                  }}>
                  A confirmation email has been sent to your registered address.
                </Text>
              </View>
            </View>
          </View>
          {/* Second */}
          <View
            style={{
              width: '100%',
              // height: hp(74),
              backgroundColor: '#EFF4FF',
              borderRadius: 12,
              marginTop: hp(8),
              paddingVertical: hp(16), // top & bottom space
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: hp(40),
                  height: hp(40),
                  backgroundColor: '#B1F2BE',
                  borderRadius: 25,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginHorizontal: wp(16),
                  // marginTop: hp(16),
                  flexDirection: 'row',
                }}>
                <MessIcon />
              </View>
              <View
                style={{
                  flex: 1,
                  marginRight: wp(16),
                }}>
                <Text
                  style={{
                    color: '#3D4A3D',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                    includeFontPadding: false,
                    textAlignVertical: 'center',
                  }}>
                  The host may contact you for check-in instructions shortly.
                </Text>
              </View>
            </View>
          </View>

          {/* Third */}

          <View
            style={{
              width: '100%',
              // height: hp(74),
              backgroundColor: '#EFF4FF',
              borderRadius: 12,
              marginTop: hp(8),
              paddingVertical: hp(16), // top & bottom space
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: hp(40),
                  height: hp(40),
                  backgroundColor: '#B1F2BE',
                  borderRadius: 25,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginHorizontal: wp(16),
                  // marginTop: hp(16),
                  flexDirection: 'row',
                }}>
                <CalIcon />
              </View>
              <View
                style={{
                  flex: 1,
                  marginRight: wp(16),
                }}>
                <Text
                  style={{
                    color: '#3D4A3D',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                    includeFontPadding: false,
                    textAlignVertical: 'center',
                  }}>
                  You can manage your booking in My Trips section anytime.
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{marginHorizontal: wp(24), marginTop: hp(22)}}>
          <Text
            style={{
              fontSize: fontSize(20),
              fontFamily: fontFamily.poppins600,
              color: '#0B1C30',
            }}>
            Get Ready
          </Text>
          {/* first */}
          <View
            style={{
              width: '100%',
              // height: hp(72),
              borderColor: '#BCCBB9',
              borderRadius: 12,
              borderWidth: 1,
              marginTop: hp(12),
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginHorizontal: wp(24),
                // justifyContent: 'space-between',
                paddingVertical: hp(28),
              }}>
              <SubIcon />

              <View>
                <Text
                  style={{
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins600,
                    color: '#0B1C30',
                    marginLeft: wp(24),
                  }}>
                  Sustainability & Packing
                </Text>
              </View>

              <View style={{position: 'absolute', right: 0}}>
                <LeftGrey />
              </View>
            </View>
          </View>
          {/* Second */}
          <View
            style={{
              width: '100%',
              // height: hp(72),
              borderColor: '#BCCBB9',
              borderRadius: 12,
              borderWidth: 1,
              marginTop: hp(16),
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginHorizontal: wp(24),
                // justifyContent: 'space-between',
                paddingVertical: hp(28),
              }}>
              <AlertIcon />

              <View>
                <Text
                  style={{
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins600,
                    color: '#0B1C30',
                    marginLeft: wp(24),
                  }}>
                  Important Note
                </Text>
              </View>

              <View style={{position: 'absolute', right: 0}}>
                <LeftGrey />
              </View>
            </View>
          </View>
        </View>

        <View
          style={{
            // width: '100%',
            marginHorizontal: wp(18),
            // height: hp(262),
            backgroundColor: '#DCE9FF',
            borderRadius: 16,
            marginTop: hp(22),
          }}>
          <View style={{marginTop: hp(40), alignItems: 'center'}}>
            <Text
              style={{
                fontSize: fontSize(20),
                fontFamily: fontFamily.poppins600,
                color: '#0B1C30',
              }}>
              Need Help?
            </Text>
          </View>

          <View style={{marginTop: hp(8), alignItems: 'center'}}>
            <Text
              style={{
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
                color: '#3D4A3D',
                textAlign: 'center',
                // width: '80%',
              }}>
              Our eco-concierge team is{'\n'}
              available 24/7 to assist with your
              {'\n'} journey.
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginHorizontal: wp(35),
              justifyContent: 'space-around',
              marginBottom: hp(40),
              marginTop: hp(25),
            }}>
            <Touchable
              style={{
                width: wp(114),
                // height: hp(62),
                paddingVertical: hp(10),
                borderWidth: 1,
                borderColor: '#BCCBB9',
                backgroundColor: '#FFFFFF',
                borderRadius: 35,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins700,
                  color: '#0B1C30',
                  textAlign: 'center',
                  // width: '80%',
                }}>
                Help {'\n'}
                Center
              </Text>
            </Touchable>

            <Touchable
              style={{
                width: wp(140),
                // height: hp(62),
                paddingVertical: hp(10),
                borderWidth: 1,
                borderColor: '#BCCBB9',
                backgroundColor: '#FFFFFF',
                borderRadius: 35,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins700,
                  color: '#0B1C30',
                  textAlign: 'center',
                  // width: '80%',
                }}>
                Contact {'\n'}
                Support
              </Text>
            </Touchable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default BookingConfirmScreen;
