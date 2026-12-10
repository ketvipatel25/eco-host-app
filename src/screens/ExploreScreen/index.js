import React from 'react';
import {View, Text, FlatList, TouchableOpacity, TextInput} from 'react-native';
import TopDestinationComponent from '../../components/topDestinationComponent';
import {hp, wp, fontFamily, fontSize} from '../../utils/helpers';
import {
  EcoHostIcon,
  FilterIcon,
  GreenEcoHostIcon,
  LeftIcon,
  NewMainEcoHostIcon,
  NewSearchIcon,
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
            height: hp(49),
            // backgroundColor: 'pink',
          }}>
          <NewMainEcoHostIcon />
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
            height: hp(49),
            borderRadius: wp(25),
            // backgroundColor: 'pink',
          }}>
          <View style={{marginLeft: wp(16)}}>
            <NewSearchIcon />
          </View>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate('StayStack', {
                screen: 'SearchScreen',
              })
            }>
            <Text
              style={{
                marginLeft: wp(15),
                color: '#6B7280',
                fontFamilya: fontFamily.poppins400,
                fontSize: fontSize(16),
              }}>
              Search by Location
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('FilterScreen')}
            style={{position: 'absolute', right: wp(7)}}>
            <FilterIcon />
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
              <View style={{marginTop: hp(0)}}>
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
