import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Image,
  ImageBackground,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import Dot from '../../../Component/Dot';
import {homestyle} from './styles';
import Header from '../../../Component/Header';
import {images} from '../../../Constants/images';
import {data} from '../../../Component/data';
import Chart from '../../../Component/Chart';
import Assignmentcards from '../../../Component/Assignmentcards';
import Card from '../../../Component/Card';
import {colors} from '../../../Constants/colors';
import {graderstyle} from '../Grades/styles';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import HomeCard from '../../../Component/HomeCard';
import Unweighted from '../../../Component/UnweightedChart';
import {useSelector} from 'react-redux';
import Loading_Indicator from '../../../Component/Loding_Indicator';
import * as Progress from 'react-native-progress';
import {AllGetAPI} from '../../../Component/API/Fetch_Api';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Assignments from './UpcomingAssinment/Assignments';

const Index = ({navigation}) => {
  const user = useSelector(state => state.user.user);
  const userData = useSelector(state => state.data.data);

  const [classData, setclassData] = useState([]);

  const [state, setState] = useState(true);
  const [loader, setLoader] = useState(false);

  const [saveChange, setsaveChange] = useState('');
  const [gtasData, setGtasData] = useState();
  const [AllGrades, setAllGrades] = useState([])
  const [AllGrades2, setAllGrades2] = useState([])
  const [AllGrades3, setAllGrades3] = useState([])
  const [AllGrades4, setAllGrades4] = useState([])
  


  const {width, height} = Dimensions.get('screen');
  // console.log("first===-----", state)

  const changeCard = r => {
    setsaveChange(r);
    //

    // console.log("--==",r)
  };

  const _stateChanger = () => {
    setState(!state);
  };

  const Nav = () => {
    navigation.navigate('Attendace');
  };

  const Nav2 = a => {
    // console.log("--",a)
    if (a == 'planner') {
      navigation.navigate('Planner');
    } else if (a == 'study') {
      navigation.navigate('Studytimer');
    }
    // console.log("---", a)
    //
  };
  useEffect(() => {
    FetchHome();
    showData();
    gradess()
  }, []);

  const username = '218387';
  const id = 'Orbit2005!';

  const FetchHome = async () => {
    setLoader(true);

    const apiUrl = `https://friscoisdhacapi.vercel.app/api/gpa?username=${username}&password=${id}`;

    try {
      const response = await fetch(apiUrl);
      const data = await response.json();

      setGtasData(data);
      setLoader(false);
    } catch (error) {
      console.error('Fetch error:', error);
      setLoader(false);
    }
  };

  const currentDate = new Date().toISOString().slice(0, 10);

  const findNextClass = () => {
    const now = new Date();
    const classesToday = classData.filter(item => item?.date === currentDate);
    return classesToday.find(item => {
      const classTime = new Date(
        item?.date + ' ' + convertTo24HourFormat(item?.time),
      );

      return classTime > now;
    });
  };

  const nextClass = findNextClass();

  const [timeLeft, setTimeLeft] = useState(
    nextClass ? calculateTimeLeft(nextClass?.date, nextClass?.time) : 0,
  );

  function calculateTimeLeft(date, time) {
    const time24Hour = convertTo24HourFormat(time);
    const now = new Date();
    const dateTimeString = `${date} ${time24Hour}`;
    const start = new Date(dateTimeString);
    return Math.max(0, start - now);
  }

  function convertTo24HourFormat(time) {
    const timeArray = time.split(' ');
    const [timePart, amPm] = timeArray;
    const [hours, minutes] = timePart.split(':');
    let hours24Hour = parseInt(hours);

    if (amPm.toLowerCase() === 'pm' && hours24Hour !== 12) {
      hours24Hour += 12;
    } else if (amPm.toLowerCase() === 'am' && hours24Hour === 12) {
      // Handle midnight (12:00 AM) as 00:00 in 24-hour format
      hours24Hour = 0;
    }

    // Ensure two-digit formatting for hours and minutes
    const formattedHours = String(hours24Hour).padStart(2, '0');
    const formattedMinutes = String(minutes).padStart(2, '0');

    return `${formattedHours}:${formattedMinutes}`;
  }

  useEffect(() => {
    const timer = setInterval(() => {
      if (nextClass) {
        const currentTimeLeft = calculateTimeLeft(
          nextClass?.date,
          nextClass?.time,
        );
        setTimeLeft(currentTimeLeft);

        if (currentTimeLeft <= 0) {
          nextClass;
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [nextClass]);

  const getdata = obj => {
    const formattedData = obj.map(item => ({
      className: item.subject + ' Period',
      date: item.date,
      time: item.time_from, // You can modify this part to format the time as '4:15 pm'
    }));
    setclassData(formattedData);
  };

  const showData = async () => {
    const id = '218387';
    AllGetAPI({url: `allbell/${id}`})
      .then(res => {
        // console.log('object of api',res.data)

        if (res.status === 'success') {
          getdata(res.data);
        }
      })
      .catch(err => {
        console.log('err in dob error', err);
      });
  };






  const gradess = ( ) =>{

    ['1','2','3','4'].map(async(obj)=> {
// console.log('object',obj)
    const apiUrl = `https://friscoisdhacapi.vercel.app/api/pastclasses?username=${"218387"}&password=${"Orbit2005!"}&quarter=${obj}`
    try {
      const response = await fetch(apiUrl);
      const data = await response.json();
      if(obj == 1){
        setAllGrades(data.pastClasses)
      }if(obj == 2){
        setAllGrades2(data.pastClasses)
      }
      if(obj == 3){
        setAllGrades3(data.pastClasses)
      }
      if(obj == 4){
        setAllGrades3(data.pastClasses)
      }
    } catch (error) {
      console.error('Fetch error:', error);
    }
    })

  }
  const totalGrades1 = AllGrades.reduce((total, course) => {
    return total + parseFloat(course.grade);
  }, 0);
  const formattedTotalGrades1 = totalGrades1.toFixed(2);

  const totalGrades2 = AllGrades2.reduce((total, course) => {
    return total + parseFloat(course.grade);
  }, 0);
  const formattedTotalGrades2 = totalGrades2.toFixed(2);

  const totalGrades3 = AllGrades3.reduce((total, course) => {
    return total + parseFloat(course.grade);
  }, 0);
  const formattedTotalGrades3 = totalGrades3.toFixed(2);

  const totalGrades4 = AllGrades4.reduce((total, course) => {
    return total + parseFloat(course.grade);
  }, 0);
  const formattedTotalGrades4 = totalGrades4.toFixed(2);

  
  








  return (
    <View style={{flex: 1}}>
      {loader && <Loading_Indicator />}
        <ImageBackground source={images.appBg} style={homestyle.container}>
          <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{}}
          >
          {/* <Dot /> */}

          {/* <View style={{height: 10}} /> */}
          {/* <Image source={images.User} style={{ height: 40, width: 40,left:10 }} /> */}
       <View style={{marginTop:10}}>  
         <Header
            navigation={navigation}
            // icon1={userData?.Img_icon.image?{uri:userData?.Img_icon.image}:userData?.Img_icon.avatar}
            icon1={
              userData?.Img_icon.image
                ? {uri: userData?.Img_icon.image}
                : userData?.Img_icon.avatar
                ? userData?.Img_icon.avatar
                : images.User
            }
            icon2={images.Calender}
            icon3={images.Doc}
            onPress={a => Nav2(a)}
            cardstyle1={{
              height: 25,
              width: 25,
              left: 0,
            
              
            }}
          />
          </View>

          <View style={{marginTop: 0,}}>
            <View style={homestyle.screenstyle}>
              <View style={{left: 5}}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text style={homestyle.nametext}>{'Hi ' + user.name}</Text>
                  <Image
                    source={images.hand}
                    style={{height: 20, width: 20, left: 5}}
                  />
                </View>

                <Text style={homestyle.hometext}>Your Estimated GPA</Text>
              </View>

              <View>
                <FlatList
                  numColumns={2}
                  style={{marginVertical: 3}}
                  data={data}
                  renderItem={({item, index}) => {
                    return (
                      <HomeCard
                        navigation={navigation}
                        item={item}
                        state={state}
                        apidata={gtasData}
                        saveChange={saveChange}
                      />
                    );
                  }}
                />

                {saveChange == 'a' ? (
                  <Chart
                    state={state}
                    onPress2={() => _stateChanger()}
                    onPress={v => changeCard(v)}
                    item={gtasData}
                    formattedTotalGrades1={formattedTotalGrades1}
                    formattedTotalGrades2={formattedTotalGrades2}
                    formattedTotalGrades3={formattedTotalGrades3}
                    formattedTotalGrades4={formattedTotalGrades4}
                    apidata={gtasData}
                    saveChange={saveChange}
                    gtasData={gtasData}
                   

                  />
                ) : (
                  <Unweighted
                    state={state}
                    onPress2={() => _stateChanger()}
                    onPress={v => changeCard(v)}
                    item={gtasData}
                    formattedTotalGrades1={formattedTotalGrades1}
                    formattedTotalGrades2={formattedTotalGrades2}
                    formattedTotalGrades3={formattedTotalGrades3}
                    formattedTotalGrades4={formattedTotalGrades4}
                    apidata={gtasData}
                    saveChange={saveChange}


                  />
                )}
              </View>
            </View>
            <Card 
                radstyle={{
                  // height: Dimensions.get("screen").height,
                  paddingBottom:0,
                  height:heightPercentageToDP(90)
                  
              }}
              opacityStyle={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  // opacity:0,
                  backgroundColor: 'rgba(255,255,255,0.5)',
                  

              }}
              // style={{ bottom: 32 }} 
            
            >
              <View
                style={[
                  homestyle.assignment,
                  {paddingVertical: 8, paddingTop: 18,},
                ]}>
                <Text
                  style={{
                    fontSize: 16,
                    fontFamily: colors.BOLD,
                    color: colors.white,
                    left: 10,
                  }}>
                  Upcomming assignment{' '}
                </Text>
                <Text
                  onPress={() => navigation.navigate('Planner')}
                  style={{
                    fontSize: 12,
                    fontFamily: colors.REGULAR,
                    color: colors.white,
                    right: 10,
                  }}>
                  View All
                </Text>
              </View>
              <Assignments 
              />
              {/* {['1', '2'].map((item, index) => {
                return <Assignmentcards index={index} />;
              })} */}
              <View
                style={[
                  homestyle.assignment,
                  {paddingVertical: 8, marginTop: 6},
                ]}>
                <Text
                  style={{
                    fontSize: 16,
                    fontFamily: colors.BOLD,
                    color: colors.white,
                    left: 10,
                  }}>
                  Attendance
                </Text>
              </View>

              <View
                style={{flexDirection: 'row', justifyContent: 'space-around'}}>
                <View style={styles.attend}>
                  <View style={{}}>
                    <Text style={{fontSize:14,fontFamily:colors.REGULAR,color:'white',bottom:15}}>Absents</Text>
                    {/* <Text style={{fontSize:22,fontFamily:colors.BOLD,color:'white'}}>04</Text> */}
                    <Text
                      style={{
                        fontSize: 8,
                        fontFamily: colors.REGULAR,
                        color: '#D5393C',
                        width: 90,
                      }}>
                      This may be because attendances are currently unavailable.
                    </Text>
                  </View>

                  <Image
style={{width:40,height:40}}
source={require('../../../Assets/icon1.png')}
resizeMode='contain'/>
                </View>

                <View style={styles.attend}>
                  <View style={{}}>
                    <Text style={{fontSize:14,fontFamily:colors.REGULAR,color:'white',bottom:15}}>Present</Text>
                    <Text
                      style={{
                        fontSize: 8,
                        fontFamily: colors.REGULAR,
                        color: '#D5393C',
                        width: 90,
                      }}>
                      This may be because attendances are currently unavailable.
                    </Text>
                  </View>

                  <Image
style={{width:40,height:40}}
source={require('../../../Assets/icon2.png')}
resizeMode='contain'/>
                </View>
              </View>
              {/* <FlatList
                numColumns={2}
                contentContainerStyle={{ flexGrow: 1 }}
                data={data}
                renderItem={({ item, index }) => {
                  return (
                    <HomeCard
                      navigation={navigation}
                      item={item}
                      onPress={() => Nav()}
                      at={true}
                      index={index}
                    />
                    // <AtendeeCard item={item} index={index} />
                  )
                }}
              /> */}
              <View>
                {/* <View style={{bottom:'24%'}}> */}
                <View
                  style={[
                    homestyle.assignment,
                    {marginTop: 10, paddingHorizontal: 5, top: 5},
                  ]}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: colors.BOLD,
                      color: colors.white,
                      left: 10,
                    }}>
                    Bell Schedule
                  </Text>
                  <Text
                    onPress={() => navigation.navigate('BellSchedule')}
                    style={{
                      fontSize: 12,
                      fontFamily: colors.REGULAR,
                      color: colors.white,
                      right: 10,
                    }}>
                    View All
                  </Text>
                </View>
                <View
                  style={[
                    homestyle.card,
                    {
                      width: widthPercentageToDP(93),
                      borderWidth: 1,
                      borderColor: '#fff',
                    },
                  ]}
                />
                <View
                  style={{
                    position: 'absolute',
                    width: widthPercentageToDP(93),
                    top: '35%',
                  }}>
                  <View
                    style={{
                      height: 80,
                      borderRadius: 10,
                      justifyContent: 'space-evenly',
                      paddingHorizontal: 12,
                    }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}>
                      {nextClass ? (
                        <>
                          <Text
                            style={[
                              graderstyle.text,
                              {fontFamily: colors.BOLD, fontSize: 12, left: 10},
                            ]}>
                            {nextClass.className}
                          </Text>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                            }}>
                            <AntDesign
                              name="clockcircle"
                              size={15}
                              color="white"
                              style={{right: 20}}
                            />
                            <Text
                              style={[
                                graderstyle.text,
                                {
                                  fontSize: 12,
                                  right: 10,
                                  fontFamily: colors.REGULAR,
                                },
                              ]}>
                              {Math.floor(timeLeft / 3600000)}:{' '}
                              {Math.floor((timeLeft % 3600000) / 60000)}:
                              {Math.floor((timeLeft % 60000) / 1000)} : Min left
                            </Text>
                          </View>
                        </>
                      ) : (
                        <Text style={{fontSize:12,fontFamily:colors.REGULAR}}>All classes over today</Text>
                      )}
                    </View>
                    <View style={{left: 5}}>
                      <Progress.Bar
                        progress={1 - timeLeft / (12 * 60 * 60 * 1000)}
                        width={300}
                        borderWidth={0}
                        borderRadius={10}
                        height={15}
                        color="#86EFAC"
                        unfilledColor="rgba(134,239,172,0.2)"
                      />
                    </View>
                  </View>
                </View>
              </View>
              {/* </ImageBackground> */}
            </Card>
          </View>
          </ScrollView>
        </ImageBackground>
      <View
        style={{
          position: 'absolute',
          alignSelf: 'flex-end',
          bottom: heightPercentageToDP(12),
          paddingRight: 10,
          // top: heightPercentageToDP(70), left: heightPercentageToDP(38)
        }}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Chatscreen')}
          style={{
            height: 55,
            width: 55,
            borderRadius: 35,
            backgroundColor: '#0284C7',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Image source={images.ai} style={{height: 35, width: 35}} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  attend: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    width: 160,
    height: 110,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
});
