import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { homestyle } from '../Screens/Tabs/Home/styles'
import { images } from '../Constants/images'
import Header from './Header'
import { colors } from '../Constants/colors'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const CardList = ({ item, a, sTime,navigation }) => {
  return (
    <TouchableOpacity onPress={()=>navigation.navigate("Weighted")}>

      <View style={[homestyle.card, { width: hp(24) }]} />
      <View style={{
        position: 'absolute',
        width: hp(24),
        top: 16, left: 12
      }}>
        <Text style={[homestyle.nametext,{left:10}]}>{item.title}</Text>
        <View style={[homestyle.cardData, { width: wp(40), }]}>
          <Text style={[homestyle.nametext, { color: '#fff', fontSize: 24, fontFamily: colors.BOLD }]}>{item.gpa}</Text>
          {!sTime ? 
          <View style={{left:10}}>

          <Header icon3={images.Arrow} style={homestyle.iconstyle} 
          cardiconstyle={{top:3,left:2}}
          />
          </View>
          : null}
        </View>
      </View>

    </TouchableOpacity>

  )
}

export default CardList

const styles = StyleSheet.create({})