import { Image, ImageBackground, StyleSheet, Text, View, TouchableOpacity,Dimensions ,ScrollView,TextInput} from 'react-native'
import React,{useState,useRef,useEffect} from 'react'
import { images } from '../../../../Constants/images'
import Toptext from '../../../../Component/Toptext'
import { appSheet } from '../../../../Constants/stylesheet'
import { colors } from '../../../../Constants/colors'
import { reportStyle } from '../../Notes/ReportCard/styles'
import { pomodoro } from './styles'
import { checkliststyle } from '../../CheckList/styles'
import Icon from 'react-native-vector-icons/AntDesign'
import Card from '../../../../Component/Card'
import { ListItem } from 'react-native-elements';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { AllPost } from '../../../../Component/API/Fetch_Api'
import { useSelector } from 'react-redux'
import Button from '../../../../Component/Button'
import moment from 'moment'



const AddstudyTimer = ({ navigation }) => {

  const user = useSelector(state =>state.user.user)

  const [type, setType] = useState('')
  // console.log('object',type)

  const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
  const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));
  const seconds = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));

  const [selectedHour, setSelectedHour] = useState('00');
  const [selectedMinute, setSelectedMinute] = useState('00');
  const [selectedSecond, setSelectedSecond] = useState('00');

  const hourScrollViewRef = useRef(null);
  const minuteScrollViewRef = useRef(null);
  const secondScrollViewRef = useRef(null);

  const scrollToMiddle = (scrollViewRef, value) => {
    if (scrollViewRef.current) {
      const index = value ? value : 0;
      const middleIndex = Math.max(index - 4, 0); // Scroll to the middle, subtract 4 to move the middle to the center.
      scrollViewRef.current.scrollTo({ y: middleIndex * 40, animated: false });
    }
  };

  const handleScroll = (unit, event) => {
    const index = Math.round(event.nativeEvent.contentOffset.y / 40);
    if (unit === 'hour') setSelectedHour(hours[index]);
    else if (unit === 'minute') setSelectedMinute(minutes[index]);
    else if (unit === 'second') setSelectedSecond(seconds[index]);
  };

  useEffect(() => {
    scrollToMiddle(hourScrollViewRef, hours.indexOf(selectedHour) * 40);
    scrollToMiddle(minuteScrollViewRef, minutes.indexOf(selectedMinute) * 40);
    scrollToMiddle(secondScrollViewRef, seconds.indexOf(selectedSecond) * 40);
  }, []);

  const date= new Date()
  console.log('date',date)

  const EventPush = async () => {

    const timers = `${selectedHour}:${selectedMinute}:${selectedSecond}`
    const formdata = new FormData();
       
    formdata.append('text',type),
      formdata.append('timer',timers),
      formdata.append('date',moment().format('YYYY-MM-DD')),
      formdata.append('time',moment().format('HH:mm:ss')),
      formdata.append('user_id', user.id),
    AllPost({url: 'addStudy'},formdata)
      .then(res => {
      console.log('response of add Notes api',res)
      navigation.navigate('Studytimer')
      })
      .catch(err => {
        console.log('api error', err);
      });

       
      };


  return (
    <ImageBackground source={require("../../../../Assets/moreImg.png")} style={{ flex: 1 }}>
      <Toptext
        title={"Add new"}
        a={true}
        navigation={navigation}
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
        // style={{ bottom: 13 }}
        >
        
          <View style={{alignItems:'center'}}>
            <TextInput
            style={{fontFamily:colors.REGULAR,fontSize:14,color:'white'}}
            placeholder='Type here...'
            placeholderTextColor={'white'}
            onChangeText={(txt)=>setType(txt)}
            />
            <View style={styles.line}></View>
          </View>
          <View style={{height:140,flexDirection:'row',alignItems:'center',width:350,paddingLeft:50,marginTop:30}}>

          <ScrollView 
          showsVerticalScrollIndicator={false}
          style={styles.column} onScroll={(event) => handleScroll('hour', event)} ref={hourScrollViewRef}>
        {hours.map((hour) => (
          <TouchableOpacity key={hour}>
            <Text style={hour === selectedHour ? styles.selectedItem : styles.item}>{hour} <Text style={{fontSize:12}}>hr</Text></Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <ScrollView 
          showsVerticalScrollIndicator={false}
      style={styles.column} onScroll={(event) => handleScroll('minute', event)} ref={minuteScrollViewRef}>
        {minutes.map((minute) => (
          <TouchableOpacity key={minute}>
            <Text style={minute === selectedMinute ? styles.selectedItem : styles.item}>{minute} <Text style={{fontSize:12}}>m</Text></Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <ScrollView
          showsVerticalScrollIndicator={false}
      style={styles.column} onScroll={(event) => handleScroll('second', event)} ref={secondScrollViewRef}>
        {seconds.map((second) => (
          <TouchableOpacity key={second}>
            <Text style={second === selectedSecond ? styles.selectedItem : styles.item}>{second} <Text style={{fontSize:12}}>s</Text></Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      </View>
      {/* <Text style={styles.selectedTime}>
        Selected Time: {selectedHour}:{selectedMinute}:{selectedSecond}
      </Text> */}

<View style={{height:'100%'}}/>
      <Button
      title={'Done'}
      onPress={()=>EventPush()}/>
        </Card>


     
    </ImageBackground>
  )
}

export default AddstudyTimer

const styles = StyleSheet.create({
  line:{
    backgroundColor:'rgba(255,255,255,0.2)',
    width:wp(100),
    height:0.3

  },
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  column: {
    flex: 1,
  },
  item: {
    padding: 10,
    fontSize: 25,
    color: 'rgba(185,185,185,0.3)',
    fontFamily:colors.REGULAR,

  },
  selectedItem: {
    padding: 10,
    fontSize: 25,
    color: '#fff',
    fontFamily:colors.MEDIUM

  },
  selectedTime: {
    marginTop: 20,
    fontSize: 16,
    fontFamily:colors.BOLD
  },
})