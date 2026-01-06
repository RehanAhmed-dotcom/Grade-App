import { StyleSheet, Text, View ,ImageBackground, Dimensions} from 'react-native'
import React from 'react'
import Card from '../Card'
import Toptext from '../Toptext'
import { LineChart } from "react-native-chart-kit";
import { studeTimerStyle } from '../../Screens/Tabs/More/StudyTime/styles';
import { colors } from '../../Constants/colors';


export default function Graph_StudyTime({navigation,route}) {

    const {timer}=route.params
    console.log('timer',timer)

 

    const calculateTotalStudyTime = (day) => {
      const timeData = timer?.weeklyReport[day];
      if (!timeData) {
        return 0;
      }
    
      const time = timeData.total_timer;
      const [hours, minutes, seconds] = time.split(':');
      return parseInt(hours) * 3600 + parseInt(minutes) * 60 + parseInt(seconds);
    };
    
    const days = Object.keys(timer?.weeklyReport);
    
    const lineChartData = days.map((day) => ({
      day: timer?.weeklyReport[day].day,
      studyTime: calculateTotalStudyTime(day) / 3600, // Study time in hours
    }));

    const formatDecimalHoursToTime = (decimalHours) => {
      const hours = Math.floor(decimalHours);
      const minutes = Math.floor((decimalHours - hours) * 60);
      const seconds = Math.floor(((decimalHours - hours) * 60 - minutes) * 60);
    
      const formattedHours = hours < 10 ? `0${hours}` : hours;
      const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
      const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds;
    
      return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
    };
   


  return (
    <>
        <ImageBackground source={require("../../Assets/moreImg.png")} style={{ flex: 1,}}>
      <Toptext title={"Study Timers"} a={true} navigation={navigation} />
      {/* <Card a={true} style={{bottom:10,marginTop:0}}> */}
      <Card
        radstyle={{
          height: Dimensions.get("screen").height,

        }}
        opacityStyle={{
          alignItems: 'center',
          justifyContent: 'center',
          // opacity:0,
          backgroundColor: 'rgba(255,255,255,0.5)',

        }}
        style={{ }}
      >
    <View style={{marginTop:100}}>
    <LineChart
        data={{
          labels:['','','','','','',''],
          //  lineChartData.map((item) => item.day),
          datasets: [
            // {
            //   data: [20, 45, 28, 80, 99, 43],
            //   color: (opacity = 1) => `rgba(134, 65, 244, ${opacity})`, // optional
            //   strokeWidth: 2 // optional
            // }
            {
              data: lineChartData.map((item) => item.studyTime),
            },
          ],
        }}
        width={410}
        height={400}
        // yAxisSuffix=""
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
        renderDotContent={({ x, y, index }) => (
          <View key={index} style={{ position: 'absolute', top: y - 35, left: x - 20,alignItems:'center' }}>
            <Text style={{ color: '#fff',fontFamily:colors.REGULAR,fontSize:10 }}>{lineChartData[index]?.day}</Text>
            <Text style={{ color: '#fff',fontFamily:colors.BOLD,fontSize:8  }}>{formatDecimalHoursToTime(lineChartData[index]?.studyTime)}</Text>
          </View>
        )}
        bezier
        withHorizontalLabels={false}
        withInnerLines={false}
        withOuterLines={false}
        style={{
          borderRadius: 16,
          right: 12,
        }}
      />
    
    </View>

    <View style={styles.cards}>
        <Text style={styles.txt}>Weekly Activity Compared to Last Week</Text>
        <Text style={styles.txt2}>{timer.percentage +'%'}</Text>
    </View>
        
      </Card>
      
   


    </ImageBackground>
    </>
  )
}

const styles = StyleSheet.create({



    cards:{
        height: 82,
        width:'80%',
        borderRadius: 10,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        backgroundColor: 'rgba(255, 255, 255, 0.09)',
        alignSelf:'center',
        borderWidth:0.9
      },
      txt:{
        fontFamily:colors.REGULAR,
        fontSize:14,
        color:'#fff',
        textAlign:'center',
        marginTop:15
      },
      txt2:{
        fontFamily:colors.BOLD,
        fontSize:25,
        color:'#fff',
        textAlign:'center',
        marginTop:5
      }

})