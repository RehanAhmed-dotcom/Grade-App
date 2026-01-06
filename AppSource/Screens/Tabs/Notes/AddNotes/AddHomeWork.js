import { Alert, Image, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState,useEffect } from 'react'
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
import AntDesign from 'react-native-vector-icons/AntDesign'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { colors } from '../../../../Constants/colors';
import DropDownPicker from 'react-native-dropdown-picker';


const AddHomeWork = ({ navigation }) => {

  

    const user =useSelector(state =>state.user.user)
    const [Classes, setClasses] = useState([])
    const [radioSelect, setRadioSelect] = useState('')
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(null);
    const items = Classes.map((item) => ({
      label:item?.name.split(/(- \d+)/).reverse()[0],
      value:item?.name.split(/(- \d+)/).reverse()[0],
    }));
    const handleRadio=(item)=>{
      setRadioSelect(item.id)
    }

console.log('radioSelect:::',radioSelect)
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  // const [saveDate, setsaveDate] = useState('')
  // const [saveTime, setsaveTime] = useState("")
  // const [type, settype] = useState('')
  const [data, setData] = useState({
    type: "",
    subject: '',
    saveDate: '',
    notifyTime: '',
    description:''

  })

  const [dataErr, setDataErr] = useState({
    subjectErr: '',
    saveDateErr: '',
    notifyTimeErr: '',
    descriptionErr:''

  })
  const currntData = async () => {
    const id = 'Orbit2005!';
    const apiUrl = `https://friscoisdhacapi.vercel.app/api/currentclasses?username=${user.id}&password=${id}`;

    try {
      const response = await fetch(apiUrl);
      const data = await response.json();

      setClasses(data.currentClasses);
    } catch (error) {
      console.error('Fetch error:', error);
    }
  };

  useEffect(() => {
    currntData()
  
  }, [])
  

  console.log('time date formate',data)
  const _onDone = () => {
    // if (_validator()) {
      Alert.alert('Successfully Added', '', [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        { text: 'OK', onPress: () => navigation.goBack() },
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
   else if (data.type == "notifyTime") {
      setData({ ...data, notifyTime: moment(date).format('h:mm a') })
      setDataErr({ ...dataErr, notifyTimeErr: '' })
    }
    hideDatePicker();
  };



  const _validator = () => {
    if (!data.subject && !data.saveDate && !data.notifyTime) {
      setDataErr({ ...dataErr, subjectErr: 'txt', saveDateErr: 'txt', notifyTimeErr: 'txt' ,descriptionErr: 'txt'})
      return false;
    } else if (!data.subject) {
      setDataErr({ ...dataErr, subjectErr: "txt" })
      return false;
    }
    else if (!data.description) {
        setDataErr({ ...dataErr, descriptionErr: "txt" })
        return false;
      }
     else if (!data.saveDate) {
      setDataErr({ ...dataErr, saveDateErr: "txt" })
      return false;
    }
   else if (!data.notifyTime) {
      setDataErr({ ...dataErr, notifyTimeErr: "txt" })
      return false;
    }
    return true
  }
  const selectcategory =radioSelect == 1?'Homework':radioSelect == 2? 'Reminder':null

  const addwWork = async () => {
    if(_validator()){

     
        const formdata = new FormData();
        formdata.append('heading', data.subject),
          formdata.append('date',data.saveDate),
          formdata.append('time',data.notifyTime),
          formdata.append('description',data.description),
          formdata.append('assign_class',value),
          formdata.append('category',selectcategory),
          formdata.append('user_id', user.id),
        AllPost({url: 'addHomework'},formdata)
          .then(res => {
          console.log('response of add bell api',res)
          _onDone()
          })
          .catch(err => {
            console.log('api error', err);
          });

        }
  }


  const category=[
    {
      id:'1',
      name:'Homework'
    },
    {
      id:'2',
      name:'Reminder'
    },
  ]

  return (
    <ImageBackground source={require("../../../../Assets/moreImg.png")} style={{ flex: 1 }}>
<ScrollView>


      <View style={{paddingBottom:60}}>

     
      <Toptext title={"Add New"} a={true} navigation={navigation} />
      <View>
        <Text style={addNotestyle.headText}>Heading</Text>
        <Input
          value={data.subject}
          onChangeText={(txt) => {
            setData({ ...data, subject: txt })
            setDataErr({ ...dataErr, subjectErr: '' })
          }}
       

          a={true}
          style={{
            backgroundColor: 'rgba(255,255,255,0.05)',
            borderColor: dataErr.subjectErr ? 'red' : null,
            paddingLeft: heightPercentageToDP(4.5)
          }}
          editable={true}
          placeholder={"Type here..."}
        />


<Text style={addNotestyle.headText}>Description</Text>
                {/* <FieldCard style={{ height: 120 }} /> */}
                <View>
                    <Input
                        value={data.description}
                        onChangeText={(txt) => {
                            setDataErr({ ...dataErr, Errdescription: '' })
                            setData({ ...data, description: txt })
                        }}
                        style={{
                            height:200,
                            borderColor: dataErr.Errdescription ? 'red' : null,
                            borderWidth: dataErr.Errdescription ? .3 : 0,
                            textAlignVertical: 'top',
                            color: '#fff'
                        }}
                        placeholder={"Type here..."}
                    />
                </View>

                <Text style={addNotestyle.headText}>Assign Class</Text>
<View>
                <DropDownPicker
      open={open}
      value={value}
      items={items}
      setOpen={setOpen}
      setValue={setValue}
      // setItems={setItems}
      placeholder='Select the class this is for'
      selectedLabelStyle={{ color: 'red' }} 
      style={{
        backgroundColor:'rgba(255,255,255,0.06)',
        borderWidth:0,
        
        
      }}
     textStyle={{color:'#fff',fontFamily:colors.REGULAR,fontSize:14}}
      containerStyle={{
        width:'95%',
        alignSelf:'center',
        zIndex:100,
        marginTop:10
      }}
      dropDownContainerStyle={{
        backgroundColor:'#282B3F',
        zIndex:100,
        borderWidth:0,

      }}
      arrowIconStyle={{ tintColor: '#fff' }} // Change the color of the arrow
      tickIconStyle={{ tintColor: '#fff' }} // 
    />
    </View>
                {/* <View style={{marginTop:5}}>
                <Input
                    value={data.taskDetail}
                    onChangeText={(txt) => {
                        setData({ ...data, taskDetail: txt })
                        setDataErr({...dataErr,taskDetailErr:''})
                    
                    }}
                    style={{
                        height: 60,
                        backgroundColor: 'rgba(255,255,255,0.05)',
                        textAlignVertical:'center',
                        borderColor:dataErr.taskDetailErr ? "red" : 'rgba(255, 255, 255, 0.09)',
                        color: '#fff',
                        borderWidth:0.5,
                        width:'95%',
                        alignSelf:'center'
                        
                    }}
                    placeholderTextColor={'#cbd5e1'}
                    placeholder={"Select the class this is for"}
                />

                <TouchableOpacity 
                onPress={()=>setarrow(!arrow)}
                style={{position:'absolute',alignSelf:'flex-end',top:33,right:25}}>
<AntDesign name={arrow?'left':'down'} size={16} style={{color:'#fff',}}/>
                </TouchableOpacity>
            </View> */}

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
            placeholder={"Select"}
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
        <Text style={addNotestyle.headText}>Time</Text>
        <TouchableOpacity
          onPress={() => {
            showDatePicker()
            setData({ ...data, type: 'notifyTime' })
            // settype('Notifytime')
          }}>
          <Input
            myIcon={<Image source={require("../../../../Assets/Watch.png")} style={{ height: 20, width: 20 }} />}
            a={true}
            value={data.notifyTime}
            style={{
              borderColor: dataErr.notifyTimeErr ? 'red' : null,
              paddingLeft: heightPercentageToDP(4.4),
              backgroundColor: 'rgba(255,255,255,0.05)'
            }}
            editable={false}
            placeholder={"Select"}
          />

        </TouchableOpacity>

      </View>
      <Text style={addNotestyle.headText}>Choose Category</Text>
<View style={{marginLeft:25,marginTop:20}}>
  {category.map((item,index) =>{
    return(
<TouchableOpacity 
onPress={()=>handleRadio(item)}
style={{flexDirection:'row',margin:4,alignItems:'center'}}>
      <MaterialIcons name={radioSelect == item.id?'radio-button-checked':'radio-button-unchecked'} size={20} style={{color:'#fff'}}/>
      <Text style={{color:'#97949D',paddingLeft:8,fontFamily:colors.REGULAR,}}>{item.name}</Text>
    </TouchableOpacity>
    )
    
  })}
</View>


      <View style={{ height: "5%" }} />
      <Button title={"Done"} onPress={() => addwWork()} />
      <TimeAndDatePicker
        visible={isDatePickerVisible}
        tyPe={data.type == "fromtime" ? "time" : data.type == "time" ? "time" : data.type == "toTime" ? "time" : data.type == "notifyTime" ? "time" : 'date'}
        handleConfirm={handleConfirm}
        hidePicker={hideDatePicker}
      />
       </View>
      </ScrollView>
    </ImageBackground>
  )
}

export default AddHomeWork

const styles = StyleSheet.create({})