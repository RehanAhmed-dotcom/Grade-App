
import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../Screens/Authscreens/Login/Index'
import Signup from '../Screens/Authscreens/Signup/Index'
import Splash from '../Screens/Splash/Index'
const Stack = createNativeStackNavigator();

function AuthNav() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Splash" component={Splash} options={{headerShown:false}} />
            <Stack.Screen name="Login" component={Login} options={{headerShown:false}}/>
            <Stack.Screen name="Signup" component={Signup} />
        </Stack.Navigator>
    );
}

export default AuthNav;