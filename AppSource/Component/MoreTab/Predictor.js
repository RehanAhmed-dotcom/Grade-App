import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Dimensions,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  Image
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {ProgressCircle} from 'react-native-svg-charts';
import Toptext from '../Toptext';
import Card from '../Card';
import {images} from '../../Constants/images';
import {colors} from '../../Constants/colors';
import Assignments from '../../Screens/Tabs/Home/UpcomingAssinment/Assignments';
import {moreStyle} from '../../Screens/Tabs/More/styles';
import {graderstyle} from '../../Screens/Tabs/Grades/styles';
import Loading_Indicator from '../Loding_Indicator';
import {Svg, Circle, Text as SVGText} from 'react-native-svg';
import Feather from 'react-native-vector-icons/Feather';
import Modal_predictor from '../Modal_predictor';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Foundation from 'react-native-vector-icons/Foundation';
import { useSelector } from 'react-redux';
import { AllPost } from '../API/Fetch_Api';

const Predictor = ({navigation, route}) => {
  const {item} = route.params;

  const user =useSelector(state =>state.user.user)
  // console.log('user', user);
  // const progress = item.grade / 100; // Change this value as needed
  const [mockData, setMockData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [edit, setEdit] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [data, setData] = useState([]);

  

  const splitText = item?.name?.split(/(- \d+)/);
  splitText?.reverse();
  // console.log('lmds,ksm',splitText)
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

  const getCircleColor2 = grade2 => {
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
  const text = item.grade; // Change the text as needed
  const radius = (size - strokeWidth) / 2;
  const circum = radius * 2 * Math.PI;
  const svgProgress = item.score;

  const getCircleColor3 = grade2 => {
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
  const textnon = item.grade; // Change the text as needed
  const radiusnon = (size - strokeWidth) / 2;
  const circumnon = radius * 2 * Math.PI;
  const svgProgressnon = item.score;

  // const fetchData = async () => {
  //   setLoader(true);
  //   try {
  //     const response = await fetch(
  //       `https://friscoisdhacapi.vercel.app/api/currentclasses?username=${user.id}&password=${'Orbit2005!'}`,
  //     );
  //     if (!response.ok) {
  //       throw new Error('Network response was not ok');
  //     }
  //     const data = await response.json();

  //     // Now you can use the fetched data
  //     FetchingData(data);
  //     setLoader(false);

  //     //
  //   } catch (error) {
  //     console.error('Error fetching data:', error);
  //     setLoader(false);
  //   }
  // };
  useEffect(() => {
    MockData()
  }, [])
  

  const MockData = async () => {

    const formdata = new FormData();
  
      formdata.append('subject_name', item.name),
      formdata.append('user_id', user.id),
    AllPost({url: 'allMock'},formdata)
      .then(res => {
      setMockData(res.data)
      })
      .catch(err => {
        console.log('api error', err);
      });
  
       
      };
  

  const refreshScreen = () => {
    setRefresh(!refresh);
  };

  useEffect(() => {
    // Fetch and update data when refresh state changes
    if (refresh) {
      MockData()
    }
  }, [refresh]);

  // const FetchingData = assgnmt => {
  //   assgnmt?.currentClasses?.forEach(item => {
  //     item?.assignments.forEach(assignment => {
  //       const Due = assignment.dateDue;
  //       const dateParts = Due.split('/');
  //       const converted = `${dateParts[2]}-${dateParts[0]}-${dateParts[1]}`;

  //       const convertedDate = new Date(converted);
  //       const currentDate = new Date();

  //       if (convertedDate > currentDate) {
  //         setUpcomingAssignments(prevUpcoming => [...prevUpcoming, assignment]);
  //       } else if (convertedDate < currentDate) {
  //         setPastAssignments(prevPrevious => [...prevPrevious, assignment]);
  //       }
  //     });
  //   });
  // };

  // Filter items with the category "Assessment of Learning"
  const assessmentItems = item?.assignments.filter(
    item => item.category === 'Assessment of Learning',
  );

  // Calculate the average score
  const totalScore = assessmentItems?.reduce(
    (total, item) => total + parseFloat(item.score),
    0,
  );
  const averageScore = totalScore / assessmentItems?.length;

  // Calculate the average score

  const assessmentItems2 = item?.assignments.filter(
    item => item.category === 'Progress Check for Learning',
  );

  const totalScore2 = assessmentItems2?.reduce(
    (total, item) => total + parseFloat(item.score),
    0,
  );
  const averageScore2 = totalScore2 / assessmentItems2?.length;

  const renderItem = ({item, index}) => {
    // console.log('mkmkmkm',item)
    if (item.category === 'weighted') {
      return (
        <View>
          <TouchableOpacity style={{margin: 5}}>
            <View style={moreStyle.card} />
            <View style={[moreStyle.absoluteCard]}>
              <View style={{width: 210, left: 15}}>
                <Text style={[graderstyle.text, {margin: 2}]}>{item.assignment}</Text>
                <Text style={[graderstyle.tex2, {margin: 2}]}>
                {item?.subject_name.split(/(- \d+)/).reverse()[2]} {item?.subject_name.split(/(- \d+)/).reverse()[1]}

                </Text>
              </View>

              <TouchableOpacity
                onPress={() => setEdit(true)}
                style={styles.circles}>
                <Feather name="edit" size={18} style={{color: '#fff'}} />
              </TouchableOpacity>

              <View style={{right: 4}}>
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
                        stroke={
                          item.grade ? getCircleColor(item.grade) : 'gray'
                        }
                        fill={item.grade ? getCircleColor2(item.grade) : 'gray'}
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        strokeDasharray={`${circum} ${circum}`}
                        strokeDashoffset={
                          (radius * Math.PI * 2 * (100 - item.grade)) / 100
                        }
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
                        fill="#fff">
                        {item.grade}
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
          </TouchableOpacity>
        </View>
      );
    } else {
      // Render null for items without a score
      return null;
    }
  };

  const renderItem2 = ({item, index}) => {
    // console.log('mkmkmkm',item)
    if (item.category === 'unweighted') {
      return (
        <View>
          <TouchableOpacity style={{margin: 5}}>
            <View style={moreStyle.card} />
            <View style={[moreStyle.absoluteCard]}>
              <View style={{width: 210, left: 15}}>
                <Text style={[graderstyle.text, {margin: 2}]}>{item.assignment}</Text>
                <Text style={[graderstyle.tex2, {margin: 2}]}>
                {item?.subject_name.split(/(- \d+)/).reverse()[2]} {item?.subject_name.split(/(- \d+)/).reverse()[1]}

                </Text>
              </View>
              <TouchableOpacity
                onPress={() => setEdit(true)}
                style={styles.circles}>
                <Feather name="edit" size={18} style={{color: '#fff'}} />
              </TouchableOpacity>
              <View style={{right: 10}}>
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
                        stroke={
                          item.grade ? getCircleColor(item.grade) : 'gray'
                        }
                        fill={item.grade ? getCircleColor3(item.grade) : 'gray'}
                        cx={sizenon / 2}
                        cy={sizenon / 2}
                        r={radius}
                        strokeDasharray={`${circumnon} ${circumnon}`}
                        strokeDashoffset={
                          (radiusnon * Math.PI * 2 * (100 - item.grade)) / 100
                        }
                        strokeLinecap="round"
                        transform={`rotate(-90, ${sizenon / 2}, ${
                          sizenon / 2
                        })`}
                        strokeWidth={strokeWidthnon}
                      />

                      {/* Text */}
                      <SVGText
                        fontSize="10"
                        x={sizenon / 2}
                        y={sizenon / 2 + 4} // Adjust the Y position for text placement
                        textAnchor="middle"
                        fill="#fff">
                        {item.grade ? item.grade : 'N/A'}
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
          </TouchableOpacity>
        </View>
      );
    } else {
      // Render null for items without a score
      return null;
    }
  };

  //   // console.log('mkmkmkm',item)
  //     return (
  //       <View>
  //         <TouchableOpacity style={{margin: 5}}>
  //           <View style={moreStyle.card} />
  //           <View style={[moreStyle.absoluteCard]}>
  //             <View style={{width:270}}>
  //               <Text style={[graderstyle.text, {margin: 2,}]}>{item.name}</Text>
  //               <Text style={[graderstyle.tex2, {margin: 2}]}>
  //                 {item.category}
  //               </Text>
  //             </View>

  //             <View>
  //             {item.grade !== null && (
  //                 <>
  //                   <ProgressCircle
  //                     style={{height: 45, width: 45}}
  //                     progress={item.score / 100}
  //                     progressColor={
  //                       item.score ? getCircleColor(item.score) : 'gray'
  //                     }
  //                     backgroundColor="#ccc"
  //                     strokeWidth={6}
  //                   />
  //                   <Text
  //                     style={{
  //                       fontSize: 8,
  //                       alignSelf: 'center',
  //                       top: 16,
  //                       fontFamily: colors.BOLD,
  //                       position: 'absolute',
  //                       color: 'white',
  //                     }}>
  //                     {item.score?item.score:'N/A'}
  //                   </Text>
  //                 </>
  //               )}
  //             </View>
  //           </View>
  //         </TouchableOpacity>
  //       </View>
  //     );

  // };

  const modalclose = () => {
    setEdit(false);
  };

  return (
    <ImageBackground source={images.appBg} style={{flex: 1}}>
      {loader && <Loading_Indicator />}
      {edit && <Modal_predictor close={modalclose} />}

      <ScrollView
        nestedScrollEnabled={true}
        showsVerticalScrollIndicator={false}>
        <View style={{height: hp(135)}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginVertical: 20,
            }}>
            <TouchableOpacity 
            onPress={()=>navigation.goBack()}
            style={[styles.circleback, {left: 10}]}>
              <AntDesign name={'arrowleft'} color={'#fff'} size={24} />
            </TouchableOpacity>
            <Text style={styles.title}>Predictor</Text>
            <View
              style={{
                flexDirection: 'row',
                width: wp(22),
                justifyContent: 'space-between',
                right: 10,
              }}>
              <TouchableOpacity 
              onPress={()=>refreshScreen()}
              style={styles.circleback}>
                <Foundation name={'refresh'} color={'#fff'} size={20} />
              </TouchableOpacity>
              <TouchableOpacity 
              onPress={()=>navigation.navigate('MockAsignment2',{item:item.name})}
              style={styles.circleback}>
                <Feather name={'edit'} color={'#fff'} size={18} />
              </TouchableOpacity>
            </View>
          </View>
          <Card
            // state={state}
            radstyle={{
              // height: Dimensions.get('screen').height,
              height: hp(130),
              paddingBottom: 80,
            }}
            opacityStyle={{
              alignItems: 'center',
              justifyContent: 'center',
              // opacity:0,
              backgroundColor: 'rgba(255,255,255,0.5)',
            }}>
       {mockData.length?     
        ( <View>
            <View
              style={{
                flexDirection: 'row',
                marginTop: 20,
                width: 340,
                height: 180,
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <View style={{left: 20}}>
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
                    <View style={{position:'absolute',alignSelf:'center',alignItems:'center',top:40}}>
                    <Text
                      style={{
                        fontSize: 25,
                        // alignSelf: 'center',
                        // top: 80,
                        fontFamily: colors.BOLD,
                        // position: 'absolute',
                        color: 'white',
                      }}>
                      {item.grade}
                    </Text>
                    <Text
                      style={{
                        fontSize: 10,
                        // alignSelf: 'center',
                        // top: 70,
                        fontFamily: colors.BOLD,
                        // position: 'absolute',
                        color: '#E4E4E7',
                      }}>
                      {'T0'}
                    </Text>
                    <Text
                      style={{
                        fontSize: 25,
                        // alignSelf: 'center',
                        // top: 40,
                        fontFamily: colors.BOLD,
                        // position: 'absolute',
                        color: 'white',
                      }}>
                      {item.grade}
                    </Text>
                    </View>
                  </>
                )}
              </View>
              <View
                style={{
                  height: 130,
                  justifyContent: 'space-between',
                  right: 15,
                }}>
                <View
                  style={{
                    backgroundColor: 'rgba(250,250,250,0.2)',
                    width: 120,
                    height: 60,
                    borderRadius: 10,
                  }}>
                  <Text
                    style={{
                      fontSize: 8,
                      fontFamily: 'Satoshi-Medium',
                      marginTop: 12,
                      left: 10,
                      color: 'white',
                    }}>
                    Weighted Assignments
                  </Text>
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: 'Satoshi-Bold',
                      marginTop: 3,
                      left: 10,
                      color: 'white',
                    }}>
                    {averageScore?.toFixed(2)}
                  </Text>
                </View>
                <View
                  style={{
                    backgroundColor: 'rgba(250,250,250,0.2)',
                    width: 120,
                    height: 60,
                    borderRadius: 10,
                  }}>
                  <Text
                    style={{
                      fontSize: 8,
                      fontFamily: 'Satoshi-Medium',
                      marginTop: 12,
                      left: 10,
                      color: 'white',
                    }}>
                    Unweighted Assignments
                  </Text>
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: colors.BOLD,
                      marginTop: 3,
                      left: 10,
                      color: 'white',
                    }}>
                    {averageScore2?.toFixed(2)}
                  </Text>
                </View>
              </View>
            </View>

            <View style={{minHeight: hp(4), maxHeight: hp(48)}}>
              <Text
                style={{
                  fontSize: 18,
                  fontFamily: 'Satoshi-Bold',
                  margin: 10,
                  color: 'white',
                }}>
                Majors
              </Text>

              <FlatList
                nestedScrollEnabled={true}
                showsVerticalScrollIndicator={false}
                data={mockData}
                renderItem={renderItem}
              />
            </View>

            <View style={{minHeight: hp(4), maxHeight: hp(48), marginTop: 5}}>
              <Text
                style={{
                  fontSize: 18,
                  fontFamily: 'Satoshi-Bold',
                  margin: 10,
                  color: 'white',
                }}>
                Minors
              </Text>

              <FlatList
                nestedScrollEnabled={true}
                showsVerticalScrollIndicator={false}
                data={mockData}
                renderItem={renderItem2}
              />
            </View>
            </View>)

            :
            (
              <View
              style={{
                  width: Dimensions.get("screen").width,
                  height: Dimensions.get("screen").height,
                  paddingBottom:140
              }}
              contentContainerStyle={{ flexGrow: 1}}
          >
<View
              style={{
                  width: Dimensions.get("screen").width,
                  height: Dimensions.get("screen").height,
                  paddingBottom:140
              }}
              contentContainerStyle={{ flexGrow: 1}}
          >

<View style={{
        flex: 1,
        // backgroundColor: 'red',
        alignItems: 'center',
        paddingTop:"50%"
        //  justifyContent: 'center'
      }}>

          <Image source={require("../../Assets/cross.png")} style={{
            height: 100,
            resizeMode: 'contain',
            width: 100
          }} />
          <Text style={{ fontFamily: colors.BOLD, fontSize: 16, color: '#d5393c' }}>An Error Occured</Text>
          <Text style={{
            fontFamily: colors.REGULAR, fontSize: 14,
            width: 320,
            color: '#cbd5e1', textAlign: 'center', marginTop: 10
          }}>This may be because mock assignments are unavailable.Add the mock assignments data. </Text>
          <TouchableOpacity
          onPress={()=>MockData()}
          style={{width:100,height:30,borderRadius:20,backgroundColor:colors.PrimaryColor,alignItems:'center',justifyContent:'center',marginTop:20}}
           >
              <Text  style={{
              fontFamily: colors.MEDIUM,
              fontSize: 14,
              color: colors.white
            }}>{"Try again"}</Text>
            </TouchableOpacity>
      </View>

{/* <FlatList
data={reportData}
keyExtractor={(item, index) => index.toString()}
renderItem={renderItem}

/> */}
                   
            
          </View>

{/* <FlatList
data={reportData}
keyExtractor={(item, index) => index.toString()}
renderItem={renderItem}

/> */}
                   
            
          </View>
            )}
          </Card>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default Predictor;

const styles = StyleSheet.create({
  progress: {
    margin: 10,
  },
  circles: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleback: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    // textAlign: 'center',
    // backgroundColor:'red',
    color: colors.white,
    fontFamily: colors.BOLD,
  },
});
