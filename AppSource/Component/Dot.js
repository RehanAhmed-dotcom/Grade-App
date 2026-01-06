import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Dot = () => {
  return (
    <View style={styles.dot}>
     
    </View>
  )
}

export default Dot

const styles = StyleSheet.create({
    dot:{
        height:30,
        width:100,
        top:4,
        backgroundColor:'#fff',
        borderRadius:15,
        alignSelf:'center',

    
    }
})