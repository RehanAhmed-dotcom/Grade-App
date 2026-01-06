
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { homestyle } from '../Screens/Tabs/Home/styles'
import { images } from '../Constants/images'
import Header from './Header'
import { colors } from '../Constants/colors'
import { heightPercentageToDP } from 'react-native-responsive-screen'

const AtendeeCard = ({ item, a, index }) => {
  return (
    <View style={{ right:3 }}>
      <View style={[homestyle.card, { 
        width:index == 1 ? heightPercentageToDP(40) : 155, borderWidth: 1, borderColor: 'white' }]} />
      <View style={{
        position: 'absolute',
        width:index == 1 ? 160 : 155,
        top: 16,
        left: 12,
      }}>
        <Text style={[homestyle.nametext,{left:10}]}>{item.title2}</Text>
        <View style={[homestyle.cardData,{bottom:2}]}>
          <Text style={[homestyle.nametext, { fontSize: 25, fontFamily: colors.BOLD }]}>{item.gpa2}</Text>
          <Header icon1={images.icon1} cardstyle={styles.card} style={{
            height: 45,
            resizeMode: 'contain',
            left:8,

            width: 45
          }} />
        </View>
      </View>
    </View>

  )
}

export default AtendeeCard

const styles = StyleSheet.create({
  card: {
    borderRadius: 5,
    borderWidth: 0,
    bottom: 10,
    // backgroundColor: colors.buttoncolo
  }
})