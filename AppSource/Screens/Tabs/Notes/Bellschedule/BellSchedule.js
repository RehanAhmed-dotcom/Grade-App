import { ImageBackground, StyleSheet, Text, View, TouchableOpacity, Dimensions, ScrollView,ProgressBarAndroidBase } from 'react-native'
import React, { useState ,useEffect} from 'react'
import Toptext from '../../../../Component/Toptext'
import { images } from '../../../../Constants/images'
import { colors } from '../../../../Constants/colors'
import { appSheet } from '../../../../Constants/stylesheet'
import Assignmentcards from '../../../../Component/Assignmentcards'
import { checkliststyle } from '../../CheckList/styles'
import Icon from 'react-native-vector-icons/AntDesign'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { graderstyle } from '../../Grades/styles'
import { homestyle } from '../../Home/styles'
import Card from '../../../../Component/Card'
import { AllGetAPI,UpdateApi } from '../../../../Component/API/Fetch_Api'
import * as Progress from 'react-native-progress';
import moment from 'moment'
import { useDispatch } from 'react-redux'
import { setUser } from '../../../../Redux_toolkit/User_Slice'
import Loading_Indicator from '../../../../Component/Loding_Indicator'
import {handleScheduleNotifications,handleCancle,ShowNotifications} from '../../../../Component/notifications'



