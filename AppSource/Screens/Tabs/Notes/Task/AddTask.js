import { Alert, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState,useEffect } from 'react'
import { loginStyle } from '../../../Authscreens/Login/styles'
import Input from '../../../../Component/Input'
import { addNotestyle } from '../AddNotes/styles'
import FieldCard from '../../../../Component/FieldCard'
import Toptext from '../../../../Component/Toptext'
import Button from '../../../../Component/Button'
import { AllGetAPIs2, AllPostApi } from '../../../../Component/API/Fetch_Api'
import { useSelector } from 'react-redux'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { colors } from '../../../../Constants/colors'

const AddTask = ({ navigation }) => {

const user =useSelector(state =>state.user.user)
const [category, setCategory] = useState([])
console.log('category',category)
console.log('redex',user.id)
 const [arrow, setarrow] = useState(false)
 const [select, setSelect] = useState('')




    const [data, setData] = useState({
        taskDetail: '',
        category: '',
        selected_Cat:'',
    })
    console.log('data',data)
    const [dataErr, setDataErr] = useState({
        taskDetailErr: '',
        // categoryErr: '',
        // selected_CatErr:'',
    })

    const _onDone = () => {
        if (_validator()) {
            Alert.alert('Task added successfuly.', '', [
                {
                  text: 'Cancel',
                  onPress: () => console.log('Cancel Pressed'),
                  style: 'cancel',
                },
                {text: 'OK', onPress: () => navigation.navigate('Tabs')},
              ]);
           
        }
    }

    const _validator = () => {
        if (!data.taskDetail) {
            setDataErr({ ...dataErr, taskDetailErr: 'txt' })
            return false
        }
        return true
    }





  
  console.log('object',data.category)
   
    const EventPush = async () => {

        const id ='218387'

      
        AllPostApi({url: 'addTask', detail:data.taskDetail,user_id:user.id,category:data.category,selected_category:select})
          .then(res => {
          console.log('response of add task api',res)
          _onDone()
          })
          .catch(err => {
            console.log('api error', err);
          });
      };


      useEffect(() => {
        Allcategory()
      }, [])
      

      const Allcategory = async () => {
        AllGetAPIs2({url: `allCat`})
          .then(res => {
            setCategory(res.data)
    
           
          })
          .catch(err => {
            console.log('err in dob error', err);
    
          });
      };
    
      

    return (
        <ImageBackground source={require("../../../../Assets/moreImg.png")} style={{ flex: 1 }}>
            <Toptext title={"Add task"} a={true} navigation={navigation} />
            <Text style={addNotestyle.headText}>Task detail</Text>
            {/* <FieldCard style={{ height: 120 }} /> */}
            <View>
                <Input
                    value={data.taskDetail}
                    onChangeText={(txt) => {
                        setData({ ...data, taskDetail: txt })
                        setDataErr({...dataErr,taskDetailErr:''})
                    
                    }}
                    style={{
                        height: 120,
                        backgroundColor: 'rgba(255,255,255,0.05)',
                        textAlignVertical: 'top',
                        borderColor:dataErr.taskDetailErr ? "red" : 'rgba(255, 255, 255, 0.09)',
                        color: '#fff',
                        borderWidth:0.5,
                        width:'90%',
                        alignSelf:'center'
                    }}
                    placeholderTextColor={'#cbd5e1'}
                    placeholder={"Type here..."}
                />
            </View>

            <Text style={[addNotestyle.headText,{marginTop:10}]}>Create Task Category</Text>

            <View>
                <Input
                    value={data.category}
                    onChangeText={(txt) => {
                        setData({ ...data,category:txt })
                        // setDataErr({...dataErr,taskDetailErr:''})
                    
                    }}
                    style={{
                        height: 60,
                        backgroundColor: 'rgba(255,255,255,0.05)',
                        textAlignVertical:'center',
                        borderColor:'rgba(255, 255, 255, 0.09)',
                        color: '#fff',
                        borderWidth:0.5,
                        width:'90%',
                        alignSelf:'center'
                    }}
                    placeholderTextColor={'#cbd5e1'}
                    placeholder={"Type a name for your Task's category..."}
                />
            </View>

                        
            <Text style={[addNotestyle.headText,{color:'rgba(149, 204, 255, 1)',textAlign:'center',}]}>or</Text>

            <View style={{marginTop:5}}>
                <Input
                    value={select}
                    onChangeText={(txt) => {
                        setData({ ...data, selected_Cat: txt })
                        // setDataErr({...dataErr,taskDetailErr:''})
                    
                    }}
                    style={{
                        height: 60,
                        backgroundColor: 'rgba(255,255,255,0.05)',
                        // textAlignVertical:'center',
                        color: '#fff',
                        borderWidth:0.5,
                        width:'90%',
                        alignSelf:'center',
                       borderColor:'rgba(255, 255, 255, 0.09)',
                        
                    }}
                    placeholderTextColor={'#cbd5e1'}
                    placeholder={"Assign to a exisiting category"}
                    editable={false}
                />

                <TouchableOpacity 
                onPress={()=>setarrow(!arrow)}
                style={{position:'absolute',alignSelf:'flex-end',top:40,right:30}}>
<AntDesign name={arrow?'left':'down'} size={16} style={{color:'#fff',}}/>
                </TouchableOpacity>
            </View>
         {arrow?   <View style={styles.list}>
{category.map(item =>(
<TouchableOpacity onPress={()=>{setSelect(item),setarrow(false)}}>
    <Text style={styles.text}>{item}</Text>
    </TouchableOpacity>
))}
            </View>:null}

            <Button
                onPress={() => EventPush()}
                style={{ marginTop: "30%", }}
                title={"Done"}
            />
        </ImageBackground>

    )
}

export default AddTask

const styles = StyleSheet.create({
    list:{
        width:'90%',
        minHeight:60,
        backgroundColor: 'rgba(255,255,255,0.05)',
        alignSelf:'center',
        borderBottomLeftRadius:8,
        borderBottomRightRadius:8,
        borderLeftColor:'rgba(255, 255, 255, 0.09)',
        borderRightColor:'rgba(255, 255, 255, 0.09)',
        borderBottomColor:'rgba(255, 255, 255, 0.09)',
        borderWidth:0.5,
        bottom:14.9
       
    },
    text:{
        fontFamily:colors.REGULAR,
        fontSize:14,
        color:'#fff',
        margin:3,
        padding:5
    }

})