import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Gradpredictorstyle } from '../../Screens/Tabs/More/GradePredictor/styles'

const MajorGrades = ({predictor}) => {
  return (
    <View>
      <View style={Gradpredictorstyle.gradesView}>
        <View style={styles.myCard} />
        <View style={[Gradpredictorstyle.majorView, { position: 'absolute', top: 4, left: 5 }]}>
          <View style={{ paddingLeft: 15,paddingTop:12  }}>
            <Text style={[Gradpredictorstyle.text, { fontSize:predictor ? 10: 12 }]}>{predictor ? "s weight" : "s"}</Text>
            <Text style={[Gradpredictorstyle.valueText,{fontSize:26}]}>{predictor ? "60.0":"96.81"}</Text>
          </View>

        </View>


      </View>
      <View style={Gradpredictorstyle.gradesView}>
        <View style={styles.myCard} />
        <View style={[Gradpredictorstyle.majorView, { position: 'absolute', top: 4, left: 5 }]}>
          <View style={{ paddingLeft: 15,paddingTop:12 }}>
          <Text style={[Gradpredictorstyle.text, { fontSize:predictor ? 10: 12 }]}>{predictor ? "s weight" : "s"}</Text>
            <Text style={[Gradpredictorstyle.valueText,{fontSize:26}]}>{predictor ? "40.0":"96.81"}</Text>
          </View>

        </View>


      </View>
    </View>

    //     <View style={Gradpredictorstyle.gradesView}>
    //     <View style={Gradpredictorstyle.majorView}>
    //         <Text style={Gradpredictorstyle.text}>s</Text>
    //         <Text style={Gradpredictorstyle.valueText}>94.29</Text>
    //     </View>
    //     <View style={[Gradpredictorstyle.majorView,{marginTop:10}]}>
    //         <Text style={Gradpredictorstyle.text}>s</Text>
    //         <Text style={Gradpredictorstyle.valueText}>94.29</Text>
    //     </View>
    // </View>
  )
}

export default MajorGrades

const styles = StyleSheet.create({
  myCard: {
    height: 80,
    width: 130,
    borderRadius: 10,
    opacity: 0.05,
    backgroundColor: '#fff'
  }
})