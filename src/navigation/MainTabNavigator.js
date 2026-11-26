import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Text, View} from 'react-native';
import {getFocusedRouteNameFromRoute} from '@react-navigation/native';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';

// Screens

// Icons
import {
  ExploreIcon,
  Explore1Icon,
  StayIcon,
  InboxIcon,
  SavedIcon,
  ProfileIcon,
  StaysGreen,
  SavedGreen,
  InboxGreen,
  ProfileGreen,
  FillIcon,
  StayFill,
  FillGreenIcon,
} from '../assets';

// Utils
import {fontFamily, fontSize, hp, isIOS} from '../utils/helpers';
import ExploreScreen from '../screens/ExploreScreen';
import StaysScreen from '../screens/StaysScreen';
import SavedScreen from '../screens/SavedScreen';
import InboxScreen from '../screens/InboxScreen';
import ProfileScreen from '../screens/ProfileScreen';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import SearchScreen from '../screens/SearchScreen';
import MyFavouriteFarms from '../screens/MyFavouriteFarms';
import BookingConfirmScreen from '../screens/BookingConfirmScreen';
import FullDetailsScreen from '../screens/FulllDetailsScreen';
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// ✅ Gradient Text Component
const GradientText = ({text}) => (
  <MaskedView
    maskElement={
      <Text
        style={{
          fontSize: fontSize(12),
          fontFamily: fontFamily.poppins400,
          textAlign: 'center',
          color: 'black',
          lineHeight: hp(18),
        }}>
        {text}
      </Text>
    }>
    <LinearGradient
      colors={['#22C55E', '#22C55E']}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 1.2}}>
      <Text
        style={{
          opacity: 0,
          fontSize: fontSize(12),
          fontFamily: fontFamily.poppins400,
          textAlign: 'center',
          lineHeight: hp(18),
        }}>
        {text}
      </Text>
    </LinearGradient>
  </MaskedView>
);

/* --------------------------
   STACKS FOR EACH TAB
--------------------------- */
const ExploreStackScreen = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="ExploreScreen" component={ExploreScreen} />

      {/* ✅ MyOrderScreen inside HomeStack so tab bar stays visible */}
      {/* <Stack.Screen name="ProfileScreen" component={StaysScreen} />
      <Stack.Screen name="BasicInfo" component={SavedScreen} />
      <Stack.Screen name="MyOrderScreen" component={InboxScreen} />
      <Stack.Screen name="WishlistScreen" component={ProfileScreen} /> */}
      {/* <Stack.Screen name="FullDetailsScreen" component={FullDetailsScreen} /> */}
    </Stack.Navigator>
  );
};

const StayStackScreen = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="StayScreen" component={StaysScreen} />
    <Stack.Screen name="SearchScreen" component={SearchScreen} />

    {/* <Stack.Screen name="AllFarmShowScreen" component={AllFarmShowScreen} /> */}
  </Stack.Navigator>
);

const SavedStackScreen = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="SavedScreen" component={SavedScreen} />
    <Stack.Screen name="MyFavouriteFarms" component={MyFavouriteFarms} />
  </Stack.Navigator>
);

const InboxStackScreen = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="InboxScreen" component={InboxScreen} />
  </Stack.Navigator>
);

const ProfileStackScreen = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
  </Stack.Navigator>
);

