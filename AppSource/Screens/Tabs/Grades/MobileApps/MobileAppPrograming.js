import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Dimensions,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React, {useState,useEffect} from 'react';
import {graderstyle} from '../../Grades/styles';
import Toptext from '../../../../Component/Toptext';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import {colors} from '../../../../Constants/colors';
import GradPredictorComp from '../../../../Component/MoreTab/GradPredictorComp';
import Assignmentcards from '../../../../Component/Assignmentcards';
import {gradeData} from '../../../../Component/gradeData';
import GradesCard from '../../../../Component/GradesCard';
import Card from '../../../../Component/Card';
import MajorGrades from '../../../../Component/MoreTab/MajorGrades';
import {Gradpredictorstyle} from '../../More/GradePredictor/styles';
import {mobileData} from '../../../../Component/mobileData';
import {images} from '../../../../Constants/images';
import {ProgressCircle} from 'react-native-svg-charts';
import {moreStyle} from '../../More/styles';
import Assignments from '../../Home/UpcomingAssinment/Assignments';
import { Svg, Circle, Text as SVGText } from 'react-native-svg'


const MobileAppScreen = ({navigation, route}) => {
  const {item} = route.params;
  console.log('mobileappaasssssss', item);
  const progress = item.grade / 100; // Change this value as needed
  const [pastAssignments, setPastAssignments] = useState([]);
  const [upcomingAssignments, setUpcomingAssignments] = useState([]);

  const splitText = item?.name?.split(/(- \d+)/);
  splitText?.reverse();
  console.log('lmds,ksm',splitText)
  const getCircleColor = grade => {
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
  const size = 55; // Change the size as needed
const strokeWidth = 5; // Change the stroke width as needed
const text = (item.grade); // Change the text as needed
const radius = (size - strokeWidth) / 2;
const circum = radius * 2 * Math.PI;
const svgProgress = item.score; 


const getCircleColor3 = (grade2) => {
  if (grade2 >= 90) {
    return 'rgba(134, 239, 172, 0.1)';
  } else if (grade2 >= 80) {
    return 'rgba(134, 239, 172, 0.1)';
  } else if (grade2 >= 70) {
    return 'rgba(134, 239, 172, 0.1)';
  } else {
    return 'rgba(134, 239, 172, 0.1)';
  }
};
const sizenon = 55; // Change the size as needed
const strokeWidthnon = 5; // Change the stroke width as needed
const textnon = (item.grade); // Change the text as needed
const radiusnon = (size - strokeWidth) / 2;
const circumnon = radius * 2 * Math.PI;
const svgProgressnon = item.score;

  const fetchData = async () => {
    // setModalVisible(true)

  const username = '218387';
  const id = 'Orbit2005!';
  try {
    const response = await fetch(`https://friscoisdhacapi.vercel.app/api/currentclasses?username=${username}&password=${id}`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();

    // Now you can use the fetched data
    FetchingData(data);
    // setModalVisible(false)
// 
  } catch (error) {
    console.error('Error fetching data:', error);
    // setModalVisible(false)

  }
};
useEffect(() => {
fetchData()
}, [])


    const FetchingData=(assgnmt)=>{
      assgnmt?.currentClasses?.forEach((item) => {
        item?.assignments.forEach((assignment) => {

          const Due = assignment.dateDue
          const dateParts = Due.split('/');
          const converted = `${dateParts[2]}-${dateParts[0]}-${dateParts[1]}`;

 
          const convertedDate = new Date(converted);
          const currentDate = new Date();


          if (convertedDate > currentDate) {
            setUpcomingAssignments((prevUpcoming) => [...prevUpcoming, assignment]);
          } else if (convertedDate < currentDate) {
            setPastAssignments((prevPrevious) => [...prevPrevious, assignment]);
          }
      });
    })
    }



    const assessmentItems = item?.assignments.filter(item => item.category === "Assessment of Learning");

// Calculate the average score
const totalScore = assessmentItems?.reduce((total, item) => total + parseFloat(item.score), 0);
const averageScore = totalScore / assessmentItems?.length;

// Calculate the average score


const assessmentItems2 = item?.assignments.filter(item => item.category === "Progress Check for Learning");

const totalScore2 = assessmentItems2?.reduce((total, item) => total + parseFloat(item.score), 0);
const averageScore2= totalScore2 / assessmentItems2?.length;



  const renderItem = ({item, index}) => {
    // console.log('mkmkmkm',item)
    if (item.category === 'Assessment of Learning') {
      return (
        <View>
        <View style={{margin: 5}}>
              <View style={moreStyle.card} />
              <View style={[moreStyle.absoluteCard]}>
               
              <View style={{width:230,left:15}}>
                  <Text style={[graderstyle.text, {margin: 2,fontSize:12}]}>{item.name}</Text>
                  <Text style={[graderstyle.tex2, {margin: 2}]}>
                    {splitText[2] + splitText[1]}
                  </Text>
                
                </View>
  
                <View style={{right:10}}>
                  {item.grade !== null && (
                    <>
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
          stroke={item.score  ? getCircleColor(item.score ) : 'gray'}
          fill={item.score  ? getCircleColor2(item.score ) : 'gray'}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeDasharray={`${circum} ${circum}`}
          strokeDashoffset={radius * Math.PI * 2 * (100 - item.score) / 100}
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
          {item.score}
        </SVGText>
      </Svg>
                      {/* <ProgressCircle
                        style={{height: 50, width: 50}}
                        progress={item.score / 100}
                        progressColor={
                          item.score ? getCircleColor(item.score) : 'gray'
                        }
                        backgroundColor="#ccc"
                        strokeWidth={4}
                      />
                      <Text
                        style={{
                          fontSize: 8,
                          alignSelf: 'center',
                          top: 19,
                          fontFamily: colors.BOLD,
                          position: 'absolute',
                          color: 'white',
                        }}>
                        {item.score?item.score:'N/A'}
                        
                      </Text> */}
                    </>
                  )}
                </View>
              </View>
            </View>
        </View>
      );
    } else {
      // Render null for items without a score
      return null;
    }
  };

  const renderItem2 = ({item, index}) => {
    // console.log('mkmkmkm',item)
    if (item.category === "Progress Check for Learning") {
      return (
        <View>
         <View style={{margin: 5}}>
              <View style={moreStyle.card} />
              <View style={[moreStyle.absoluteCard]}>
              <View style={{width:250,left:15}}>
                  <Text style={[graderstyle.text, {margin: 2,}]}>{item.name}</Text>
                  <Text style={[graderstyle.tex2, {margin: 2}]}>
                  {splitText[2] + splitText[1]}
                  </Text>
                
                </View>
  
                <View style={{right:10}}>
                  {item.grade !== null && (
                    <>
                                   <Svg width={sizenon} height={sizenon}>
        {/* Background Circle */}
        <Circle
          stroke="#7F8C8D"
          fill="none"
          cx={sizenon / 2}
          cy={sizenon / 2}
          r={radiusnon}
          strokeWidth={strokeWidthnon}
        />

        {/* Progress Circle */}
        <Circle
          stroke={item.score  ? getCircleColor3(item.score ) : 'gray'}
          fill={item.score  ? getCircleColor3(item.score ) : 'gray'}
          cx={sizenon / 2}
          cy={sizenon / 2}
          r={radius}
          strokeDasharray={`${circumnon} ${circumnon}`}
          strokeDashoffset={radiusnon * Math.PI * 2 * (100 - item.score) / 100}
          strokeLinecap="round"
          transform={`rotate(-90, ${sizenon / 2}, ${sizenon / 2})`}
          strokeWidth={strokeWidthnon}
        />

        {/* Text */}
        <SVGText
          fontSize="10"
          x={sizenon / 2}
          y={sizenon / 2 + 4} // Adjust the Y position for text placement
          textAnchor="middle"
          fill="#fff"
        >
          {item.grade?item.grade:'NA'}
        </SVGText>
      </Svg>
                      {/* <ProgressCircle
                        style={{height: 50, width: 50}}
                        progress={item.score / 100}
                        progressColor={
                          item.grade ? getCircleColor(item.grade) : 'gray'
                        }
                        backgroundColor="#ccc"
                        strokeWidth={4}
                      />
                      <Text
                        style={{
                          fontSize: 8,
                          alignSelf: 'center',
                          top: 19,
                          fontFamily: colors.BOLD,
                          position: 'absolute',
                          color: 'white',
                        }}>
                        {item.grade?item.grade:'N/A'}
                      
                      </Text> */}
                    </>
                  )}
                </View>
              </View>
            </View>
        </View>
      );
    } else {
      // Render null for items without a score
      return null;
    }
  };
  const renderItem3= ({item, index}) => {
    // console.log('mkmkmkm',item)
      return (
        <View>
          <TouchableOpacity style={{margin: 5}}>
            <View style={moreStyle.card} />
            <View style={[moreStyle.absoluteCard]}>
              <View style={{width:270}}>
                <Text style={[graderstyle.text, {margin: 2,}]}>{item.name}</Text>
                <Text style={[graderstyle.tex2, {margin: 2}]}>
                  {item.category}
                </Text>
              </View>

              <View>
              {item.grade !== null && (
                  <>
                    <ProgressCircle
                      style={{height: 45, width: 45}}
                      progress={item.score / 100}
                      progressColor={
                        item.score ? getCircleColor(item.score) : 'gray'
                      }
                      backgroundColor="#ccc"
                      strokeWidth={6}
                    />
                    <Text
                      style={{
                        fontSize: 8,
                        alignSelf: 'center',
                        top: 16,
                        fontFamily: colors.BOLD,
                        position: 'absolute',
                        color: 'white',
                      }}>
                      {item.score?item.score:'N/A'}
                    </Text>
                  </>
                )}
              </View>
            </View>
          </TouchableOpacity>
        </View>
      );
    
  };

  return (
    <ImageBackground source={images.appBg} style={{flex: 1}}>
      <o 
      nestedScrollEnabled={true} 
      showsVerticalScrollIndicator={false}>
      <View style={{flex:1}}>
        <Toptext
          title={splitText[0]}
          a={true}
        // grade={}
          navigation={navigation}
        />
        <Card
          // state={state}
          radstyle={{
            // height: Dimensions.get('screen').height,
            height:hp(170),

            // paddingBottom:80,
          }}
          opacityStyle={{
            alignItems: 'center',
            justifyContent: 'center',
            // opacity:0,
            backgroundColor: 'rgba(255,255,255,0.5)',
          }}>
          <View style={{flexDirection: 'row', marginTop: 20,width:340,height:180,justifyContent:'space-between',alignItems:'center'}}>
          <View style={{left:20}}>
                {item.grade !== null && (
                  <>
                    <ProgressCircle
                      style={{height: 160, width: 160}}
                      progress={item.grade / 100}
                      progressColor={
                        item.grade ? getCircleColor(item.grade) : 'gray'
                      }
                      backgroundColor="#ccc"
                      strokeWidth={15}
                      
                    />
                    <Text
                      style={{
                        fontSize: 30,
                        alignSelf: 'center',
                        top:60,
                        fontFamily: colors.BOLD,
                        position: 'absolute',
                        color: 'white',
                      }}>
                      {item.grade}
                    </Text>
                  </>
                )}
              </View>
            <View style={{height: 130, justifyContent: 'space-between',right:15}}>
              <View
                style={{
                  backgroundColor:'rgba(250,250,250,0.2)',
                  width: 120,
                  height: 60,
                  borderRadius: 10,
                }}>
                <Text
                  style={{
                    fontSize: 10,
                    fontFamily: 'Satoshi-Medium',
                    marginTop:12,
                    left: 10,
                    color:'white'

                  }}>
                  Major Grades
                </Text>
                <Text
                  style={{
                    fontSize: 16,
                    fontFamily: 'Satoshi-Bold',
                    marginTop: 3,
                    left: 10,
                    color:'white'


                  }}>
                   {averageScore?.toFixed(2)}
                </Text>
              </View>
              <View
                style={{
                  backgroundColor:'rgba(250,250,250,0.2)',
                  width: 120,
                  height: 60,
                  borderRadius: 10,
                }}>
                <Text
                  style={{
                    fontSize: 10,
                    fontFamily: 'Satoshi-Medium',
                    marginTop: 12,
                    left: 10,
                    color:'white'
                  }}>
                   Minor Grades
                </Text>
                <Text
                  style={{
                    fontSize: 16,
                    fontFamily:colors.BOLD,
                    marginTop: 3,
                    left: 10,
                    color:'white'

                  }}>
                   {averageScore2?.toFixed(2)}
                </Text>
              </View>
            </View>
          </View>

          <View style={{minHeight:hp(4),maxHeight:hp(48)}}>
            <Text
              style={{
                fontSize: 16,
                fontFamily: 'Satoshi-Bold',
                margin: 10,
                color:'white'

              }}>
              Weighted Assignments
            </Text>

            <FlatList
            nestedScrollEnabled={true}
              showsVerticalScrollIndicator={false}
              data={item.assignments}
              renderItem={renderItem}
            />
          </View>

          <View style={{minHeight:hp(4),maxHeight:hp(48),marginTop:10}}>
            <Text
              style={{
                fontSize: 16,
                fontFamily: 'Satoshi-Bold',
                margin: 10,
                color:'white'

              }}>
              Unweighted Assignments
            </Text>

            <FlatList
            nestedScrollEnabled={true}
              showsVerticalScrollIndicator={false}
              data={item.assignments}
              renderItem={renderItem2}
            />
          </View>



          <View style={{minHeight:hp(4),maxHeight:hp(48),marginTop:10}}>
            <Text
              style={{
                fontSize: 16,
                fontFamily: 'Satoshi-Bold',
                margin: 10,
                color:'white'
              }}>
              Upcoming assignments
            </Text>

          <Assignments
          mobileapp={true}/>
          </View>

        </Card>
      </View>
      </o>
    </ImageBackground>
  );
};

export default MobileAppScreen;

const styles = StyleSheet.create({
  progress: {
    margin: 10,
  },
});
