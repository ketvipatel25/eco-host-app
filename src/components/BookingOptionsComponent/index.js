// import React from 'react';
// import {Text, View} from 'react-native';
// import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
// import {
//   EmptyModeIcon,
//   GreenCheckBox,
//   GreenIcon,
//   GreenStar,
//   GreenStarIcon,
//   GreyStar,
//   InputBorderIcon,
//   ModeIcon,
//   NotiIcon,
// } from '../../assets';

// const BookingOptionsComponent = () => {
//   return (
//     <View
//       style={{
//         borderWidth: 1,
//         borderColor: '#F1F5F9',
//         paddingVertical: hp(20),
//       }}>
//       <View style={{marginHorizontal: wp(20), marginTop: hp(0)}}>
//         <Text
//           style={{
//             color: '#0F172A',
//             fontFamily: fontFamily.poppins700,
//             fontSize: fontSize(14),
//           }}>
//           Booking Options
//         </Text>
//       </View>
//       <View
//         style={{
//           flexDirection: 'row',
//           alignItems: 'center',
//           justifyContent: 'space-between',
//           marginHorizontal: wp(20),
//           marginTop: wp(20),
//         }}>
//         <View>
//           <Text
//             style={{
//               color: '#1E293B',
//               fontFamily: fontFamily.poppins600,
//               fontSize: fontSize(12),
//             }}>
//             Instant Book
//           </Text>

//           <Text
//             style={{
//               color: '#94A3B8',
//               fontFamily: fontFamily.poppins400,
//               fontSize: fontSize(10),
//             }}>
//             Book without waiting for host confirmation
//           </Text>
//         </View>

//         <View>
//           <ModeIcon />
//         </View>
//       </View>

//       <View
//         style={{
//           height: hp(1),
//           backgroundColor: '#F1F5F9',
//           marginHorizontal: wp(20),
//           marginTop: hp(12),
//         }}
//       />
//       <View
//         style={{
//           flexDirection: 'row',
//           alignItems: 'center',
//           justifyContent: 'space-between',
//           marginHorizontal: wp(20),
//           marginTop: wp(8),
//         }}>
//         <View>
//           <Text
//             style={{
//               color: '#1E293B',
//               fontFamily: fontFamily.poppins600,
//               fontSize: fontSize(12),
//             }}>
//             Free Cancellation
//           </Text>

//           <Text
//             style={{
//               color: '#94A3B8',
//               fontFamily: fontFamily.poppins400,
//               fontSize: fontSize(10),
//             }}>
//             Cancel within 48h before trip begins
//           </Text>
//         </View>

//         <View>
//           <EmptyModeIcon />
//         </View>
//       </View>
//     </View>
//   );
// };
// export default BookingOptionsComponent;

import React, {useState} from 'react';
import {Text, View, TouchableOpacity} from 'react-native';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {ModeIcon, EmptyModeIcon} from '../../assets';

const BookingOptionsComponent = () => {
  const [instantBook, setInstantBook] = useState(true);
  const [freeCancellation, setFreeCancellation] = useState(false);

  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: '#F1F5F9',
        paddingVertical: hp(20),
      }}>
      <View style={{marginHorizontal: wp(20)}}>
        <Text
          style={{
            color: '#0F172A',
            fontFamily: fontFamily.poppins700,
            fontSize: fontSize(14),
          }}>
          Booking Options
        </Text>
      </View>

      {/* Instant Book */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginHorizontal: wp(20),
          marginTop: wp(20),
        }}>
        <View>
          <Text
            style={{
              color: '#1E293B',
              fontFamily: fontFamily.poppins600,
              fontSize: fontSize(12),
            }}>
            Instant Book
          </Text>

          <Text
            style={{
              color: '#94A3B8',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(10),
            }}>
            Book without waiting for host confirmation
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setInstantBook(!instantBook)}>
          {instantBook ? <ModeIcon /> : <EmptyModeIcon />}
        </TouchableOpacity>
      </View>

      <View
        style={{
          height: hp(1),
          backgroundColor: '#F1F5F9',
          marginHorizontal: wp(20),
          marginTop: hp(12),
        }}
      />

      {/* Free Cancellation */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginHorizontal: wp(20),
          marginTop: wp(8),
        }}>
        <View>
          <Text
            style={{
              color: '#1E293B',
              fontFamily: fontFamily.poppins600,
              fontSize: fontSize(12),
            }}>
            Free Cancellation
          </Text>

          <Text
            style={{
              color: '#94A3B8',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(10),
            }}>
            Cancel within 48h before trip begins
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setFreeCancellation(!freeCancellation)}>
          {freeCancellation ? <ModeIcon /> : <EmptyModeIcon />}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default BookingOptionsComponent;
