import { ImageBackground, StyleSheet, Text, Dimensions, View } from 'react-native'
import React from 'react'
import MoreCardcomp from '../../../../Component/MoreCardcomp'
import Toptext from '../../../../Component/Toptext'
import Settingcomp from '../../../../Component/SettingComp'

const Index = ({ navigation }) => {
  return (
    <ImageBackground source={require("../../../../Assets/moreImg.png")} style={{ flex: 1 }}>
      <Toptext title={"Settings"} a={true} navigation={navigation}/>
      {/* <View style={appSheet.container}> */}

      <View style={{
        width: Dimensions.get("screen").width,
        marginTop: 20
      }}>
        {["1", "2", "3", "4"].map((item, index) => {
          return (
            <Settingcomp index={index} navigation={navigation} />
          )
        })}
        {/* </View> */}

      </View>




    </ImageBackground>
  )
}

export default Index

const styles = StyleSheet.create({})