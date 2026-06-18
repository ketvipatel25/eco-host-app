// import React from 'react';
// import {
//   View,
//   Text,
//   Button,
//   TouchableOpacity,
//   ScrollView,
//   FlatList,
// } from 'react-native';
// import {useNavigation} from '@react-navigation/native';
// import {fontFamily, fontSize} from '../../utils/helpers';
// import {SafeAreaView} from 'react-native-safe-area-context';
// import {EcoHostIcon, GreenEcoHostIcon, SearchIcon} from '../../assets';
// import {colors} from '../../utils/colors';
// import {hp, wp} from '../../utils/helpers';
// import FarmToursComponent from '../../components/farmTouseComponent';
// import TopDestinationComponent from '../../components/topDestinationComponent';
// export default function HomeScreen() {
//   const navigation = useNavigation();
//   return (
//     <SafeAreaView style={{flex: 1, backgroundColor: 'pink'}}>
// <View
//   style={{
//     marginTop: hp(16),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingLeft: wp(20),
//     paddingRight: wp(16),
//   }}>
//   <GreenEcoHostIcon />

//   <TouchableOpacity
//     style={{
//       width: hp(34),
//       height: hp(34),
//       borderRadius: hp(24),
//       backgroundColor: '#F6F6F6',
//       alignItems: 'center',
//       justifyContent: 'center',
//     }}>
//     <SearchIcon />
//   </TouchableOpacity>
// </View>

//       <FlatList
//         data={[{}]}
//         renderItem={null}
//         keyExtractor={(_, index) => index.toString()}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={{
//           paddingBottom: hp(100),
//         }}
//         ListHeaderComponent={
//           <>
//             <FarmToursComponent />

// <View
//   style={{
//     width: '100%',
//     borderWidth: 0.5,
//     borderColor: '#E0E0E0',
//     marginTop: hp(24),
//   }}
// />

//             <TopDestinationComponent />
//           </>
//         }
//       />
//     </SafeAreaView>
//   );
// }

import React from 'react';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import TopDestinationComponent from '../../components/topDestinationComponent';
import {hp, wp, fontFamily, fontSize} from '../../utils/helpers';
import {
  EcoHostIcon,
  GreenEcoHostIcon,
  LeftIcon,
  RightIcon,
  SearchIcon,
} from '../../assets';
import {colors} from '../../utils/colors';
import FarmToursComponent from '../../components/farmTouseComponent';
import {SafeAreaView} from 'react-native-safe-area-context';
import NewlyAddedComponent from '../../components/newlyAddedComponent';
import {useNavigation} from '@react-navigation/native';
const ExploreScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <View style={{}}>
        <View
          style={{
            // marginTop: hp(16),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingLeft: wp(20),
            paddingRight: wp(16),
            width: '100%',
            height: hp(64),
            // backgroundColor: 'pink',
          }}>
          <GreenEcoHostIcon />

          <TouchableOpacity
            onPress={() =>
              navigation.navigate('StayStack', {
                screen: 'SearchScreen',
              })
            }
            style={{
              width: hp(34),
              height: hp(34),
              borderRadius: hp(24),
              backgroundColor: '#F6F6F6',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <SearchIcon />
          </TouchableOpacity>
        </View>

        <FlatList
          data={[{}]}
          renderItem={() => null}
          keyExtractor={(_, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: hp(49)}}
          ListHeaderComponent={
            <>
              <View style={{marginTop: hp(30)}}>
                <FarmToursComponent />
              </View>

              <TopDestinationComponent />

              <View style={{marginTop: hp(36)}}>
                <View
                  style={{
                    marginHorizontal: wp(20),
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      color: '#000',
                      fontFamily: fontFamily.poppins700,
                      fontSize: fontSize(24),
                    }}>
                    Newly Added
                  </Text>

                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: wp(12),
                    }}>
                    <TouchableOpacity
                      style={{
                        width: hp(32),
                        height: hp(32),
                        borderRadius: 20,
                        borderColor: '#6D7B6C',
                        borderWidth: 1,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                      <LeftIcon />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={{
                        width: hp(32),
                        height: hp(32),
                        borderRadius: 20,
                        borderColor: '#6D7B6C',
                        borderWidth: 1,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                      <RightIcon />
                    </TouchableOpacity>
                  </View>
                </View>
                <NewlyAddedComponent />
              </View>
            </>
          }
        />
      </View>
    </SafeAreaView>
  );
};
export default ExploreScreen;
