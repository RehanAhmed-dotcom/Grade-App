import {
  StyleSheet,
  Text,
  View,
  Switch,
  FlatList,
  Image,
  TouchableOpacity,
  Modal,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import Header from './Header';
import {images} from '../Constants/images';
import {colors} from '../Constants/colors';
import GradPredictorComp from './MoreTab/GradPredictorComp';
import {widthPercentageToDP} from 'react-native-responsive-screen';
import {AllGetAPI, UpdateApi} from './API/Fetch_Api';
import {TabRouter} from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {ProgressCircle} from 'react-native-svg-charts';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Modal_planner from './Modal_planner';
import Loading_Indicator from './Loding_Indicator';

const Assignmentcards = ({
  Planner,
  state,
  bell,
  index,
  datas,
  overdueData,
  currentData,
  show,
  changer
}) => {
  // console.log('state',state)

  const [newDatasss, setNewData] = useState([]);
  // const toggleSwitch = () => setIsEnabled(previousState => !previousState);
  const [newDatasss2, setNewData2] = useState([]);
  const [newDatasss3, setNewData3] = useState([]);
  const [checked, setChecked] = useState(false);
  const [Detail_modal, setDetail_modal] = useState(false);
  const [pushData, setPushData] = useState('');
  const [loader, setloader] = useState(false);
  // const toggleSwitch2 = () => setIsEnabled(previousState => !previousState);
  // // console.log('isEnabled',isEnabled)

  // const handleToggleSwitch = (id) => {
  //     // console.log('iddddd',id)
  //     toggleSwitch()
  //   };

  //   const  ="50.0"
  console.log('newDatasss2',newDatasss2)
  console.log('overdueData',overdueData)
  console.log('currentData',currentData)


 

  const grades = ['20', '64', '19', '90', '55'];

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

  const update = async ide => {
    UpdateApi({url: `updatebell/${ide}`})
      .then(res => {
        //    console.log('response of bell on of ',res)
        setNewData(res.data);
      })
      .catch(err => {
        console.log('err in dob error', err);
      });
  };
  // const updatereminder = async (ide) => {
  //   console.log('ide',ide)
  //   setloader(true)
  //   UpdateApi({url: `updatereminder/${ide}`})
  //     .then(res => {
  //       console.log('response of bell on of ', res);
  //       setNewData2(res.data);
  //       setloader(false)
  //     })
  //     .catch(err => {
  //       console.log('err in dob error', err);
  //       setloader(false)
  //     });
  // };
  // const updatereminder2 = async (ide) => {
  //   console.log('ide',ide)
  //   setloader(true)
  //   UpdateApi({url: `updatereminder/${ide}`})
  //     .then(res => {
  //       console.log('response of bell on of ', res);
  //       setNewData3(res.data);
  //       setloader(false)
  //     })
  //     .catch(err => {
  //       console.log('err in dob error', err);
  //       setloader(false)
  //     });
  // };



  const img = [images.home1, images.home2, images.home3, images.home4];

  const renderItem = ({item, index}) => {

    console.log('item::::::::::::',item)
    return (
     item.category == 'Homework' && state == 0?
     ( 
     <View
        style={[
          styles.card,
          {
            height: 65,
            backgroundColor: 'rgba(255,255,255,0.07)',
            width: wp(93),
            marginVertical: 5,
            alignSelf: 'center',
          },
        ]}>
        <TouchableOpacity 
           onPress={() => {
            setDetail_modal(true), setPushData(item);
          }}
        style={styles.card2}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Header
              icon1={images.rDoc}
              cardstyle={{borderRadius: 0}}
              style={{
                height: 47,
                // tintColor:index == 0 ? 'red':'green',
                width: 46,
                resizeMode: 'contain',
              }}
            />
            <View style={{right: 7}}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Text
                  style={{
                    color: 'white',
                    fontSize: 12,
                    fontFamily: colors.BOLD,
                  }}>
                  {item?.heading + ' .'}
                </Text>
                <Text
                  style={{
                    // left:5,
                    fontSize: 10,
                    color: '#cbd5e1',
                    top: 1,
                    fontFamily: colors.REGULAR,
                    marginLeft: 10,
                  }}>
                  {item?.date}
                </Text>
              </View>
              <Text
                style={{
                  color: 'white',
                  fontFamily: colors.REGULAR,
                  fontSize: 12,
                  marginTop: 3,
                  width: 220,
                }}>
                {item.description.length > 50
                  ? item.description.substring(0, 50) + '...'
                  : item.description}
              </Text>
            </View>

            {show == 0 ? (
              <View>
                {item.status ==  0? (
                  <TouchableOpacity onPress={() => changer(item.id)}>
                    <Image
                      style={{width: 20, height: 20}}
                      source={images.check}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                ) : item.status == 1?
                (
                  <TouchableOpacity onPress={() => changer(item.id)}>
                    <Image
                      style={{width: 20, height: 20}}
                      source={images.uncheck}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                ):null}
              </View>
            ) : null}
          </View>

          {state === 0 ? (
            <View style={{right: 10}}>
              {/* {item.grade !== null && ( */}
              <>
                {/* <ProgressCircle
                      style={{height: 45, width: 45}}
                      progress={40 / 100}
                      progressColor={item.score ? getCircleColor(item.score) : 'gray'}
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
                    </Text> */}
              </>
              {/* )} */}
            </View>
          ) : null}

          {state === 1 ? (
            <View style={{right: 10}}>
              <Switch
                trackColor={{false: 'grey', true: '#cbd5e1'}}
                thumbColor={'#22C55E'}
                ios_backgroundColor="#3e3e3e"
                value={item.status == 1 ? true : false}
                onValueChange={() => changer(item.id)}
              />
            </View>
          ) : null}

          {/* <View style={{ marginRight: 4}}>
                    {state == 0 && Planner ? 
                    <GradPredictorComp gradePredictor={true} 
                    Planner={Planner}
                    /> :
                        bell ? <Switch
                            trackColor={{ false: 'grey', true: "#cbd5e1" }}
                            thumbColor={isEnabled ? '#22C55E' : '#cbd5e1'}
                            ios_backgroundColor="#3e3e3e"
                            onValueChange={toggleSwitch}
                            value={isEnabled}
                        /> :
                            <View style={{right:2}}>
                                <View style={styles.dayBox} />
                                <View style={{position:'absolute',top:6,left:10}}>
                                    <Text style={{ color:index == 0 ? "#38bdf8":"#4ade80", fontSize: 12, fontFamily: colors.REGULAR }}>{index == 0 ? "3 Days Left" : "6 Days Left"}</Text>
          
                                </View>
                            </View>
          
                    }
          
                </View> */}
        </TouchableOpacity>
      </View>
      )
      
      : item.category == 'Reminder' && state == 1?
      ( 
        <View
           style={[
             styles.card,
             {
               height: 65,
               backgroundColor: 'rgba(255,255,255,0.07)',
               width: wp(93),
               marginVertical: 5,
               alignSelf: 'center',
             },
           ]}>
           <TouchableOpacity 
              onPress={() => {
               setDetail_modal(true), setPushData(item);
             }}
           style={styles.card2}>
             <View style={{flexDirection: 'row', alignItems: 'center'}}>
               <Header
                 icon1={images.rDoc}
                 cardstyle={{borderRadius: 0}}
                 style={{
                   height: 47,
                   // tintColor:index == 0 ? 'red':'green',
                   width: 46,
                   resizeMode: 'contain',
                 }}
               />
               <View style={{right: 7}}>
                 <View style={{flexDirection: 'row', alignItems: 'center'}}>
                   <Text
                     style={{
                       color: 'white',
                       fontSize: 12,
                       fontFamily: colors.BOLD,
                     }}>
                     {item?.heading + ' .'}
                   </Text>
                   <Text
                     style={{
                       // left:5,
                       fontSize: 10,
                       color: '#cbd5e1',
                       top: 1,
                       fontFamily: colors.REGULAR,
                       marginLeft: 10,
                     }}>
                     {item?.date}
                   </Text>
                 </View>
                 <Text
                   style={{
                     color: 'white',
                     fontFamily: colors.REGULAR,
                     fontSize: 12,
                     marginTop: 3,
                     width: 220,
                   }}>
                   {item.description.length > 50
                     ? item.description.substring(0, 50) + '...'
                     : item.description}
                 </Text>
               </View>
   
               {/* {show == 0 ? (
                 <View>
                   {checked ? (
                     <TouchableOpacity onPress={() => setChecked(!checked)}>
                       <Image
                         style={{width: 20, height: 20}}
                         source={images.check}
                         resizeMode="contain"
                       />
                     </TouchableOpacity>
                   ) : (
                     <TouchableOpacity onPress={() => setChecked(!checked)}>
                       <Image
                         style={{width: 20, height: 20}}
                         source={images.uncheck}
                         resizeMode="contain"
                       />
                     </TouchableOpacity>
                   )}
                 </View>
               ) : null} */}
             </View>
   
             {state === 0 ? (
               <View style={{right: 10}}>
                 {/* {item.grade !== null && ( */}
                 <>
                   {/* <ProgressCircle
                         style={{height: 45, width: 45}}
                         progress={40 / 100}
                         progressColor={item.score ? getCircleColor(item.score) : 'gray'}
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
                       </Text> */}
                 </>
                 {/* )} */}
               </View>
             ) : null}
   
             {state === 1 ? (
               <View style={{right: 10}}>
                 <Switch
                   trackColor={{false: 'grey', true: '#cbd5e1'}}
                   thumbColor={'#22C55E'}
                   ios_backgroundColor="#3e3e3e"
                   value={item.status == 1 ? true : false}
                   onValueChange={() => changer(item.id)}
                 />
               </View>
             ) : null}
   
             {/* <View style={{ marginRight: 4}}>
                       {state == 0 && Planner ? 
                       <GradPredictorComp gradePredictor={true} 
                       Planner={Planner}
                       /> :
                           bell ? <Switch
                               trackColor={{ false: 'grey', true: "#cbd5e1" }}
                               thumbColor={isEnabled ? '#22C55E' : '#cbd5e1'}
                               ios_backgroundColor="#3e3e3e"
                               onValueChange={toggleSwitch}
                               value={isEnabled}
                           /> :
                               <View style={{right:2}}>
                                   <View style={styles.dayBox} />
                                   <View style={{position:'absolute',top:6,left:10}}>
                                       <Text style={{ color:index == 0 ? "#38bdf8":"#4ade80", fontSize: 12, fontFamily: colors.REGULAR }}>{index == 0 ? "3 Days Left" : "6 Days Left"}</Text>
             
                                   </View>
                               </View>
             
                       }
             
                   </View> */}
           </TouchableOpacity>
         </View>
         )
         :null
    )
  };

  const renderItem2 = ({item, index}) => {
    return (
      item.category == 'Homework' && state == 0?
      ( 
      <View
         style={[
           styles.card,
           {
             height: 65,
             backgroundColor: 'rgba(255,255,255,0.07)',
             width: wp(93),
             marginVertical: 5,
             alignSelf: 'center',
           },
         ]}>
         <TouchableOpacity 
            onPress={() => {
             setDetail_modal(true), setPushData(item);
           }}
         style={styles.card2}>
           <View style={{flexDirection: 'row', alignItems: 'center'}}>
             <Header
               icon1={images.rDoc}
               cardstyle={{borderRadius: 0}}
               style={{
                 height: 47,
                 // tintColor:index == 0 ? 'red':'green',
                 width: 46,
                 resizeMode: 'contain',
               }}
             />
             <View style={{right: 7}}>
               <View style={{flexDirection: 'row', alignItems: 'center'}}>
                 <Text
                   style={{
                     color: 'white',
                     fontSize: 12,
                     fontFamily: colors.BOLD,
                   }}>
                   {item?.heading + ' .'}
                 </Text>
                 <Text
                   style={{
                     // left:5,
                     fontSize: 10,
                     color: '#cbd5e1',
                     top: 1,
                     fontFamily: colors.REGULAR,
                     marginLeft: 10,
                   }}>
                   {item?.date}
                 </Text>
               </View>
               <Text
                 style={{
                   color: 'white',
                   fontFamily: colors.REGULAR,
                   fontSize: 12,
                   marginTop: 3,
                   width: 220,
                 }}>
                 {item.description.length > 50
                   ? item.description.substring(0, 50) + '...'
                   : item.description}
               </Text>
             </View>
 
             {show == 0 ? (
               <View>
                 {item.status === 0 ? (
                   <TouchableOpacity onPress={() => changer(item.id)}>
                     <Image
                       style={{width: 20, height: 20}}
                       source={images.check}
                       resizeMode="contain"
                     />
                   </TouchableOpacity>
                 ) : item.status === 1?
                 (
                   <TouchableOpacity onPress={() => changer(item.id)}>
                     <Image
                       style={{width: 20, height: 20}}
                       source={images.uncheck}
                       resizeMode="contain"
                     />
                   </TouchableOpacity>
                 ):null}
               </View>
             ) : null}
           </View>
 
           {state === 0 ? (
             <View style={{right: 10}}>
               {/* {item.grade !== null && ( */}
               <>
                 {/* <ProgressCircle
                       style={{height: 45, width: 45}}
                       progress={40 / 100}
                       progressColor={item.score ? getCircleColor(item.score) : 'gray'}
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
                     </Text> */}
               </>
               {/* )} */}
             </View>
           ) : null}
 
           {/* {state === 1 ? (
             <View style={{right: 10}}>
               <Switch
                 trackColor={{false: 'grey', true: '#cbd5e1'}}
                 thumbColor={'#22C55E'}
                 ios_backgroundColor="#3e3e3e"
                 value={item.status == 1 ? true : false}
                 onValueChange={() => changer(item.id)}
               />
             </View>
           ) : null} */}
 
           {/* <View style={{ marginRight: 4}}>
                     {state == 0 && Planner ? 
                     <GradPredictorComp gradePredictor={true} 
                     Planner={Planner}
                     /> :
                         bell ? <Switch
                             trackColor={{ false: 'grey', true: "#cbd5e1" }}
                             thumbColor={isEnabled ? '#22C55E' : '#cbd5e1'}
                             ios_backgroundColor="#3e3e3e"
                             onValueChange={toggleSwitch}
                             value={isEnabled}
                         /> :
                             <View style={{right:2}}>
                                 <View style={styles.dayBox} />
                                 <View style={{position:'absolute',top:6,left:10}}>
                                     <Text style={{ color:index == 0 ? "#38bdf8":"#4ade80", fontSize: 12, fontFamily: colors.REGULAR }}>{index == 0 ? "3 Days Left" : "6 Days Left"}</Text>
           
                                 </View>
                             </View>
           
                     }
           
                 </View> */}
         </TouchableOpacity>
       </View>
       )
       
       : item.category == 'Reminder' && state == 1?
       ( 
         <View
            style={[
              styles.card,
              {
                height: 65,
                backgroundColor: 'rgba(255,255,255,0.07)',
                width: wp(93),
                marginVertical: 5,
                alignSelf: 'center',
              },
            ]}>
            <TouchableOpacity 
               onPress={() => {
                setDetail_modal(true), setPushData(item);
              }}
            style={styles.card2}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Header
                  icon1={images.rDoc}
                  cardstyle={{borderRadius: 0}}
                  style={{
                    height: 47,
                    // tintColor:index == 0 ? 'red':'green',
                    width: 46,
                    resizeMode: 'contain',
                  }}
                />
                <View style={{right: 7}}>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Text
                      style={{
                        color: 'white',
                        fontSize: 12,
                        fontFamily: colors.BOLD,
                      }}>
                      {item?.heading + ' .'}
                    </Text>
                    <Text
                      style={{
                        // left:5,
                        fontSize: 10,
                        color: '#cbd5e1',
                        top: 1,
                        fontFamily: colors.REGULAR,
                        marginLeft: 10,
                      }}>
                      {item?.date}
                    </Text>
                  </View>
                  <Text
                    style={{
                      color: 'white',
                      fontFamily: colors.REGULAR,
                      fontSize: 12,
                      marginTop: 3,
                      width: 220,
                    }}>
                    {item.description.length > 50
                      ? item.description.substring(0, 50) + '...'
                      : item.description}
                  </Text>
                </View>
    
                {/* {show == 0 ? (
                  <View>
                    {checked ? (
                      <TouchableOpacity onPress={() => (!checked)}>
                        <Image
                          style={{width: 20, height: 20}}
                          source={images.check}
                          resizeMode="contain"
                        />
                      </TouchableOpacity>
                    ) : (
                      <TouchableOpacity onPress={() => setChecked(!checked)}>
                        <Image
                          style={{width: 20, height: 20}}
                          source={images.uncheck}
                          resizeMode="contain"
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                ) : null} */}
              </View>
    
              {state === 0 ? (
                <View style={{right: 10}}>
                  {/* {item.grade !== null && ( */}
                  <>
                    {/* <ProgressCircle
                          style={{height: 45, width: 45}}
                          progress={40 / 100}
                          progressColor={item.score ? getCircleColor(item.score) : 'gray'}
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
                        </Text> */}
                  </>
                  {/* )} */}
                </View>
              ) : null}
    
              {state === 1 ? (
                <View style={{right: 10}}>
                  <Switch
                    trackColor={{false: 'grey', true: '#cbd5e1'}}
                    thumbColor={'#22C55E'}
                    ios_backgroundColor="#3e3e3e"
                    value={item.status == 1 ? true : false}
                    onValueChange={() => changer(item.id)}
                  />
                </View>
              ) : null}
    
              {/* <View style={{ marginRight: 4}}>
                        {state == 0 && Planner ? 
                        <GradPredictorComp gradePredictor={true} 
                        Planner={Planner}
                        /> :
                            bell ? <Switch
                                trackColor={{ false: 'grey', true: "#cbd5e1" }}
                                thumbColor={isEnabled ? '#22C55E' : '#cbd5e1'}
                                ios_backgroundColor="#3e3e3e"
                                onValueChange={toggleSwitch}
                                value={isEnabled}
                            /> :
                                <View style={{right:2}}>
                                    <View style={styles.dayBox} />
                                    <View style={{position:'absolute',top:6,left:10}}>
                                        <Text style={{ color:index == 0 ? "#38bdf8":"#4ade80", fontSize: 12, fontFamily: colors.REGULAR }}>{index == 0 ? "3 Days Left" : "6 Days Left"}</Text>
              
                                    </View>
                                </View>
              
                        }
              
                    </View> */}
            </TouchableOpacity>
          </View>
          )
          :null
     )
  };
  const renderItem3 = ({item, index}) => {
    return (
   item.category == 'Reminder'  ?( <View style={{flex: 1}}>
        <View
          style={[
            styles.card,
            {
              height: 60,
              backgroundColor: 'rgba(255,255,255,0.07)',
              width: wp(93),
              marginVertical: 5,
              alignSelf: 'center',
            },
          ]}>
          <View style={styles.card2}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Header
                icon1={img[index % img.length]}
                cardstyle={{borderRadius: 5}}
                style={{
                  height: 45,
                  // tintColor:index == 0 ? 'red':'green',
                  width: 45,
                  resizeMode: 'contain',
                }}
              />
              <View style={{right: 7}}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text
                    style={{
                      color: 'white',
                      fontSize: 11,
                      fontFamily: colors.BOLD,
                    }}>
                    {item?.subject}
                  </Text>
                  <Text
                    style={{
                      left: 5,
                      fontSize: 9,
                      color: '#cbd5e1',
                      top: 1,
                      fontFamily: colors.REGULAR,
                    }}>
                    {item?.date}
                  </Text>
                </View>
                <Text
                  style={{
                    color: 'white',
                    fontFamily: colors.REGULAR,
                    fontSize: 12,
                    marginTop: 5,
                  }}>
                  {item?.time_from} to {item?.time_to}
                </Text>
                {/* : <Text style={{ color: 'white', 
                        fontFamily: colors.REGULAR, 
                        marginTop:4,
                        fontSize: 12 }}>United State History 500 Words</Text> */}
              </View>
            </View>

            <View style={{right: 10}}>
              <Switch
                trackColor={{false: 'grey', true: '#cbd5e1'}}
                thumbColor={'#22C55E'}
                ios_backgroundColor="#3e3e3e"
                value={item.status == 1 ? true : false}
                onValueChange={() => update(item.id)}
              />
            </View>

            {/* <View style={{ marginRight: 4}}>
                    {state == 0 && Planner ? 
                    <GradPredictorComp gradePredictor={true} 
                    Planner={Planner}
                    /> :
                        bell ? <Switch
                            trackColor={{ false: 'grey', true: "#cbd5e1" }}
                            thumbColor={isEnabled ? '#22C55E' : '#cbd5e1'}
                            ios_backgroundColor="#3e3e3e"
                            onValueChange={toggleSwitch}
                            value={isEnabled}
                        /> :
                            <View style={{right:2}}>
                                <View style={styles.dayBox} />
                                <View style={{position:'absolute',top:6,left:10}}>
                                    <Text style={{ color:index == 0 ? "#38bdf8":"#4ade80", fontSize: 12, fontFamily: colors.REGULAR }}>{index == 0 ? "3 Days Left" : "6 Days Left"}</Text>
          
                                </View>
                            </View>
          
                    }
          
                </View> */}
          </View>
        </View>
      </View>):null
    );
  };


  const renderItem4 = ({item, index}) => {
    return (
  <View style={{flex: 1}}>
        <View
          style={[
            styles.card,
            {
              height: 60,
              backgroundColor: 'rgba(255,255,255,0.07)',
              width: wp(93),
              marginVertical: 5,
              alignSelf: 'center',
            },
          ]}>
          <View style={styles.card2}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Header
                icon1={img[index % img.length]}
                cardstyle={{borderRadius: 5}}
                style={{
                  height: 45,
                  // tintColor:index == 0 ? 'red':'green',
                  width: 45,
                  resizeMode: 'contain',
                }}
              />
              <View style={{right: 7}}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text
                    style={{
                      color: 'white',
                      fontSize: 11,
                      fontFamily: colors.BOLD,
                    }}>
                    {item?.subject}
                  </Text>
                  <Text
                    style={{
                      left: 5,
                      fontSize: 9,
                      color: '#cbd5e1',
                      top: 1,
                      fontFamily: colors.REGULAR,
                    }}>
                    {item?.date}
                  </Text>
                </View>
                <Text
                  style={{
                    color: 'white',
                    fontFamily: colors.REGULAR,
                    fontSize: 12,
                    marginTop: 5,
                  }}>
                  {item?.time_from} to {item?.time_to}
                </Text>
                {/* : <Text style={{ color: 'white', 
                        fontFamily: colors.REGULAR, 
                        marginTop:4,
                        fontSize: 12 }}>United State History 500 Words</Text> */}
              </View>
            </View>

            <View style={{right: 10}}>
              <Switch
                trackColor={{false: 'grey', true: '#cbd5e1'}}
                thumbColor={'#22C55E'}
                ios_backgroundColor="#3e3e3e"
                value={item.status == 1 ? true : false}
                onValueChange={() => update(item.id)}
              />
            </View>

            {/* <View style={{ marginRight: 4}}>
                    {state == 0 && Planner ? 
                    <GradPredictorComp gradePredictor={true} 
                    Planner={Planner}
                    /> :
                        bell ? <Switch
                            trackColor={{ false: 'grey', true: "#cbd5e1" }}
                            thumbColor={isEnabled ? '#22C55E' : '#cbd5e1'}
                            ios_backgroundColor="#3e3e3e"
                            onValueChange={toggleSwitch}
                            value={isEnabled}
                        /> :
                            <View style={{right:2}}>
                                <View style={styles.dayBox} />
                                <View style={{position:'absolute',top:6,left:10}}>
                                    <Text style={{ color:index == 0 ? "#38bdf8":"#4ade80", fontSize: 12, fontFamily: colors.REGULAR }}>{index == 0 ? "3 Days Left" : "6 Days Left"}</Text>
          
                                </View>
                            </View>
          
                    }
          
                </View> */}
          </View>
        </View>
      </View>
    );
  };

  const modalclose = () => {
    setDetail_modal(false);
  };
  return (
    <>
      {Detail_modal && <Modal_planner item={pushData} close={modalclose} />}
      {loader && <Loading_Indicator/>}
      <View style={{}}>
        <FlatList
        nestedScrollEnabled={true}
          data={currentData?currentData:null}
          renderItem={renderItem}
        />
      </View>
      <View>
        <FlatList
          nestedScrollEnabled={true}
          data={overdueData?overdueData:null}
          renderItem={renderItem2}
        />
      </View>

      {/* <View>
        <FlatList
          nestedScrollEnabled={true}
          data={datas}
          renderItem={renderItem3}
          //      ListEmptyComponent={() => (
          //       <View style={{ alignItems: 'center',marginLeft:100}}>
          //         <Text style={{fontSize:12,color:'white',fontFamily:Colors.MEDIUM}}>No upcommming assignmnets</Text>
          //       </View>
          // )}
        />
      </View> */}
      <View>
        <FlatList
          nestedScrollEnabled={true}
          data={datas}
          renderItem={renderItem4}
          //      ListEmptyComponent={() => (
          //       <View style={{ alignItems: 'center',marginLeft:100}}>
          //         <Text style={{fontSize:12,color:'white',fontFamily:Colors.MEDIUM}}>No upcommming assignmnets</Text>
          //       </View>
          // )}
        />
      </View>
    </>
  );
};

export default Assignmentcards;

const styles = StyleSheet.create({
  card: {
    height: 60,
    // marginTop: 10,
    borderWidth: 0.5,
    borderColor: 'grey',
    margin: 4,
    // backgroundColor: colors.tabbarcolor,
    borderRadius: 10,
    justifyContent: 'center',
  },
  dayBox: {
    height: 30,
    width: 80,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#38bdf8',
    opacity: 0.07,
  },
  card2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
