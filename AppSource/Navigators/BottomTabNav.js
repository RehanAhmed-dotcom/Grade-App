import * as React from 'react';
import { Text, View, Dimensions } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../Screens/Tabs/Home/Index'
import Grades from '../Screens/Tabs/Grades/Index'
import CheckList from '../Screens/Tabs/CheckList/Index'
import Notes from '../Screens/Tabs/Notes/Index'
import More from '../Screens/Tabs/More/Index'
import Ionicons from 'react-native-vector-icons/AntDesign'
import { colors } from '../Constants/colors';
import TabsComp from '../Component/TabsComp';
import { images } from '../Constants/images';

const Tab = createBottomTabNavigator();

export default function App() {
  const DEVICE_WIDTH = Dimensions.get('window').width;
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarLabel: "",
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          if (route.name === 'Home') {
            return (
              <TabsComp
                title={"Home"}
                img={images.home}
                focused={focused}
              />


            );
          } else if (route.name === 'Grades') {
            return (
              <TabsComp
                title={"Grades"}
                img={images.grades}
                focused={focused}
              />
            );
          }
          else if (route.name === 'Checklist') {
            return (
              <TabsComp
                title={"Checklist"}
                img={images.checklist}
                focused={focused}
              />
            );
          }

          else if (route.name === 'Notes') {
            return (
              <TabsComp
                title={"Notes"}
                img={images.Notes}
                focused={focused}
              />

            );
          }
          else if (route.name === 'More') {
            return (
              <TabsComp
                title={"More"}
                img={images.More}
                focused={focused}
              />
            );
          }
        },
        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: 'gray',
      
        tabBarStyle: {
            borderTopLeftRadius: 20,  // Adjust as needed
            borderTopRightRadius: 20, 
            backgroundColor:colors.PrimaryColor,
            height:60,
            elevation:0,
            borderTopWidth:0,
            paddingTop:10,
          
          position: 'absolute',
           bottom: 0,
      
          zIndex: 8
        },
      
        tabBarLabelStyle: {
          fontSize: 9,
          fontFamily: colors.SEMIBOLD,
        },
        headerTitleStyle: {
          fontSize: 18,
          fontFamily: colors.SEMIBOLD
        },

        headerTitleAlign: 'center',
        headerTintColor: 'black',

      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Grades" component={Grades} />
      <Tab.Screen name="Checklist" component={CheckList} />
      <Tab.Screen name="Notes" component={Notes} />
      <Tab.Screen name="More" component={More} />
    </Tab.Navigator>
  );
}