// import React from 'react';
// import {Text, View} from 'react-native';
// import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
// import {
//   GreenCheckBox,
//   GreenIcon,
//   GreenStar,
//   GreenStarIcon,
//   GreyStar,
//   InputBorderIcon,
// } from '../../assets';

// const EssentialComponent = () => {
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
//           Essential Amenities
//         </Text>
//       </View>

//       <View>
//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginLeft: wp(20),
//             marginTop: hp(12),
//           }}>
//           <GreenCheckBox />
//           <Text
//             style={{
//               color: '#334155',
//               fontFamily: fontFamily.poppins500,
//               fontSize: fontSize(12),
//               marginLeft: wp(12),
//             }}>
//             Fresh Farm Breakfast Included
//           </Text>
//         </View>

//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginLeft: wp(20),
//             marginTop: hp(12),
//           }}>
//           <GreenCheckBox />
//           <Text
//             style={{
//               color: '#334155',
//               fontFamily: fontFamily.poppins500,
//               fontSize: fontSize(12),
//               marginLeft: wp(12),
//             }}>
//             Fruit & Vegetable Harvesting Tours
//           </Text>
//         </View>

//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginLeft: wp(20),
//             marginTop: hp(12),
//           }}>
//           <InputBorderIcon />
//           <Text
//             style={{
//               color: '#334155',
//               fontFamily: fontFamily.poppins500,
//               fontSize: fontSize(12),
//               marginLeft: wp(12),
//             }}>
//             EV Charging Station (Solar powered)
//           </Text>
//         </View>

//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginLeft: wp(20),
//             marginTop: hp(12),
//           }}>
//           <GreenCheckBox />
//           <Text
//             style={{
//               color: '#334155',
//               fontFamily: fontFamily.poppins500,
//               fontSize: fontSize(12),
//               marginLeft: wp(12),
//             }}>
//             Pet Friendly Accommodations
//           </Text>
//         </View>

//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginLeft: wp(20),
//             marginTop: hp(12),
//           }}>
//           <InputBorderIcon />
//           <Text
//             style={{
//               color: '#334155',
//               fontFamily: fontFamily.poppins500,
//               fontSize: fontSize(12),
//               marginLeft: wp(12),
//             }}>
//             Workation Fast Wi-Fi
//           </Text>
//         </View>
//       </View>
//     </View>
//   );
// };
// export default EssentialComponent;

import React, {useState} from 'react';
import {Text, View, TouchableOpacity} from 'react-native';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {GreenCheckBox, InputBorderIcon} from '../../assets';

const EssentialComponent = () => {
  const [selectedAmenities, setSelectedAmenities] = useState([
    'breakfast',
    'harvesting',
    'pet',
  ]);

  const amenities = [
    {id: 'breakfast', title: 'Fresh Farm Breakfast Included'},
    {id: 'harvesting', title: 'Fruit & Vegetable Harvesting Tours'},
    {id: 'ev', title: 'EV Charging Station (Solar powered)'},
    {id: 'pet', title: 'Pet Friendly Accommodations'},
    {id: 'wifi', title: 'Workation Fast Wi-Fi'},
  ];

  const toggleAmenity = id => {
    setSelectedAmenities(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id],
    );
  };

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
          Essential Amenities
        </Text>
      </View>

      <View>
        {amenities.map(item => {
          const isSelected = selectedAmenities.includes(item.id);

          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.7}
              onPress={() => toggleAmenity(item.id)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginLeft: wp(20),
                marginTop: hp(12),
              }}>
              {isSelected ? <GreenCheckBox /> : <InputBorderIcon />}

              <Text
                style={{
                  color: '#334155',
                  fontFamily: fontFamily.poppins500,
                  fontSize: fontSize(12),
                  marginLeft: wp(12),
                }}>
                {item.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default EssentialComponent;
