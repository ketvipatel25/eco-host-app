import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import NewlyAddedComponent from '../../components/newlyAddedComponent';
import {fontSize, fontFamily, hp, wp} from '../../utils/helpers';
import {StatusBar} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Arrow_icon, BlackArrow} from '../../assets';
import {useNavigation} from '@react-navigation/native';
const MyFavouriteFarms = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{backgroundColor: '#FFFFFF'}}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: hp(22),
          marginHorizontal: wp(18),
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
            My Favourite Farms
          </Text>
        </View>
      </View>
      {/* 
      <View
        style={{
          width: '100%',
          borderColor: '#E3E3E3',
          borderWidth: 1,
          marginTop: hp(21),
        }}
      /> */}

      <View
        style={{
          width: '100%',
          height: hp(1),
          backgroundColor: '#E3E3E3',
          marginTop: hp(21),
        }}
      />
      <NewlyAddedComponent />
    </SafeAreaView>
  );
};

export default MyFavouriteFarms;
