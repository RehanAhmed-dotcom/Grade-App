import { Image, ImageBackground, StyleSheet, Text, View, TouchableOpacity,Dimensions, FlatList ,Button} from 'react-native'
import React,{useEffect,useState} from 'react'
import { images } from '../../../../Constants/images'
import Toptext from '../../../../Component/Toptext'
import { appSheet } from '../../../../Constants/stylesheet'
import { colors } from '../../../../Constants/colors'
import { reportStyle } from '../../Notes/ReportCard/styles'
import { pomodoro } from './styles'
import { checkliststyle } from '../../CheckList/styles'
import AntDesign from 'react-native-vector-icons/AntDesign'
import Entypo from 'react-native-vector-icons/Entypo'
import Card from '../../../../Component/Card'
import { AllGetAPI } from '../../../../Component/API/Fetch_Api'
import { useSelector } from 'react-redux'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Loading_Indicator from '../../../../Component/Loding_Indicator'


const Promo = ({ navigation }) => {

  const user=useSelector(state =>state.user.user)

  const [Alltimer, setAlltimer] = useState([])
  const [selectedItem, setselectedItem] = useState('')
  const [selectedTimer, setselectedTimer] = useState('')
  const [loader, setLoader] = useState(false)

      //  console.log('selectedTimer:::::::::::::::',selectedTimer)

       const handlecheck=(item)=>{
        const [hours, minutes, seconds] = item.timer.split(':').map(Number);
        const timeInSeconds = hours * 3600 + minutes * 60 + seconds;
        setInitialTime(timeInSeconds);
        setTime(timeInSeconds);
         setselectedItem(item.id)
       }

       const [initialTime, setInitialTime] = useState(0); // Initial time in seconds
  const [time, setTime] = useState(0); // Current time remaining
  const [isActive, setIsActive] = useState(false);
  const [isAct, setIsAct] = useState('');



  useEffect(() => {
    let interval;

    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);
    } else if (time === 0) {
      clearInterval(interval);
      // Add your code to run something when the countdown reaches zero
      // For example, show a message, play a sound, or trigger some other action.
    }

    return () => {
      clearInterval(interval);
    };
  }, [isActive, time]);

  const startTimer = () => {
    setIsActive(true);
  };

  const stopTimer = () => {
    setIsActive(false);
  };

  const resetTimer = () => {
    setTime(initialTime);
    setIsActive(false);
  };

  // const selectTimeOption = (apiTime) => {
  //   const [hours, minutes, seconds] = apiTime.split(':').map(Number);
  //   const timeInSeconds = hours * 3600 + minutes * 60 + seconds;
  //   setInitialTime(timeInSeconds);
  //   setTime(timeInSeconds);
  // };

  const formatTime = () => {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
    Gettimer()
    });

    return unsubscribe;
  }, [navigation]);


  const Gettimer = async () => {
    setLoader(true)
    AllGetAPI({url: `allStudyTimer/${user.id}`})
      .then(res => {
      //  console.log('response of allStudyTimer',res)
      setAlltimer(res.data)
    setLoader(false)
      })
      .catch(err => {
        console.log('err in dob error', err);
        setLoader(false)


      });
  };


  const renderItem=({item,index})=>{
    return(
      <TouchableOpacity 
      onPress={()=>handlecheck(item)} >
        <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:15,width:wp(90)}}>
        <Text style={[styles.text1,{color:selectedItem === item.id?'white':null}]}>{item.text}</Text>
        <Text tyle={[styles.text1,{color:selectedItem === item.id?'white':null}]}>{item.timer}</Text>
        </View>
        <View style={styles.line}></View>
      </TouchableOpacity>
    )
  }


  return (
    <ImageBackground source={require("../../../../Assets/moreImg.png")} style={{ flex: 1 }}>
      {loader && <Loading_Indicator/>}
      <Toptext
        title={"Pomodoro focus"}
        a={true}
        navigation={navigation}
      />
      <View style={{alignItems:'center',height:110,marginTop:30}}>
        <Text style={styles.watchtext}>{formatTime()}</Text>
        <View style={{flexDirection:'row',justifyContent:'space-between',width:160}}>
        <Text style={styles.text1}>Hrs</Text>
        <Text style={styles.text1}>Mins</Text>
        <Text style={styles.text1}>Sec</Text>
        </View>
        </View>
        <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-evenly',marginTop:15}}>
          <TouchableOpacity 
              onPress={() => {(!isActive ? startTimer() : null),setIsAct('start')}} 
          style={{flexDirection:'row',alignItems:'center'}}>
            <Entypo name={'controller-play'} size={20} style={{color:isAct == 'start'?'white':'rgba(185,185,185,0.3)'}}/>
             <Text style={[styles.text1,{fontSize:14,fontFamily:colors.MEDIUM,marginLeft:7,color:isAct == 'start'?'white':'rgba(185,185,185,0.3)'}]}>Start</Text>
          </TouchableOpacity>

          <TouchableOpacity
          onPress={() => {(isActive ? stopTimer() : null),setIsAct('stop')}} 
          style={{flexDirection:'row',alignItems:'center'}}>
            <Entypo name={'controller-stop'} size={20} style={{color:isAct == 'stop'?'white':'rgba(185,185,185,0.3)'}}/>
             <Text style={[styles.text1,{fontSize:14,fontFamily:colors.MEDIUM,marginLeft:7,color:isAct == 'stop'?'white':'rgba(185,185,185,0.3)'}]}>Stop</Text>
          </TouchableOpacity>

          <TouchableOpacity 
          onPress={()=> {resetTimer(),setIsAct('reset')}}
          style={{flexDirection:'row',alignItems:'center'}}>
            <AntDesign name={'sync'} size={15} style={{color:isAct == 'reset'?'white':'rgba(185,185,185,0.3)'}}/>
             <Text style={[styles.text1,{fontSize:14,fontFamily:colors.MEDIUM,marginLeft:7,color:isAct == 'reset'?'white':'rgba(185,185,185,0.3)'}]}>Reset</Text>
          </TouchableOpacity>
        </View>
      {/* <Button title={isActive ? 'Stop' : 'Start'} onPress={() => (isActive ? stopTimer() : startTimer())} />
      <Button title="Reset" onPress={resetTimer} /> */}
  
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
        // style={{ bottom: 13 }}
        >
      <View>
        <FlatList
        data={Alltimer}
        renderItem={renderItem}/>
      </View>
        </Card>

      <View style={checkliststyle.addbuttonView}>
        <TouchableOpacity 
        onPress={()=>navigation.navigate('AddTimer')}
        style={[checkliststyle.plusbutton, { bottom:50,right:15 }]}>
          <AntDesign name={"plus"} color={"#fff"} size={24} />
        </TouchableOpacity>
      </View>
    </ImageBackground>
  )
}

export default Promo

const styles = StyleSheet.create({

line:{
  backgroundColor:'rgba(185,185,185,0.3)',
  height:0.9,
  width:wp(90),
  marginTop:15
},
text1:{
  fontFamily:colors.REGULAR,
  fontSize:14,

},
watchtext:{
  fontFamily:colors.BOLD,
  fontSize:40, 
  color:'white'
}

})