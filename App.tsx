import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoadingScreen from './src/screens/LoadingScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import HomeScreen from './src/screens/HomeScreen';
import StoriesScreen from './src/screens/StoriesScreen';
import StoryDetailScreen from './src/screens/StoryDetailScreen';
import SelectImageScreen from './src/screens/SelectImageScreen';
import AddMomentScreen from './src/screens/AddMomentScreen';
import MomentDetailsScreen from './src/screens/MomentDetailsScreen'; 

export type RootStackParamList = {
  Loading: undefined;
  Onboarding: undefined;
  Home: undefined;
  Stories: undefined;
  StoryDetail: {
    title: string;
    content: string;
  };
  MomentDetails: {
    moment: any;
    onDelete?: (id: string) => void; 
  };
  SelectImage: {
    onSelectImage: (img: any) => void;
  };
  AddMoment: {
    selectedImage?: any;
    editMode?: boolean;
    momentData?: any; 
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Loading" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Loading" component={LoadingScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Stories" component={StoriesScreen} />
        <Stack.Screen name="StoryDetail" component={StoryDetailScreen} />
        <Stack.Screen name="MomentDetails" component={MomentDetailsScreen} />
        <Stack.Screen name="SelectImage" component={SelectImageScreen} />
        <Stack.Screen name="AddMoment" component={AddMomentScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}