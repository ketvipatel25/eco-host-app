import React from 'react';
import {View, Text, Button} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {fontFamily, fontSize} from '../../utils/helpers';

export default function DetailsScreen() {
  const navigation = useNavigation();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Text
        style={{
          color: '#000',
          fontSize: fontSize(25),
          fontFamily: fontFamily.poppins900,
        }}>
        Details Screen
      </Text>

      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}
