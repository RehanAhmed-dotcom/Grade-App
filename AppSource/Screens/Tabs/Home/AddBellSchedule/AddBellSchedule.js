import { Alert, Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Input from '../../../../Component/Input';
import { addNotestyle } from '../../Notes/AddNotes/styles';
import TimeAndDatePicker from '../../../../Component/DateTimePick';
import Button from '../../../../Component/Button';
import { images } from '../../../../Constants/images';
import Toptext from '../../../../Component/Toptext';
import { heightPercentageToDP } from 'react-native-responsive-screen';
import moment from 'moment';
import  PushNotification  from 'react-native-push-notification';
import { useSelector } from 'react-redux';
import { AllPost } from '../../../../Component/API/Fetch_Api';


const AddBellSchedule = ({ navigation }) => {

  const user =useSelector(state =>state.user.user)

  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  // const [saveDate, setsaveDate] = useState('')
  // const [saveTime, setsaveTime] = useState("")
  // const [type, settype] = useState('')
  const [data, setData] = useState({
    type: "",
    subject: '',
    saveDate: '',
    saveTime: '',
    fromTime: '',
    toTime: '',
    notifyTime: ''

  })

  const [dataErr, setDataErr] = useState({
    subjectErr: '',
    saveDateErr: '',
    saveTimeErr: '',
    fromTimeErr: '',
    toTimeErr: '',
    notifyTimeErr: ''

  })


  // console.log('time date formate',data)
  const _onDone = () => {
    // if (_validator()) {
      Alert.alert('Successfully Added', '', [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        { text: 'OK', onPress: () => navigation.navigate('BellSchedule') },
      ]);
    // }
  }

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = date => {

    if (data.type == "date") {
      setData({ ...data, saveDate: moment(date).format('YYYY-MM-DD') })
      setDataErr({ ...dataErr, saveDateErr: '' })
    } 
    else if (data.type == "fromtime") {
      setData({ ...data, fromTime: moment(date).format('h:mm a') })
      setDataErr({ ...dataErr, fromTimeErr: '' })
    }
    else if (data.type == "toTime") {
      setData({ ...data, toTime: moment(date).format('h:mm a') })
      setDataErr({ ...dataErr, toTimeErr: '' })
    } else if (data.type == "notifyTime") {
      setData({ ...data, notifyTime: moment(date).format('h:mm a') })
      setDataErr({ ...dataErr, notifyTimeErr: '' })
    }
    hideDatePicker();
  };



  const _validator = () => {
    if (!data.subject && !data.saveDate && !data.fromTime && !data.notifyTime && !data.toTime) {
      setDataErr({ ...dataErr, subjectErr: 'txt', saveDateErr: 'txt', saveTimeErr: 'txt', fromTimeErr: 'txt', toTimeErr: 'txt', notifyTimeErr: 'txt' })
      return false;
    } else if (!data.subject) {
      setDataErr({ ...dataErr, subjectErr: "txt" })
      return false;
    } else if (!data.saveDate) {
      setDataErr({ ...dataErr, saveDateErr: "txt" })
      return false;
    }
    
    else if (!data.fromTime) {
      setDataErr({ ...dataErr, fromTimeErr: "txt" })
      return false;
    }
    else if (!data.toTime) {
      setDataErr({ ...dataErr, toTimeErr: "txt" })
      return false;
    } else if (!data.notifyTime) {
      setDataErr({ ...dataErr, notifyTimeErr: "txt" })
      return false;
    }
    return true
  }


  const addBell = async () => {
    if(_validator()){
        const formdata = new FormData();
        formdata.append('subject', data.subject),
          formdata.append('time_from', data.fromTime),
          formdata.append('date',data.saveDate),
          formdata.append('time_from', data.fromTime),
          formdata.append('time_to',data.toTime),
          formdata.append('notify_me',data.notifyTime),
          formdata.append('user_id', user.id),
        AllPost({url: 'addbell'},formdata)
          .then(res => {
          // console.log('response of add bell api',res)
          _onDone()
          })
          .catch(err => {
            console.log('api error', err);
          });
    }


  }


  return (
    <ImageBackground source={require("../../../../Assets/moreImg.png")} style={{ flex: 1 }}>
      <Toptext title={"Add New"} a={true} navigation={navigation} />
      <View>
        <Text style={addNotestyle.headText}>Subject</Text>
        <Input
          value={data.subject}
          onChangeText={(txt) => {
            setData({ ...data, subject: txt })
            setDataErr({ ...dataErr, subjectErr: '' })
          }}
          myIcon={<Image source={require("../../../../Assets/sub.png")} style={{ height: 20, width: 20 }} />}
          a={true}
          style={{
            backgroundColor: 'rgba(255,255,255,0.05)',
            borderColor: dataErr.subjectErr ? 'red' : null,
            paddingLeft: heightPercentageToDP(4.5)
          }}
          editable={true}
          placeholder={""}
        />
        <Text style={addNotestyle.headText}>Date</Text>
        <TouchableOpacity onPress={() => {
          showDatePicker()
          setData({ ...data, type: 'date' })
          // settype('date')
        }}>
          <Input
            value={data.saveDate}
            myIcon={<Image source={images.datePick} style={{ height: 18, width: 18 }} />}
            a={true}
            style={{
              paddingLeft: heightPercentageToDP(4.4),
              borderColor: dataErr.saveDateErr ? 'red' : null,
              backgroundColor: 'rgba(255,255,255,0.05)',
            }}
            editable={false}
            placeholder={""}
          />

        </TouchableOpacity>
      </View>
      {/* <Text style={addNotestyle.headText}>Time</Text>
      <TouchableOpacity onPress={() => {
        showDatePicker()
        setData({ ...data, type: 'time' })

      }}>
        <Input
          myIcon={<Image source={images.Watch} style={{ height: 20, width: 20 }} />}
          a={true}
          value={data.saveTime}
          style={{
            borderColor: dataErr.saveTimeErr ? 'red' : null,
            paddingLeft: heightPercentageToDP(4.4),
            backgroundColor: 'rgba(255,255,255,0.05)'
          }}
          editable={false}
          placeholder={""}
        />

      </TouchableOpacity> */}

      <View>
        <Text style={addNotestyle.headText}>From</Text>
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity onPress={() => {
            showDatePicker()
            setData({ ...data, type: 'fromtime' })
            // settype('fromTime')
          }}>
            <Input
              myIcon={<Image source={images.Watch} style={{ height: 20, width: 20 }} />}
              a={true}
              value={data.fromTime}
              style={{
                borderColor: dataErr.fromTimeErr ? 'red' : null,
                paddingLeft: heightPercentageToDP(4.4),
                width: 160, backgroundColor: 'rgba(255,255,255,0.05)'
              }}
              editable={false}
              placeholder={""}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              showDatePicker()
              setData({ ...data, type: 'toTime' })
              // settype('Totime')
            }}
          >
            <Input
              myIcon={<Image source={images.Watch} style={{ height: 20, width: 20 }} />}
              a={true}
              value={data.toTime}
              style={{
                borderColor: dataErr.toTimeErr ? 'red' : null,
                paddingLeft: heightPercentageToDP(4.4),
                width: 160, backgroundColor: 'rgba(255,255,255,0.05)'
              }}
              editable={false}
              placeholder={""}
            />
          </TouchableOpacity>

        </View>

      </View>

      <View>
        <Text style={addNotestyle.headText}>Notify me</Text>
        <TouchableOpacity
          onPress={() => {
            showDatePicker()
            setData({ ...data, type: 'notifyTime' })
            // settype('Notifytime')
          }}>
          <Input
            myIcon={<Image source={require("../../../../Assets/bell.png")} style={{ height: 20, width: 20 }} />}
            a={true}
            value={data.notifyTime}
            style={{
              borderColor: dataErr.notifyTimeErr ? 'red' : null,
              paddingLeft: heightPercentageToDP(4.4),
              backgroundColor: 'rgba(255,255,255,0.05)'
            }}
            editable={false}
            placeholder={""}
          />

        </TouchableOpacity>

      </View>

      <View style={{ height: "15%" }} />
      <Button title={"Done"} onPress={() => addBell()} />
      <TimeAndDatePicker
        visible={isDatePickerVisible}
        tyPe={data.type == "fromtime" ? "time" : data.type == "time" ? "time" : data.type == "toTime" ? "time" : data.type == "notifyTime" ? "time" : 'date'}
        handleConfirm={handleConfirm}
        hidePicker={hideDatePicker}
      />
    </ImageBackground>
  )
}

export default AddBellSchedule

const styles = StyleSheet.create({})