import React from 'react';
import {Text, TouchableOpacity, SafeAreaView, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {fontFamily, fontSize, hp} from '../../utils/helpers';

const GreenButton = ({title, onPress, buttonStyle, textStyle, disabled}) => {
  return (
    <SafeAreaView>
      <TouchableOpacity
        style={[{marginTop: hp(1)}, buttonStyle]} // Applying custom button style
        activeOpacity={0.7}
        onPress={onPress}
        disabled={disabled} // Disable the button when disabled is true
      >
        <View
          style={[
            {
              width: '100%',
              height: hp(40),
              borderRadius: 50,
              backgroundColor: '#22C55E',
              alignItems: 'center',
              justifyContent: 'center',
              alignSelf: 'center',
            },
            buttonStyle,
          ]}>
          <Text
            style={[
              {
                color: 'white',
                fontSize: fontSize(16),
                lineHeight: hp(24),
                fontFamily: fontFamily.poppins400,
              },
              textStyle,
            ]}>
            {title} {/* Button text dynamically passed as prop */}
          </Text>
        </View>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default GreenButton;
