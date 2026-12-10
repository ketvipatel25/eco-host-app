import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {
  BlackFilterIcon,
  images,
  InboxMainIcon,
  NewMainEcoHostIcon,
  NewSearchIcon,
} from '../../assets';
import {Image} from 'react-native';
import {colors} from '../../utils/colors';
const InboxScreen = () => {
  return (
    <SafeAreaView style={{backgroundColor: colors.white}}>
      <View
        style={{
          height: hp(89),
          backgroundColor: '#F8F9FF',
          paddingHorizontal: wp(20),
          justifyContent: 'center',
        }}>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}>
          <View>
            <InboxMainIcon />
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: wp(16),
            }}>
            <BlackFilterIcon />

            <Image
              source={images.profile_image}
              style={{width: hp(38), height: hp(38), borderRadius: hp(19)}}
            />
          </View>
        </View>
      </View>
      <View
        style={{width: '100%', height: hp(1), backgroundColor: '#BCCBB9'}}
      />

      <View
        style={{
          marginTop: hp(16),
          // marginBottom: hp(16),
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#EFF4FF',
          borderWidth: 1,
          borderColor: '#BCCBB9',
          marginHorizontal: wp(20),
          height: hp(50),
          borderRadius: wp(12),
          // backgroundColor: 'pink',
        }}>
        <View style={{marginLeft: wp(16)}}>
          <NewSearchIcon />
        </View>

        <TouchableOpacity>
          <TextInput
            placeholder="Search messages..."
            placeholderTextColor={'#3D4A3D'}
            style={{
              color: '#000',
              marginLeft: wp(16),
              fontFamilya: fontFamily.poppins400,
              fontSize: fontSize(16),
            }}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{marginTop: hp(24)}}
        contentContainerStyle={{
          alignItems: 'center',
          gap: wp(12),
          paddingRight: wp(20),
          marginHorizontal: wp(20),
        }}>
        {/* ALL */}
        <View
          style={{
            width: wp(73),
            height: hp(32),
            backgroundColor: '#006E2F',
            borderRadius: wp(30),
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text
            style={{
              color: '#FFFFFF',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(12),
            }}>
            ALL
          </Text>
        </View>

        {/* UNREAD */}
        <View
          style={{
            width: wp(102),
            height: hp(32),
            backgroundColor: '#FFFFFF',
            borderRadius: wp(30),
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text
            style={{
              color: '#3D4A3D',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(12),
            }}>
            UNREAD
          </Text>
        </View>

        {/* STARRED */}
        <View
          style={{
            width: wp(102),
            height: hp(32),
            backgroundColor: '#FFFFFF',
            borderRadius: wp(30),
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text
            style={{
              color: '#3D4A3D',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(12),
            }}>
            STARRED
          </Text>
        </View>

        {/* ARCHIVED */}
        <View
          style={{
            width: wp(102),
            height: hp(32),
            backgroundColor: '#FFFFFF',
            borderRadius: wp(30),
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text
            style={{
              color: '#3D4A3D',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(12),
            }}>
            ARCHIVED
          </Text>
        </View>
      </ScrollView>

      <View style={{backgroundColor: '#F8F9FF'}}>
        <View
          style={{
            marginHorizontal: wp(20),
            borderWidth: 1,
            borderColor: '#BCCBB9',
            height: hp(90),
            borderRadius: wp(12),
            justifyContent: 'center',
            marginTop: hp(24),
          }}>
          <View style={{flexDirection: 'row', justifyContent: 'center'}}>
            <View>
              <Image
                source={images.profile_image}
                style={{width: hp(40), height: hp(40)}}
              />
            </View>

            <View style={{flexDirection: 'row', marginHorizontal: wp(16)}}>
              <View>
                <Text
                  style={{
                    color: '#0B1C30',
                    fontFamily: fontFamily.poppins700,
                    fontSize: fontSize(16),
                  }}>
                  Rohan Sharma
                </Text>

                <Text
                  style={{
                    color: '#0B1C30',
                    fontFamily: fontFamily.poppins600,
                    fontSize: fontSize(14),
                  }}>
                  Hi seller, where is my order?
                </Text>
              </View>

              <View>
                <Text
                  style={{
                    color: '#006E2F',
                    fontFamily: fontFamily.poppins700,
                    fontSize: fontSize(12),
                  }}>
                  1d
                </Text>
              </View>
            </View>

            <View
              style={{
                width: wp(10),
                height: hp(10),
                borderRadius: wp(30),
                backgroundColor: '#006E2F',
              }}></View>
          </View>
        </View>

        <View
          style={{
            marginHorizontal: wp(20),
            borderWidth: 1,
            borderColor: '#00000000',
            height: hp(90),
            borderRadius: wp(12),
            justifyContent: 'center',
            backgroundColor: '#FFF',
            marginTop: hp(16),
          }}>
          <View style={{flexDirection: 'row', justifyContent: 'center'}}>
            <View>
              <Image
                source={images.profile_image}
                style={{width: hp(40), height: hp(40)}}
              />
            </View>

            <View style={{flexDirection: 'row', marginHorizontal: wp(16)}}>
              <View>
                <Text
                  style={{
                    color: '#0B1C30',
                    fontFamily: fontFamily.poppins700,
                    fontSize: fontSize(16),
                  }}>
                  Elena Garcia
                </Text>

                <Text
                  style={{
                    color: '#3D4A3D',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(14),
                  }}>
                  Thank you for the update.......
                </Text>
              </View>

              <View>
                <Text
                  style={{
                    color: '#006E2F',
                    fontFamily: fontFamily.poppins700,
                    fontSize: fontSize(12),
                  }}>
                  1d
                </Text>
              </View>
            </View>
            {/* 
            <View
              style={{
                width: wp(10),
                height: hp(10),
                borderRadius: wp(30),
                backgroundColor: '#006E2F',
              }}></View> */}
          </View>
        </View>

        <View
          style={{
            marginHorizontal: wp(20),
            borderWidth: 1,
            borderColor: '#00000000',
            height: hp(90),
            borderRadius: wp(12),
            justifyContent: 'center',
            backgroundColor: '#FFF',
            marginTop: hp(16),
          }}>
          <View style={{flexDirection: 'row', justifyContent: 'center'}}>
            <View>
              <Image
                source={images.profile_image}
                style={{width: hp(40), height: hp(40)}}
              />
            </View>

            <View style={{flexDirection: 'row', marginHorizontal: wp(16)}}>
              <View>
                <Text
                  style={{
                    color: '#0B1C30',
                    fontFamily: fontFamily.poppins700,
                    fontSize: fontSize(16),
                  }}>
                  Elena Garcia
                </Text>

                <Text
                  style={{
                    color: '#3D4A3D',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(14),
                  }}>
                  Thank you for the update.......
                </Text>
              </View>

              <View>
                <Text
                  style={{
                    color: '#006E2F',
                    fontFamily: fontFamily.poppins700,
                    fontSize: fontSize(12),
                  }}>
                  1d
                </Text>
              </View>
            </View>

            {/* <View
              style={{
                width: wp(10),
                height: hp(10),
                borderRadius: wp(30),
                backgroundColor: '#006E2F',
              }}></View> */}
          </View>
        </View>

        <View
          style={{
            marginHorizontal: wp(20),
            borderWidth: 1,
            borderColor: '#00000000',
            height: hp(90),
            borderRadius: wp(12),
            justifyContent: 'center',
            backgroundColor: '#FFF',
            marginTop: hp(16),
          }}>
          <View style={{flexDirection: 'row', justifyContent: 'center'}}>
            <View>
              <Image
                source={images.profile_image}
                style={{width: hp(40), height: hp(40)}}
              />
            </View>

            <View style={{flexDirection: 'row', marginHorizontal: wp(16)}}>
              <View>
                <Text
                  style={{
                    color: '#0B1C30',
                    fontFamily: fontFamily.poppins700,
                    fontSize: fontSize(16),
                  }}>
                  Elena Garcia
                </Text>

                <Text
                  style={{
                    color: '#3D4A3D',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(14),
                  }}>
                  Thank you for the update.......
                </Text>
              </View>

              <View>
                <Text
                  style={{
                    color: '#006E2F',
                    fontFamily: fontFamily.poppins700,
                    fontSize: fontSize(12),
                  }}>
                  1d
                </Text>
              </View>
            </View>
            {/* 
            <View
              style={{
                width: wp(10),
                height: hp(10),
                borderRadius: wp(30),
                backgroundColor: '#006E2F',
              }}></View> */}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default InboxScreen;
