import {
  StyleSheet, Text, View, FlatList, TouchableOpacity, ScrollView,
  Dimensions,
  ImageBackground,
  Image
} from 'react-native'
import React,{useState,useEffect,useRef} from 'react'
import { Gradpredictorstyle } from '../GradePredictor/styles'
import Toptext from '../../../../Component/Toptext'
import { data } from '../../../../Component/data'
import CardList from '../../../../Component/CardList'
import { colors } from '../../../../Constants/colors'
import StudyTimeGraphComp from '../../../../Component/MoreTab/StudyTimeGraphComp'
import { images } from '../../../../Constants/images'
import RecentActivityComp from '../../../../Component/MoreTab/RecentActivityComp'
import { recentData } from '../../../../Component/MoreTab/recentData'
import { studeTimerStyle } from './styles'
import Card from '../../../../Component/Card'
import Icon from 'react-native-vector-icons/AntDesign'
import { checkliststyle } from '../../CheckList/styles'
import { appSheet } from '../../../../Constants/stylesheet'
import CardList2 from '../../../../Component/Cardlist2'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { useSelector } from 'react-redux'
import Loading_Indicator from '../../../../Component/Loding_Indicator'
import { AllGetAPI } from '../../../../Component/API/Fetch_Api'
import { heightPercentageToDP } from 'react-native-responsive-screen'
import moment from 'moment'


