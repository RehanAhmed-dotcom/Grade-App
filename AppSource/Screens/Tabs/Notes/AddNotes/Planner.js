import {
  ImageBackground,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Modal,
  FlatList,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import Toptext from '../../../../Component/Toptext';
import Assignmentcards from '../../../../Component/Assignmentcards';
import {images} from '../../../../Constants/images';
import HeadText from '../../../../Component/HeadText';
import {colors} from '../../../../Constants/colors';
import {graderstyle} from '../../Grades/styles';
import {checkliststyle} from '../../CheckList/styles';
import Icon from 'react-native-vector-icons/AntDesign';
import {appSheet} from '../../../../Constants/stylesheet';
import Card from '../../../../Component/Card';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {AllGetAPI, UpdateApi} from '../../../../Component/API/Fetch_Api';
import Loading_Indicator from '../../../../Component/Loding_Indicator';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const Planner = ({navigation}) => {
  const [state, setstate] = useState('0');
  const [show, setshow] = useState('0');

  const setState = a => {
    setstate(a);
    setshow(a)
  };

  const changer=(it)=>{
    updatereminder2(it)
  }

  const [modalVisible, setModalVisible] = useState(false);
  const [Overdue, setOverdue] = useState([]);
  const [current, setcurrent] = useState([]);
  // console.log('Get_Data:::::::::::::', Overdue);

  useEffect(() => {
    showData();
  }, []);

  const showData = async () => {
    setModalVisible(true);
    const id = '218387';
    AllGetAPI({url: `allHomework/${id}`})
      .then(res => {
        if (res.status === 'success') {
          setOverdue(res.overdue);
          setcurrent(res.current);
          setModalVisible(false);
        }
      })
      .catch(err => {
        console.log('err in dob error', err);
        setModalVisible(false);
      });
  };

  const updatereminder2 = async (ide) => {
    console.log('ide',ide)
    // setloader(true)
    UpdateApi({url: `updatereminder/${ide}`})
      .then(res => {
        console.log('response of bell on of ', res);
        // setNewData3(res.data);
        // setloader(false)
        showData()
      })
      .catch(err => {
        console.log('err in dob error', err);
        // setloader(false)
      });
  };

  //   const currentDate = new Date().toISOString().split('T')[0];
  //   const currentData = Overdue.filter(item => item.date === currentDate);
  //   const overdueData = Overdue.filter(item => item.date < currentDate);
  //   console.log('currentData',currentData)
  //   console.log('overdueData',overdueData)

  // const fetchData = async () => {
  //     setModalVisible(true)

  //   const username = '218387';
  //   const id = 'Orbit2005!';
  //   try {
  //     const response = await fetch(`https://friscoisdhacapi.vercel.app/api/currentclasses?username=${username}&password=${id}`);
  //     if (!response.ok) {
  //       throw new Error('Network response was not ok');
  //     }
  //     const data = await response.json();

  //     // Now you can use the fetched data
  //     FetchingData(data);
  //     setModalVisible(false)
  // //
  //   } catch (error) {
  //     console.error('Error fetching data:', error);
  //     setModalVisible(false)

  //   }
  // };
  // useEffect(() => {
  // fetchData()
  // }, [])

  // const FetchingData=(assgnmt)=>{
  //   assgnmt?.currentClasses?.forEach((item) => {
  //     item?.assignments.forEach((assignment) => {

  //       const Due = assignment.dateDue
  //       const dateParts = Due.split('/');
  //       const converted = `${dateParts[2]}-${dateParts[0]}-${dateParts[1]}`;

  //       const convertedDate = new Date(converted);
  //       const currentDate = new Date();

  //       if (convertedDate > currentDate) {
  //         setUpcomingAssignments((prevUpcoming) => [...prevUpcoming, assignment]);
  //       } else if (convertedDate < currentDate) {
  //         setPastAssignments((prevPrevious) => [...prevPrevious, assignment]);
  //       }
  //   });
  // })
  // }

  return (
    <>
      {modalVisible && <Loading_Indicator />}
      <ImageBackground
        source={require('../../../../Assets/moreImg.png')}
        style={{flex: 1}}>
        <Toptext a={true} title={'Planner'} navigation={navigation} />
        <View style={[checkliststyle.topView]}>
          {['Homework', 'Reminder'].map((item, index) => {
            return (
              <HeadText
                title={item}
                planer={true}
                state={state}
                idx={index}
                onPress={() => setState(index)}
              />
            );
          })}
        </View>
        <Card
          radstyle={{
            height: Dimensions.get('screen').height,
          }}
          opacityStyle={{
            alignItems: 'center',
            justifyContent: 'center',
            // opacity:0,
            backgroundColor: 'rgba(255,255,255,0.5)',
          }}
          style={{bottom: 32}}>
          {/* <ScrollView style={{flex:1,paddingBottom:100}}> */}
            <View style={{paddingBottom:100,height:hp(90)}}>
              {current ? (
                <View>
                  <View>
                    <Text
                      style={[
                        graderstyle.text,
                        {
                          fontSize: 16,
                          fontFamily: colors.BOLD,
                          color: colors.white,
                          paddingVertical: 6,
                          left: 15,
                        },
                      ]}>
                      Current
                    </Text>
                  </View>
                  <View style={{}}>
                    <Assignmentcards
                      currentData={current}
                      state={state}
                      Planner={true}
                      show={show}
                      changer={changer}

                    />
                  </View>
                </View>
              ) : null}

              {Overdue ? (
                <View>
                  <View>
                    <Text
                      style={[
                        graderstyle.text,
                        {
                          fontSize: 15,
                          fontFamily: colors.BOLD,
                          color: colors.white,
                          paddingVertical: 6,
                          left: 15,
                          textAlign:'left'
                        },
                      ]}>
                      Overdue
                    </Text>
                  </View>
                  <View style={{}}>
                    <Assignmentcards
                      overdueData={Overdue}
                      state={state}
                      Planner={true}
                      show={show}
                    />
                  </View>
                </View>
              ) : null}
            </View>
          {/* </ScrollView> */}
        </Card>
        {state != '1' ? (
          <View
            style={[checkliststyle.addbuttonView, {bottom: '7%', right: 4}]}>
            <TouchableOpacity
              onPress={() => navigation.navigate('AddHomeWork')}
              style={checkliststyle.plusbutton}>
              <Icon name={'plus'} color={'#fff'} size={24} />
            </TouchableOpacity>
          </View>
        ) : null}
      </ImageBackground>

      {/* <View style={{backgroundColor:'rgba(34,34,34,0.5)',position:'absolute',width:"100%",height:"100%"}}>

<View style={{flex:1,backgroundColor:'rgba(4,4,4,0.2)',alignItems:'center',justifyContent:'center'}}>

<TouchableOpacity 
onPress={()=>{navigation.goBack()}}
style={{alignSelf:'flex-end',right:35,top:30,zIndex:10}}>
<AntDesign name={'close'} size={25} color={'red'}/>
</TouchableOpacity>

<View style={{width:300,height:150,borderRadius:10,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>
<Text style={{color:'black',fontSize:16}}>This screen does not have an API</Text>
</View>

</View>


</View> */}
    </>
  );
};

export default Planner;

const styles = StyleSheet.create({});
