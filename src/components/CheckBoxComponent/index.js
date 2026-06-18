import React, {useState} from 'react';
import {
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';
import {fontFamily, fontSize} from '../../utils/helpers';
import {colors} from '../../utils/colors';

const CheckBoxComponent = () => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        style={[styles.checkboxBase, isChecked && styles.checkboxChecked]}
        onPress={() => setIsChecked(!isChecked)}
        activeOpacity={0.7}>
        {isChecked && <Text style={styles.checkmark}>✔</Text>}
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default CheckBoxComponent;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    // padding: 20,
  },
  checkboxBase: {
    width: 16,
    height: 16,
    // borderRadius: 3,
    borderWidth: 1,
    borderColor: '#6B7280',
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#22C55E',
  },
  checkmark: {
    color: 'white',
    fontSize: 10,
  },
  label: {
    marginLeft: 10,
    fontSize: fontSize(16),
    color: colors.pureBlack,
    fontFamily: fontFamily.poppins400,
  },
});
