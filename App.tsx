import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import HomeScreen from './src/screens/Home';
import SignUpScreen from './src/screens/Signup';
import SignInScreen from './src/screens/SignIn';
export type RootParamLsit = {

  Signup: undefined;
  SignIn: undefined;
  Home: undefined;

};

export default function App() {
  const Stack = createNativeStackNavigator<RootParamLsit>();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name='SignIn' component={SignInScreen} options={{ headerShown: false }} />

        <Stack.Screen name='Signup' component={SignUpScreen} options={{ headerShown: false }} />
        <Stack.Screen name='Home' component={HomeScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