/* --------------------------
   MAIN TAB NAVIGATOR
--------------------------- */
const MainTabNavigator = () => {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={({route}) => {
        const childRouteName = getFocusedRouteNameFromRoute(route) ?? '';

        // Determine if we're on the main tab screen
        const isMainScreen =
          (route.name === 'ExploreStack' &&
            (childRouteName === '' || childRouteName === 'ExploreScreen')) ||
          (route.name === 'StayStack' &&
            (childRouteName === '' || childRouteName === 'StayScreen')) ||
          (route.name === 'SavedStack' &&
            (childRouteName === '' || childRouteName === 'SavedScreen')) ||
          (route.name === 'InboxStack' &&
            (childRouteName === '' || childRouteName === 'InboxScreen')) ||
          (route.name === 'ProfileStack' &&
            (childRouteName === '' || childRouteName === 'ProfileScreen'));

        return {
          headerShown: false,
          tabBarStyle: {
            height: isIOS ? hp(75) : hp(70),
            paddingTop: 5,
            height: 70 + insets.bottom,
            paddingBottom: insets.bottom,
            // paddingBottom: insets.bottom,
            borderTopWidth: 1,
            borderTopColor: '#E0E0E0',
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
            // backgroundColor: '#5c1818',
            // overflow:"hidden"
          },

          // tabBarStyle: {
          // backgroundColor: '#5c1818',
          //   height: 70 + insets.bottom,
          //   paddingBottom: insets.bottom,
          //   paddingTop: 5,

          //   borderTopWidth: 1,
          //   borderTopColor: '#E0E0E0',

          //   borderTopLeftRadius: 12,
          //   borderTopRightRadius: 12,

          //   overflow: 'hidden',
          // },
          tabBarIcon: ({focused}) => {
            // const iconSizeStyles = {
            //   ExploreStack: {width: hp(15), height: hp(16)},
            //   StayStack: {width: hp(16), height: hp(16)},
            //   SavedStack: {width: hp(16), height: hp(16)},
            //   InboxStack: {width: hp(16), height: hp(16)},
            //   ProfileStack: {width: hp(13), height: hp(16)},
            // };

            const iconSizeStyles = {
              ExploreStack: {width: hp(20), height: hp(20)},
              StayStack: {width: hp(20), height: hp(20)},
              SavedStack: {width: hp(20), height: hp(20)},
              InboxStack: {width: hp(20), height: hp(20)},
              ProfileStack: {width: hp(20), height: hp(20)},
            };

            let IconComponent;
            switch (route.name) {
              case 'ExploreStack':
                IconComponent =
                  focused && isMainScreen ? ExploreIcon : Explore1Icon;
                break;
              case 'StayStack':
                IconComponent = focused && isMainScreen ? StayFill : StayIcon;
                break;
              // case 'SavedStack':
              //   IconComponent = focused && isMainScreen ? FillIcon : SavedIcon;
              //   break;

              case 'SavedStack':
                IconComponent = focused ? FillIcon : SavedIcon;
                break;
              case 'InboxStack':
                IconComponent =
                  focused && isMainScreen ? InboxGreen : InboxIcon;
                break;
              case 'ProfileStack':
                IconComponent =
                  focused && isMainScreen ? FillGreenIcon : ProfileIcon;
                break;
              default:
                IconComponent = ExploreIcon;
            }

            const sizeStyle = iconSizeStyles[route.name] || {
              width: hp(20),
              height: hp(20),
            };

            return (
              <View style={{width: sizeStyle.width, height: sizeStyle.height}}>
                <IconComponent
                  width={sizeStyle.width}
                  height={sizeStyle.height}
                />
              </View>
            );
          },
          tabBarLabel: ({focused}) =>
            focused && isMainScreen ? (
              <GradientText text={route.name.replace('Stack', '')} />
            ) : (
              <View>
                <Text
                  style={{
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins400,

                    color: 'black',
                    textAlign: 'center',
                    lineHeight: hp(18),
                  }}>
                  {route.name.replace('Stack', '')}
                </Text>
              </View>
            ),
        };
      }}>
      <Tab.Screen
        name="ExploreStack"
        component={ExploreStackScreen}
        listeners={({navigation}) => ({
          tabPress: e => {
            e.preventDefault(); // prevent default tab behavior
            navigation.navigate('ExploreStack', {screen: 'ExploreScreen'}); // always go to ExploreScreen
          },
        })}
      />
      <Tab.Screen name="StayStack" component={StayStackScreen} />
      <Tab.Screen name="SavedStack" component={SavedStackScreen} />
      <Tab.Screen name="InboxStack" component={InboxStackScreen} />
      <Tab.Screen name="ProfileStack" component={ProfileStackScreen} />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
