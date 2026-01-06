import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ProgressCircle } from 'react-native-svg-charts'
import { colors } from '../../Constants/colors'
import { gradeData } from '../gradeData'
import { Gradpredictorstyle } from '../../Screens/Tabs/More/GradePredictor/styles'
import MajorGrades from './MajorGrades'
import { Svg, Circle, Text as SVGText } from 'react-native-svg'

const GradPredictorComp = ({ gradePredictor, idx, gradPre, mobile, non, graded, Planner, gradePredictorMinor ,item}) => {
console.log('item of circle progress',item)
const size = 55; // Change the size as needed
const strokeWidth = 5; // Change the stroke width as needed
const text = (item.grade); // Change the text as needed
const radius = (size - strokeWidth) / 2;
const circum = radius * 2 * Math.PI;
const svgProgress = item.grade; 

const getCircleColor = (grade) => {
    if (grade >= 90) {
      return '#4ADE80';
    } else if (grade >= 80) {
      return '#38BDF8';
    } else if (grade >= 70) {
      return '#FBBF24';
    } else {
      return '#EF4444';
    }
  };
  const getCircleColor2 = (grade2) => {
    if (grade2 >= 90) {
      return 'rgba(134, 239, 172, 0.1)';
    } else if (grade2 >= 80) {
      return 'rgba(134, 239, 172, 0.1)';
    } else if (grade2 >= 70) {
      return 'rgba(249, 115, 22, 0.1)';
    } else {
      return 'rgba(134, 239, 172, 0.1)';
    }
  };
  

// Calculate the percentage of the circle to be filled
// const percentage = (item.grade / 100) * 100;

    return (
        <View style={Gradpredictorstyle.main}>
            {gradPre ?

                <View style={[Gradpredictorstyle.main2,{backgroundColor:'green'}]}>

                    <ProgressCircle
               
                        style={Gradpredictorstyle.circlestyle}
                        progress={item?.grade/100}
                        progressColor={"#4ADE80"}
                        startAngle={-Math.PI * .9}
                        endAngle={Math.PI * 3}
                        strokeWidth={gradePredictor ? 5: 15}
                        cornerRadius={10}
                    />


                    <View style={[Gradpredictorstyle.valuesView,{top:gradPre ? "21%":"25%"}]}>
                        <Text style={[Gradpredictorstyle.text, {
                            top: gradePredictor ? 7 : mobile ? 12 :  0,
                            
                            fontFamily: colors.BLACKFAMILY,
                            fontSize: gradePredictor ? 8 : mobile ? 32 :gradPre ? 24 :  14
                        }]}>{item.grade =='' ? "NA" : "94.29"}</Text>
                        {!mobile && !gradePredictor ?
                            <View style={{ alignItems: 'center' }}>
                                <Text style={{ color: '#fff', fontFamily: colors.REGULAR }}>to</Text>
                                <Text style={[Gradpredictorstyle.text,{
                                    fontSize:24,
                                    fontFamily: colors.BLACKFAMILY,}]}>96.81</Text>
                            </View> : null}

                    </View>
                </View>

                : 

                <View>
                {/* <Svg height="100" width="100">
                   <Circle
                     cx="50"
                     cy="50"
                     r="40"
                     stroke={item.grade ? getCircleColor(item.grade) : 'gray'}
                     strokeWidth="10"
                     fill="transparent"
                   />
                 </Svg> */}
                 {item.grade !== null && (
                   <>
                     {/* <ProgressCircle
                       style={{ height: 50, width: 50 }}
                       progress={item.grade  / 100}
                       progressColor={item.grade  ? getCircleColor(item.grade ) : 'gray'}
                       backgroundColor="#ccc"
                       strokeWidth={4}
                     /> */}
     <Svg width={size} height={size}>
        {/* Background Circle */}
        <Circle
          stroke="#7F8C8D"
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />

        {/* Progress Circle */}
        <Circle
          stroke={item.grade  ? getCircleColor(item.grade ) : 'gray'}
          fill={item.grade  ? getCircleColor2(item.grade ) : 'gray'}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeDasharray={`${circum} ${circum}`}
          strokeDashoffset={radius * Math.PI * 2 * (100 - svgProgress) / 100}
          strokeLinecap="round"
          transform={`rotate(-90, ${size / 2}, ${size / 2})`}
          strokeWidth={strokeWidth}
        />

        {/* Text */}
        <SVGText
          fontSize="10"
          x={size / 2}
          y={size / 2 + 4} // Adjust the Y position for text placement
          textAnchor="middle"
          fill="#fff"
        >
          {text}
        </SVGText>
      </Svg>

                     {/* <Text style={{position:'absolute',fontSize:8,alignSelf:'center',top:19,fontFamily:colors.BOLD,color:'white'}}>{item.grade }</Text> */}
                   </>
                 )}
                        </View>

//                 <View style={Gradpredictorstyle.main2}>

//                     <ProgressCircle
//                     //    percent={30}
//                         style={[Gradpredictorstyle.circlestyle, {
//                             height: gradePredictor ? 50 : mobile ? 160 : 150,
//                             width: gradePredictor ? 40 : Planner ? 50 : 200,
                            
//                         }]}
//                         progress={item?.grade =='' ? 0.01 : Planner ? 0.2 : item?.grade/100}
//                         progressColor={

//                             idx == 2 ? "#fbbf24" : idx == 3 ? "#38bdf8" : idx == 4 ? "#ef4444" : mobile ? "#4ade80" : idx == 0 ? "#86efac" : idx == 1 ? "#fbbf24" :Planner ? "grey":  colors.buttoncolo
//                         }
//                         startAngle={-Math.PI * .9}
//                         endAngle={Math.PI * 3}
//                         strokeWidth={gradePredictor ? 5 : 15}
//                         cornerRadius={10}
//                     />


//                     <View style={Gradpredictorstyle.valuesView}>
//                        {/* {item?.map((grde) =>{
// console.log('kjsakja',grde)
                        
//                         return( */}
//                             <Text style={[Gradpredictorstyle.text, {
//                                 top: gradePredictor ? 7 : mobile ? 12 : 0,
//                                 fontFamily: colors.BOLD,
//                                 fontSize: gradePredictor ? 8 : mobile ? 32 : 14
//                             }]}>{non ? "NA" : item?.grade == '' ? "0.00%": item?.grade}</Text>
//                         {/* )
           
//                        }) } */}
//                         {!mobile && !gradePredictor ?
//                             <View style={{ alignItems: 'center' }}>
//                                 <Text style={{ color: '#fff', fontFamily: colors.REGULAR }}>to</Text>
//                                 <Text style={Gradpredictorstyle.text}>96.81</Text>
//                             </View> : null}

//                     </View>
//                 </View>
                
                
                }
            {/* {!gradePredictor ? <MajorGrades /> : null} */}

        </View>
    )
}

export default GradPredictorComp

const styles = StyleSheet.create({})