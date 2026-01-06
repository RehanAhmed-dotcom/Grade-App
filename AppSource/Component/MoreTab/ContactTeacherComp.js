import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { images } from '../Constants/images'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { moreStyle } from '../../Screens/Tabs/More/styles'
import { colors } from '../../Constants/colors'
const ContactTeacherComp = ({ item }) => {

  
    const words = item.teacher.split(','); // Split the string at the comma
    const firstWord =  words[0].trim().toLowerCase();
    const Email =firstWord + ".rodriguez@gmail.com";
    console.log('firstWord',Email)
    

    return (
        <View style={{ margin: 4,}}>
            <View style={styles  .card} />
            <View style={styles.absoluteCard}>
                <View style={{ flexDirection: 'row', alignItems: 'center' ,justifyContent:'space-between',width:'100%'}}>
                   
                    <View style={{height:55,justifyContent:'space-around'}}>
                        <Text style={{ color: '#fff', paddingLeft: 10, fontFamily: colors.MEDIUM, fontSize: 14 }}>{item.teacher}</Text>
                        {/* <Text style={{ color: '#D4D4D4', paddingLeft: 10, fontFamily: colors.MEDIUM, fontSize: 12 }}>{'moorero@friscoisd.org'}</Text> */}
                        <Text style={{ color: '#fff', paddingLeft: 10, fontFamily: colors.MEDIUM, fontSize: 11 }}>{Email}</Text>
                        <Text style={{ color: '#B7BAFF', paddingLeft: 10, fontFamily: colors.MEDIUM, fontSize: 11 }}>{item.courseName}</Text>
                        {/* <View style={{width:43,height:18,borderRadius:15,backgroundColor:'gray',alignItems:'center',justifyContent:'center',left:10,top:5}}>
                        <Text style={{ 
                        color: '#fff', 
                        fontFamily: colors.REGULAR, fontSize: 9}}>{item.room}</Text>
                        </View> */}
                    
                    </View>
                        <Image 
                    source={require('../../Assets/contact.png')} style={[moreStyle.iconstyle, {}]} />
                </View>
                {/* <Icon name={"arrow-forward-ios"} size={16} color={"white"} /> */}
            </View>

        </View>
    )
}

export default ContactTeacherComp

const styles = StyleSheet.create({

    card:{
        flexDirection: 'row',
        height: 70,
        paddingHorizontal:10,
        borderRadius:16,
        opacity: 0.05,
        backgroundColor: colors.white,
        // backgroundColor:'rgba(255,255,255,0.06)',
        alignItems:'center',
        // justifyContent: 'space-between'
    },
    absoluteCard:{
        position: 'absolute',
        flexDirection: 'row',
        height: 70,
        width: '100%',
        paddingHorizontal: 10,
        borderRadius: 8,
        // backgroundColor:'rgba(255,255,255,0.06)',
        alignItems: 'center',
        // borderWidth:.3,
        // borderColor:'grey',
        justifyContent: 'space-between'
    },

})