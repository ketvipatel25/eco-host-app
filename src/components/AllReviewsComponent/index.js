import React from 'react';
import {Image, Text, View, FlatList, TouchableOpacity} from 'react-native';
import {GreenStar, images, StarIcon} from '../../assets';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';

const AllReviewsComponent = () => {
  const reviewsData = [
    {
      id: '1',
      name: 'Ronak Patel',
      time: '1d ago',
      review:
        'An incredible weekend getaway. The farm tour was educational and our kids loved picking fresh mangoes. Jay shospitality is unmatched. The food is simply divine—fresh, authentic, and soulful.',
      rating: 5,
      images: [images.review_image, images.review_image, images.review_image],
    },
    {
      id: '2',
      name: 'Jay Patel',
      time: '2d ago',
      review:
        'An incredible weekend getaway. The farm tour was educational and our kids loved picking fresh mangoes. Jay shospitality is unmatched. The food is simply divine—fresh, authentic, and soulful.',
      rating: 4,
      images: [images.review_image, images.review_image],
    },
  ];
  return (
    <>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginHorizontal: wp(18),
          marginTop: hp(31),
          gap: wp(9),
          // backgroundColor:"red"
        }}>
        <View>
          <Image
            source={images.Green_star}
            style={{
              width: hp(21),
              height: hp(21),
            }}
          />
        </View>
        <View>
          <Text
            style={{
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(20),
              color: '#1A1C19',
              includeFontPadding: false,
              textAlignVertical: 'center',
            }}>
            4.95 ·
          </Text>
        </View>
        <View>
          <Text
            style={{
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(20),
              color: '#1A1C19',
              includeFontPadding: false,
              textAlignVertical: 'center',
            }}>
            128
          </Text>
        </View>

        <View>
          <Text
            style={{
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(20),
              color: '#1A1C19',
              includeFontPadding: false,
              textAlignVertical: 'center',
            }}>
            reviews
          </Text>
        </View>
      </View>
      <FlatList
        data={reviewsData}
        horizontal
        keyExtractor={item => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: wp(18),
        }}
        renderItem={({item}) => (
          <View
            style={{
              // marginHorizontal: wp(18),
              width: wp(320),
              marginRight: wp(18),
              // height: hp(287),
              borderWidth: 1,
              borderColor: '#E2E2E2',
              borderRadius: 18,
              marginTop: hp(26),
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: hp(22),
                marginLeft: wp(24),
              }}>
              <View>
                <Image
                  source={images.jay_image}
                  style={{width: hp(44), height: hp(44)}}
                />
              </View>
              <View style={{marginLeft: wp(17)}}>
                <Text
                  style={{
                    fontFamily: fontFamily.poppins600,
                    fontSize: fontSize(16),
                    color: '#000000',
                  }}>
                  {item.name}
                </Text>

                <Text
                  style={{
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(12),
                    color: '#909090',
                    lineHeight: hp(9),
                  }}>
                  {item.time}
                </Text>
              </View>
            </View>

            <View
              style={{
                width: wp(140),
                height: hp(20),
                // backgroundColor: 'red',
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginLeft: wp(24),
                marginTop: hp(29),
              }}>
              {[...Array(item.rating)].map((_, index) => (
                <Image
                  source={images.Green_star}
                  style={{
                    width: hp(20),
                    height: hp(20),
                  }}
                />
              ))}
            </View>

            <View
              style={{
                marginHorizontal: wp(24),
                // height: hp(144),
                // backgroundColor: 'pink',
                marginTop: hp(26),
              }}>
              <Text
                style={{
                  fontFamily: fontFamily.poppins400,
                  fontSize: fontSize(13),
                  color: '#000000',
                  lineHeight: hp(21),
                }}>
                {/* An incredible weekend getaway. The farm tour was educational and
                our kids loved picking fresh mangoes. Jay's hospitality is
                unmatched. The food is simply divine—fresh, authentic, and
                soulful. */}
                {item.review}
              </Text>
            </View>
            {/* Images */}
            <View
              style={{
                flexDirection: 'row',
                marginLeft: wp(24),
                marginTop: hp(18),
                marginBottom: hp(24),
              }}>
              {item.images.map((image, index) => (
                <Image
                  key={index}
                  source={image}
                  style={{
                    width: hp(60),
                    height: hp(60),
                    marginRight: wp(20),
                  }}
                />
              ))}
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        activeOpacity={0.6}
        style={{
          marginHorizontal: wp(18),
          // height: hp(44),
          paddingVertical: hp(10),
          borderRadius: hp(25),
          borderWidth: 1,
          borderColor: '#D8D8D8',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: hp(26),
        }}>
        <Text
          style={{
            fontFamily: fontFamily.poppins600,
            fontSize: fontSize(14),
            color: '#000000',
            lineHeight: hp(21),
          }}>
          Read all 128 reviews
        </Text>
      </TouchableOpacity>
    </>
  );
};
export default AllReviewsComponent;
