import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { View, StyleSheet } from 'react-native';
import AvailableRewardsScreen from '../screens/AvailableRewardsScreen';
import CollectedRewardsScreen from '../screens/CollectedRewardsScreen';
import { Star, CheckCircle, User } from 'react-native-feather';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const AvailableStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="AvailableRewards" 
      component={AvailableRewardsScreen}
      options={{
        title: 'LoyaltyApp',
        headerStyle: {
          backgroundColor: '#DD0303',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    />
  </Stack.Navigator>
);

const CollectedStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="CollectedRewards" 
      component={CollectedRewardsScreen}
      options={{
        title: 'LoyaltyApp',
        headerStyle: {
          backgroundColor: '#DD0303',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="Profile" 
      component={() => (
        <ProfileScreen />
      )}
      options={{
        title: 'LoyaltyApp',
        headerStyle: {
          backgroundColor: '#DD0303',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    />
  </Stack.Navigator>
);


const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: {
            backgroundColor: '#fff',
            borderTopWidth: 1,
            borderTopColor: '#e0e0e0',
            height: 80,
            paddingBottom: 8,
            paddingTop: 8,
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
          },
          tabBarActiveTintColor: '#DD0303',
          tabBarInactiveTintColor: '#666',
          tabBarShowLabel: false,
        }}
      >
        <Tab.Screen
          name="Profile"
          component={ProfileStack}
          options={{
            tabBarIcon: ({ focused }) => (
              <User 
                width={28} 
                height={28} 
                color={focused ? '#DD0303' : '#666'} 
              />
            ),
            headerShown: false,
          }}
        />
        <Tab.Screen
          name="Available"
          component={AvailableStack}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={[
                styles.centerButton,
                focused && styles.centerButtonActive
              ]}>
                <Star 
                  width={28} 
                  height={28} 
                  color={focused ? '#fff' : '#666'} 
                />
              </View>
            ),
            headerShown: false,
          }}
        />
        <Tab.Screen
          name="Collected"
          component={CollectedStack}
          options={{
            tabBarIcon: ({ focused }) => (
              <CheckCircle 
                width={28} 
                height={28} 
                color={focused ? '#DD0303' : '#666'} 
              />
            ),
            headerShown: false,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};


const styles = StyleSheet.create({
  centerButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    elevation: 5,
  },
  centerButtonActive: {
    shadowColor: '#DD0303',
    borderColor: '#DD0303',
    borderWidth: 1.5,
    backgroundColor: '#DD0303',
  },
});

export default AppNavigator;
