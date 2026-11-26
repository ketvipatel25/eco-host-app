import React from 'react';
import {Text, TouchableOpacity, View, FlatList} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {useState} from 'react';
import {
  BreakFastIcon,
  FruitPacking,
  NatureWalk,
  TableMeals,
} from '../../assets';
const AllServiceScreen = () => {
  const services = [
    {
      id: 1,
      title: 'Breakfast Included',
      icon: <BreakFastIcon />,
    },
    {
      id: 2,
      title: 'Farm-to-Table Meals',
      icon: <FruitPacking />,
    },
    {
      id: 3,
      title: 'Fruit Picking',
      icon: <TableMeals />,
    },
    {
      id: 4,
      title: 'Nature Walk',
      icon: <NatureWalk />,
    },
    {
      id: 5,
      title: 'Fruit Picking',
      icon: <TableMeals />,
    },
    {
      id: 6,
      title: 'Fishing',
      icon: <NatureWalk />,
    },
    {
      id: 7,
      title: 'Fruit Picking',
      icon: <TableMeals />,
    },
    {
      id: 8,
      title: 'Farm-to-Table Meals',
      icon: <FruitPacking />,
    },
  ];

  const [showAll, setShowAll] = useState(false);
  //Display Data
  const displayedServices = showAll ? services : services.slice(0, 4);
  return (
    // <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
    <View
      style={{
        marginHorizontal: wp(18),
        paddingVertical: hp(25),
        // height: hp(435),
        borderColor: '#E2E2E2',
        borderWidth: 1,
        borderRadius: 18,
      }}>
      <View
        style={{
          marginHorizontal: wp(22),
          // marginTop: hp(25),
        }}>
        <Text
          style={{
            fontFamily: fontFamily.poppins700,
            fontSize: fontSize(18),
            color: '#0B1C30',
          }}>
          Services Provided
        </Text>
      </View>

      <FlatList
        data={displayedServices}
        scrollEnabled={false}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: wp(16),
              marginLeft: wp(16),
              marginTop: hp(25),
            }}>
            <View
              style={{
                width: hp(48),
                height: hp(48),
                borderColor: '#E2E8F0',
                borderWidth: 1,
                backgroundColor: '#F8F9FF',
                borderRadius: 16,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              {item.icon}
            </View>

            <View>
              <Text
                style={{
                  fontFamily: fontFamily.poppins500,
                  fontSize: fontSize(16),
                  color: '#0B1C30',
                }}>
                {item.title}
              </Text>
            </View>
          </View>
        )}
      />
      {/* <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: wp(16),
            marginLeft: wp(16),
            marginTop: hp(24),
          }}>
          <View
            style={{
              width: hp(48),
              height: hp(48),
              borderColor: '#E2E8F0',
              borderWidth: 1,
              backgroundColor: '#F8F9FF',
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <FruitPacking />
          </View>

          <View>
            <Text
              style={{
                fontFamily: fontFamily.poppins500,
                fontSize: fontSize(16),
                color: '#0B1C30',
              }}>
              Farm-to-Table Meals
            </Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: wp(16),
            marginLeft: wp(16),
            marginTop: hp(24),
          }}>
          <View
            style={{
              width: hp(48),
              height: hp(48),
              borderColor: '#E2E8F0',
              borderWidth: 1,
              backgroundColor: '#F8F9FF',
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <TableMeals />
          </View>

          <View>
            <Text
              style={{
                fontFamily: fontFamily.poppins500,
                fontSize: fontSize(16),
                color: '#0B1C30',
              }}>
              Fruit Picking
            </Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: wp(16),
            marginLeft: wp(16),
            marginTop: hp(24),
          }}>
          <View
            style={{
              width: hp(48),
              height: hp(48),
              borderColor: '#E2E8F0',
              borderWidth: 1,
              backgroundColor: '#F8F9FF',
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <NatureWalk />
          </View>

          <View>
            <Text
              style={{
                fontFamily: fontFamily.poppins500,
                fontSize: fontSize(16),
                color: '#0B1C30',
              }}>
              Nature Walk
            </Text>
          </View>
        </View> */}

      <View
        style={{
          height: hp(1),
          backgroundColor: '#E2E2E2',
          marginHorizontal: wp(25),
          marginTop: hp(39),
        }}></View>

      {/* <View style={{alignItems: 'center', marginTop: hp(19)}}>
          <Text
            style={{
              fontFamily: fontFamily.poppins600,
              fontSize: fontSize(16),
              color: '#0B1C30',
            }}>
            Show all 32 amenities
          </Text>
        </View> */}

      <TouchableOpacity
        onPress={() => setShowAll(!showAll)}
        style={{
          alignItems: 'center',
          marginTop: hp(19),
        }}>
        <Text
          style={{
            fontFamily: fontFamily.poppins600,
            fontSize: fontSize(16),
            color: '#0B1C30',
          }}>
          {showAll ? 'Show Less' : `Show all ${services.length} amenities`}
        </Text>
      </TouchableOpacity>
    </View>
    // </SafeAreaView>
  );
};

export default AllServiceScreen;
