import { Image, ImageBackground, ImageBackgroundBase, StyleSheet, Text, TouchableOpacity, View ,Alert} from 'react-native'
import React from 'react'
import { images } from '../../../../../Constants/images'
import Toptext from '../../../../../Component/Toptext'
import { colors } from '../../../../../Constants/colors'
import { reportStyle } from '../../../Notes/ReportCard/styles'
import { edistyle } from './styles'
import Button from '../../../../../Component/Button'
import { heightPercentageToDP } from 'react-native-responsive-screen'
import { useDispatch, useSelector } from 'react-redux'
import { logoutUser } from '../../../../../Redux_toolkit/User_Slice'

const Editprofile = ({ navigation }) => {
    const user =useSelector(state =>state.user.user)
    const userData = useSelector(state => state.data.data);
    // console.log('redux userdata',userData)


    const dispatch=useDispatch()

    const Logout = () => {
      Alert.alert('Are you soure you want to log out?', '', [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        {text: 'OK', onPress: () => dispatch(logoutUser())},
      ]);
    };

    return (
        <ImageBackground source={images.more} style={{ flex: 1 }}>
            <Toptext
                title={"Accounts"}
                navigation={navigation}
                a={true}
            />
            <View>
                <View style={{ justifyContent: 'center', alignItems: 'center' ,}}>
                    <Image source={userData?.Img_icon.image?{uri:userData?.Img_icon.image}:userData?.Img_icon.avatar?userData?.Img_icon.avatar:images.User}style={{ height: 100, width: 100,borderRadius:50 }} />
                    <TouchableOpacity 
                    onPress={()=>navigation.navigate('ChangeAvatar')}
                    style={{ position: 'absolute', bottom: 0, top:10, left: "57%" ,}}>
                        <Image source={images.pencil} style={{ height: 30, width: 30 }} />
                    </TouchableOpacity>
                    <Text style={{ color: '#fff', marginTop: 15, fontFamily: colors.MEDIUM, fontSize: 18 }}>{user.name}</Text>
                </View>
                <View style={{ margin: 6, marginHorizontal: 14,marginTop:"10%" }}>
                  
                    <View style={edistyle.abView}>
                        <View style={{paddingHorizontal:18}}>
                            <Text style={[reportStyle.headerText2,{marginTop:6,top:5,fontSize:16}]}>General</Text>
                            <View style={[edistyle.nameView,{marginTop:10}]}>
                                <Text style={reportStyle.headerText2}>Full Name</Text>
                                <Text style={reportStyle.headerText2}>{user.name}</Text>
                            </View>

                            <View style={[edistyle.nameView,{marginTop:6}]}>
                                <Text style={reportStyle.headerText2}>User Name</Text>
                                <Text style={reportStyle.headerText2}>{user.name}</Text>
                            </View>
                            <View style={[edistyle.nameView,{borderBottomWidth:0,marginTop:6}]}>
                                <Text style={reportStyle.headerText2}>Password</Text>
                                <Text style={reportStyle.headerText2}>*********</Text>
                            </View>

                        </View>


                    </View>
                    

                </View>
                <View style={{ margin: 6, marginHorizontal: 14,marginTop:"3%" }}>
                   
                    <View style={[edistyle.abView,{height:130}]}>
                        <View style={{paddingHorizontal:15}}>
                            <Text style={[reportStyle.headerText2,{marginTop:6,top:5}]}>HAC District info</Text>
                            <View style={[edistyle.nameView,{marginTop:10}]}>
                                <Text style={reportStyle.headerText2}>District name</Text>
                                <Text style={reportStyle.headerText2}>Frisco ISD</Text>
                            </View>

                            <View style={[edistyle.nameView,{borderBottomWidth:0,marginTop:0}]}>
                                <Text style={reportStyle.headerText2}>Domain</Text>
                                <Text style={reportStyle.headerText2}>hac.friscoid.org</Text>
                            </View>

                        </View>


                    </View>
                    <Button title={"sign out"} style={{backgroundColor:'#ef4444',marginTop:heightPercentageToDP(5)}}
                    onPress={()=>Logout()}
                    />

                </View>

            </View>
        </ImageBackground>
    )
}

export default Editprofile

const styles = StyleSheet.create({})