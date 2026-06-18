import React from 'react';
import {Image, ScrollView, Text, TextInput, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontFamily, fontSize, hp, Touchable, wp} from '../../utils/helpers';
import {BlackIcon, images, LeftIcon, StarIcon, YellowStar} from '../../assets';
import CheckBoxComponent from '../../components/CheckBoxComponent';
import {colors} from '../../utils/colors';
import {useNavigation} from '@react-navigation/native';
const BookScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#E8F2FF'}}>
      <View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            // marginHorizontal: wp(25),
            // marginTop: hp(18),
            // marginBottom: hp(25),
            width: '100%',
            height: hp(64),
            backgroundColor: '#FFFFFF',
          }}>
          <View
            style={{
              marginHorizontal: wp(25),
            }}>
            <BlackIcon />
          </View>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins500,
              fontSize: fontSize(16),
              marginLeft: wp(9),
            }}>
            Booking Summary
          </Text>
        </View>

        {/* <View
          style={{
            // width: '100%',
            height: hp(64),
            backgroundColor: '#691b1b',
            // marginTop: hp(20),
            marginHorizontal: wp(16),
            // alignItems: 'center',
            justifyContent: 'center',
          }}></View> */}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(60),
        }}>
        <View
          style={{
            // backgroundColor: 'pink',
            flexDirection: 'row',
            // width: '100%',
            height: hp(104),
            backgroundColor: '#fff',
            marginHorizontal: wp(16),
            borderRadius: 8,
            marginTop: hp(25),
          }}>
          <Touchable style={{marginLeft: wp(12), marginTop: hp(12)}}>
            <Image
              source={images.jay_farm}
              style={{width: hp(78), height: hp(79), borderRadius: 8}}
            />
          </Touchable>
          {/* Left Content */}
          <View
            style={{
              flex: 1,
              marginLeft: wp(16),
              // backgroundColor: 'red',s
              marginTop: hp(12),
            }}>
            <Text
              style={{
                color: '#000',
                fontFamily: fontFamily.poppins700,
                fontSize: fontSize(16),
              }}>
              Jay Farm
            </Text>

            <Text
              style={{
                color: '#6B7280',
                fontFamily: fontFamily.poppins500,
                fontSize: fontSize(14),
              }}>
              Gandhinagar
            </Text>
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 4}}>
              <YellowStar
                style={{includeFontPadding: false, textAlignVertical: 'center'}}
              />

              <View>
                <Text
                  style={{
                    color: '#000',
                    fontFamily: fontFamily.poppins600,
                    fontSize: fontSize(14),
                    includeFontPadding: false,
                    textAlignVertical: 'center',
                  }}>
                  4.5
                </Text>
              </View>
              <View>
                <Text
                  style={{
                    color: '#9CA3AF',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(14),
                    includeFontPadding: false,
                    textAlignVertical: 'center',
                  }}>
                  .128
                </Text>
              </View>
            </View>
          </View>
          <Touchable>
            {/* Right Content */}
            <Text
              style={{
                color: '#6B7280',
                fontFamily: fontFamily.poppins500,
                fontSize: fontSize(14),
                marginTop: hp(12),
                marginRight: wp(16),
                textDecorationLine: 'underline',
                textDecorationColor: '#6B7280', // black underline
              }}>
              Edit
            </Text>
          </Touchable>
        </View>

        <View
          style={{
            // width: '100%',
            // height: hp(382),
            backgroundColor: '#fff',
            marginHorizontal: wp(16),
            marginTop: hp(16),
            borderRadius: 16,
          }}>
          <View
            style={{backgroundColor: '#EFF6FF', width: '100%', height: hp(55)}}>
            <View style={{marginHorizontal: wp(12), marginTop: hp(12)}}>
              <Text
                style={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins500,
                  color: '#374151',
                  lineHeight: 16,
                }}>
                Free cancellation
              </Text>
              <Text
                style={{
                  fontSize: fontSize(10),
                  fontFamily: fontFamily.poppins400,
                  color: '#6B7280',
                }}>
                Cancel before May 7 for a full refund. Full Policy
              </Text>
            </View>
          </View>

          <View
            style={{
              marginTop: hp(16),
              marginHorizontal: wp(15),
            }}>
            <Text
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins700,
                color: '#1A1A1A',
              }}>
              Booking Details
            </Text>
          </View>

          {/*Date */}
          <View
            style={{
              marginTop: hp(16),
              marginHorizontal: wp(16),
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins700,
                  color: '#1A1A1A',
                }}>
                Date
              </Text>
              <Touchable>
                <Text
                  style={{
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins700,
                    color: '#6B7280',
                    textDecorationLine: 'underline',
                    textDecorationColor: '#1A1A1A', // black underline
                  }}>
                  Edit
                </Text>
              </Touchable>
            </View>
            <Text
              style={{
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
                color: '#4B5563',
              }}>
              May 8 - 10 2026
            </Text>
          </View>

          {/*Guests */}
          <View
            style={{
              marginTop: hp(25),
              marginHorizontal: wp(16),
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins700,
                  color: '#1A1A1A',
                }}>
                Guests
              </Text>
              <Touchable>
                <Text
                  style={{
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins700,
                    color: '#6B7280',
                    textDecorationLine: 'underline',
                    textDecorationColor: '#1A1A1A', // black underline
                  }}>
                  Edit
                </Text>
              </Touchable>
            </View>
            <Text
              style={{
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
                color: '#4B5563',
              }}>
              4 Adults (Family)
            </Text>
          </View>

          {/*Price Details */}
          <View
            style={{
              marginTop: hp(29),
              marginHorizontal: wp(16),
            }}>
            <View style={{}}>
              <Text
                style={{
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins700,
                  color: '#1A1A1A',
                }}>
                Price Details
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins400,
                  color: '#4B5563',
                }}>
                2 nights x 6,904.91
              </Text>
              <Text
                style={{
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins400,
                  color: '#4B5563',
                }}>
                ₹13,809.82
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins400,
                  color: '#4B5563',
                }}>
                Taxes
              </Text>
              <Text
                style={{
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins400,
                  color: '#4B5563',
                }}>
                ₹1,582.51
              </Text>
            </View>
          </View>
          {/* Total INR*/}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginHorizontal: wp(16),
              marginTop: hp(17),
              marginBottom: hp(16),
            }}>
            <Text
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins700,
                color: '#1A1A1A',
              }}>
              Total INR
            </Text>
            <Text
              style={{
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
                color: '#4B5563',
              }}>
              ₹13,809.82
            </Text>
          </View>
        </View>
        {/* third View of path */}
        <View
          style={{
            marginHorizontal: wp(16),
            marginTop: hp(16),
            // width: '100%',
            // height: hp(240),

            borderRadius: 8,
            backgroundColor: '#fff',
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginHorizontal: wp(16),
              marginTop: hp(17),
            }}>
            <Text
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins700,
                color: '#1A1A1A',
              }}>
              Enter each group member's name
            </Text>
          </View>
          {/* First Input */}
          <View
            style={{
              borderWidth: 1,
              borderColor: '#E5E7EB',
              // width: '100%',
              marginHorizontal: wp(16),
              marginTop: wp(16),
              height: hp(48),
              borderRadius: 8,
            }}>
            <TextInput
              placeholder="Enter Name 1"
              placeholderTextColor={'#6B7280'}
              style={{
                color: '#000',
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(14),
                left: wp(12),
              }}
            />
          </View>
          {/* second Input */}
          <View
            style={{
              borderWidth: 1,
              borderColor: '#E5E7EB',
              // width: '100%',
              marginHorizontal: wp(16),
              marginTop: wp(16),
              height: hp(48),
              borderRadius: 16,
            }}>
            <TextInput
              placeholder="Enter Name 2"
              placeholderTextColor={'#6B7280'}
              style={{
                color: '#000',
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(14),
                left: wp(12),
              }}
            />
          </View>
          {/* Third Input */}
          <View
            style={{
              borderWidth: 1,
              borderColor: '#E5E7EB',
              // width: '100%',
              marginHorizontal: wp(16),
              marginTop: wp(16),
              height: hp(48),
              borderRadius: 8,
              marginBottom: hp(16),
            }}>
            <TextInput
              placeholder="Enter Name 3"
              placeholderTextColor={'#6B7280'}
              style={{
                color: '#000',
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(14),
                left: wp(12),
              }}
            />
          </View>

          {/* Four view  */}
        </View>
        <View
          style={{
            // width: '100%',
            // height: hp(344),
            backgroundColor: '#fff',
            marginHorizontal: wp(16),
            marginTop: hp(16),
            borderRadius: 16,
          }}>
          <View style={{marginHorizontal: wp(16), marginTop: hp(16)}}>
            <Text
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins700,
                color: '#1A1A1A',
              }}>
              Select Diet
            </Text>
            {/* ChackBox*/}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: hp(16),
              }}>
              <CheckBoxComponent />

              <View style={{marginLeft: wp(12)}}>
                <Text
                  style={{
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins700,
                    color: '#1A1A1A',
                  }}>
                  Vegetarian
                </Text>
              </View>
            </View>
            <Text
              style={{
                fontSize: fontSize(11),
                fontFamily: fontFamily.poppins400,
                color: '#6B7280',
                marginLeft: wp(28),
              }}>
              Our team is trained in first aid and emergency{'\n'}
              response to ensure your safety in any situation.
            </Text>
          </View>

          <View style={{marginHorizontal: wp(16), marginTop: hp(16)}}>
            {/* ChackBox*/}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: hp(16),
              }}>
              <CheckBoxComponent />

              <View style={{marginLeft: wp(12)}}>
                <Text
                  style={{
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins700,
                    color: '#1A1A1A',
                  }}>
                  Non-Vegetarian
                </Text>
              </View>
            </View>
            <Text
              style={{
                fontSize: fontSize(11),
                fontFamily: fontFamily.poppins400,
                color: '#6B7280',
                marginLeft: wp(28),
              }}>
              Strategically placed first aid kits are available throughout the
              property.
            </Text>
          </View>

          <View style={{marginTop: hp(24), marginHorizontal: wp(16)}}>
            <Text
              style={{
                fontSize: fontSize(15),
                fontFamily: fontFamily.poppins500,
                color: '#1A1A1A',
              }}>
              Enter Your Requirements
            </Text>

            <View
              style={{
                width: '100%',
                height: hp(86),
                borderWidth: 1,
                borderColor: '#E5E7EB',
                borderRadius: 8,
                marginBottom: hp(16),
                marginTop: hp(8),
              }}>
              <TextInput
                placeholder="Additional notes..."
                placeholderTextColor={'#6B7280'}
                style={{
                  color: '#1A1A1A',
                  fontFamily: fontFamily.poppins400,
                  fontSize: fontSize(14),
                  left: wp(12),
                }}
              />
            </View>
          </View>
        </View>
        {/* Safety Instructions*/}
        <View
          style={{
            // width: '100%',
            backgroundColor: '#fff',
            height: hp(246),
            marginHorizontal: wp(16),
            borderRadius: 16,
            // marginBottom: hp(16),
            marginTop: hp(16),
          }}>
          <View style={{marginTop: hp(16), marginHorizontal: wp(16)}}>
            <Text
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins700,
                color: '#1A1A1A',
              }}>
              Safety Instructions
            </Text>
            <View style={{marginTop: hp(16)}}>
              <Text
                style={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins700,
                  color: '#374151',
                  marginBottom: hp(4),
                }}>
                WEAR SHOES
              </Text>

              <Text
                style={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins400,
                  color: '#6B7280',
                }}>
                Our team is trained in first aid and emergency response to
              </Text>
              <Text
                style={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins400,
                  color: '#6B7280',
                  lineHeight: 23,
                }}>
                ensure your safety in any situation.
              </Text>
            </View>

            <View style={{marginTop: hp(16)}}>
              <Text
                style={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins700,
                  color: '#374151',
                  marginBottom: hp(4),
                }}>
                HAVE PROPER COSTUMES
              </Text>

              <Text
                style={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins400,
                  color: '#6B7280',
                  lineHeight: 21,
                }}>
                Strategically placed first aid kits are available {'\n'}
                throughout {'\n'}the property.
              </Text>
            </View>
          </View>
        </View>

        {/*Term and Conditions */}

        <View
          style={{
            // width: '100%',
            // height: hp(302),

            backgroundColor: '#fff',
            borderRadius: 8,
            marginHorizontal: wp(16),
            marginTop: hp(16),
          }}>
          <View style={{marginTop: hp(16), marginHorizontal: wp(16)}}>
            <Text
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins700,
                color: '#1A1A1A',
              }}>
              Terms & Conditions
            </Text>
            <View style={{marginTop: hp(16)}}>
              <Text
                style={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins700,
                  color: '#374151',
                  marginBottom: hp(4),
                }}>
                WEAR SHOES
              </Text>

              <Text
                style={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins400,
                  color: '#6B7280',
                  lineHeight: 21,
                }}>
                Our team is trained in first aid and emergency response to
                {'\n'}ensure your safety in any situation.
              </Text>
            </View>

            <View style={{marginTop: hp(16)}}>
              <Text
                style={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins700,
                  color: '#374151',
                  marginBottom: hp(4),
                }}>
                HAVE PROPER COSTUMES
              </Text>

              <Text
                style={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins400,
                  color: '#6B7280',
                  lineHeight: 21,
                }}>
                Strategically placed first aid kits are available {'\n'}
                throughout {'\n'}the property.
              </Text>
            </View>
            <Touchable
              activeOpacity={0.6}
              onPress={() => console.log('Agree')}
              style={{
                backgroundColor: '#000000',
                width: wp(105),
                height: hp(40),
                borderRadius: 25,
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: hp(16),
                marginBottom: hp(16),
              }}>
              <Text
                style={{
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins700,
                  color: colors.white,
                }}>
                Agree
              </Text>
            </Touchable>
          </View>
        </View>
      </ScrollView>

      <View
        style={{
          width: '100%',
          height: hp(87),
          backgroundColor: '#fff',
          // marginTop: hp(35),
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: wp(8),
            justifyContent: 'space-around',
          }}>
          <Touchable
            activeOpacity={0.6}
            onPress={() => console.log('Save as draft')}
            style={{
              borderColor: '#E5E7EB',
              borderWidth: 1,
              width: wp(138),
              height: hp(54),
              borderRadius: 30,
              alignItems: 'center',
              justifyContent: 'center',
              // marginTop: hp(16),
              // marginBottom: hp(16),
            }}>
            <Text
              style={{
                fontSize: fontSize(13),
                fontFamily: fontFamily.poppins700,
                color: '#1F2937',
              }}>
              Save as draft
            </Text>
          </Touchable>

          <Touchable
            activeOpacity={0.6}
            onPress={() => navigation.navigate('BookingConfirmScreen')}
            style={{
              backgroundColor: '#000000',
              width: wp(204),
              height: hp(52),
              borderRadius: 30,
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: hp(16),
              marginBottom: hp(16),
            }}>
            <Text
              style={{
                fontSize: fontSize(13),
                fontFamily: fontFamily.poppins700,
                color: colors.white,
              }}>
              Proceed to Payment
            </Text>
          </Touchable>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default BookScreen;
