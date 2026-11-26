import React from 'react';
import {Text, View, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontFamily, fontSize, hp, Touchable, wp} from '../../utils/helpers';
import {useNavigation} from '@react-navigation/native';
import {SectionList} from 'react-native';
import {useState} from 'react';

import {
  Arrow_icon,
  EmptyModeIcon,
  MessIcon,
  ModeIcon,
  NotificationIcon,
  NotiIcon,
} from '../../assets';

const NotificationScreen = () => {
  const navigation = useNavigation();

  const notificationData = [
    {
      category: 'TRAVEL UPDATES',
      data: [
        {
          id: '1',
          title: 'Inspiration and offers',
          description:
            'Get sustainable travel tips and exclusive eco-friendly deals.',
          enabled: true,
        },
        {
          id: '2',
          title: 'Trip planning',
          description: 'Alerts about your bookings, flight changes, and stays.',
          enabled: false,
        },
      ],
    },
    {
      category: 'COMMUNITY & SAFETY',
      data: [
        {
          id: '3',
          title: 'News and programs',
          description:
            'EcoHost news, sustainability reports, and eco-credit rewards.',
          enabled: true,
        },
        {
          id: '4',
          title: 'Travel regulations',
          description: 'Important updates on health, visa, and local eco-laws.',
          enabled: true,
        },
      ],
    },

    {
      category: 'COMMUNITY & SAFETY',
      data: [
        {
          id: '5',
          title: 'News and programs',
          description:
            'EcoHost news, sustainability reports, and eco-credit rewards.',
          enabled: true,
        },
        {
          id: '6',
          title: 'Travel regulations',
          description: 'Important updates on health, visa, and local eco-laws.',
          enabled: true,
        },
      ],
    },
  ];
  const [notifications, setNotifications] = useState(notificationData);
  const toggleNotification = (sectionIndex, itemId) => {
    const updated = [...notifications];

    updated[sectionIndex].data = updated[sectionIndex].data.map(item =>
      item.id === itemId ? {...item, enabled: !item.enabled} : item,
    );

    setNotifications(updated);
  };
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <View
        style={{
          flexDirection: 'row',
          marginLeft: wp(18),
          marginHorizontal: wp(18),
          marginTop: hp(22),
          alignItems: 'center',
          // backgroundColor: 'pink',
        }}>
        <Touchable onPress={() => navigation.goBack()}>
          <Arrow_icon />
        </Touchable>
        <View
          style={{
            alignItems: 'center',
            flex: 1,
            //  backgroundColor: 'red'
          }}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(16),
              fontFamily: fontFamily.poppins500,
            }}>
            Notifications
          </Text>
        </View>
      </View>
      <View
        style={{
          width: '100%',
          // borderWidth: 0.6,
          // borderColor: '#E3E3E3',
          height: 1,
          backgroundColor: '#E3E3E3',
          marginTop: hp(21),
        }}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(60),
        }}>
        <SectionList
          // sections={notificationData}
          sections={notifications}
          scrollEnabled={false}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderSectionHeader={({section}) => (
            <View style={{marginTop: hp(20), marginHorizontal: wp(22)}}>
              <Text
                style={{
                  color: '#3D4A3D',
                  fontSize: fontSize(12),
                  fontFamily: fontFamily.poppins700,
                }}>
                {/* TRAVEL UPDATES */}
                {section.category}
              </Text>
            </View>
          )}
          renderItem={({item, section}) => {
            const sectionIndex = notifications.findIndex(
              s => s.category === section.category,
            );
            return (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  // paddingHorizontal: wp(24),
                  marginTop: hp(20),
                  marginHorizontal: wp(20),
                }}>
                <View
                  style={{
                    width: hp(29),
                    height: hp(29),
                    borderRadius: 20,
                    backgroundColor: '#F6F0FF',
                    alignItems: 'center',
                    justifyContent: 'center',
                    // flexDirection: 'row',
                  }}>
                  <NotiIcon />
                </View>

                <View
                  style={{
                    // width: wp(223),

                    // height: hp(68),
                    // backgroundColor: 'pink',
                    flex: 1,
                    marginLeft: wp(15),
                    marginRight: wp(6),
                  }}>
                  <Text
                    style={{
                      color: '#0B1C30',
                      fontSize: fontSize(16),
                      fontFamily: fontFamily.poppins600,
                    }}>
                    {item.title}
                  </Text>

                  <Text
                    style={{
                      color: '#0B1C30',
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins400,
                    }}>
                    {item.description}
                  </Text>
                </View>
                <Touchable
                  onPress={() => {
                    setNotifications(prev =>
                      prev.map(section => ({
                        ...section,
                        data: section.data.map(dataItem =>
                          dataItem.id === item.id
                            ? {...dataItem, enabled: !dataItem.enabled}
                            : dataItem,
                        ),
                      })),
                    );
                  }}>
                  {item.enabled ? <ModeIcon /> : <EmptyModeIcon />}
                </Touchable>
              </View>
            );
          }}
        />
        {/* <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            // paddingHorizontal: wp(24),
            marginTop: hp(20),
            marginHorizontal: wp(20),
          }}>
          <View
            style={{
              width: hp(29),
              height: hp(29),
              borderRadius: 20,
              backgroundColor: '#F6F0FF',
              alignItems: 'center',
              justifyContent: 'center',
              // flexDirection: 'row',
            }}>
            <NotiIcon />
          </View>

          <View
            style={{
              // width: wp(223),

              // height: hp(68),
              // backgroundColor: 'pink',
              flex: 1,
              marginLeft: wp(15),
              marginRight: wp(6),
            }}>
            <Text
              style={{
                color: '#0B1C30',
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
              }}>
              Trip planning
            </Text>

            <Text
              style={{
                color: '#0B1C30',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
              }}>
              Alerts about your bookings, flight changes, and stays.
            </Text>
          </View>
          <EmptyModeIcon />
        </View>

        <View style={{marginTop: hp(47), marginHorizontal: wp(22)}}>
          <Text
            style={{
              color: '#3D4A3D',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins700,
            }}>
            COMMUNITY & SAFETY
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            // paddingHorizontal: wp(24),
            marginTop: hp(20),
            marginHorizontal: wp(20),
          }}>
          <View
            style={{
              width: hp(29),
              height: hp(29),
              borderRadius: 20,
              backgroundColor: '#F6F0FF',
              alignItems: 'center',
              justifyContent: 'center',
              // flexDirection: 'row',
            }}>
            <NotiIcon />
          </View>

          <View
            style={{
              // width: wp(223),

              // height: hp(68),
              // backgroundColor: 'pink',
              flex: 1,
              marginLeft: wp(15),
              marginRight: wp(6),
            }}>
            <Text
              style={{
                color: '#0B1C30',
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
              }}>
              News and programs
            </Text>

            <Text
              style={{
                color: '#0B1C30',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
              }}>
              EcoHost news, sustainability reports,and eco-credit rewards.
            </Text>
          </View>
          <ModeIcon />
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            // paddingHorizontal: wp(24),
            marginTop: hp(20),
            marginHorizontal: wp(20),
          }}>
          <View
            style={{
              width: hp(29),
              height: hp(29),
              borderRadius: 20,
              backgroundColor: '#F6F0FF',
              alignItems: 'center',
              justifyContent: 'center',
              // flexDirection: 'row',
            }}>
            <NotiIcon />
          </View>

          <View
            style={{
              // width: wp(223),

              // height: hp(68),
              // backgroundColor: 'pink',
              flex: 1,
              marginLeft: wp(15),
              marginRight: wp(6),
            }}>
            <Text
              style={{
                color: '#0B1C30',
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
              }}>
              Travel regulations
            </Text>

            <Text
              style={{
                color: '#0B1C30',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
              }}>
              Important updates on health, visa, and local eco-laws.
            </Text>
          </View>
          <ModeIcon />
        </View> */}

        <View
          style={{
            marginTop: hp(38),
            // marginHorizontal: wp(10),
            alignItems: 'center',
          }}>
          <Text
            style={{
              color: '#3D4A3D',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins400,
              textAlign: 'center',
              width: wp(300),
            }}>
            You can unsubscribe from these emails at any time by clicking the
            link in the footer of our emails.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default NotificationScreen;
