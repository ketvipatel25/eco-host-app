import React from 'react';
import {View, Text, Button, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {SafeAreaView} from 'react-native-safe-area-context';
import {StatusBar} from 'react-native';
import {useState} from 'react';
import CompletedScreen from './StayInsideScreen/CompletedScreen';
import UpcommingScreen from './StayInsideScreen/UpcommingScreen';
import CancelledScreen from './StayInsideScreen/CancelledScreen';
export default function StaysScreen() {
  const navigation = useNavigation();
  const [selectedTab, setSelectedTab] = useState('Upcoming');

  const renderContent = () => {
    switch (selectedTab) {
      case 'Upcoming':
        return <UpcommingScreen />;

      case 'Completed':
        return <CompletedScreen />;

      case 'Cancelled':
        return <CancelledScreen />;

      default:
        return null;
    }
  };
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View
        style={{
          // marginTop: hp(20),
          // marginHorizontal: wp(18),
          marginLeft: wp(18),
          marginRight: wp(17),
          // width: '100%',
          height: hp(111),
          backgroundColor: '#FFFFFF',
        }}>
        <View style={{marginTop: hp(20)}}>
          <Text
            style={{
              fontFamily: fontFamily.poppins500,
              fontSizez: fontSize(20),
              color: '#000000',
            }}>
            My Stays
          </Text>
        </View>
        <View
          style={{
            backgroundColor: '#FAFAFA',
            // width: '100%',
            // height: hp(40),
            // paddingVertical: hp(11),
            // paddingHorizontal: wp(25),
            borderRadius: 35,
            marginTop: hp(13),
            // marginBottom: hp(11),
            // marginHorizontal: wp(18),/
          }}>
          <View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              {['Upcoming', 'Completed', 'Cancelled'].map(item => (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.7}
                  onPress={() => setSelectedTab(item)}
                  style={{
                    paddingVertical: hp(11),
                    paddingHorizontal: wp(25),
                    borderRadius: 25,
                    backgroundColor:
                      selectedTab === item ? '#22C55E' : '#FAFAFA',
                  }}>
                  <Text
                    style={{
                      fontFamily: fontFamily.poppins500,
                      fontSize: fontSize(12),
                      color: selectedTab === item ? '#FFFFFF' : '#000000',
                    }}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </View>

      {/* Tab Content */}
      <View style={{}}>{renderContent()}</View>
    </SafeAreaView>
  );
}
