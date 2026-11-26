import React from 'react';
import {Text, View, TouchableOpacity, Image, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {useNavigation} from '@react-navigation/native';
import {Touchable} from '../../utils/helpers';
import {Arrow_icon, BlackArrow, CameraIcon, images} from '../../assets';
const ProfileInfoScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: hp(23),
          marginHorizontal: wp(22),
          // backgroundColor: 'pink',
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
            Personal Information
          </Text>
        </View>
      </View>

      <View
        style={{
          // borderWidth: 1,
          height: hp(1),
          // borderColor: '#E3E3E3',
          backgroundColor: '#E3E3E3',
          // marginHorizontal: wp(17),
          marginTop: hp(21),
        }}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(0),
        }}>
        <View
          style={{
            marginTop: hp(30),
            alignItems: 'center',
          }}>
          <View>
            <Image
              source={images.profile_image}
              style={{
                width: wp(120),
                height: hp(120),
                resizeMode: 'contain',
              }}
            />

            <TouchableOpacity
              activeOpacity={0.8}
              style={{
                position: 'absolute',
                bottom: 10,
                // top: 1,
                right: 0,
                width: hp(37),
                height: hp(35),
                backgroundColor: '#000',
                borderWidth: 2,
                right: -10, // move further right
                borderColor: '#FFFFFF',
                borderRadius: 20,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <CameraIcon />
              {/* Camera Icon */}
            </TouchableOpacity>
          </View>
        </View>

        <View style={{marginTop: hp(18), alignItems: 'center'}}>
          <Text
            style={{
              fontSize: fontSize(16),
              fontFamily: fontFamily.poppins400,
              color: '#8B8B8B',
            }}>
            UPDATE PHOTO
          </Text>
        </View>

        {/*Date */}
        <View
          style={{
            marginTop: hp(52),
            marginHorizontal: wp(17),
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
                color: '#1A1A1A',
              }}>
              Legal Name
            </Text>
            <Touchable>
              <Text
                style={{
                  fontSize: fontSize(16),
                  fontFamily: fontFamily.poppins600,
                  color: '#000000',
                }}>
                Edit
              </Text>
            </Touchable>
          </View>
          <Text
            style={{
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
              color: '#6A6A6A',
            }}>
            Jit Gajjar
          </Text>
        </View>

        {/*Date */}
        <View
          style={{
            marginTop: hp(21),
            marginHorizontal: wp(17),
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
                color: '#1A1A1A',
              }}>
              Residential Address
            </Text>
            {/* <Touchable>
            <Text
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
                color: '#000000',
              }}>
              Edit
            </Text>
          </Touchable> */}
          </View>
          <Text
            style={{
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
              color: '#6A6A6A',
            }}>
            Not Added
          </Text>
        </View>

        <View
          style={{
            borderWidth: 0.6,
            borderColor: '#DBDBDB',
            marginHorizontal: wp(17),
            marginTop: hp(23),
          }}
        />

        {/*Date */}
        <View
          style={{
            marginTop: hp(24),
            marginHorizontal: wp(17),
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
                color: '#1A1A1A',
              }}>
              Phone Number
            </Text>
            <Touchable>
              <Text
                style={{
                  fontSize: fontSize(16),
                  fontFamily: fontFamily.poppins600,
                  color: '#000000',
                }}>
                Add
              </Text>
            </Touchable>
          </View>
          <Text
            style={{
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
              color: '#6A6A6A',
            }}>
            Not Added
          </Text>
        </View>

        <View
          style={{
            // borderWidth: 0.6,
            height: 1,
            // borderColor: '#DBDBDB',
            backgroundColor: '#DBDBDB',
            marginHorizontal: wp(17),
            marginTop: hp(23),
          }}
        />

        {/*Date */}
        <View
          style={{
            marginTop: hp(24),
            marginHorizontal: wp(17),
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
                color: '#1A1A1A',
              }}>
              Identity verification
            </Text>
            <Touchable onPress={() => navigation.navigate('PaymentScreen')}>
              <Text
                style={{
                  fontSize: fontSize(16),
                  fontFamily: fontFamily.poppins600,
                  color: '#000000',
                }}>
                Start
              </Text>
            </Touchable>
          </View>
          <Text
            style={{
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
              color: '#6A6A6A',
            }}>
            Not Added
          </Text>
        </View>

        <View
          style={{
            // borderWidth: 0.6,
            // borderColor: '#DBDBDB',
            height: 1,
            // borderColor: '#DBDBDB',
            backgroundColor: '#DBDBDB',
            marginHorizontal: wp(17),
            marginTop: hp(23),
          }}
        />

        {/*Date */}
        <View
          style={{
            marginTop: hp(24),
            marginHorizontal: wp(17),
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
                color: '#1A1A1A',
              }}>
              Bank Account
            </Text>
            <Touchable onPress={() => navigation.navigate('BankAccountScreen')}>
              <Text
                style={{
                  fontSize: fontSize(16),
                  fontFamily: fontFamily.poppins600,
                  color: '#000000',
                }}>
                Add
              </Text>
            </Touchable>
          </View>
          <Text
            style={{
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
              color: '#6A6A6A',
            }}>
            Not Added
          </Text>
        </View>

        <View
          style={{
            // borderWidth: 0.6,
            // borderColor: '#DBDBDB',
            height: 1,
            // borderColor: '#DBDBDB',
            backgroundColor: '#DBDBDB',
            marginHorizontal: wp(17),
            marginTop: hp(23),
          }}
        />

        <View
          style={{
            marginTop: hp(43),
            marginHorizontal: wp(17),
            alignItems: 'center',
            height: hp(40),
            backgroundColor: '#FCF2F2',
            marginBottom: hp(38),
            justifyContent: 'center',
            borderRadius: 25,
          }}>
          <Text
            style={{
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
              color: '#D61616',
            }}>
            Deactivate Activate
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default ProfileInfoScreen;