const BellSchedule = ({ navigation }) => {

  const classSchedules = [
    {
    notify_me: '04:36 pm',
    date: '2023-10-30',
  },
  {
    notify_me: '04:38 pm',
    date: '2023-10-30',
  },
]
  useEffect(() => {
    classData?.forEach((schedule) => {
      // Parse the date and time from the API response
      console.log('object',schedule)
      const classTime = `${schedule.date} ${schedule.notify_me}`;

      // Schedule a notification for the class
      handleScheduleNotifications('Class Reminder', 'Your class is about to start!', classTime);
    });
  }, []);

const [state, setstate] = useState("1")
    const [assignmentBell, setassignmentBell] = useState([])
    const [update, setupdate] = useState([])
    const [classData, setclassData] = useState([])
      const currentDate = new Date().toISOString().slice(0, 10)

      const findNextClass = () => {
        const now = new Date();
        const classesToday = classData.filter((item) => item?.date === currentDate);
        return classesToday.find((item) => {
          const classTime = new Date(item?.date + ' ' + convertTo24HourFormat(item?.time));
    
          return classTime > now;
        });
      };
    
    const nextClass = findNextClass();
      const [timeLeft, setTimeLeft] = useState(nextClass ? calculateTimeLeft(nextClass?.date, nextClass?.time) : 0);
      function calculateTimeLeft(date, time) {
        const time24Hour = convertTo24HourFormat(time);
        const now = new Date();
        const dateTimeString = `${date} ${time24Hour}`;
        const start = new Date(dateTimeString);
        return Math.max(0, start - now);
      }
    
      function convertTo24HourFormat(time) {
        const timeArray = time.split(' ');
        const [timePart, amPm] = timeArray;
        const [hours, minutes] = timePart.split(':');
        let hours24Hour = parseInt(hours);
        
        if (amPm.toLowerCase() === 'pm' && hours24Hour !== 12) {
          hours24Hour += 12;
        } else if (amPm.toLowerCase() === 'am' && hours24Hour === 12) {
          // Handle midnight (12:00 AM) as 00:00 in 24-hour format
          hours24Hour = 0;
        }
      
        // Ensure two-digit formatting for hours and minutes
        const formattedHours = String(hours24Hour).padStart(2, '0');
        const formattedMinutes = String(minutes).padStart(2, '0');
        
        return `${formattedHours}:${formattedMinutes}`;
      }
    
      useEffect(() => {
        const timer = setInterval(() => {
          if (nextClass) {
            const currentTimeLeft = calculateTimeLeft(nextClass?.date, nextClass?.time);
            setTimeLeft(currentTimeLeft);
    
              if (currentTimeLeft <= 0) {
               nextClass
            }
          }
        }, 1000);
       
    
        return () => clearInterval(timer);
      }, [nextClass]);
    


useEffect(() => {
  showData()
}, [])




      
const getdata = (obj) =>
{
       
    const formattedData = obj.map(item => ({
        className: item.subject + ' Period',
        date: item.date,
        time: item.time_from, // You can modify this part to format the time as '4:15 pm'
      }));
      setclassData(formattedData)
}
    
    
      const showData = async () => {
        setLoader(true)
        const id ='218387'
        AllGetAPI({url: `allbell/${id}`})
          .then(res => {
            console.log('object of api',res.data)
            if(res.status === 'success'){
              setassignmentBell(res.data)
              getdata(res.data)
              setLoader(false)
            }
          })
          .catch(err => {
            console.log('err in dob error', err);
            setLoader(false)
          });
      };

   console.log('state dta',assignmentBell)

    return (
      <ImageBackground
      source={require('../../../../Assets/appBg.png')}
      style={{flex:1}}
      >
          {loader && <Loading_Indicator/>}
            <Toptext
                title={"Bell Schedule"}
                navigation={navigation}
                a={true}
            />
            <Card
                radstyle={{
                    height: Dimensions.get("screen").height,
                }}
                opacityStyle={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    // opacity:0,
                    backgroundColor: 'rgba(255,255,255,0.5)',

                }}
            >
                <ScrollView
                    style={{
                        width: Dimensions.get("screen").width,
                        height: Dimensions.get("screen").height
                    }}
                    contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
                >
                    <View style={{ paddingHorizontal: 12 }}>
                        <View>
                            <View style={[homestyle.assignment, { marginTop: 15, paddingHorizontal: 5 ,}]}>
                                <Text style={{ fontSize: 16, fontFamily: colors.BOLD, color: colors.white, }}>Bell Schedule</Text>
                                <Text onPress={() => navigation.navigate("BellSchedule")} style={{ fontSize: 14, fontFamily: colors.REGULAR, color: colors.white }}>View</Text>
                            </View>
                            <View style={[homestyle.card, {
                                width: "100%", borderWidth: 1, borderColor: '#fff',right:5
                            }]} />
                            <View style={{
                                position: 'absolute',
                                width: "100%",
                                top: "35%",
                            }}>

                                <View style={{
                                    height: 80,
                                    borderRadius: 10,
                                    justifyContent: 'center', paddingHorizontal: 12
                                }}>
                                    <View style={{
                                        flexDirection: 'row',
                                        bottom: 5,
                                        alignItems: 'center', 
                                        justifyContent:'space-between'
                                    }}>

{nextClass ? (
        <>
    
          <Text style={[graderstyle.text, { fontFamily: colors.BOLD, fontSize: 12 ,left:10}]}>{nextClass.className}</Text>
          <View style={{flexDirection:'row',alignItems:'center'}}>
        <AntDesign name='clockcircle' size={15} color='white' style={{right:20}}/>
          <Text style={[graderstyle.text, {  fontSize: 12,
                                  right: 10,
                                  fontFamily: colors.REGULAR, }]}>
        {Math.floor(timeLeft / 3600000)}: {Math.floor((timeLeft % 3600000) / 60000)}:{Math.floor((timeLeft % 60000) / 1000)} : Min left
          </Text>
          </View>
        </>
      ) : (
        <Text style={{fontSize:12,fontFamily:colors.REGULAR}}>All classes over today</Text>
      )}
    
                                    </View>

                                    <View style={{
                                        marginTop: 10,
                                        alignSelf:'center'
                                    }}>

<Progress.Bar 
progress={ 1 - timeLeft / (12 * 60 * 60 * 1000)} 
width={300} 
borderWidth={0}
borderRadius={10}
height={15}
color='#86EFAC'
unfilledColor='rgba(134,239,172,0.2)'
/>



                                    </View>

                                </View>
                            </View>


                        </View>

                        <View style={[homestyle.assignment, { paddingVertical: 8, marginTop: 6 }]}>
                            <Text style={{ fontSize: 16, fontFamily: colors.BOLD, color: colors.white }}>Periods</Text>
                        </View>
                        <ScrollView showsVerticalScrollIndicator={false}>
                        <View style={{flex:1,paddingBottom:3,}}>
                          
                                    <Assignmentcards
                                        datas={assignmentBell}
                                        // state={state}
                                        // Planner={true}
                                        // bell={true}
                                        
                                    />
                          
                        </View>
                        </ScrollView>

                    </View>
                </ScrollView>
            </Card>

            <View style={[checkliststyle.addbuttonView, { bottom: "4%",right:3 }]}>
                <TouchableOpacity 
                onPress={() => navigation.navigate('AddBellSchedule')} 
                // onPress={() => ShowNotifications('Test', 'This is a test notification')} 
                style={checkliststyle.plusbutton}>
                    <Icon name={"plus"} color={"#fff"} size={24} />
                </TouchableOpacity>
            </View>
        </ImageBackground>
    )
}

export default BellSchedule

const styles = StyleSheet.create({



    className: {
        fontSize: 24,
        fontWeight: 'bold',
      },
      timeLeft: {
        fontSize: 18,
        marginTop: 10,
      },
})