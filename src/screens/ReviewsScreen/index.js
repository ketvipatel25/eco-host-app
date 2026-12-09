import React from 'react';
import {
  Image,
  Text,
  View,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontFamily, fontSize, hp, wp, Touchable} from '../../utils/helpers';
import {
  Arrow_icon,
  BlackEcoHost,
  DropIcon,
  FilterIcon,
  GreySearch,
  images,
  NewMainEcoHostIcon,
  NewSearchIcon,
  ThumbIcon,
} from '../../assets';
import {useNavigation} from '@react-navigation/native';
const ReviewsScreen = () => {
  const navigation = useNavigation();
  const reviewsData = [
    {
      id: '1',
      title: 'Whispering Pines Retreat',
      location: 'Dholakuva, Gandhinagar, Gujarat 382007, India',
      description:
        'An absolutely breathtaking experience. The off-grid solar system worked flawlessly, and the rainwater filtration system provided the purest water I have ever tasted.',
      helpfulCount: 24,
    },
    {
      id: '2',
      title: 'Green Valley Resort',
      location: 'Ahmedabad, Gujarat, India',
      description:
        'Amazing eco-friendly stay with beautiful mountain views and excellent hospitality.',
      helpfulCount: 18,
    },
  ];
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <View
        style={{
          // width: '100%',
          // height: hp(127),
          backgroundColor: '#F8F9FF',
          paddingHorizontal: wp(20),
          paddingVertical: hp(16),
        }}>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}>
          <BlackEcoHost />

          <View>
            <Image
              source={images.profile_image}
              style={{width: hp(38), height: hp(38)}}
            />
          </View>
        </View>

        <View
          style={{
            marginTop: hp(16),
            // marginBottom: hp(16),
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#F8FAFC',
            borderWidth: 1,
            borderColor: '#E2E8F0',
            // marginHorizontal: wp(16),
            width: '100%',
            height: hp(42),
            borderRadius: wp(25),
            // backgroundColor: 'pink',
          }}>
          <View style={{marginLeft: wp(16)}}>
            <GreySearch />
          </View>

          <TouchableOpacity
          // onPress={() =>
          //   navigation.navigate('StayStack', {
          //     screen: 'SearchScreen',
          //   })
          // }
          >
            <Text
              style={{
                marginLeft: wp(15),
                color: '#6B7280',
                fontFamilya: fontFamily.poppins400,
                fontSize: fontSize(16),
              }}>
              Search by Location
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={{marginLeft: wp(20), marginTop: hp(24)}}>
        <Text
          style={{
            color: '#0B1C30',
            fontSize: fontSize(24),
            fontFamily: fontFamily.poppins700,
          }}>
          My Reviews
        </Text>
      </View>

      <View
        style={{
          marginHorizontal: wp(20),
          // marginTop: hp(24),
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <Text
          style={{
            color: '#64748B',
            fontSize: fontSize(14),

            fontFamily: fontFamily.poppins400,
          }}>
          12 Reviews shared
        </Text>

        <View
          style={{
            width: wp(1),
            height: hp(15),
            backgroundColor: '#64748B',
            marginHorizontal: wp(7),
          }}
        />

        <View>
          <Text
            style={{
              color: '#64748B',
              fontSize: fontSize(14),

              fontFamily: fontFamily.poppins400,
            }}>
            23 helpful votes received
          </Text>
        </View>
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginLeft: wp(16),
          marginTop: hp(23),
          marginBottom: hp(25),
        }}>
        <Text
          style={{
            color: '#94A3B8',
            fontSize: fontSize(14),

            fontFamily: fontFamily.poppins500,
          }}>
          Sort by:
        </Text>

        <View
          style={{
            width: hp(128),
            height: hp(34),
            borderWidth: 1,
            borderColor: '#E2E8F0',
            borderRadius: wp(8),
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            backgroundColor: '#fff',
            marginLeft: wp(8),
          }}>
          <Text
            style={{
              color: '#0F172A',
              fontSize: fontSize(14),
              marginRight: wp(7),
              fontFamily: fontFamily.poppins500,
            }}>
            Recent First
          </Text>
          <DropIcon />
        </View>
      </View>

      <FlatList
        data={reviewsData}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(38),
        }}
        // ListHeaderComponent={() => (
        //   <View
        //     style={{
        //       marginHorizontal: wp(19),
        //       marginTop: hp(24),
        //       flexDirection: 'row',
        //       alignItems: 'center',
        //     }}>
        //     <Text
        //       style={{
        //         color: '#64748B',
        //         fontSize: fontSize(14),

        //         fontFamily: fontFamily.poppins400,
        //       }}>
        //       12 Reviews shared
        //     </Text>

        //     <View
        //       style={{
        //         width: 1,
        //         height: hp(17),
        //         backgroundColor: '#64748B',
        //         marginHorizontal: wp(10),
        //       }}
        //     />

        //     <View>
        //       <Text
        //         style={{
        //           color: '#22C55E',
        //           fontSize: fontSize(14),

        //           fontFamily: fontFamily.poppins400,
        //         }}>
        //         23 helpful votes received
        //       </Text>
        //     </View>
        //   </View>
        // )}
        renderItem={({item}) => (
          <>
            <View
              style={{
                marginHorizontal: wp(17),
                // height: hp(520),
                // paddingVertical: wp(23),
                borderWidth: 1,
                borderColor: '#D6D6D6',
                borderRadius: 18,
                marginTop: hp(26),
                overflow: 'hidden',
              }}>
              <View>
                <Image
                  source={images.retreat_image}
                  style={{width: '100%', height: hp(212)}}
                />
              </View>

              <View
                style={{
                  marginHorizontal: wp(23),
                  marginTop: hp(22),
                  // height: hp(54),
                  // backgroundColor: 'pink',
                }}>
                <Text
                  style={{
                    color: '#0F172A',
                    fontSize: fontSize(16),

                    fontFamily: fontFamily.poppins700,
                  }}>
                  {item.title}
                </Text>

                <Text
                  style={{
                    color: '#0F172A',
                    fontSize: fontSize(12),

                    fontFamily: fontFamily.poppins400,
                  }}>
                  {item.location}
                </Text>
              </View>
              <View
                style={{
                  marginLeft: wp(23),
                  marginRight: wp(14),
                  marginTop: hp(13),
                  // backgroundColor: 'red',
                }}>
                <Text
                  style={{
                    color: '#0F172A',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins400,
                    lineHeight: hp(24),
                    width: '95%',
                  }}>
                  {item.description}
                </Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  // justifyContent: 'space-around',
                  marginHorizontal: wp(23),
                  marginTop: hp(23),
                  marginBottom: hp(23),
                  gap: 12,
                }}>
                <View
                  style={{
                    width: wp(57),
                    height: hp(30),
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: '#E2E8F0',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Text
                    style={{
                      color: '#0F172A',
                      fontSize: fontSize(12),
                      fontFamily: fontFamily.poppins600,
                    }}>
                    Edit
                  </Text>
                </View>

                <View
                  style={{
                    width: wp(73),
                    height: hp(30),
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: '#E2E8F0',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 37,
                  }}>
                  <Text
                    style={{
                      color: '#EF4444',
                      fontSize: fontSize(12),
                      fontFamily: fontFamily.poppins600,
                    }}>
                    Delete
                  </Text>
                </View>

                <View
                  style={{
                    width: wp(114),
                    height: hp(16),
                    // backgroundColor: 'pink',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                    gap: 6,
                  }}>
                  <ThumbIcon />
                  <Text
                    style={{
                      color: '#475569',
                      fontSize: fontSize(12),
                      fontFamily: fontFamily.poppins500,
                    }}>
                    {item.helpfulCount} found helpful
                  </Text>
                </View>
              </View>
            </View>
          </>
        )}
      />
    </SafeAreaView>
  );
};
export default ReviewsScreen;
