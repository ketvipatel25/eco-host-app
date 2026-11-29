// import React from 'react';
// import {Text, TouchableOpacity, View, FlatList, Image} from 'react-native';
// import {useNavigation} from '@react-navigation/native';
// import {SafeAreaView} from 'react-native-safe-area-context';
// import {FarmTours, images} from '../../assets';
// import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
// import {colors} from '../../utils/colors';
// const FarmToursComponent = ({selectedTitle}) => {
//   const navigation = useNavigation();

//   const categories = [
//     {
//       id: '1',
//       title: 'Farm Tours',
//       icon: FarmTours,
//     },
//     {
//       id: '2',
//       title: 'National Park',
//       icon: FarmTours,
//     },
//     {
//       id: '3',
//       title: ' Village Homestay',
//       icon: FarmTours,
//     },
//     {
//       id: '4',
//       title: 'Eco Camp',
//       icon: FarmTours,
//     },
//     {
//       id: '6',
//       title: 'Treehouse',
//       icon: FarmTours,
//     },
//     {
//       id: '7',
//       title: 'Eco Resort',
//       icon: FarmTours,
//     },
//     {
//       id: '8',
//       title: 'Bamboo House',
//       icon: FarmTours,
//     },
//     {
//       id: '9',
//       title: 'Sustainable Villa',
//       icon: FarmTours,
//     },
//     {
//       id: '10',
//       title: 'Green Homestay',
//       icon: FarmTours,
//     },
//     {
//       id: '11',
//       title: 'Wooden Cabin',
//       icon: FarmTours,
//     },
//     {
//       id: '12',
//       title: 'Mountain Retreat',
//       icon: FarmTours,
//     },
//     {
//       id: '13',
//       title: 'Forest Cabin',
//       icon: FarmTours,
//     },
//     {
//       id: '14',
//       title: 'Beach House',
//       icon: FarmTours,
//     },
//     {
//       id: '15',
//       title: 'Nature Retreat',
//       icon: FarmTours,
//     },
//   ];
//   return (
//     // <SafeAreaView>
//     <>
//       <View
//         style={{
//           position: 'relative',
//         }}>
//         {/* Full Grey Line */}
//         <View
//           style={{
//             position: 'absolute',
//             bottom: 0,
//             left: 0,
//             right: 0,
//             height: 1,
//             marginLeft: wp(20),
//             backgroundColor: '#E0E0E0',
//           }}
//         />
//         <FlatList
//           data={categories}
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           keyExtractor={item => item.id}
//           contentContainerStyle={{
//             paddingHorizontal: wp(20),
//             // marginTop: hp(40),
//           }}
//           renderItem={({item}) => {
//             const isSelected = selectedTitle?.trim() === item.title?.trim();
//             const Icon = item.icon;
//             return (
//               <TouchableOpacity
//                 onPress={() =>
//                   navigation.navigate('StayStack', {
//                     screen: 'SearchScreen',
//                     params: {
//                       title: item.title,
//                     },
//                   })
//                 }
//                 style={{
//                   alignItems: 'center',
//                   marginRight: wp(35),
//                   minWidth: wp(90),
//                 }}>
//                 <Icon
//                   fill={isSelected ? '#22C55E' : '#000000'}
//                   stroke={isSelected ? '#22C55E' : '#000000'}
//                 />
//                 <Text
//                   numberOfLines={1}
//                   style={{
//                     fontSize: fontSize(14),
//                     fontFamily: fontFamily.poppins500,
//                     color: isSelected ? '#22C55E' : colors.black,
//                     marginTop: hp(17),
//                     textAlign: 'center',
//                     marginBottom: hp(24),
//                   }}>
//                   {item.title}
//                 </Text>
//                 {/* <View
//                   style={{
//                     // width: '100%',
//                     // borderWidth: 0.5,
//                     // borderColor: '#E0E0E0',
//                     // marginTop: hp(24),
//                     width: '100%',
//                     height: 2,
//                     marginTop: hp(24),
//                     borderRadius: 2,
//                     backgroundColor: isSelected ? '#22C55E' : '#E0E0E0',
//                   }}
//                 /> */}
//                 {isSelected && (
//                   <View
//                     style={{
//                       position: 'absolute',
//                       bottom: 0,
//                       left: 0,
//                       right: 0,
//                       height: 1,
//                       backgroundColor: '#22C55E',
//                     }}
//                   />
//                 )}
//               </TouchableOpacity>
//             );
//           }}
//         />
//       </View>
//     </>
//     // </SafeAreaView>
//   );
// };
// export default FarmToursComponent;

import React from 'react';
import {Text} from 'react-native';
import {View, ScrollView, StyleSheet, TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useState} from 'react';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {colors} from '../../utils/colors';
import {FarmIcon, NationalParkIcon} from '../../assets';
import {useNavigation} from '@react-navigation/native';

const FarmToursComponent = ({selectedTitle}) => {
  const [activeTab, setActiveTab] = useState(selectedTitle || 'Farm Tours');
  const navigation = useNavigation();

  const tabs = [
    {
      title: 'Farm Tours',
      icon: FarmIcon,
    },
    {
      title: 'National Park',
      icon: NationalParkIcon,
    },
    {
      title: 'Village Homestay',
      icon: FarmIcon,
    },
  ];

  // Render content based on current tab
  const renderTabContent = () => {
    switch (activeTab) {
      case 'Farm Tours':
        return <View style={{flex: 1}}>{/* <NewScreen /> */}</View>;
      case 'National Park':
        return <View style={{flex: 1}}>{/* <DeliveriesOrderScreen /> */}</View>;
      case 'Village Homestay':
        return <View style={{}}>{/* <ReturnScreen /> */}</View>;

      default:
        return null;
    }
  };

  return (
    <View style={{backgroundColor: colors.white}}>
      {/* Horizontal, scrollable tabs */}
      <View style={{marginTop: hp(25)}}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContent}>
          {tabs.map((tab, index) => {
            const isActive = tab.title === activeTab;
            const TabIcon = tab.icon;
            return (
              <TouchableOpacity
                key={tab.title}
                onPress={() =>
                  navigation.navigate('StayStack', {
                    screen: 'SearchScreen',
                    params: {
                      title: tab.title,
                    },
                  })
                }
                style={[
                  styles.tabButton,

                  {
                    backgroundColor: isActive ? '#006E2F' : '#D3E4FE',
                    marginRight: index === tabs.length - 1 ? 0 : wp(15),
                  },
                ]}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                  <TabIcon />
                  <Text
                    style={{
                      color: isActive ? colors.white : '#3D4A3D',
                      fontFamily: fontFamily.poppins600,
                      fontSize: fontSize(12),
                      marginLeft: wp(8),
                    }}>
                    {tab.title}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Tab-specific Content */}
      <View style={{flex: 1}}>{renderTabContent()}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // marginHorizontal: 18,
  },

  tabsContent: {
    // paddingVertical: hp(8),
    paddingHorizontal: wp(20),
  },
  tabButton: {
    paddingVertical: hp(8),
    paddingHorizontal: wp(24),
    borderRadius: wp(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
export default FarmToursComponent;
