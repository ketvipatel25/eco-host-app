// import React from 'react';
// import {Text, View} from 'react-native';
// import {SafeAreaView} from 'react-native-safe-area-context';
// import {
//   Arrow_icon,
//   BlackArrow,
//   GoogleIcon,
//   LoginIcon,
//   Recent1Icon,
//   RecentIcon,
//   SocialIcon,
// } from '../../assets';
// import {useNavigation} from '@react-navigation/native';
// import {fontFamily, fontSize, hp, Touchable, wp} from '../../utils/helpers';
// import GradientButton from '../../components/GradientButton';

// const LoginScreen = () => {
//   const navigation = useNavigation();
//   return (
//     <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
//       <View
//         style={{
//           marginHorizontal: wp(18),
//           marginTop: hp(22),
//           flexDirection: 'row',
//           alignItems: 'center',
//         }}>
//         <Touchable onPress={() => navigation.goBack()}>
//           <Arrow_icon />
//         </Touchable>
//         <View style={{alignItems: 'center', flex: 1}}>
//           <Text
//             style={{
//               fontSize: fontSize(20),
//               fontFamily: fontFamily.poppins600,
//               color: '#0B1C30',
//             }}>
//             Login & Security
//           </Text>
//         </View>
//       </View>

//       <View
//         style={{
//           width: '100%',
//           borderWidth: 0.8,
//           marginTop: hp(21),
//           borderColor: '#E3E3E3',
//         }}
//       />

//       <View
//         style={{
//           // width: '100%',
//           height: hp(146),
//           // backgroundColor: 'yellow',;
//           marginHorizontal: wp(18),
//           marginTop: hp(24),
//         }}>
//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',

//             // backgroundColor: 'pink',
//           }}>
//           <LoginIcon />
//           <Text
//             style={{
//               fontSize: fontSize(20),
//               fontFamily: fontFamily.poppins600,
//               color: '#0B1C30',
//               left: 8,
//             }}>
//             Login
//           </Text>
//         </View>

//         <View
//           style={{
//             // height: hp(94),
//             borderWidth: 1,
//             borderColor: '#BCCBB9',
//             borderRadius: 16,
//             marginTop: hp(24),
//             paddingVertical: hp(24),
//             paddingHorizontal: wp(24),
//           }}>
//           <View
//             style={{
//               flexDirection: 'row',
//               alignItems: 'center',
//               justifyContent: 'space-between',
//               // backgroundColor: 'pink',
//             }}>
//             <View style={{flex: 1}}>
//               <Text
//                 style={{
//                   fontSize: fontSize(16),
//                   fontFamily: fontFamily.poppins600,
//                   color: '#0B1C30',
//                 }}>
//                 Password
//               </Text>

//               <Text
//                 style={{
//                   fontSize: fontSize(12),
//                   fontFamily: fontFamily.poppins400,
//                   color: '#3D4A3D',
//                 }}>
//                 Last updated 3 months ago
//               </Text>
//             </View>
//             <View>
//               <GradientButton
//                 buttonStyle={{width: wp(96), height: hp(32)}}
//                 title={'Update'}
//                 textStyle={{
//                   fontSize: fontSize(12),
//                   fontFamily: fontFamily.poppins700,
//                 }}
//               />
//             </View>
//           </View>
//         </View>
//       </View>

//       <View
//         style={{
//           // width: '100%',
//           height: hp(146),
//           // backgroundColor: 'yellow',;
//           marginHorizontal: wp(18),
//           marginTop: hp(37),
//         }}>
//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',

//             // backgroundColor: 'pink',
//           }}>
//           <SocialIcon />
//           <Text
//             style={{
//               fontSize: fontSize(20),
//               fontFamily: fontFamily.poppins600,
//               color: '#0B1C30',
//               left: 8,
//             }}>
//             Social Accounts
//           </Text>
//         </View>

//         <View
//           style={{
//             // height: hp(90),
//             paddingVertical: hp(25),
//             borderWidth: 1,
//             borderColor: '#BCCBB9',
//             borderRadius: 12,
//             marginTop: hp(24),
//           }}>
//           <View
//             style={{
//               flexDirection: 'row',
//               alignItems: 'center',
//               // marginLeft: wp(15),
//               marginHorizontal: wp(15),

//               // marginRight: wp(15),
//             }}>
//             <View
//               style={{
//                 width: hp(40),
//                 height: hp(40),
//                 borderColor: '#BCCBB9',
//                 borderWidth: 1,
//                 borderRadius: 30,
//                 alignItems: 'center',
//                 justifyContent: 'center',
//               }}>
//               <GoogleIcon />
//             </View>

//             <View
//               style={{
//                 marginLeft: wp(15),
//                 // flex: 1,
//               }}>
//               <View
//                 style={{
//                   flexDirection: 'row',
//                   alignItems: 'center',
//                 }}>
//                 <Text
//                   style={{
//                     fontSize: fontSize(16),
//                     fontFamily: fontFamily.poppins600,
//                     color: '#0B1C30',
//                   }}>
//                   Google
//                 </Text>

