import React from 'react';
import {Image, ScrollView, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontSize, fontFamily, hp, wp} from '../../utils/helpers';
import {TouchableOpacity} from 'react-native';
import {
  Arrow_icon,
  Share1Icon,
  HeartIcon,
  images,
  HostIcon,
  TimeIcon,
  SafetyIcon,
  Right1Icon,
  AidIcon,
  FireIcon,
  PicnicIcon,
  CalIcon,
  DateIcon,
  DropDown,
  Button,
  Verify,
  CalculationIcon,
} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import FullImageComponent from '../../components/FullImageComponent';
import AllServiceScreen from '../AllServicescreen';
import AllReviewsComponent from '../../components/AllReviewsComponent';
import {useState} from 'react';

const FullDetailsScreen = () => {
  const navigation = useNavigation();
  const [selectedTab, setSelectedTab] = useState('Picnic');
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(48)}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: wp(18),
            marginTop: hp(22),
            // backgroundColor: 'pink',
            marginBottom: hp(21),
          }}>
          <TouchableOpacity
            style={{width: 60}}
            onPress={() => navigation.goBack()}>
            <Arrow_icon />
          </TouchableOpacity>

          <View style={{flex: 1, alignItems: 'center'}}>
            <Text
              style={{
                fontFamily: fontFamily.poppins500,
                fontSize: fontSize(16),
                color: '#000000',
              }}>
              Jay Farm
            </Text>
          </View>

          <View
            style={{
              width: 60,
              flexDirection: 'row',
              justifyContent: 'flex-end',
              gap: wp(20),
            }}>
            <Share1Icon />
            <HeartIcon />
          </View>
        </View>

        <View>
          <FullImageComponent />
        </View>

        <View style={{marginTop: hp(23), marginLeft: wp(18)}}>
          <Text
            style={{
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(24),
              color: '#0B1C30',
            }}>
            Jay Farm
          </Text>

          <Text
            style={{
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(14),
              color: '#0B1C30',
            }}>
            Gandhinagar, Gujarat 382010, India
          </Text>
        </View>

        <View
          style={{
            // width: '100%',
            // height: hp(355),
            borderWidth: 1,
            borderColor: '#E2E2E2',
            marginHorizontal: wp(18),
            borderRadius: 18,

            marginTop: hp(21),
          }}>
          <View style={{marginHorizontal: wp(22), marginTop: hp(18)}}>
            <Image
              source={images.jay_image}
              style={{width: hp(51), height: hp(51), resizeMode: 'contain'}}
            />
          </View>
          <View style={{marginLeft: wp(22), marginTop: hp(16)}}>
            <Text
              style={{
                fontFamily: fontFamily.poppins700,
                fontSize: fontSize(16),
                color: '#0B1C30',
              }}>
              Hosted by Jay Patel
            </Text>
          </View>
          <View
            style={{
              marginLeft: wp(22),
              marginRight: wp(12),
              marginTop: hp(16),
            }}>
            <Text
              style={{
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(13.5),
                lineHeight: hp(22),
                color: '#000000',
              }}>
              Welcome to our family sanctuary. I'm Jay, a third-generation
              farmer passionate about regenerative agriculture. Since 2012,we've
              transformed this land into a carbon-neutral ecosystem.
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: wp(8),
              marginHorizontal: wp(22),
              marginTop: hp(27),
            }}>
            <HostIcon />
            <Text
              style={{
                fontFamily: fontFamily.poppins600,
                fontSize: fontSize(14),
                color: '#03C14A',
              }}>
              Verified Host
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: wp(8),
              marginHorizontal: wp(22),
              marginTop: hp(21),
              marginBottom: wp(25),
            }}>
            <TimeIcon />
            <Text
              style={{
                fontFamily: fontFamily.poppins600,
                fontSize: fontSize(14),
                color: '#1A1C19',
              }}>
              5 Years Hosting
            </Text>
          </View>
        </View>

        <View style={{marginTop: hp(26)}}>
          <AllServiceScreen />
        </View>

        <View
          style={{
            // width: '100%',
            // height: hp(355),
            // borderWidth: 1,
            backgroundColor: '#F4FCF7',
            marginHorizontal: wp(18),
            borderRadius: 18,
            marginTop: hp(26),
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: wp(18),
              marginLeft: wp(24),
              marginTop: hp(25),
            }}>
            <SafetyIcon />
            <Text
              style={{
                fontFamily: fontFamily.poppins700,
                fontSize: fontSize(18),
                color: '#03C14A',
              }}>
              Safety & Sustainability
            </Text>
          </View>

          <View style={{marginHorizontal: wp(24), marginTop: hp(20)}}>
            <Text
              style={{
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(14),
                color: '#000000',
                lineHeight: hp(24),
              }}>
              Jay Farm operates on 100% solar energy and uses a closed-loop
              water filtration system. We prohibit single-use plastics and
              compost 95% of our organic waste.
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginHorizontal: wp(24),
              marginTop: hp(27),
              gap: wp(13),
            }}>
            <Right1Icon />
            <Text
              style={{
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(14),
                color: '#000000',
              }}>
              Local sourcing within 20km
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginHorizontal: wp(24),
              marginTop: hp(14),
              gap: wp(13),
            }}>
            <Right1Icon />
            <Text
              style={{
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(14),
                color: '#000000',
              }}>
              Organic pest management
            </Text>
          </View>

          <View style={{marginHorizontal: wp(24), marginTop: hp(38)}}>
            <Text
              style={{
                fontFamily: fontFamily.poppins700,
                fontSize: fontSize(16),
                color: '#000000',
              }}>
              Safety Features
            </Text>

            <View
              style={{
                // width: '100%',
                // height: hp(44),
                // paddingVertical: hp(26),
                // backgroundColor: 'pink',
                flexDirection: 'row',
                // marginHorizontal: wp(18),
                marginTop: hp(28),
              }}>
              <View
                style={{
                  width: hp(18),
                  height: hp(32),
                  // backgroundColor: 'red',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <AidIcon />
              </View>
              <View
                style={{
                  marginLeft: wp(18),
                  flex: 1,
                }}>
                <Text
                  style={{
                    fontFamily: fontFamily.poppins600,
                    fontSize: fontSize(14),
                    color: '#1A1C19',
                  }}>
                  First-aid Trained Staff
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <Text
                    style={{
                      fontFamily: fontFamily.poppins400,
                      fontSize: fontSize(12),
                      color: '#42493E',
                      // lineHeight: hp(10),
                    }}>
                    Available 24/7 on premises
                  </Text>
                </View>
              </View>
            </View>
            {/* second row*/}
            <View
              style={{
                // width: '100%',
                // height: hp(44),
                // paddingVertical: hp(26),
                // backgroundColor: 'pink',
                flexDirection: 'row',
                // marginHorizontal: wp(18),
                marginTop: hp(16),
                marginBottom: hp(34),
              }}>
              <View
                style={{
                  width: hp(18),
                  height: hp(32),
                  // backgroundColor: 'red',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <FireIcon />
              </View>
              <View
                style={{
                  marginLeft: wp(18),
                  flex: 1,
                }}>
                <Text
                  style={{
                    fontFamily: fontFamily.poppins600,
                    fontSize: fontSize(14),
                    color: '#1A1C19',
                  }}>
                  Fire Safety
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <Text
                    style={{
                      fontFamily: fontFamily.poppins400,
                      fontSize: fontSize(12),
                      color: '#42493E',
                      // lineHeight: hp(10),
                    }}>
                    Extinguishers & smoke alarms in all areas
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        <View>
          <AllReviewsComponent />
        </View>

        <View
          style={{
            marginHorizontal: wp(18),
            borderWidth: 1,
            borderColor: '#E2E8F0',
            borderRadius: 24,
            // height: hp(400),
            marginTop: hp(26),
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: hp(32),
              marginLeft: wp(32),
            }}>
            <View>
              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(36),
                  color: '#0B1C30',
                  // lineHeight: hp(10),
                }}>
                ₹350
              </Text>
            </View>
            <View>
              <Text
                style={{
                  fontFamily: fontFamily.poppins500,
                  fontSize: fontSize(16),
                  color: '#3D4A3D',
                  // lineHeight: hp(10),
                }}>
                / pax
              </Text>
            </View>
          </View>
          <View
            style={{
              marginHorizontal: wp(32),
              backgroundColor: '#F8F9FF',
              borderRadius: 24,
              height: hp(52),
              marginTop: hp(16),
              // alignItems: 'center',
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: wp(6),
              justifyContent: 'center',
            }}>
            {/* <View
              style={{
                backgroundColor: '#22C55E',
                height: hp(40),
                width: wp(137),
                borderRadius: 16,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: wp(8),
              }}>
              <PicnicIcon />
              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(14),
                  color: '#FFFFFF',
                  // lineHeight: hp(10),
                }}>
                Picnic
              </Text>
            </View> */}
            <TouchableOpacity
              onPress={() => setSelectedTab('Picnic')}
              style={{
                backgroundColor:
                  selectedTab === 'Picnic' ? '#22C55E' : '#F8F9FF',
                height: hp(40),
                width: wp(137),
                borderRadius: 16,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: wp(8),
              }}>
              {selectedTab === 'Picnic' ? <PicnicIcon /> : <PicnicIcon />}

              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(14),
                  color: selectedTab === 'Picnic' ? '#FFFFFF' : '#3D4A3D',
                }}>
                Picnic
              </Text>
            </TouchableOpacity>
            {/* <View
              style={{
                backgroundColor: '#F8F9FF',
                height: hp(40),
                width: wp(137),
                borderRadius: 16,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: wp(8),
              }}>
              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(14),
                  color: '#3D4A3D',
                  // lineHeight: hp(10),
                }}>
                Stay
              </Text>
            </View> */}

            <TouchableOpacity
              onPress={() => setSelectedTab('Stay')}
              style={{
                backgroundColor: selectedTab === 'Stay' ? '#22C55E' : '#F8F9FF',
                height: hp(40),
                width: wp(137),
                borderRadius: 16,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(14),
                  color: selectedTab === 'Stay' ? '#FFFFFF' : '#3D4A3D',
                }}>
                Stay
              </Text>
            </TouchableOpacity>
          </View>
          <View
            style={{
              marginHorizontal: wp(32),
              // height: hp(91),
              backgroundColor: '#F8F9FF',
              borderRadius: 24,
              marginTop: hp(32),
              paddingVertical: hp(20),
            }}>
            <View style={{marginTop: hp(0), marginHorizontal: wp(20)}}>
              <Text
                style={{
                  fontFamily: fontFamily.poppins600,
                  fontSize: fontSize(10),
                  color: '#22C55E',
                }}>
                VISIT DATE
              </Text>
            </View>
            <View
              style={{
                marginTop: hp(4),
                marginHorizontal: wp(20),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(18),
                  color: '#0B1C30',
                }}>
                24 Oct 2024
              </Text>
              <DateIcon />
            </View>
          </View>

          <View
            style={{
              marginHorizontal: wp(32),
              // height: hp(91),
              backgroundColor: '#F8F9FF',
              borderRadius: 24,
              marginTop: hp(16),
              paddingVertical: hp(20),
            }}>
            <View style={{marginTop: hp(0), marginHorizontal: wp(20)}}>
              <Text
                style={{
                  fontFamily: fontFamily.poppins600,
                  fontSize: fontSize(10),
                  color: '#22C55E',
                }}>
                GUESTS
              </Text>
            </View>
            <View
              style={{
                marginTop: hp(4),
                marginHorizontal: wp(20),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(18),
                  color: '#0B1C30',
                }}>
                3 Guests (Family)
              </Text>
              <DropDown />
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.6}
            style={{
              marginHorizontal: wp(32),
              backgroundColor: '#22C55E',
              borderRadius: 24,
              paddingVertical: hp(20),
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: hp(32),
            }}>
            <Text
              style={{
                fontFamily: fontFamily.poppins700,
                fontSize: fontSize(18),
                color: '#FFFFFF',
              }}>
              Reserve for Family
            </Text>
          </TouchableOpacity>

          <View style={{marginTop: hp(16), alignSelf: 'center'}}>
            <Text
              style={{
                fontFamily: fontFamily.poppins500,
                fontSize: fontSize(13),
                color: '#3D4A3D',
              }}>
              No payment required until arrival
            </Text>
          </View>
          <View
            style={{
              marginHorizontal: wp(32),
              height: hp(2),
              backgroundColor: '#E2E2E2',
              marginTop: hp(36),
            }}
          />
          <View style={{marginTop: hp(32), marginHorizontal: wp(32)}}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  fontFamily: fontFamily.poppins500,
                  fontSize: fontSize(16),
                  color: '#3D4A3D',
                }}>
                ₹350 x 3 guests
              </Text>

              <Text
                style={{
                  fontFamily: fontFamily.poppins500,
                  fontSize: fontSize(16),
                  color: '#0B1C30',
                }}>
                ₹1,050
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: hp(16),
              }}>
              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(16),
                  color: '#22C55E',
                }}>
                Sustainability fee
              </Text>

              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(16),
                  color: '#22C55E',
                }}>
                ₹200
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: hp(16),
              }}>
              <Text
                style={{
                  fontFamily: fontFamily.poppins500,
                  fontSize: fontSize(16),
                  color: '#3D4A3D',
                }}>
                EcoHost service fee
              </Text>

              <Text
                style={{
                  fontFamily: fontFamily.poppins500,
                  fontSize: fontSize(16),
                  color: '#0B1C30',
                }}>
                ₹150
              </Text>
            </View>

            <View
              style={{
                height: hp(1),
                backgroundColor: '#E2E2E2',
                marginTop: hp(16),
              }}
            />

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: hp(16),
              }}>
              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(24),
                  color: '#0B1C30',
                }}>
                Total
              </Text>

              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(24),
                  color: '#0B1C30',
                }}>
                ₹1,400
              </Text>
            </View>
          </View>
          <View
            style={{
              marginHorizontal: wp(32),
              borderColor: '#22C55E1A',
              borderWidth: 2,
              backgroundColor: '#22C55E0D',
              // height: hp(130),
              paddingVertical: hp(24),
              borderRadius: 24,
              marginTop: hp(32),
              marginBottom: hp(32),
            }}>
            <View style={{marginTop: hp(0), marginHorizontal: wp(24)}}>
              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(14),
                  color: '#22C55E',
                }}>
                The EcoHost Guarantee
              </Text>
            </View>

            <View
              style={{
                marginTop: hp(16),
                marginHorizontal: wp(24),
                flexDirection: 'row',
                alignItems: 'center',
                gap: wp(12),
              }}>
              <Verify />
              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(14),
                  color: '#3D4A3DCC',
                }}>
                Carbon-neutral verified
              </Text>
            </View>

            <View
              style={{
                marginTop: hp(16),
                marginHorizontal: wp(24),
                flexDirection: 'row',
                alignItems: 'center',
                gap: wp(12),
              }}>
              <CalculationIcon />
              <Text
                style={{
                  fontFamily: fontFamily.poppins700,
                  fontSize: fontSize(14),
                  color: '#3D4A3DCC',
                }}>
                Free cancellation within 48h
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default FullDetailsScreen;
