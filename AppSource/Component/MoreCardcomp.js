import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Alert,
  FlatList,
  Dimensions,
  ImageBackground,
} from 'react-native';
import React, {useRef,useState,useEffect} from 'react';
import {moreStyle} from '../Screens/Tabs/More/styles';
import {images} from '../Constants/images';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {colors} from '../Constants/colors';
import RBSheet from 'react-native-raw-bottom-sheet';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Card from './Card';
import WeightedCard from './WeigtedCard';
import Loading_Indicator from './Loding_Indicator';

const MoreCardcomp = ({
  index,
  alldata,
  navigation,
  newshedule,
  newshedule1,
  weigted,
  onPress,
}) => {
  const refRBSheet = useRef();

  const [modal, setModal] = useState(false)

  // const splitText = alldata?.name?.split(/(- \d+)/);
  // splitText?.reverse()
  // console.log('splitText',alldata)


  

  return (
    <>
      {/*  */}
      <View>
        <TouchableOpacity
          onPress={() => {
            if (index == 0) {
                           navigation.navigate('ProgressReport');
            } else if (index == 1) {
              navigation.navigate('Attendace');
            } else if (index == 2) {
              navigation.navigate('Reportcard');
              // navigation.navigate('Premium');
            } else if (index == 3) {
              // navigation.navigate('Reportcard');
              refRBSheet.current.open();
            } else if (index == 4) {
              // refRBSheet.current.open();
              navigation.navigate('ContactTeacher');

            } else if (index == 5) {
              // navigation.navigate('ContactTeacher');
              navigation.navigate('Studytimer');
            } else if (index == 6) {
              // navigation.navigate('Studytimer');
            navigation.navigate('Promo');

            }
            else if (index == 7) {
             navigation.navigate('Premium');
            }
            else if (index == 8) {
              navigation.navigate('Setting');
              }
          }}>
          <View style={styles.card}>
            <View style={styles.absoluteCard}>
              {/* 
            <View  style={{
                            height: 40, 
                            width: 40,
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 5, 
                            flexDirection:'row',
                            backgroundColor:"red"
                        }}> */}
              <View
                style={{
                  width: 150,
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <Image
                  source={
                    index == 0
                      ? images.signal
                      : index == 1
                      ? images.atIcon
                      : index == 2
                      ? images.report
                      : index == 3
                      ? images.search
                      : index == 4
                      ? images.person
                      : index == 5
                      ? images.clock
                      : index == 6
                      ?images.world
                      :index == 7
                      ?images.pre
                      :images.setting
                  }
                  style={moreStyle.iconstyle}
                />
                <Text
                  style={{
                    width:150,
                    color: '#fff',
                    fontFamily: colors.REGULAR,
                    fontSize: 14,
                    left: 20,
                    paddingRight:
                      index == 4
                        ? 24
                        : index == 5
                        ? 40
                        : index == 3
                        ? 20
                        : index == 6
                        ? 50
                        :  index == 7
                        ? 50
                        : index == 1
                        ? 50
                        :index == 2
                        ? 50
                        :null,
                  }}>
                  {index == 0
                    ? 'Progress report'
                    : index == 1
                    ? 'Attendance'
                    :index == 2
                    ? 'Report Card'
                    : index == 3
                    ? 'Grade Predictor'
                    : index == 4
                    ? 'Contact Teacher'
                    : index == 5
                    ? 'Study Timer'
                    : index == 6
                    ? 'Pomodoro'
                    : index == 7
                    ? 'Primium'
                    : index == 8
                    ? 'Settings'
                  :null}
                </Text>
              </View>
              {index == 3  ? (
                <Image
                  source={images.lock}
                  style={[
                    moreStyle.iconstyle,
                    {height: 25, width: 25, tintColor: 'grey'},
                  ]}
                />
              ) : (
                <Icon name={'arrow-forward-ios'} size={16} color={'white'} />
              )}
              {/* </View>  */}
            </View>
          </View>
        </TouchableOpacity>
      </View>

      {/* <TouchableOpacity
        onPress={() => {
            if (index == 2) {
                navigation.navigate("ContactTeacher")
            } else if (index == 1) {
                onPress("modal")
                navigation.navigate("Gradpredictor")
            }
            else if (index == 3) {
                navigation.navigate("Studytimer")
            }
            else if (index == 4) {
                navigation.navigate("Promo")
            }
            else if (index == 5) {
                navigation.navigate("Setting")
            } else if (index == 0) {
                navigation.navigate("Reportcard")
            } 

            // Alert.alert("Screen is pending")
            else if (index == 6) {
                navigation.navigate("Attendace")
            }




        }} 
        style={{ margin: 6}}>



            <View style={[moreStyle.card, { opacity: 0.09 }]} />
            <View style={moreStyle.absoluteCard}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    
                    {newshedule ? 
                    <></>
                    // <View>
                        
                    //     <View style={{
                    //         height: 40, width: 40,
                    //         alignItems: 'center',
                    //         justifyContent: 'center',
                    //         borderRadius: 5, 
                    //         backgroundColor:index == 0 ? "red" : index == 1 ? "#4F77E4" : index == 2 ? "red": index == 3 ? "#E47DB4": 'red'
                    //     }}>
                    //         <Text style={{ fontSize: 16, color: '#fff', fontFamily: colors.BOLD }}>{index + 1}</Text>
                    //     </View>
                    // </View> 
                    
                    : 
                    newshedule1 ? <View>
                        <View style={{
                            height: 40, width: 40,
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 5, 
                        }}>
                            <Text style={{ fontSize: 16, color: '#fff', fontFamily: colors.BOLD }}>{index == 0 ? "1" : index == 1 ? "2" : index == 2 ? "3" : index == 3 ? "4" : null}</Text>
                        </View>
                    </View> :
                        <Image source={index == 0 ? images.signal : index == 1 ? images.search : index == 2 ? images.person : index == 3 ? images.clock : index == 4 ? images.world : index == 5 ? images.setting : images.atIcon} style={moreStyle.iconstyle} />}
                    {newshedule ? 
                    <></>
                    // <View style={{paddingLeft:10}}>
                    //     <Text style={{ color: '#fff', fontFamily: colors.BOLD }}>{item.courseName}</Text>
                    //     <Text style={{ color: '#fff', fontFamily: colors.REGULAR, marginTop: 5 }}>{item.building}</Text>
                    // </View>
                     : newshedule1 ? <View style={{ paddingLeft: 10 }}>
                        <Text style={{ color: '#fff', fontFamily: colors.BOLD }}>{index == 0 ? "Ap Ecconomics" : index == 1 ? "Ap English Litrature" : index == 2 ? "Ap Ecconomics" : index == 3 ? "Ap Ecconomics" : null}</Text>
                        <Text style={{ color: '#fff', fontFamily: colors.REGULAR, marginTop: 5 }}>{index == 0 ? "United state History 500" : index == 1 ? "United state History 500" : index == 2 ? "United state History 500" : index == 3 ? "United state History 500" : null}</Text>
                    </View> :
                        <Text style={{ color: '#fff', paddingLeft: 10, fontFamily: colors.REGULAR, fontSize: 14 }}>{index == 0 ? "Progress report" : index == 1 ? 'Grade Predictor' : index == 2 ? 'Contact Teacher' : index == 3 ? 'Study Timer' : index == 4 ? 'Pomodoro' : index == 5 ? 'Settings' : index == "6" ? "Attendance" : null}</Text>}
                </View>
                {newshedule ? 
<></>
//                 item?.schedule?.map(item =>{
// <Text style={{ color: '#fff', 
//                 fontSize:12,
//                 fontFamily: colors.REGULAR }}>{item.courseCode}</Text> 
//                 })
                :
                    <View>
                        {index == 1 ? <Image source={images.lock} style={[moreStyle.iconstyle, { height: 25, width: 25, tintColor: 'grey' }]} /> : <Icon name={"arrow-forward-ios"} size={16} color={"white"} />}
                    </View>
                }

            </View>

        </TouchableOpacity> */}

      <RBSheet
        ref={refRBSheet}
        height={650}
        closeOnDragDown={true}
        closeOnPressMask={false}
        customStyles={{
          container: {
            backgroundColor: 'transparent',
            // position:'absolute',
            borderRadius: 30,
          },
          //   wrapper: {
          //     // position:'absolute',
          //     // height:Dimensions.get("screen").height,
          //     // backgroundColor: "rgba(0,0,0,0.8)",
          //     backgroundColor:'red',
          //   },
          draggableIcon: {
            // top:15,
            backgroundColor: 'trasparent',
          },
        }}>
        
          <Card
            radstyle={{
              height: Dimensions.get('screen').height,
            }}
            opacityStyle={{
              alignItems: 'center',
              justifyContent: 'center',
              // opacity:0,
              backgroundColor: 'rgba(255,255,255,0.5)',
            }}>
            <View style={{alignItems: 'center',}}>
           
              <Text
                style={{
                  color: '#fff',
                  fontFamily: colors.BOLD,
                  fontSize: 16,
                  marginTop: 10,
                }}>
                Assign Class
              </Text>
              <View
                style={{
                  width: Dimensions.get('screen').width,
                  marginTop: 20,
                  paddingHorizontal: 10,
                }}>
                <FlatList
                  data={alldata}
                  renderItem={({item, index}) => {
                    return (
                      <TouchableOpacity
                        onPress={() =>
                         { 
                        navigation.navigate('Predictor',{item}),
                        refRBSheet.current.close()
                      }}
                        >
                        <View style={styles.card}>
                          <View style={styles.absoluteCard}>
                            <View>
                              <Text
                                style={{
                                  color: '#fff',
                                  fontFamily: colors.BOLD,
                                  fontSize: 15,
                                }}>
                                {item?.name.split(/(- \d+)/).reverse()[0]}
                              </Text>
                              <Text
                                style={{
                                  color: '#fff',
                                  fontFamily: colors.REGULAR,
                                  fontSize: 13,
                                  marginTop: 5,
                                  left:18
                                }}>
                                {item?.name.split(/(- \d+)/).reverse()[2]} {item?.name.split(/(- \d+)/).reverse()[1]}
                              </Text>
                            </View>
                          </View>
                        </View>
                      </TouchableOpacity>
                    );
                  }}
                />
              </View>
            </View>
          </Card>
      </RBSheet>
    </>
  );
};

export default MoreCardcomp;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    height: 70,
    // paddingHorizontal:10,
    borderRadius: 10,
    opacity: 1,
    // backgroundColor: colors.white,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    margin: 5,
    // justifyContent: 'space-between'
  },
  absoluteCard: {
    position: 'absolute',
    flexDirection: 'row',
    height: 70,
    width: '100%',
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.07)',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconstyle: {
    height: 40,
    width: 40,
  },
});
