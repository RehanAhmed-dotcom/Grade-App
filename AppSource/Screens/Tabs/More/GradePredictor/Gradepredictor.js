import { StyleSheet, Text, View, FlatList, Dimensions, ImageBackground, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { graderstyle } from '../../Grades/styles'
import Toptext from '../../../../Component/Toptext'

import { colors } from '../../../../Constants/colors'
import GradPredictorComp from '../../../../Component/MoreTab/GradPredictorComp'
import Assignmentcards from '../../../../Component/Assignmentcards'
import { gradeData } from '../../../../Component/gradeData'
import GradesCard from '../../../../Component/GradesCard'
import Card from '../../../../Component/Card'
import MajorGrades from '../../../../Component/MoreTab/MajorGrades'
import { Gradpredictorstyle } from '../../More/GradePredictor/styles'
import { mobileData } from '../../../../Component/mobileData'
import { images } from '../../../../Constants/images'
const MobileAppScreen = ({ navigation }) => {
  const [progeress, setprogress] = useState(40)
  return (
    <ImageBackground source={images.appBg} style={{ flex: 1 }}>
      <Toptext title={"Predictor"} 
        pre={true}
      a={true} navigation={navigation} />
      <Card
        // state={state}
        radstyle={{
          height: Dimensions.get("screen").height,

        }}
        opacityStyle={{
          alignItems: 'center',
          justifyContent: 'center',
          // opacity:0,
          backgroundColor: 'rgba(255,255,255,0.5)',

        }}
      >
        <ScrollView
          style={{
            width: "100%",
            // backgroundColor:'red',
            height: Dimensions.get("screen").height
          }}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 140 }}
        >
          <View style={{ height: 180, flexDirection: 'row' }}>
            <View style={{
              height: 180, width: '50%',
              // backgroundColor:'green',
              paddingLeft: 6,
              paddingTop: 18,
              justifyContent: 'center',
            }}>
              <GradPredictorComp
                gradPre={true}

              />
            </View>
            <View style={{
              height: 180,
              justifyContent: 'center',
              width: '50%',
              // backgroundColor:'green',
              paddingLeft: 28,
              marginTop: 10
            }}>
              <MajorGrades
                predictor={true}
              />
            </View>
            {/*  */}
          </View>

          <View style={Gradpredictorstyle.main3}>
            <Text style={[Gradpredictorstyle.text, {
              fontFamily: colors.BOLD,
              paddingHorizontal: 12,
              paddingVertical: 6,
              fontSize: 16,

            }]}>Majors</Text>
            {/* <View style={{ height: 5 }} /> */}
            <View style={{ width: Dimensions.get("screen").width, paddingHorizontal: 12, bottom: 6 }}>
              <FlatList
                data={mobileData}
                renderItem={({ item, index }) => {
                  return (
                    // <GradesCard item={item}
                    //   idx={index}
                    //   gradePredictor={true} navigation={navigation} />
                    // <GradesCard
                    //     graded={true}
                    //     idx={index}
                    //     mobile={true}
                    //     item={item}
                    //     gradePredictor={true} />
                    <></>
                  )
                }}
              />

            </View>
            <Text style={[Gradpredictorstyle.text, {
              fontFamily: colors.BOLD,
              paddingHorizontal: 12,
              marginVertical: 10,
              top: 6,
              fontSize: 16
            }]}>Minors</Text>
            {/* <View style={{ height: 5 }} /> */}
            <View style={{ width: Dimensions.get("screen").width, paddingHorizontal: 12 }}>
              <FlatList
                data={mobileData}
                renderItem={({ item, index }) => {
                  return (
                    // <GradesCard item={item}
                    //   idx={index}
                    //   gradePredictorMinor={true}
                    //   gradePredictor={true}
                    //   mobile={true}
                    //   navigation={navigation} />\
                    <></>
                  )
                }}
              />

            </View>


          </View>

        </ScrollView>
      </Card>

    </ImageBackground>
  )
}

export default MobileAppScreen

const styles = StyleSheet.create({
  progress: {
    margin: 10,
  },
})