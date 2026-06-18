import React from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {Arrow_icon} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {colors} from '../../utils/colors';
const BookingIssueScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: hp(23),
          marginLeft: wp(18),
        }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Arrow_icon />
        </TouchableOpacity>
        <View style={{flex: 1, alignItems: 'center'}}>
          <Text
            style={{
              fontSize: fontSize(16),
              fontFamily: fontFamily.poppins500,
              color: '#000000',
            }}>
            Booking Issues
          </Text>
        </View>
      </View>

      <View
        style={{
          width: '100%',
          height: hp(1),
          backgroundColor: '#E3E3E3',
          marginTop: hp(21),
        }}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{marginTop: hp(22), marginLeft: wp(18)}}>
          <View>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins700,
                color: '#000000',
              }}>
              1. Why is my booking not confirmed?
            </Text>
          </View>

          <View style={{marginTop: hp(22)}}>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
              }}>
              Your booking may not be confirmed due to:
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: wp(5),
              alignItems: 'flex-start',
              marginTop: hp(22),
            }}>
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 2.5,
                backgroundColor: '#000',
                marginTop: 8, // adjust 7-9 as needed
                marginRight: 8,
              }}
            />

            <Text
              style={{
                flex: 1,
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(20),
              }}>
              Payment failure
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: wp(5),
              alignItems: 'flex-start',
            }}>
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 2.5,
                backgroundColor: '#000',
                marginTop: 8, // adjust 7-9 as needed
                marginRight: 8,
              }}
            />

            <Text
              style={{
                flex: 1,
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(20),
              }}>
              Slot unavailable
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: wp(5),
              alignItems: 'flex-start',
            }}>
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 2.5,
                backgroundColor: '#000',
                marginTop: 8, // adjust 7-9 as needed
                marginRight: 8,
              }}
            />

            <Text
              style={{
                flex: 1,
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(20),
              }}>
              Network error
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: wp(5),
              alignItems: 'flex-start',
            }}>
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 2.5,
                backgroundColor: '#000',
                marginTop: 8, // adjust 7-9 as needed
                marginRight: 8,
              }}
            />

            <Text
              style={{
                flex: 1,
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(20),
              }}>
              Service provider cancellation
            </Text>
          </View>

          <View style={{marginTop: hp(22)}}>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
              }}>
              Your booking may not be confirmed due to:
            </Text>
          </View>
        </View>
        <View
          style={{
            // width: '100%',\
            marginHorizontal: wp(18),
            height: hp(1),
            backgroundColor: '#E3E3E3',
            marginTop: hp(21),
          }}
        />
        {/* 2  */}

        <View
          style={{marginTop: hp(22), marginLeft: wp(18), marginRight: wp(24)}}>
          <View>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins700,
                color: '#000000',
                lineHeight: hp(18),
              }}>
              2. My payment was deducted but booking not confirmed. What should
              I do?
            </Text>
          </View>

          <View style={{marginTop: hp(22)}}>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
              }}>
              If payment is deducted and booking is not confirmed:
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: wp(5),
              alignItems: 'flex-start',
            }}>
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 2.5,
                backgroundColor: '#000',
                marginTop: 8, // adjust 7-9 as needed
                marginRight: 8,
              }}
            />

            <Text
              style={{
                flex: 1,
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(20),
              }}>
              The amount will be automatically refunded within{'\n'}
              3–7 working days, or
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: wp(5),
              alignItems: 'flex-start',
            }}>
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 2.5,
                backgroundColor: '#000',
                marginTop: 8, // adjust 7-9 as needed
                marginRight: 8,
              }}
            />

            <Text
              style={{
                flex: 1,
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(20),
              }}>
              Please contact customer support with your transaction ID.
            </Text>
          </View>
        </View>

        <View
          style={{
            marginHorizontal: wp(18),
            height: hp(1),
            backgroundColor: '#E3E3E3',
            marginTop: hp(21),
          }}
        />

        {/* 3  */}

        <View
          style={{marginTop: hp(22), marginLeft: wp(18), marginRight: wp(24)}}>
          <View>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins700,
                color: '#000000',
                lineHeight: hp(18),
              }}>
              3. How can I check my booking status?
            </Text>
          </View>

          <View style={{marginTop: hp(22)}}>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins600,
                color: '#000000',
              }}>
              App → Profile → My Bookings
            </Text>

            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins600,
                color: '#000000',
                lineHeight: hp(18),
              }}>
              There you can see:
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: wp(5),
              alignItems: 'flex-start',
            }}>
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 2.5,
                backgroundColor: '#000',
                marginTop: 8, // adjust 7-9 as needed
                marginRight: 8,
              }}
            />

            <Text
              style={{
                flex: 1,
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(20),
              }}>
              Confirmed
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: wp(5),
              alignItems: 'flex-start',
            }}>
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 2.5,
                backgroundColor: '#000',
                marginTop: 8, // adjust 7-9 as needed
                marginRight: 8,
              }}
            />

            <Text
              style={{
                flex: 1,
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(20),
              }}>
              Pending
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: wp(5),
              alignItems: 'flex-start',
            }}>
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 2.5,
                backgroundColor: '#000',
                marginTop: 8, // adjust 7-9 as needed
                marginRight: 8,
              }}
            />

            <Text
              style={{
                flex: 1,
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(20),
              }}>
              Cancelled
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: wp(5),
              alignItems: 'flex-start',
            }}>
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 2.5,
                backgroundColor: '#000',
                marginTop: 8, // adjust 7-9 as needed
                marginRight: 8,
              }}
            />

            <Text
              style={{
                flex: 1,
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(20),
              }}>
              Completed
            </Text>
          </View>
        </View>

        <View
          style={{
            marginHorizontal: wp(18),
            height: hp(1),
            backgroundColor: '#E3E3E3',
            marginTop: hp(21),
          }}
        />

        <View style={{marginTop: hp(22), marginHorizontal: wp(18)}}>
          <View>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins700,
                color: '#000000',
                lineHeight: hp(18),
              }}>
              4. Can I modify my booking after confirmation?
            </Text>
          </View>

          <View style={{marginTop: hp(22)}}>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(22),
                width: '100%',
              }}>
              Yes, you can modify your booking before the {'\n'}service start
              time (subject to provider availability).
            </Text>
          </View>

          <View>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',

                // width: '100%',
              }}>
              Go to My Bookings → Select Booking → Modify
            </Text>
          </View>
        </View>

        <View
          style={{
            marginHorizontal: wp(18),
            height: hp(1),
            backgroundColor: '#E3E3E3',
            marginTop: hp(21),
          }}
        />

        <View style={{marginTop: hp(22), marginHorizontal: wp(18)}}>
          <View>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins700,
                color: '#000000',
                lineHeight: hp(18),
              }}>
              5. How do I cancel my booking?
            </Text>
          </View>

          <View style={{marginTop: hp(22)}}>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(20),
              }}>
              Go to:{'\n'}
              My Bookings → Select Booking → Cancel
            </Text>
          </View>

          {/* <View style={{marginTop: hp(22)}}>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(22),
              }}>
              Refund policy may apply based on cancellation time.
            </Text>
          </View> */}
        </View>

        <View
          style={{
            marginHorizontal: wp(18),
            height: hp(1),
            backgroundColor: '#E3E3E3',
            marginTop: hp(21),
          }}
        />
        <View style={{marginTop: hp(22), marginHorizontal: wp(18)}}>
          <View>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins700,
                color: '#000000',
                lineHeight: hp(18),
              }}>
              6. How do I cancel my booking?
            </Text>
          </View>

          <View style={{marginTop: hp(22)}}>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(22),
              }}>
              Go to:{'\n'}
              My Bookings → Select Booking → Cancel
            </Text>
          </View>

          <View style={{marginTop: hp(22)}}>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                // lineHeight: hp(22),
              }}>
              Refund policy may apply based on cancellation time.
            </Text>
          </View>
        </View>

        <View
          style={{
            marginHorizontal: wp(18),
            height: hp(1),
            backgroundColor: '#E3E3E3',
            marginTop: hp(21),
          }}
        />

        <View style={{marginTop: hp(22), marginHorizontal: wp(18)}}>
          <View>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins700,
                color: '#000000',
                lineHeight: hp(18),
              }}>
              7. How do I cancel my booking?
            </Text>
          </View>

          <View style={{marginTop: hp(22)}}>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                lineHeight: hp(22),
              }}>
              Go to:{'\n'}
              My Bookings → Select Booking → Cancel
            </Text>
          </View>

          <View style={{marginTop: hp(22)}}>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
                color: '#000000',
                // lineHeight: hp(22),
              }}>
              Refund policy may apply based on cancellation time.
            </Text>
          </View>
        </View>

        <View
          style={{
            marginHorizontal: wp(18),
            height: hp(1),
            backgroundColor: '#E3E3E3',
            marginTop: hp(21),
          }}
        />

        <Text
          style={{
            color: '#828282',
            marginTop: hp(26),
            textAlign: 'center',
            fontSize: fontSize(12),
            fontFamily: fontFamily.poppins400,
          }}>
          Still Need help? Our team is available 24/7
        </Text>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginHorizontal: wp(18),
            marginTop: hp(22),
            marginBottom: hp(30),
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
              // backgroundColor: colors.primaryColor, // base color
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
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
              }}>
              Chat with
            </Text>
            <Text
              style={{
                color: colors.white,
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
              }}>
              Support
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
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
              }}>
              Support
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default BookingIssueScreen;