//                 <View
//                   style={{
//                     marginLeft: 8,
//                     width: wp(85),
//                     backgroundColor: '#B1F2BE',
//                     borderRadius: 25,
//                     paddingVertical: 2,
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                   }}>
//                   <Text
//                     style={{
//                       fontSize: fontSize(10),
//                       fontFamily: fontFamily.poppins700,
//                       color: '#347047',
//                       includeFontPadding: false,
//                     }}>
//                     CONNECTED
//                   </Text>
//                 </View>
//               </View>

//               {/* Email below Google */}
//               <Text
//                 style={{
//                   // marginTop: 4,
//                   fontSize: fontSize(14),
//                   fontFamily: fontFamily.poppins400,
//                   color: '#3D4A3D',
//                 }}>
//                 eco.traveler@gmail.com
//               </Text>
//             </View>

//             <Text
//               style={{
//                 fontSize: fontSize(12),
//                 fontFamily: fontFamily.poppins700,
//                 color: '#9E4036',
//               }}>
//               Disconnect
//             </Text>
//           </View>
//         </View>
//         <View
//           style={{
//             // width: '100%',
//             height: hp(146),
//             // backgroundColor: 'yellow',
//             // marginHorizontal: wp(18),
//             marginTop: hp(37),
//           }}>
//           <View
//             style={{
//               flexDirection: 'row',
//               alignItems: 'center',

//               // backgroundColor: 'pink',
//             }}>
//             <Recent1Icon />
//             <Text
//               style={{
//                 fontSize: fontSize(20),
//                 fontFamily: fontFamily.poppins600,
//                 color: '#0B1C30',
//                 left: 8,
//               }}>
//               Recent Activity
//             </Text>
//           </View>

//           <View
//             style={{
//               // height: hp(123),
//               backgroundColor: '#EFF4FF',
//               borderRadius: 12,
//               marginTop: hp(24),
//             }}>
//             <View
//               style={{
//                 // backgroundColor: 'red',
//                 flexDirection: 'row',
//                 marginHorizontal: wp(24),
//                 paddingVertical: hp(24),
//               }}>
//               <View
//                 style={{
//                   width: hp(40),
//                   height: hp(40),
//                   borderRadius: 25,
//                   backgroundColor: '#D3E4FE',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                 }}>
//                 <RecentIcon />
//               </View>

//               <View
//                 style={{
//                   // width: wp(207),
//                   // height: hp(75),
//                   // backgroundColor: 'pink',
//                   marginLeft: wp(20),
//                 }}>
//                 <View>
//                   <Text
//                     style={{
//                       fontSize: fontSize(15),
//                       fontFamily: fontFamily.poppins500,
//                       color: '#0B1C30',
//                     }}>
//                     New login on iPhone 15 Pro
//                   </Text>

//                   <Text
//                     style={{
//                       fontSize: fontSize(14),
//                       fontFamily: fontFamily.poppins400,
//                       color: '#3D4A3D',
//                       lineHeight: 20,
//                     }}>
//                     San Francisco, CA • 2 hours ago
//                   </Text>
//                   <View
//                     style={{
//                       width: wp(94),

//                       borderColor: '#BA1A1A33',
//                       borderWidth: 1,
//                       paddingVertical: hp(4),
//                       borderRadius: 4,
//                       marginTop: hp(8),
//                       alignItems: 'center',
//                     }}>
//                     <Text
//                       style={{
//                         fontSize: fontSize(11),
//                         fontFamily: fontFamily.poppins700,
//                         color: '#BA1A1A',
//                         // lineHeight: 20,
//                       }}>
//                       IT WASN'T ME
//                     </Text>
//                   </View>
//                 </View>
//               </View>
//             </View>
//           </View>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// export default LoginScreen;
import React from 'react';
import {Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  Arrow_icon,
  BlackArrow,
  GoogleIcon,
  LoginIcon,
  Recent1Icon,
  RecentIcon,
  SocialIcon,
} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {fontFamily, fontSize, hp, Touchable, wp} from '../../utils/helpers';
import GradientButton from '../../components/GradientButton';

const LoginScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <View
        style={{
          marginHorizontal: wp(18),
          marginTop: hp(22),
          flexDirection: 'row',
          alignItems: 'center',
          // backgroundColor: 'pink',
        }}>
        <Touchable onPress={() => navigation.goBack()}>
          <Arrow_icon />
        </Touchable>
        <View style={{alignItems: 'center', flex: 1}}>
          <Text
            style={{
              fontSize: fontSize(16),
              fontFamily: fontFamily.poppins500,
              color: '#0B1C30',
            }}>
            Login & Security
          </Text>
        </View>
      </View>

      <View
        style={{
          width: '100%',

          height: 1,
          marginTop: hp(21),
          backgroundColor: '#E3E3E3',
        }}
      />

      <View
        style={{
          // width: '100%',
          height: hp(146),
          // backgroundColor: 'yellow',;
          marginHorizontal: wp(18),
          marginTop: hp(28),
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',

            // backgroundColor: 'pink',
          }}>
          <LoginIcon />
          <Text
            style={{
              fontSize: fontSize(20),
              fontFamily: fontFamily.poppins600,
              color: '#0B1C30',
              left: 8,
            }}>
            Login
          </Text>
        </View>

        <View
          style={{
            // height: hp(94),
            borderWidth: 1,
            borderColor: '#BCCBB9',
            borderRadius: 16,
            marginTop: hp(24),
            paddingVertical: hp(24),
            paddingHorizontal: wp(24),
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              // backgroundColor: 'pink',
            }}>
            <View style={{flex: 1}}>
              <Text
                style={{
                  fontSize: fontSize(16),
                  fontFamily: fontFamily.poppins600,
                  color: '#0B1C30',
                }}>
                Password
              </Text>

              <Text
                style={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins400,
                  color: '#3D4A3D',
                }}>
                Last updated 3 months ago
              </Text>
            </View>
            <View>
              <GradientButton
                buttonStyle={{width: wp(96), height: hp(32)}}
                title={'Update'}
                textStyle={{
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins700,
                }}
              />
            </View>
          </View>
        </View>
      </View>

      <View
        style={{
          // width: '100%',
          height: hp(146),
          // backgroundColor: 'yellow',;
          marginHorizontal: wp(18),
          marginTop: hp(37),
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',

            // backgroundColor: 'pink',
          }}>
          <SocialIcon />
          <Text
            style={{
              fontSize: fontSize(20),
              fontFamily: fontFamily.poppins600,
              color: '#0B1C30',
              left: 8,
            }}>
            Social Accounts
          </Text>
        </View>

        <View
          style={{
            // height: hp(90),
            paddingVertical: hp(25),
            borderWidth: 1,
            borderColor: '#BCCBB9',
            borderRadius: 12,
            marginTop: hp(24),
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginLeft: wp(15),
              // marginRight: wp(9),
              marginRight: wp(15),
            }}>
            <View
              style={{
                width: hp(40),
                height: hp(40),
                borderColor: '#BCCBB9',
                borderWidth: 1,
                borderRadius: 30,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <GoogleIcon />
            </View>

            <View
              style={{
                marginLeft: wp(15),
                flex: 1,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins600,
                    color: '#0B1C30',
                  }}>
                  Google
                </Text>

                <View
                  style={{
                    marginLeft: 8,
                    width: wp(85),
                    backgroundColor: '#B1F2BE',
                    borderRadius: 25,
                    paddingVertical: 2,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(10),
                      fontFamily: fontFamily.poppins700,
                      color: '#347047',
                      includeFontPadding: false,
                    }}>
                    CONNECTED
                  </Text>
                </View>
              </View>

              {/* Email below Google */}
              <Text
                style={{
                  // marginTop: 4,
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins400,
                  color: '#3D4A3D',
                }}>
                eco.traveler@gmail.com
              </Text>
            </View>

            <Text
              style={{
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins700,
                color: '#9E4036',
              }}>
              Disconnect
            </Text>
          </View>
        </View>
        <View
          style={{
            // width: '100%',
            height: hp(146),
            // backgroundColor: 'yellow',
            // marginHorizontal: wp(18),
            marginTop: hp(37),
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',

              // backgroundColor: 'pink',
            }}>
            <Recent1Icon />
            <Text
              style={{
                fontSize: fontSize(20),
                fontFamily: fontFamily.poppins600,
                color: '#0B1C30',
                left: 8,
              }}>
              Recent Activity
            </Text>
          </View>

          <View
            style={{
              // height: hp(123),
              backgroundColor: '#EFF4FF',
              borderRadius: 12,
              marginTop: hp(24),
            }}>
            <View
              style={{
                // backgroundColor: 'red',
                flexDirection: 'row',
                marginHorizontal: wp(24),
                paddingVertical: hp(24),
              }}>
              <View
                style={{
                  width: hp(40),
                  height: hp(40),
                  borderRadius: 25,
                  backgroundColor: '#D3E4FE',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <RecentIcon />
              </View>

              <View
                style={{
                  // width: wp(207),
                  // height: hp(75),
                  // backgroundColor: 'pink',
                  marginLeft: wp(20),
                }}>
                <View>
                  <Text
                    style={{
                      fontSize: fontSize(15),
                      fontFamily: fontFamily.poppins500,
                      color: '#0B1C30',
                    }}>
                    New login on iPhone 15 Pro
                  </Text>

                  <Text
                    style={{
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins400,
                      color: '#3D4A3D',
                      lineHeight: 20,
                    }}>
                    San Francisco, CA • 2 hours ago
                  </Text>
                  <View
                    style={{
                      width: wp(94),

                      borderColor: '#BA1A1A33',
                      borderWidth: 1,
                      paddingVertical: hp(4),
                      borderRadius: 4,
                      marginTop: hp(8),
                      alignItems: 'center',
                    }}>
                    <Text
                      style={{
                        fontSize: fontSize(11),
                        fontFamily: fontFamily.poppins700,
                        color: '#BA1A1A',
                        // lineHeight: 20,
                      }}>
                      IT WASN'T ME
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
