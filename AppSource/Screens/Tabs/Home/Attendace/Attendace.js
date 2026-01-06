import { Dimensions, ImageBackground, StyleSheet, Text, ScrollView,TouchableOpacity,Image,View } from 'react-native'
import React from 'react'
import ScollCalendar from '../../../../Component/ScollCalendar'
import Card from '../../../../Component/Card'
import Toptext from '../../../../Component/Toptext'
import WeightedCard from '../../../../Component/WeigtedCard'
import { colors } from '../../../../Constants/colors'

const Attendace = ({ navigation }) => {
  return (
    <ImageBackground source={require("../../../../Assets/moreImg.png")} style={{ flex: 1 }}>
      <Toptext title={"Attendance"} a={true} navigation={navigation} />
      <ScollCalendar />
      <Card>

  
        <ScrollView style={{
          height: Dimensions.get("screen").height,
          width: Dimensions.get("screen").width,
          flexGrow: 0.5,
        }}
          contentContainerStyle={{
            padding: 12,
            flexGrow: 0.5,
            paddingBottom: 90,
          }}
        >
          {["1", "2", "3", "4"].map((item, index) => {
            return (
              <WeightedCard
                newshedule={true}
                weigted={true}
                attendace={true}
                index={index}
                navigation={navigation} />
            )
          })}
        </ScrollView> 

      </Card>
    </ImageBackground>
  )
}

export default Attendace

const styles = StyleSheet.create({})