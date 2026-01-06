import { ImageBackground, StyleSheet, Text,Modal, Dimensions, View, ScrollView,TouchableOpacity } from 'react-native'
import React, { useState, useRef,useEffect } from 'react'
import MoreCardcomp from '../../../Component/MoreCardcomp'
import { graderstyle } from '../Grades/styles'
import Toptext from '../../../Component/Toptext'
import Card from '../../../Component/Card'
import { appSheet } from '../../../Constants/stylesheet'
import { images } from '../../../Constants/images'
import { heightPercentageToDP } from 'react-native-responsive-screen'
import { colors } from '../../../Constants/colors'
import WeightedCard from '../../../Component/WeigtedCard'
import RBSheet from "react-native-raw-bottom-sheet";
import AntDesign from 'react-native-vector-icons/AntDesign'
import Loading_Indicator from '../../../Component/Loding_Indicator'

const Index = ({ navigation }) => {

  const [All_Data, setAll_Data] = useState([])
  // console.log('All_Data All_Data v',All_Data)


  const refRBSheet = useRef();

  // const [modalVisible, setModalVisible] = useState(true);
  const handleModal = (a) => {
    // console.log("==------", a)
    if (a == "modal") {
      refRBSheet.current.open()
      // refRBSheet.current.open();
    }else if(a == "close"){
      refRBSheet.current.close()
      navigation.navigate("Gradpredictor")
      // setTimeout(() => {
      //   navigation.navigate("Gradpredictor")
      // }, 500);
      
    }

  }
  useEffect(() => {
    _showData()
  }, [])
  

  const _showData = async(a) =>{
    const username ='218387';
    const id = 'Orbit2005!'
    const quater=1
    const apiUrl = `https://friscoisdhacapi.vercel.app/api/pastclasses?username=${username}&password=${id}&quarter=${quater}`;
  
    try {
      const response = await fetch(apiUrl);
      const data = await response.json();
      setAll_Data(data.pastClasses)
      if(data.length > 0){
      }

    } catch (error) {
      console.error('Fetch error:', error);

    }
  }

  return (
    <ImageBackground source={require("../../../Assets/moreImg.png")} style={{ flex: 1 }}>

      <View>

        <Toptext title={"More"} />

        <View style={{
          width: Dimensions.get("screen").width,
          height: Dimensions.get("screen").height,
          marginTop: 20
        }}>

          <ScrollView
            style={{ flexGrow: 1 }}
            contentContainerStyle={{ flexGrow: 1, paddingBottom: heightPercentageToDP(25) }}>
            <View style={{ flexGrow: 1 }}>
              {["1", "2", "3", "4", "5", "6", "7","8",'9'].map((item, index) => {
                return (
                  <MoreCardcomp
                    onPress={(a) => handleModal(a)}
                    index={index} 
                    navigation={navigation} 
                    alldata={All_Data}/>

                )
              })}
            </View>
          </ScrollView>






        </View>
      </View>
   








    </ImageBackground>
  )
}

export default Index

const styles = StyleSheet.create({})