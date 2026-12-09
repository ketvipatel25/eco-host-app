import React from 'react';
import {View, Text, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  ClearAllButton,
  CrossIcon,
  FarmTours,
  FilterFarmIcon,
  ShowEcoHostButton,
} from '../../assets';
import {colors} from '../../utils/colors';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import FilterSlider from '../../components/FilterSliderComponent';
import SelectBoxComponent from '../../components/SelectBoxComponent';
import EcoCredentialsImpact from '../../components/EcoCredentialsImpact';
import GuestRating from '../../components/GuestRatingComponent';
import EssentialComponent from '../../components/EssentialComponent';
import BookingOptionsComponent from '../../components/BookingOptionsComponent';

const FilterScreen = () => {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <View
        style={{
          height: hp(70),
          justifyContent: 'center',
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginHorizontal: wp(20),
          }}>
          <View>
            <CrossIcon />
          </View>

          <View style={{alignItems: 'center'}}>
            <Text
              style={{
                color: '#0F172A',
                fontFamily: fontFamily.poppins700,
                fontSize: fontSize(18),
              }}>
              Filters
            </Text>
            <Text
              style={{
                color: '#15803D',
                fontFamily: fontFamily.poppins500,
                fontSize: fontSize(11),
              }}>
              Gandhinagar & Surrounds
            </Text>
          </View>

          <View>
            <Text
              style={{
                color: '#64748B',
                fontFamily: fontFamily.poppins500,
                fontSize: fontSize(11),
              }}>
              Reset
            </Text>
          </View>
        </View>
      </View>

      <View
        style={{width: '100%', height: hp(1), backgroundColor: '#F1F5F9'}}
      />

      <ScrollView
        style={{flex: 1}}
        contentContainerStyle={{paddingBottom: hp(30)}}
        showsVerticalScrollIndicator={false}>
        <View
          style={{
            marginHorizontal: wp(20),
            marginTop: hp(20),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <Text
            style={{
              color: '#0F172A',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(14),
            }}>
            Price Range
          </Text>

          <Text
            style={{
              color: '#94A3B8',
              fontFamily: fontFamily.poppins500,
              fontSize: fontSize(13),
            }}>
            Per person / night
          </Text>
        </View>

        <View
          style={{
            marginHorizontal: wp(20),
            marginTop: hp(5),
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <Text
            style={{
              color: '#94A3B8',
              fontFamily: fontFamily.poppins500,
              fontSize: fontSize(13),
            }}>
            Average price per person is{' '}
          </Text>

          <Text
            style={{
              color: '#0F172A',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(13),
            }}>
            ₹280
          </Text>
        </View>

        <View>
          <FilterSlider />
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginHorizontal: wp(20),
          }}>
          <View
            style={{
              width: wp(168),

              // height: hp(59),
              paddingVertical: hp(10),
              borderWidth: 1,
              borderColor: '#E2E8F0',
              backgroundColor: '#F8FAFC99',
              borderRadius: wp(12),
              marginTop: hp(16),
              gap: wp(12),
            }}>
            <View style={{paddingLeft: wp(10)}}>
              <Text
                style={{
                  color: '#94A3B8',
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins700,
                }}>
                MINIMUM
              </Text>

              <Text
                style={{
                  color: '#1E293B',
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins700,
                }}>
                ₹180
              </Text>
            </View>
          </View>

          <View
            style={{
              width: wp(168),
              // height: hp(59),
              paddingVertical: hp(10),
              borderWidth: 1,
              borderColor: '#E2E8F0',
              backgroundColor: '#F8FAFC99',
              borderRadius: wp(12),
              marginTop: hp(16),
            }}>
            <View style={{paddingRight: wp(10), alignItems: 'flex-end'}}>
              <Text
                style={{
                  color: '#94A3B8',
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins700,
                }}>
                MAXIMUM
              </Text>

              <Text
                style={{
                  color: '#1E293B',
                  fontSize: fontSize(14),
                  fontFamily: fontFamily.poppins700,
                }}>
                ₹650+
              </Text>
            </View>
          </View>
        </View>

        <View
          style={{
            width: '100%',
            borderWidth: hp(1),
            borderColor: '#F1F5F9',
            marginTop: hp(20),
          }}
        />

        <View style={{marginTop: hp(20), marginLeft: wp(20)}}>
          <Text
            style={{
              color: '#0F172A',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins700,
            }}>
            Stay & Experience Type
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginHorizontal: wp(20),
          }}>
          <View
            style={{
              width: wp(168),

              // height: hp(59),
              paddingVertical: hp(10),
              borderWidth: 1,
              borderColor: '#E2E8F0',
              backgroundColor: '#F8FAFC99',
              borderRadius: wp(12),
              marginTop: hp(16),
              gap: wp(12),
            }}>
            <View
              style={{
                paddingLeft: wp(10),
                flexDirection: 'row',

                // alignItems: 'center',
              }}>
              <View
                style={{
                  width: hp(32),
                  height: hp(32),
                  borderRadius: wp(12),
                  backgroundColor: '#15803D',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <FilterFarmIcon />
              </View>
              <View style={{paddingLeft: wp(10)}}>
                <Text
                  style={{
                    color: '#064E3B',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins700,
                  }}>
                  MINIMUM
                </Text>

                <Text
                  style={{
                    color: '#15803D',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins500,
                  }}>
                  18 spots
                </Text>
              </View>
            </View>
          </View>

          <View
            style={{
              width: wp(168),
              // height: hp(59),
              paddingVertical: hp(10),
              borderWidth: 1,
              borderColor: '#E2E8F0',
              backgroundColor: '#F8FAFC99',
              borderRadius: wp(12),
              marginTop: hp(16),
            }}>
            <View
              style={{
                paddingLeft: wp(10),
                flexDirection: 'row',

                // alignItems: 'center',
              }}>
              <View
                style={{
                  width: hp(32),
                  height: hp(32),
                  borderRadius: wp(12),
                  backgroundColor: '#F1F5F9',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <FilterFarmIcon />
              </View>
              <View style={{paddingLeft: wp(10)}}>
                <Text
                  style={{
                    color: '#064E3B',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins700,
                  }}>
                  Agro-Stays
                </Text>

                <Text
                  style={{
                    color: '#15803D',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins500,
                  }}>
                  12 spots
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginHorizontal: wp(20),
          }}>
          <View
            style={{
              width: wp(168),

              // height: hp(59),
              paddingVertical: hp(10),
              borderWidth: 1,
              borderColor: '#E2E8F0',
              backgroundColor: '#F8FAFC99',
              borderRadius: wp(12),
              marginTop: hp(16),
              gap: wp(12),
            }}>
            <View
              style={{
                paddingLeft: wp(10),
                flexDirection: 'row',

                // alignItems: 'center',
              }}>
              <View
                style={{
                  width: hp(32),
                  height: hp(32),
                  borderRadius: wp(12),
                  backgroundColor: '#F1F5F9',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <FilterFarmIcon />
              </View>
              <View style={{paddingLeft: wp(10)}}>
                <Text
                  style={{
                    color: '#064E3B',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins700,
                  }}>
                  Eco-Villages
                </Text>

                <Text
                  style={{
                    color: '#15803D',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins500,
                  }}>
                  9 spots
                </Text>
              </View>
            </View>
          </View>

          <View
            style={{
              width: wp(168),
              // height: hp(59),
              paddingVertical: hp(10),
              borderWidth: 1,
              borderColor: '#E2E8F0',
              backgroundColor: '#F8FAFC99',
              borderRadius: wp(12),
              marginTop: hp(16),
            }}>
            <View
              style={{
                paddingLeft: wp(10),
                flexDirection: 'row',

                // alignItems: 'center',
              }}>
              <View
                style={{
                  width: hp(32),
                  height: hp(32),
                  borderRadius: wp(12),
                  backgroundColor: '#F1F5F9',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <FilterFarmIcon />
              </View>
              <View style={{paddingLeft: wp(10)}}>
                <Text
                  style={{
                    color: '#1E293B',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins700,
                  }}>
                  Forest Retreats
                </Text>

                <Text
                  style={{
                    color: '#94A3B8',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins500,
                  }}>
                  6 spots
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View
          style={{
            width: '100%',
            backgroundColor: '#F1F5F9',
            height: hp(1),
            marginTop: hp(20),
          }}
        />

        <View>
          <EcoCredentialsImpact />
        </View>

        <View>
          <GuestRating />
        </View>

        <View>
          <EssentialComponent />
        </View>

        <View>
          <BookingOptionsComponent />
        </View>
      </ScrollView>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginHorizontal: wp(16),
          paddingTop: hp(24),
          // backgroundColor: 'red',
        }}>
        <View>
          <ClearAllButton />
        </View>

        <View>
          <ShowEcoHostButton />
        </View>
      </View>
    </SafeAreaView>
  );
};
export default FilterScreen;