const Studytimer = ({ navigation }) => {
 
  const user =useSelector(state =>state.user.user)
  const [Alltimer, setAlltimer] = useState([])
  const [loader, setLoader] = useState(false)
       console.log('Alltimer of allStudyTimer',Alltimer)

      

  const Gettimer = async () => {
    setLoader(true)
    AllGetAPI({url: `allStudy/${user.id}`})
      .then(res => {
          setAlltimer(res)
          console.log('res',res)
          setLoader(false)
      })
      .catch(err => {
        console.log('err in dob error', err);
        setLoader(false)


      });
  };

useEffect(() => {
  Gettimer()
}, [])


const studyTimes = {
  Monday: ['00:12:00', '00:03:00', '00:01:00'],
  Tuesday: ['00:07:00', '00:04:00', '00:02:00'],
  Wednesday: ['00:20:00', '00:06:00', '00:02:00'],
};

// Function to calculate the total study time for a day
const calculateTotalStudyTime = (day) => {
  const dayTimes = studyTimes[day];
  const totalSeconds = dayTimes.reduce((total, time) => {
    const [hours, minutes, seconds] = time.split(':');
    return total + parseInt(hours) * 3600 + parseInt(minutes) * 60 + parseInt(seconds);
  }, 0);
  return totalSeconds;
};

// Calculate the weekly total study time in seconds
const days = Object.keys(studyTimes);
const weeklyTotalInSeconds = days.reduce((total, day) => {
  return total + calculateTotalStudyTime(day);
}, 0);

  return (
    <>
{loader && <Loading_Indicator/>}
 <ImageBackground source={require("../../../../Assets/moreImg.png")} style={{ flex: 1 }}>
      <Toptext title={"Study Timers"} a={true} navigation={navigation} />
      {/* <Card a={true} style={{bottom:10,marginTop:0}}> */}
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
        style={{ bottom: 13 }}
      >
      {Alltimer? 
   (   <ScrollView
          style={{
            width: Dimensions.get("screen").width,
            height: Dimensions.get("screen").height
          }}
          contentContainerStyle={{ flexGrow: 1, paddingTop: 20 }}
        >
          <View style={{ paddingHorizontal: 12 }}>
            <View style={{
               height: 190,
               borderWidth: .5,
               borderRadius: 10,
               opacity:.1,
               paddingHorizontal: 6,
               borderColor: '#000',
               backgroundColor: "black"
            }} />
            <View style={{
              position: 'absolute',
              //backgroundColor:'red',
              top: 4,
              left: 11,

              // paddingHorizontal:12,
              width: '100%'

            }}>
              <FlatList
                numColumns={2}
                // style={{alignIt }}

                data={data}
                renderItem={({ item,index }) => {
                  return (
                    <CardList2
                    idx={index}
                      item={Alltimer}
                      sTime={true}
                    />
                  )
                }}
              />

              <View style={studeTimerStyle.timerView}>
                <TouchableOpacity onPress={()=>navigation.navigate('Graph_StudyTime',{timer:Alltimer})}>
                <StudyTimeGraphComp />
                </TouchableOpacity>
                <View style={{ alignItems: 'center' }}>
                  <Text style={[Gradpredictorstyle.text, { fontSize: 14 }]}>Weekly Activity</Text>
                  <Text style={[Gradpredictorstyle.text, { 
                    fontFamily: colors.BOLD, 
                    fontSize:25,
                    marginTop:4 }]}>{Alltimer.percentage?Alltimer.percentage +'%':'0%'}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginVertical: 10,marginTop:15 }}>
              <Text style={studeTimerStyle.recentText}>Recent Activity</Text>
              <View style={{height:heightPercentageToDP(55),}}>
              <FlatList
                data={Alltimer?.data}
                renderItem={({ item }) => {
                  return (
                    <RecentActivityComp item={item} />
                  )
                }}
              />
              </View>
  {/* <View>
      {days.map((day) => (
        <Text key={day}>
          {day}: {Math.floor(calculateTotalStudyTime(day) / 3600)}h {Math.floor((calculateTotalStudyTime(day) % 3600) / 60)}m {calculateTotalStudyTime(day) % 60}s
        </Text>
      ))}
      <Text>Weekly Total: {Math.floor(weeklyTotalInSeconds / 3600)}h {Math.floor((weeklyTotalInSeconds % 3600) / 60)}m {weeklyTotalInSeconds % 60}s</Text>
      <Text>Weekly Total as Percentage: {(weeklyTotalInSeconds / 3600 / 2.4).toFixed(2)}%</Text>
    </View> */}

            </View>
          </View>
       
        </ScrollView>)
        :
        (
          <View
          style={{
              width: Dimensions.get("screen").width,
              height: Dimensions.get("screen").height,
              paddingBottom:140
          }}
          contentContainerStyle={{ flexGrow: 1}}
      >
<View
          style={{
              width: Dimensions.get("screen").width,
              height: Dimensions.get("screen").height,
              paddingBottom:140
          }}
          contentContainerStyle={{ flexGrow: 1}}
      >

<View style={{
    flex: 1,
    // backgroundColor: 'red',
    alignItems: 'center',
    paddingTop:"50%"
    //  justifyContent: 'center'
  }}>

      <Image source={require("../../../../Assets/cross.png")} style={{
        height: 100,
        resizeMode: 'contain',
        width: 100
      }} />
      <Text style={{ fontFamily: colors.BOLD, fontSize: 16, color: '#d5393c' }}>An Error Occured</Text>
      <Text style={{
        fontFamily: colors.REGULAR, fontSize: 14,
        width: 320,
        color: '#cbd5e1', textAlign: 'center', marginTop: 10
      }}>This may be because study timers are unavailable.Add the study timer. </Text>
      <TouchableOpacity
      onPress={()=>Gettimer()}
      style={{width:100,height:30,borderRadius:20,backgroundColor:colors.PrimaryColor,alignItems:'center',justifyContent:'center',marginTop:20}}
       >
          <Text  style={{
          fontFamily: colors.MEDIUM,
          fontSize: 14,
          color: colors.white
        }}>{"Try again"}</Text>
        </TouchableOpacity>
  </View>

{/* <FlatList
data={reportData}
keyExtractor={(item, index) => index.toString()}
renderItem={renderItem}

/> */}
               
        
      </View>

{/* <FlatList
data={reportData}
keyExtractor={(item, index) => index.toString()}
renderItem={renderItem}

/> */}
               
        
      </View>
        )}
        
      </Card>
      <View style={[checkliststyle.addbuttonView,{bottom:'6%'}]}>
            <TouchableOpacity 
            onPress={()=>navigation.navigate('AddstudyTimer')}
            style={checkliststyle.plusbutton}>
              <Icon name={"plus"} color={"#fff"} size={24} />
            </TouchableOpacity>
          </View>
   


    </ImageBackground>

 

    </>
  )
}

export default Studytimer

const styles = StyleSheet.create({})