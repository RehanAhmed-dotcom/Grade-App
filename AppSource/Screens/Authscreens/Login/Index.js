import { ImageBackground, StyleSheet, Text, TouchableOpacity, View,Image,ScrollView } from 'react-native'
import React, { useState } from 'react'
import Input from '../../../Component/Input'
import Button from '../../../Component/Button'
import Card from '../../../Component/Card'
import { loginStyle } from './styles'
import { colors } from '../../../Constants/colors'
import { images } from '../../../Constants/images'
import FieldCard from '../../../Component/FieldCard'
import Icon from 'react-native-vector-icons/Entypo'
import { heightPercentageToDP } from 'react-native-responsive-screen'
import { LoginApi } from '../../../Component/API/Fetch_Api'
import AndroidToast from '../../../Component/AndroidToast'
import { useDispatch } from 'react-redux'
import { setUser } from '../../../Redux_toolkit/User_Slice'
import District_Modal from '../../../Component/District_Modal'


const Index = ({ navigation }) => {

const dispatch=useDispatch()
const [district,setDistrict]=useState(false)
const [check,setChecked]=useState(false)
const [selected_Text,setSelected_Text]=useState('')
console.log('selected_Text',selected_Text)

  const [data, setdata] = useState({
    userName: '',
    password: '',
    eye: true
  })
  const [Err, setErr] = useState({
    userNameErr: '',
    passwordErr: ''
  })

  const _handleLogin = () => {
    if (_validator()) {
      navigation.navigate("Tabs")
    }
  }

  const _validator = () => {
    if (!data.userName && !data.password) {
      setErr({ ...Err, userNameErr: 'txt', passwordErr: 'txt' })
      return false;
    } else if (!data.userName) {
      setErr({ ...Err, userNameErr: 'txt' })
      return false;
    } else if (!data.password) {
      setErr({ ...Err, passwordErr: 'txt' })
      return false;
    }
    return true
  }

  const username = data.userName;
  const password = data.password
  
  const apiUrl = `https://friscoisdhacapi.vercel.app/api/info?username=${username}&password=${password}`;

const FetchLogin = async()=>{
  if(_validator()){
    fetch(apiUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(res => {
      // console.log('response of User Log in',res);
      AndroidToast('User login successful')
dispatch(setUser(res))
  
    })
    .catch(error => {
      console.error('Fetch error:', error);
    });
  }


}


const handleclose=()=>{
  setDistrict(false)
}
const handletext=(txt)=>{
  setSelected_Text(txt)
}




  return (
    <ImageBackground source={images.loginbg} style={loginStyle.img} resizeMode='cover'>
      {district &&<District_Modal close={handleclose} title={handletext}/>}
      <ScrollView >
<ImageBackground source={images.logincart} style={loginStyle.img2} resizeMode='contain'>
<View style={{marginTop:20,paddingBottom:30}}> 
        <View style={{ alignItems: 'center', bottom: "2%" }}>
          <Text style={[loginStyle.text, {
            fontFamily: colors.REGULAR,
            fontSize: 16,
          }]}>Welcome Back!</Text>
          <Text style={[loginStyle.text, { bottom: 8, fontSize: 18 }]}>Log In to your account</Text>
        </View>
        <View>
          <View>
            <Text style={[loginStyle.text, { fontFamily: colors.MEDIUM, paddingVertical: 0, }]}>HAC Username</Text>
            {/* <FieldCard /> */}
            <View >
              <Input
                value={data.userName}
                style={{
                  // borderRadius:5,
                  borderWidth:Err.userNameErr ?.3:0,
                  borderColor: Err.userNameErr ? 'red' : null
                }}
                onChangeText={(txt) => {
                  setdata({ ...data, userName: txt })
                  setErr({ ...Err, userNameErr: '' })
                }}
                placeholder={"Enter Username"}
                placeholderTextColor={colors.placeholderColor}
              />
            </View>

          </View>
          <View>
            <Text style={[loginStyle.text, { fontFamily: colors.MEDIUM, paddingVertical: 0,marginTop:3 }]}>Password</Text>
            {/* <FieldCard /> */}
            <View>
              <Input
                value={data.password}
                secureTextEntry={data.eye}
                style={{
                  borderColor: Err.passwordErr ? 'red' : null,
                  borderWidth:Err.passwordErr ?.3:0
                }}
                onChangeText={(txt) => {
                  setdata({ ...data, password: txt })
                  setErr({ ...Err, passwordErr: '' })
                }}
                placeholder={"Passsword"}
                placeholderTextColor={colors.placeholderColor}
                a={true}
                eyeIconstyle={styles.eye}
                myIcon={<Icon name={data.eye ? 'eye' : 'eye-with-line'} onPress={() => setdata({ ...data, eye: !data.eye })} color={"#fff"} size={18} style={{top:8}} />}
              />
            </View>
          </View>

          <View>
            <Text style={[loginStyle.text, { fontFamily: colors.MEDIUM, paddingVertical: 0,marginTop:3 }]}>Selected District</Text>
            {/* <FieldCard /> */}
            <View style={styles.field}>
            <TouchableOpacity onPress={()=>setDistrict(true)}>
           <Text style={styles.txt}>{selected_Text?selected_Text:'District'}</Text>
            </TouchableOpacity>
            </View>
          </View>

<View style={{flexDirection:'row',alignItems:'center',margin:14,top:9}}>
{check ? (
                  <TouchableOpacity onPress={() => setChecked(!check)}>
                    <Image
                      style={{width: 20, height: 20}}
                      source={images.check}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity onPress={() => setChecked(!check)}>
                    <Image
                      style={{width: 20, height: 20}}
                      source={images.uncheck}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                )}
<Text style={{ fontFamily: colors.REGULAR,    fontSize: 14,paddingLeft:10,
        color: 'white'}}>Stay logged in for the future</Text>
</View>


        </View>
        <View style={{height:'4%'}}></View>
        <Button title={"Login"}
          style={{ top: 15 }}
          onPress={() => FetchLogin()} 
          loginB={'0'}/>

      </View>
</ImageBackground>
</ScrollView>
  
    </ImageBackground>

  )
}


const styles = StyleSheet.create({
  eye: {
    alignSelf: 'flex-end',
    alignItems: 'center',
    top: heightPercentageToDP(3.5),
    justifyContent: 'flex-end',
    flexDirection: 'row',
    // backgroundColor: 'red', 
    width: heightPercentageToDP(41)
  },
  field: {
    height: 55,
    paddingLeft: 10,
    backgroundColor:'rgba(255,255,255,0.05)',
    // borderWidth: .3,
    // borderColor: 'red',
    borderRadius:6,
    justifyContent:'center',
    width:330,
    alignSelf:'center',
    marginTop:10
},
txt:{
  fontFamily:colors.REGULAR,
  fontSize:14,
  color:'#fff',
}
})

export default Index

