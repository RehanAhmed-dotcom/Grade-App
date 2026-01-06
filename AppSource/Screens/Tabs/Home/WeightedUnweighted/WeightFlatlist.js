import { StyleSheet, Text, View,ScrollView } from 'react-native'
import React from 'react'
import { graderstyle } from '../../Grades/styles';
import { colors } from '../../../../Constants/colors';

export default function WeightFlatlist({navigation,item}) {
    const splitText = item?.name?.split(/(- \d+)/);
    splitText?.reverse()
    console.log('item:::::::',splitText)
  return (
    <View style={styles.card}>
             <View style={{left:10}}>
         <View style={{flexDirection:'row',}}>
           <Text style={[graderstyle.text,{right:10,padding:5,fontSize:14,}]}>{splitText[0]}</Text>
         </View>     
          <Text style={[graderstyle.text,{fontSize:12, fontFamily:colors.REGULAR,left:12}]}>{splitText[2] + splitText[1]}</Text>
   
     </View>
     <Text style={styles.csrdtext1}>{item.grade}</Text>
    </View>
  )
}

const styles = StyleSheet.create({

    card:{
        flexDirection: 'row',
        height: 70,
        width:340,
        borderRadius:16,
        backgroundColor:'rgba(255, 255, 255, 0.09)',
        alignItems:'center',
        borderWidth: .6,
        borderColor: 'rgba(255,255,255,0.1)',
        justifyContent:'space-between',
        margin:5
    },
    csrdtext1:{
      fontFamily:colors.BOLD,
      fontSize:12,
      color:'white',
      right:15
  },

})