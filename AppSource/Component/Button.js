import { StyleSheet, Text, View,TouchableOpacity } from 'react-native'
import React from 'react'
import { colors } from '../Constants/colors'

const Button = ({title,onPress,style,buttontext}) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.button,{...style}]}>
      <Text style={[styles.titlestyle,{...buttontext}]}>{title}</Text>
    </TouchableOpacity>
  )
}

export default Button

const styles = StyleSheet.create({
    button:{
        height:50,
        alignItems:'center',
        margin:6,
        borderRadius:10,
        width:'95%',
        alignSelf:'center',
  
        justifyContent:'center',
        backgroundColor:colors.buttoncolo
    },
    titlestyle:{
      color:colors.white,
      fontSize:18,
      fontFamily:colors.MEDIUM
    }
})