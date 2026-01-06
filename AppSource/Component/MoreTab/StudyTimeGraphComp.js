// import { StyleSheet, Text, View,Image } from 'react-native'
// import React from 'react'
// import { images } from '../../Constants/images'
// import { LineChart, Grid } from 'react-native-svg-charts'

// const StudyTimeGraphComp = () => {

//   const data = [50, 10, 40, 95, -4, -24]

//   return (
//     <View>
//   <LineChart
//                 style={{ height:100 }}
//                 data={data}
//                 svg={{ stroke: 'red' }}
//                 contentInset={{ top: 20, bottom: 20 }}
//             >
//                 <Grid />
//             </LineChart>
//     </View>
//   )
// }

// export default StudyTimeGraphComp

// const styles = StyleSheet.create({})

import React from 'react';

import { View, StyleSheet, Text, Alert, Dimensions } from 'react-native';

import { LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

export default function StudyTimeGraphComp() {

  const studyTimes = {
    Monday: ['00:12:00', '00:03:00', '00:01:00'],
    Tuesday: ['00:07:00', '00:04:00', '00:02:00'],
    Wednesday: ['00:20:00', '00:06:00', '00:02:00'],
  };

  // Function to calculate the total study time for a day
  const calculateTotalStudyTime = (day) => {
    const dayTimes = studyTimes[day];
    const totalSeconds = dayTimes.reduce((total, time) => {
      const [hours, minutes, seconds] = time.split(':');
      return total + parseInt(hours) * 3600 + parseInt (minutes) * 60 + parseInt(seconds);
    }, 0);
    return totalSeconds;
  };

  // Calculate the weekly total study time in seconds
  const days = Object.keys(studyTimes);
  const weeklyTotalInSeconds = days.reduce((total, day) => {
    return total + calculateTotalStudyTime(day);
  }, 0);

  // Prepare data for the line chart
  const lineChartData = days.map((day) => ({
    day,
    studyTime: calculateTotalStudyTime(day) / 3600, // Study time in hours
  }));

  return (

    <View style={styleSheet.MainContainer}>

<View>
      <LineChart
        data={{
          // labels: lineChartData.map((item) => item.day),
          datasets: [
            {
              data: lineChartData.map((item) => item.studyTime),
            },
          ],
        }}
        width={350}
          height={80}
        // yAxisSuffix="h"
        chartConfig={{

          propsForDots: {
              r: "0",
              strokeWidth: "2",
              stroke: "red"
          },
          propsForBackgroundLines: {
              strokeWidth: 0
          },
          backgroundGradientFrom:0,
          backgroundGradientFromOpacity: 0,
          backgroundGradientTo:0,
          backgroundGradientToOpacity: 0,
          color: (opacity = 255) => 'rgba(79, 119, 228, 1)',
          strokeWidth: 1, // optional, default 3
          barPercentage: 0.5,
          useShadowColorFromDataset: false
        
        }}
        bezier
        withHorizontalLabels={false}
          withInnerLines={false}
          withOuterLines={false} 
        style={{
          borderRadius: 16,
          width:215
          
        }}
      />
    </View>


    </View>
  );
}

const styleSheet = StyleSheet.create({

  MainContainer: {
    flex: 1,
    // paddingLeft:20,
    // alignItems: 'center',
    // justifyContent: 'center'
    right:70,
    bottom:13
  }

});