import React, {useRef, useState} from 'react';
import {
  Dimensions,
  Image,
  ImageBackground,
  Platform,
  StyleSheet,
  Text,
  View,
  StatusBar,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  BlackArrow,
  EcoHostIcon,
  images,
  JayPatelIcon,
  WhiteArrow,
} from '../../assets';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import StartingScreenBottomButtonContainer from '../../components/startingScreenBottomContainer';

const {width, height} = Dimensions.get('window');

const Touchable =
  Platform.OS === 'ios'
    ? require('react-native-gesture-handler').TouchableOpacity
    : require('react-native').TouchableOpacity;

const StartingScreen = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const bottomSheetRef = useRef(null);
  const verifyBottomSheetRef = useRef(null);

  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const demoRef = useRef(null);

  const openBottomSheet = () => {
    demoRef.current?.open();
  };

  // Function to format the number with a space after every 5 digits
  const formatMobileNumber = text => {
    // Remove all non-numeric characters
    let formattedText = text.replace(/[^\d]/g, '');

    // Add a space after the 5th character
    if (formattedText.length > 5) {
      formattedText =
        formattedText.slice(0, 5) + ' ' + formattedText.slice(5, 10);
    }

    // Limit the length to 10 digits (but with space after 5th character)
    return formattedText.slice(0, 13); // Only allow a max of 13 characters (10 digits + 1 space)
  };

  const handleVerifyCode = () => {
    const rawMobileNumber = mobileNumber.replace(/\s/g, '');
    console.log('Verify Code button pressed', rawMobileNumber);

    bottomSheetRef.current.close(); // Close the first sheet
    verifyBottomSheetRef.current.open();
  };

  return (
    // <GestureHandlerRootView style={{flex: 1}}>
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <ImageBackground
        source={images.main_image}
        style={{height: '100%'}}
        resizeMode="cover">
        <View
          style={{
            marginTop: Platform.OS === 'ios' ? 100 : 37,
            marginLeft: wp(36),
          }}>
          <EcoHostIcon />
        </View>
      </ImageBackground>
      {/* Absolute positioning for the buttons */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          alignItems: 'center',
          paddingBottom: insets.bottom + 44,
        }}>
        {/* First Button */}
        <Touchable
          activeOpacity={0.6}
          onPress={() => navigation.navigate('MainTabs', {screen: 'Explore'})} // 👈 Navigate to Home tab
          // onPress={() => navigation.navigate('Explore')} // 👈 Navigate to Home tab
        >
          {/*<Touchable activeOpacity={0.6}>*/}
          <ImageBackground
            source={images.green_image}
            style={{
              width: hp(300),
              height: hp(53),
              justifyContent: 'center',
            }}
            resizeMode="cover">
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                // paddingHorizontal: 20,
                paddingLeft: wp(25),
                paddingRight: wp(20),
              }}>
              <Text
                style={{
                  color: '#fff',
                  fontSize: fontSize(16),
                  lineHeight: hp(24),
                  fontFamily: fontFamily.poppins400,
                }}>
                Explore Places
              </Text>
              <WhiteArrow />
            </View>
          </ImageBackground>
        </Touchable>
        {/* Second Button */}
        <Touchable
          activeOpacity={0.6}
          // onPress={() => bottomSheetRef.current.open()} // Open bottom sheet
          onPress={() => {
            openBottomSheet();
          }}
          style={{
            width: hp(300),
            height: hp(53),
            backgroundColor: '#E1FFEC',
            borderRadius: hp(25),
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            // paddingHorizontal: 20,
            paddingLeft: wp(25),
            paddingRight: wp(20),
            marginTop: hp(17),
          }}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(16),
              fontFamily: fontFamily.poppins400,
              lineHeight: hp(24),
            }}>
            Login or Sign Up
          </Text>
          <BlackArrow />
        </Touchable>
      </View>

      <StartingScreenBottomButtonContainer ref={demoRef} />
    </SafeAreaView>
    // </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  imageBackground: {
    flex: 1,
    width: width,
    height: height,
  },
});

export default StartingScreen;
