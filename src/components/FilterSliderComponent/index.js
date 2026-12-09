import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import RangeSlider from 'rn-range-slider';
import LinearGradient from 'react-native-linear-gradient';
import {hp, wp} from '../../utils/helpers';

const FilterSlider = () => {
  const [low, setLow] = useState(20);
  const [high, setHigh] = useState(75);

  const renderThumb = () => {
    return (
      <View style={styles.thumb}>
        <View style={styles.thumbInner} />
      </View>
    );
  };

  const renderRail = () => {
    return <View style={styles.rail} />;
  };

  const renderRailSelected = () => {
    return (
      <LinearGradient
        colors={['#E2E8F0', '#15803D', '#15803D']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={styles.selectedRail}
      />
    );
  };

  return (
    <View style={styles.container}>
      <RangeSlider
        min={0}
        max={100}
        step={1}
        low={low}
        high={high}
        renderThumb={renderThumb}
        renderRail={renderRail}
        renderRailSelected={renderRailSelected}
        onValueChanged={(lowValue, highValue) => {
          setLow(lowValue);
          setHigh(highValue);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp(20),
    height: hp(29),
    // backgroundColor: 'red',
    justifyContent: 'center',
    marginTop: hp(5),
  },

  rail: {
    flex: 1, // Important: fills the available width
    height: hp(6),
    backgroundColor: '#E2E8F0',
    borderRadius: wp(30),
  },

  selectedRail: {
    height: hp(6),
    borderRadius: wp(30),
  },

  thumb: {
    width: hp(24),
    height: hp(24),
    borderRadius: wp(25),
    backgroundColor: '#FFFFFF',
    borderWidth: wp(2),
    borderColor: '#15803D',
    justifyContent: 'center',
    alignItems: 'center',
  },

  thumbInner: {
    width: hp(8),
    height: hp(8),
    borderRadius: wp(5),
    backgroundColor: '#15803D',
  },
});

export default FilterSlider;
