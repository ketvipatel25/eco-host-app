import React from 'react';
import {Text, View, TouchableOpacity, ScrollView, Image} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontFamily, fontSize, hp, Touchable, wp} from '../../utils/helpers';
import {
  AddIcon,
  Arrow_icon,
  Debit,
  GreenIconFill,
  HomeIcon,
  images,
  ModeIcon,
  RightIcon,
  Visa,
} from '../../assets';
import {useNavigation} from '@react-navigation/native';

const BankAccountScreen = () => {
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
            Bank & Payment Settings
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
          paddingBottom: hp(70),
        }}>
        <View
          style={{
            // height: hp(160),
            paddingVertical: wp(24),
            backgroundColor: '#000000',
            borderRadius: 12,
            marginHorizontal: wp(18),
            marginTop: hp(19),
          }}>
          <View
            style={{
              // marginTop: hp(24),
              marginLeft: wp(24),
            }}>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins700,
                color: '#FFFFFF',
              }}>
              AVAILABLE PAYOUT
            </Text>
          </View>

          <View
            style={{
              // marginTop: hp(8),
              marginLeft: wp(24),
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
            }}>
            <Text
              style={{
                fontSize: fontSize(24),
                fontFamily: fontFamily.poppins700,
                color: '#FFFFFF',
              }}>
              $
            </Text>
            <Text
              style={{
                fontSize: fontSize(24),
                fontFamily: fontFamily.poppins700,
                color: '#FFFFFF',
              }}>
              2,480
            </Text>
            <Text
              style={{
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
                color: '#FFFFFF',
                left: 4,
              }}>
              .50
            </Text>
          </View>

          <View
            style={{
              width: wp(142),
              // height: hp(32),
              paddingVertical: wp(8),
              backgroundColor: '#FFFFFF',
              borderRadius: wp(30),
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: hp(13),
              marginLeft: wp(24),
            }}>
            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins900,
                color: '#000000',
              }}>
              Withdraw Now
            </Text>
          </View>
        </View>

        <View style={{marginTop: hp(40), marginLeft: wp(18)}}>
          <Text
            style={{
              fontSize: fontSize(20),
              fontFamily: fontFamily.poppins600,
              color: '#000000',
            }}>
            Linked Bank Account
          </Text>
        </View>

        <View
          style={{
            borderWidth: 1,
            borderColor: '#BCCBB9',
            height: hp(82),
            marginHorizontal: wp(18),
            borderRadius: 12,
            marginTop: hp(16),
          }}>
          <View
            style={{
              flexDirection: 'row',
              // justifyContent: 'space-between',
              alignItems: 'center',
              // paddingHorizontal: wp(24),
              marginTop: hp(20),
              marginHorizontal: wp(20),
            }}>
            <View
              style={{
                width: hp(48),
                height: hp(48),
                borderRadius: 8,
                backgroundColor: '#DCE9FF',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <HomeIcon />
            </View>

            <View
              style={{
                // width: wp(223),

                // height: hp(68),
                // backgroundColor: 'pink',
                flex: 1,
                marginLeft: wp(16),
                // marginRight: wp(8),
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins400,
                    color: '#0B1C30',
                  }}>
                  Eco-Bank Savings
                </Text>

                <GreenIconFill
                  style={{
                    marginLeft: wp(8),
                  }}
                />
              </View>
              <Text
                style={{
                  color: '#0B1C30',
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins400,
                }}>
                Checking •••• 8902
              </Text>
            </View>
            <RightIcon />
            {/* <ModeIcon /> */}
          </View>
        </View>

        <View
          style={{
            borderWidth: 2,
            borderColor: '#BCCBB9',
            borderStyle: 'dashed',
            height: hp(56),
            marginTop: hp(16),
            marginHorizontal: wp(18),
            borderRadius: 12,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          {/* <View style={{}}> */}
          <Touchable onPress={() => console.log('Add Icon')}>
            <AddIcon />
          </Touchable>
          <Text
            style={{
              color: '#3D4A3D',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins700,
              left: 8,
            }}>
            Add New Bank Account
          </Text>
        </View>

        <View
          style={{
            marginTop: hp(40),
            marginHorizontal: wp(18),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            // backgroundColor: 'pink',
          }}>
          <Text
            style={{
              color: '#0B1C30',
              fontSize: fontSize(20),
              fontFamily: fontFamily.poppins600,
              left: 8,
            }}>
            Payment Methods
          </Text>
          <Touchable>
            <Text
              style={{
                color: '#006E2F',
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins700,
              }}>
              Edit
            </Text>
          </Touchable>
        </View>

        <View
          style={{
            marginHorizontal: wp(18),
            // height: hp(78),
            paddingVertical: wp(16),
            marginTop: hp(16),
            borderWidth: 1,
            borderColor: '#BCCBB9',
            borderRadius: 12,
          }}>
          <View
            style={{
              // marginTop: hp(22),

              marginHorizontal: wp(16),
              flexDirection: 'row',
              alignItems: 'center',
              // backgroundColor:"pink"
            }}>
            <Visa />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginHorizontal: wp(16),
                flex: 1,
              }}>
              <View>
                <Text
                  style={{
                    color: '#0B1C30',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins400,
                  }}>
                  Personal Card
                </Text>
                <Text
                  style={{
                    color: '#3D4A3D',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                  }}>
                  Visa •••• 4242
                </Text>
              </View>
            </View>

            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <View>
                <Text
                  style={{
                    color: '#3D4A3D',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins700,
                  }}>
                  Expires
                </Text>
                <Text
                  style={{
                    color: '#0B1C30',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                  }}>
                  12/26
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View
          style={{
            marginHorizontal: wp(18),
            // height: hp(78),
            paddingVertical: wp(16),
            marginTop: hp(16),
            borderWidth: 1,
            borderColor: '#BCCBB9',
            borderRadius: 12,
          }}>
          <View
            style={{
              // marginTop: hp(22),

              marginHorizontal: wp(16),
              flexDirection: 'row',
              alignItems: 'center',
              // backgroundColor:"pink"
            }}>
            <Debit />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginHorizontal: wp(16),
                flex: 1,
              }}>
              <View>
                <Text
                  style={{
                    color: '#0B1C30',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins400,
                  }}>
                  Travel Perks Debit
                </Text>
                <Text
                  style={{
                    color: '#3D4A3D',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                  }}>
                  Mastercard •••• 1099
                </Text>
              </View>
            </View>

            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <View>
                <Text
                  style={{
                    color: '#3D4A3D',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins700,
                  }}>
                  Expires
                </Text>
                <Text
                  style={{
                    color: '#0B1C30',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                  }}>
                  08/25
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View
          style={{
            marginTop: hp(40),
            marginHorizontal: wp(18),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            // backgroundColor: 'pink',
          }}>
          <Text
            style={{
              color: '#0B1C30',
              fontSize: fontSize(20),
              fontFamily: fontFamily.poppins600,
              left: 8,
            }}>
            Payout History
          </Text>
          <Touchable>
            <Text
              style={{
                color: '#006E2F',
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins700,
              }}>
              See All
            </Text>
          </Touchable>
        </View>
        {/* 
        <View
          style={{
            marginHorizontal: wp(18),
            // height: hp(78),
            paddingVertical: wp(16),
            marginTop: hp(16),
            borderWidth: 1,
            borderColor: '#BCCBB9',
            borderRadius: 12,
          }}>
          <View
            style={{
              // marginTop: hp(16),

              marginHorizontal: wp(16),
              flexDirection: 'row',
              alignItems: 'center',
              // backgroundColor:"pink"
            }}>
            <Image
              source={images.pay_image}
              style={{width: hp(40), height: hp(40)}}
            />
            <View
              style={{
                flexDirection: 'row',
                // justifyContent: 'space-between',
                marginHorizontal: wp(12),

                // flex: 1,
              }}>
              <View>
                <Text
                  style={{
                    color: '#0B1C30',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins500,
                  }}>
                  Monthly Earnings
                </Text>
                <Text
                  style={{
                    color: '#3D4A3D',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                  }}>
                  Oct 24, 2023
                </Text>
              </View>
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                // backgroundColor: 'yellow',
              }}>
              <View>
                <Text
                  style={{
                    color: '#006E2F',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins500,
                  }}>
                  +$1,240.00
                </Text>
                <Text
                  style={{
                    color: '#12512C',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins700,
                    textAlign: 'right',
                  }}>
                  Completed
                </Text>
              </View>
            </View>
          </View>

          <View
            style={{
              // marginTop: hp(22),
              marginTop: hp(25),
              marginHorizontal: wp(16),
              flexDirection: 'row',
              alignItems: 'center',
              // backgroundColor:"pink"
            }}>
            <Image
              source={images.pay_image}
              style={{width: hp(40), height: hp(40)}}
            />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginHorizontal: wp(12),
                flex: 1,
              }}>
              <View>
                <Text
                  style={{
                    color: '#0B1C30',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins500,
                  }}>
                  Referral Bonus
                </Text>
                <Text
                  style={{
                    color: '#3D4A3D',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                  }}>
                  Oct 12, 2023
                </Text>
              </View>
            </View>

            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <View>
                <Text
                  style={{
                    color: '#006E2F',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins500,
                  }}>
                  +$1,240.00
                </Text>
                <Text
                  style={{
                    color: '#12512C',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins700,
                    textAlign: 'right',
                  }}>
                  Completed
                </Text>
              </View>
            </View>
          </View>
        </View> */}

        <View
          style={{
            marginHorizontal: wp(18),
            borderColor: '#BCCBB9',
            // height: hp(155),
            borderWidth: 1,
            borderRadius: 12,
            paddingVertical: hp(16),
            marginTop: hp(16),
          }}>
          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: wp(16),
              // marginTop: hp(16),
            }}>
            <Image
              source={images.pay_image}
              style={{width: hp(40), height: hp(40)}}
            />
            <View
              style={{
                flex: 1,
                marginLeft: 12,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Text
                  style={{
                    color: '#0B1C30',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins500,
                  }}>
                  Monthly Earnings
                </Text>
                <Text
                  style={{
                    color: '#006E2F',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins500,
                  }}>
                  +$1,240.00
                </Text>
              </View>
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Text
                  style={{
                    color: '#3D4A3D',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                  }}>
                  Oct 12, 2023
                </Text>
                <Text
                  style={{
                    color: '#12512C',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins700,
                    textAlign: 'right',
                  }}>
                  Completed
                </Text>
              </View>
            </View>
          </View>

          <View
            style={{
              width: '100%',
              borderWidth: 0.8,
              borderColor: '#BCCBB94D',
              marginTop: hp(18),
            }}
          />

          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: wp(16),
              marginTop: hp(16),
            }}>
            <Image
              source={images.pay_image}
              style={{width: hp(40), height: hp(40)}}
            />
            <View
              style={{
                flex: 1,
                marginLeft: 12,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <Text
                  style={{
                    color: '#0B1C30',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins500,
                  }}>
                  Referral Bonus
                </Text>
                <Text
                  style={{
                    color: '#006E2F',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins500,
                  }}>
                  +$50.00
                </Text>
              </View>
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Text
                  style={{
                    color: '#3D4A3D',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                  }}>
                  Oct 12, 2023
                </Text>
                <Text
                  style={{
                    color: '#12512C',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins700,
                    textAlign: 'right',
                  }}>
                  Completed
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default BankAccountScreen;
