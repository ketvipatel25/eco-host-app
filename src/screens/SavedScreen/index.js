import React from 'react';
import {View, Text, Button, Image, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Touchable} from '../../utils/helpers';
import {FlatList} from 'react-native';
import {images} from '../../assets';
export default function SavedScreen() {
  const navigation = useNavigation();
  const collections = [
    // {
    //   id: '1',
    //   type: 'grid',
    //   title: 'My Favourite Farms',
    //   count: '3 saved',
    // },
    {
      id: '2',
      type: 'single',
      image: images.hero_image,
      title: 'Weekend Getaways',
      count: '5 saved',
    },
    {
      id: '3',
      type: 'single',
      image: images.hero_image,
      title: 'Luxury Stays',
      count: '2 saved',
    },
    {
      id: '4',
      type: 'single',
      image: images.hero_image,
      title: 'Eco Retreats',
      count: '8 saved',
    },
    {
      id: '5',
      type: 'single',
      image: images.hero_image,
      title: 'Eco Retreats',
      count: '8 saved',
    },
    {
      id: '6',
      type: 'single',
      image: images.hero_image,
      title: 'Eco Retreats',
      count: '8 saved',
    },
    {
      id: '7',
      type: 'single',
      image: images.hero_image,
      title: 'Eco Retreats',
      count: '8 saved',
    },
  ];

  return (
    <SafeAreaView style={{backgroundColor: '#fff'}}>
      {/* <View style={{marginTop: hp(20), marginHorizontal: wp(16)}}>
        <Text
          style={{
            fontSize: fontSize(18),
            fontFamily: fontFamily.poppins700,
            color: '#0B1C30',
          }}>
          My Wishlist
        </Text>
      </View> */}

      <View
        style={{
          // width: '100%',
          height: hp(64),
          backgroundColor: '#FFFFFF',
          // marginTop: hp(20),
          marginHorizontal: wp(16),
          // alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Text
          style={{
            fontSize: fontSize(18),
            fontFamily: fontFamily.poppins700,
            color: '#0B1C30',
          }}>
          My Wishlist
        </Text>
      </View>

      <FlatList
        data={collections}
        numColumns={2}
        keyExtractor={item => item.id}
        contentContainerStyle={{paddingBottom: hp(60)}}
        columnWrapperStyle={{
          marginTop: hp(21),
          paddingHorizontal: wp(16),
          // justifyContent: 'space-between',
          gap: wp(29),
        }}
        renderItem={({item}) =>
          item.type === 'grid' ? (
            // <TouchableOpacity
            //   activeOpacity={0.7}
            //   onPress={() =>
            //     navigation.navigate('SavedStack', {
            //       screen: 'MyFavouriteFarms',
            //     })
            //   }>
            <View>
              <View style={{flexDirection: 'row'}}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() =>
                    navigation.navigate('SavedStack', {
                      screen: 'MyFavouriteFarms',
                    })
                  }>
                  <Image
                    source={images.jayfarm_image}
                    style={{width: wp(80.67), height: hp(80.64)}}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() =>
                    navigation.navigate('SavedStack', {
                      screen: 'MyFavouriteFarms',
                    })
                  }>
                  <Image
                    source={images.jayfarm2_image}
                    style={{width: wp(80.67), height: hp(80.64)}}
                  />
                </TouchableOpacity>
              </View>

              <View style={{flexDirection: 'row'}}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() =>
                    navigation.navigate('SavedStack', {
                      screen: 'MyFavouriteFarms',
                    })
                  }>
                  <Image
                    source={images.jay3_image}
                    style={{width: wp(80.67), height: hp(80.64)}}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() =>
                    navigation.navigate('SavedStack', {
                      screen: 'MyFavouriteFarms',
                    })
                  }>
                  <Image
                    source={images.jay4_image}
                    style={{width: wp(80.67), height: hp(80.64)}}
                  />
                </TouchableOpacity>
              </View>

              <View style={{marginTop: hp(13)}}>
                <Text
                  style={{
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                    color: '#0B1C30',
                  }}>
                  {item.title}
                </Text>

                <Text
                  style={{
                    fontSize: fontSize(13),
                    fontFamily: fontFamily.poppins400,
                    color: '#898989',
                  }}>
                  {item.count}
                </Text>
              </View>
            </View>
          ) : (
            // </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.navigate('MyFavouriteFarms')}>
              <Image
                source={item.image}
                style={{
                  width: wp(163),
                  height: hp(163),
                  borderRadius: 16,
                }}
              />

              <View style={{marginTop: hp(13)}}>
                <Text
                  style={{
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                    color: '#0B1C30',
                  }}>
                  {item.title}
                </Text>

                <Text
                  style={{
                    fontSize: fontSize(13),
                    fontFamily: fontFamily.poppins400,
                    color: '#898989',
                  }}>
                  {item.count}
                </Text>
              </View>
            </TouchableOpacity>
          )
        }
      />
    </SafeAreaView>
  );
}
