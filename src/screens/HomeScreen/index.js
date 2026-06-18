import React from 'react';
import {View, Text, Button} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {fontFamily, fontSize} from '../../utils/helpers';
import {SafeAreaView} from 'react-native-safe-area-context';
export default function HomeScreen() {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          backgroundColor: '#5a2525',
          alignItems: 'center',
        }}>
        <Text
          style={{
            color: '#000',
            fontSize: fontSize(25),
            // fontSize: 25,
            fontFamily: fontFamily.poppins900,
          }}>
          Home Screen
        </Text>

        <Button
          title="Go to Details"
          onPress={() => navigation.navigate('Details')}
        />
      </View>
    </SafeAreaView>
  );
}
