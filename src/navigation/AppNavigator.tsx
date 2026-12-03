import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '@/screens/HomeScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';
import { HymnListScreen } from '@/screens/HymnListScreen';
import { DrawerContent } from '@/navigation/DrawerContent';
import { NavbarHeader } from '@/components/NavbarHeader';
import { HymnDetailScreen } from '@/screens/HymnDetailScreen';
import { PrayersScreen } from '@/screens/PrayersScreen';
import { PrayerDetailScreen } from '@/screens/PrayerDetailScreen';
import { FavoritesScreen } from '@/screens/FavoritesScreen';
import { FavoritesListScreen } from '@/screens/FavoritesListScreen';
import { DonateScreen } from '@/screens/DonateScreen';
import { DonateDetailsScreen } from '@/screens/DonateDetailsScreen';
import { DonateConfirmScreen } from '@/screens/DonateConfirmScreen';
import { DonateSuccessScreen } from '@/screens/DonateSuccessScreen';
import { BackButtonHandler } from '@/components/BackButtonHandler';

export type HomeStackParamList = {
  HomeRoot: undefined;
  HymnList: {
    countryCode: string;
    languageCode: string;
    languageName: string;
  };
  HymnDetail: {
    hymn: any;
    countryCode: string;
    languageCode: string;
  };
  Prayers: undefined;
  PrayerDetail: {
    prayerId: string;
  };
  Favorites: undefined;
  FavoritesList: {
    countryCode: string;
    languageCode: string;
    languageName: string;
  };
  FamousSongs: undefined;
  Settings: undefined;
  Donate: undefined;
  DonateDetails: {
    amount: number;
    donorType: 'anonymous' | 'named';
  };
  DonateConfirm: {
    amount: number;
    donorType: 'anonymous' | 'named';
    name?: string;
    contact?: string;
  };
  DonateSuccess: {
    amount: number;
    donorType: 'anonymous' | 'named';
    name?: string;
  };
};

export type RootDrawerParamList = {
  Home: undefined;
  Settings: undefined;
};

const Drawer = createDrawerNavigator<RootDrawerParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();

const HomeStackNavigator = () => (
  <>
    <BackButtonHandler />
    
    <HomeStack.Navigator
      screenOptions={{
        headerShown: true,
        header: (props) => (
          <NavbarHeader
            title={props.route.name === 'HomeRoot' ? 'Africa Hymns' : 'Hymns'}
            showBack={props.navigation.canGoBack()}
            onBack={props.navigation.goBack}
          />
        ),
      }}
    >
      <HomeStack.Screen 
        name="HomeRoot" 
        component={HomeScreen} 
        options={{ header: () => null }} 
      />
      <HomeStack.Screen 
        name="HymnList" 
        component={HymnListScreen}
        options={{ header: () => null }} 
      />
      <HomeStack.Screen 
        name="HymnDetail"
        component={HymnDetailScreen}
        options={{ header: () => null }}
      />
      <HomeStack.Screen 
        name="Prayers"
        component={PrayersScreen}
        options={{ header: () => null }}
      />
      <HomeStack.Screen 
        name="Favorites"
        component={FavoritesScreen}
        options={{ header: () => null }}
      />
      <HomeStack.Screen 
        name="FavoritesList"
        component={FavoritesListScreen}
        options={{ header: () => null }}
      />
      <HomeStack.Screen 
        name="Settings"
        component={SettingsScreen}
        options={{ header: () => null }}
      />
      <HomeStack.Screen 
        name="PrayerDetail"
        component={PrayerDetailScreen}
        options={{ header: () => null }}
      />
      <HomeStack.Screen 
        name="Donate"
        component={DonateScreen}
        options={{ header: () => null }}
      />
      <HomeStack.Screen 
        name="DonateDetails"
        component={DonateDetailsScreen}
        options={{ header: () => null }}
      />
      <HomeStack.Screen 
        name="DonateConfirm"
        component={DonateConfirmScreen}
        options={{ header: () => null }}
      />
      <HomeStack.Screen 
        name="DonateSuccess"
        component={DonateSuccessScreen}
        options={{ header: () => null }}
      />
    </HomeStack.Navigator>
  </>
);

export const AppNavigator: React.FC = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        drawerPosition: 'left',
        drawerStyle: { width: 280, backgroundColor: 'transparent' },
        headerShown: true,
        header: (props) => (
          <NavbarHeader
            title="Africa Hymns"
            subtitle="Worship • Study • Unity"
            showBack={false} 
            leftIcon="menu"
            onLeftPress={() => props.navigation.openDrawer()}
          />
        ),
      }}
    >
      <Drawer.Screen name="Home" component={HomeStackNavigator} options={{ header: () => null }} />
      <Drawer.Screen name="Settings" component={SettingsScreen} options={{ header: () => null }} />
    </Drawer.Navigator>
  );
};