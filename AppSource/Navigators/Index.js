// In App.js in a new project

import React,{Fragment} from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthNav from './AuthNav';
import Tabs from './BottomTabNav'
import Contactteacher from '../Screens/Tabs/More/ContactTeacher/Contactteacher';
import Gradpredictor from '../Screens/Tabs/More/GradePredictor/Gradepredictor';
import Studytimer from '../Screens/Tabs/More/StudyTime/Studytimer';
import AddNotes from '../Screens/Tabs/Notes/AddNotes/AddNotes';
import Chatscreen from '../Screens/Tabs/Grades/Chat/Chatscreen';
import EditNote from '../Screens/Tabs/Notes/AddNotes/EditNote';
import Planner from '../Screens/Tabs/Notes/AddNotes/Planner';
import Attendance from '../Screens/Tabs/Notes/AddNotes/Attendance';
import BellSchedule from '../Screens/Tabs/Notes/Bellschedule/BellSchedule';
import Reportcard from '../Screens/Tabs/Notes/ReportCard/Reportcard';
import Promo from '../Screens/Tabs/More/Promodoro/Promo';
import Setting from '../Screens/Tabs/More/AccounSettings/Setting';
import Editprofile from '../Screens/Tabs/More/AccounSettings/EditProfile/Editprofile';
import MobileAppScreen from '../Screens/Tabs/Grades/MobileApps/MobileAppPrograming';
import MockAsignment from '../Screens/Tabs/Grades/Mock/MockAsignment';
import MockAsignment2 from '../Screens/Tabs/Grades/Mock/MockAsignment2';9
import Account from '../Screens/Tabs/More/AccounSettings/Account';
import Privacy from '../Screens/Tabs/More/AccounSettings/Privacy/Privacy';
import Terms from '../Screens/Tabs/More/AccounSettings/Terms/Terms';
import About from '../Screens/Tabs/More/AccounSettings/About/About';
import NewSchedule from '../Screens/Tabs/More/AccounSettings/NewSchedule';
import AddTask from '../Screens/Tabs/Notes/Task/AddTask';
import AddBellSchedule from '../Screens/Tabs/Home/AddBellSchedule/AddBellSchedule';
import Attendace from '../Screens/Tabs/Home/Attendace/Attendace';
import Weighted from '../Screens/Tabs/Home/WeightedUnweighted/Weighted';
import Premium from '../Screens/Tabs/Home/Premium/Premium';
import ChangeAvatar from '../Screens/Authscreens/ChangeAvatar/ChangeAvatar';
import { useSelector } from 'react-redux';
import Predictor from '../Component/MoreTab/Predictor';
import AddHomeWork from '../Screens/Tabs/Notes/AddNotes/AddHomeWork';
import AddTimer from '../Screens/Tabs/More/Promodoro/AddTimer';
import ProgressReport from '../Component/MoreTab/ProgressReport';
import AddstudyTimer from '../Screens/Tabs/More/StudyTime/AddstudyTimer';
import Graph_StudyTime from '../Component/MoreTab/Graph_StudyTime';



const Stack = createNativeStackNavigator();

function Index() {

const user =useSelector(state =>state.user.user)

  return (
    <NavigationContainer>
      <Stack.Navigator>


        {user === null? (
          <Fragment>
        <Stack.Screen name="AuthNav" component={AuthNav} options={{headerShown:false}}/>

          </Fragment>
        ):(
<Fragment>
<Stack.Screen name="Tabs" component={Tabs} options={{headerShown:false}}/>
        <Stack.Screen name="ContactTeacher" component={Contactteacher} options={{headerShown:false}}/>
        <Stack.Screen name="Gradpredictor" component={Gradpredictor} options={{
          headerShown:false,
          presentation: 'modal',
          animationTypeForReplace: 'push',
          animation:'slide_from_right'
          }}/>
        <Stack.Screen name="Studytimer" component={Studytimer} options={{headerShown:false}}/>
        <Stack.Screen name="AddNotes" component={AddNotes} options={{headerShown:false}}/>
        <Stack.Screen name="Chatscreen" component={Chatscreen} options={{headerShown:false}}/>
        <Stack.Screen name="EditNote" component={EditNote} options={{headerShown:false}}/>
        <Stack.Screen name="Planner" component={Planner} options={{headerShown:false}}/>
        <Stack.Screen name="Attendance" component={Attendance} options={{headerShown:false}}/>
        <Stack.Screen name="BellSchedule" component={BellSchedule} options={{headerShown:false}}/>
        <Stack.Screen name="Reportcard" component={Reportcard} options={{headerShown:false}}/>
        <Stack.Screen name="ProgressReport" component={ProgressReport} options={{headerShown:false}}/>
        <Stack.Screen name="Promo" component={Promo} options={{headerShown:false}}/>
        <Stack.Screen name="Setting" component={Setting} options={{headerShown:false}}/>
        <Stack.Screen name="Editprofile" component={Editprofile} options={{headerShown:false}}/>
        <Stack.Screen name="MobileAppScreen" component={MobileAppScreen} options={{headerShown:false}}/>
        <Stack.Screen name="MockAsignment" component={MockAsignment} options={{headerShown:false}}/>
        <Stack.Screen name="MockAsignment2" component={MockAsignment2} options={{headerShown:false}}/>
        <Stack.Screen name="Account" component={Account} options={{headerShown:false}}/>
        <Stack.Screen name="Privacy" component={Privacy} options={{headerShown:false}}/>
        <Stack.Screen name="Terms" component={Terms} options={{headerShown:false}}/>
        <Stack.Screen name="About" component={About} options={{headerShown:false}}/>
        <Stack.Screen name="NewSchedule" component={NewSchedule} options={{headerShown:false}}/>
        <Stack.Screen name="AddTask" component={AddTask} options={{headerShown:false}}/>
        <Stack.Screen name="AddBellSchedule" component={AddBellSchedule} options={{headerShown:false}}/>
        <Stack.Screen name="Attendace" component={Attendace} options={{headerShown:false}}/>
        <Stack.Screen name="Weighted" component={Weighted} options={{headerShown:false}}/>
        <Stack.Screen name="Premium" component={Premium} options={{headerShown:false}}/>
        <Stack.Screen name="ChangeAvatar" component={ChangeAvatar} options={{headerShown:false}}/>
        <Stack.Screen name="Predictor" component={Predictor} options={{headerShown:false}}/>
        <Stack.Screen name="AddHomeWork" component={AddHomeWork} options={{headerShown:false}}/>
        <Stack.Screen name="AddTimer" component={AddTimer} options={{headerShown:false}}/>
        <Stack.Screen name="AddstudyTimer" component={AddstudyTimer} options={{headerShown:false}}/>
        <Stack.Screen name="Graph_StudyTime" component={Graph_StudyTime} options={{headerShown:false}}/>
</Fragment>
          
        )}

      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Index;