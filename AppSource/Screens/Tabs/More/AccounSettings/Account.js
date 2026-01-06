import { Image, ImageBackground, StyleSheet, Text, View ,Modal} from 'react-native'
import React,{useState} from 'react'
import { images } from '../../../../Constants/images'
import Toptext from '../../../../Component/Toptext'
import Button from '../../../../Component/Button'
import { colors } from '../../../../Constants/colors'
import { reportStyle } from '../../Notes/ReportCard/styles'
import { useDispatch, useSelector } from 'react-redux'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { logoutUser } from '../../../../Redux_toolkit/User_Slice'

const Account = ({ navigation }) => {

const user =useSelector(state =>state.user.user)
const userData = useSelector(state => state.data.data);
// console.log('object',userData)

const [modalVisible, setModalVisible] = useState(true);





  return (
    <ImageBackground source={images.more} style={{ flex: 1 }}>
      <Toptext
        a={true}
        title="Accounts"
        navigation={navigation}
      />
      <View style={{ margin: 6, marginHorizontal: 14 }}>
        {/* <View style={{
          height: 170,

          borderRadius: 10,
          backgroundColor: '#fff', opacity: .2
        }} /> */}
        <View style={{
          height: 150,
          width: '100%',
          justifyContent: "space-around",
          paddingLeft: 5,
          // borderWidth: .5,
          backgroundColor: 'rgba(255,255,255,0.08)',
          borderColor: 'grey',
          borderRadius: 8,

          // position: 'absolute',
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ paddingLeft: 6 }}>
              <Image source={userData?.Img_icon.image?{uri:userData?.Img_icon.image}:userData?.Img_icon.avatar?userData?.Img_icon.avatar:images.User}
              style={{ height: 60, width: 60,borderRadius:100 }} />
            </View>
            <View>
              <View style={{height:50,
              paddingLeft:10,
                justifyContent:'space-around',
                // backgroundColor:'blue'
                }}>
              <Text style={[reportStyle.headerText2, { marginTop: 0,}]}>{user.name}</Text>
              <Text style={[reportStyle.headerText, { marginTop: 0,paddingVertical:2 }]}>{user.id}</Text>
              </View>
           
            </View>

          </View>
          <View style={{
            flexDirection: 'row',
            marginTop: 14,
            alignItems: 'center', justifyContent: 'center'
          }}>
            <Button
              title={"Switch to student"}
              // onPress={() => navigation.navigate("MockAsignment")}
              buttontext={{
                fontSize: 14,
                fontFamily:colors.MEDIUM
              }}
              style={{ width: '45%', 
              
              height: 35 }}
            />
            <Button
              title={"Edit Profile"}
              onPress={() => navigation.navigate("Editprofile")}
              buttontext={{
                fontSize: 14,
                fontFamily:colors.MEDIUM
              }}
              style={{ width: '45%',
               height: 35, 
               backgroundColor: "rgba(255,255,255,0.05)" }}
            />
          </View>

        </View>
        <Button
          title={"Add another account"}
          buttontext={{
            fontSize: 16,
            fontFamily:colors.MEDIUM
          }}
          style={{ height: 43, backgroundColor: "rgba(255,255,255,0.06)", marginTop: 10 }}
        />
      </View>
 
    </ImageBackground>
  )
}

export default Account

const styles = StyleSheet.create({})