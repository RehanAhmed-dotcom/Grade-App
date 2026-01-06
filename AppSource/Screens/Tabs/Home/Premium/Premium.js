import { Image, ImageBackground, ImageBackgroundBase, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Toptext from '../../../../Component/Toptext'
import { images } from '../../../../Constants/images'
import { colors } from '../../../../Constants/colors'
import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen'
import Button from '../../../../Component/Button'

const Premium = ({ navigation }) => {
  return (
    <ImageBackground source={images.premium} style={{ flex: 1 }}>
      <Toptext
        title={"Premium"}
        a={true}
        navigation={navigation}

      />
      <View style={{ margin: 10, paddingHorizontal: 6 }}>
        <View>
          <View style={{flexDirection:'row',alignItems:'center'}}>
          <Text style={{ color: "#D98F71", fontFamily: colors.BOLD, fontSize: 30 }}>Break free of boundaries</Text>
          <Image source={images.diamond} style={{ height: 60, width: 60,top:heightPercentageToDP(2),right:heightPercentageToDP(1) }} />
          </View>
          <View style={{height:10}}/>
          <View style={styles.textsView}>
            <Image source={images.c} style={{ height: 17, width: 17,top:heightPercentageToDP(0.3) }} />
            <View style={styles.dataView}>
              <Text style={{ color: colors.white,  fontFamily: colors.MEDIUM, fontSize: 16 }}>Grade Predictor</Text>
              <Text style={styles.txt}>Lorem Ipsum is simply dummy text of the printing and typesetting industry</Text>
            </View>


          </View>
          <View style={styles.textsView}>
            <Image source={images.b} style={{ height: 22, width: 22 }} />
            <View style={styles.dataView}>
              <Text style={{ color: colors.white, fontFamily: colors.MEDIUM, fontSize: 16 }}>Notes</Text>
              <Text style={styles.txt}>Lorem Ipsum is simply dummy text of the printing and typesetting industry</Text>
            </View>

          </View>

          <View style={styles.textsView}>
            <Image source={images.a} style={{ height: 22, width: 22,bottom:heightPercentageToDP(0.1) }} />
            <View style={styles.dataView}>
              <Text style={{ color: colors.white,  fontFamily: colors.MEDIUM, fontSize: 16 }}>Reminders</Text>
              <Text style={styles.txt}>Lorem Ipsum is simply dummy text of the printing and typesetting industry</Text>
            </View>

          </View>
          <View style={{ marginTop: 40 }}>
            <Button
              buttontext={{ fontSize: 16 }}
              title={"Start a 1-week free trial"}
            />
            <Text style={[styles.txt, { textAlign: 'center', color: '#fff', fontFamily: colors.BOLD }]}>$7.99 a year after trial</Text>
            <Text style={[styles.txt, {
              textAlign: 'center',
              fontFamily: colors.MEDIUM, borderBottomWidth: .5,
              marginTop: 20,

              borderBottomColor: 'rgba(255,255,255,0.5)', width: '45%', 
              alignSelf: 'center',
              paddingVertical: 5
            }]}>Subscription details</Text>
            <Text style={[styles.txt, { textAlign: 'center', color: "#94A3b8", fontSize: 12 }]}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy.</Text>

          </View>
        </View>
      </View>
    </ImageBackground>
  )
}

export default Premium

const styles = StyleSheet.create({
  textsView: { 
    flexDirection: 'row', 
    marginTop: 30 },
  dataView: { paddingLeft: 12 },
  txt: {
    color: "#cbd5e1",
    fontFamily: colors.REGULAR,
    marginTop: 6,
    fontSize: 14, 
    width: widthPercentageToDP(82)
  }
})