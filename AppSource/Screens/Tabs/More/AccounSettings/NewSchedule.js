import {
  ImageBackground,
  StyleSheet,
  FlatList,
  Text,
  Dimensions,
  ScrollView,
  View,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {images} from '../../../../Constants/images';
import Toptext from '../../../../Component/Toptext';
import MoreCardcomp from '../../../../Component/MoreCardcomp';
import Card from '../../../../Component/Card';
import {colors} from '../../../../Constants/colors';
import {moreStyle} from '../styles';
import Button from '../../../../Component/Button';

const NewSchedule = ({navigation}) => {
  const [schduleData, setschduleData] = useState();
  const [sepsc, setssepsc] = useState([]);

  const username = '218387';
  const id = 'Orbit2005!';

  useEffect(() => {
    Fetchschedule();
  }, []);

  const studentdata = async dt => {
    const uniqueCombinations = [
      ...new Set(
        dt.map(item => ({day: item.days, markingPeriods: item.markingPeriods})),
      ),
    ];

    const uniqueData = [];
    const seen = new Set();

    uniqueCombinations.forEach(item => {
      const key = JSON.stringify(item);
      if (!seen.has(key)) {
        seen.add(key);
        uniqueData.push(item);
      }
    });

    const separatedSchedules = await uniqueData.map(obj => {
      return {
        day: obj.day,
        periods: obj.markingPeriods,
        schedule: dt.filter(
          item =>
            item.days === obj.day && item.markingPeriods === obj.markingPeriods,
        ),
      };
    });

    const sortedData = await separatedSchedules.sort((a, b) => {
      const dayA = a.day.toUpperCase(); // Convert to uppercase for case-insensitive sorting
      const dayB = b.day.toUpperCase();
      return dayA.localeCompare(dayB);
    });

    setssepsc(sortedData);
  };

  const Fetchschedule = async () => {
    const apiUrl = `https://friscoisdhacapi.vercel.app/api/schedule?username=${username}&password=${id}`;

    try {
      // setIsLoading(true)
      const response = await fetch(apiUrl);
      const data = await response.json();

      //   console.log('response of Schedule  data', data);
      setschduleData(data.studentSchedule);
      studentdata(data.studentSchedule);
    } catch (error) {
      console.error('Fetch error:', error);
      //   setIsLoading(false);
    }
  };

  // const renderItem = ({item, index}) => {
  //   return (
  //     <>
  //       <View style={{flexDirection: 'row', alignItems: 'center',marginTop:10,}}>
  //         <Text
  //           style={{
  //             color: '#fff',
  //             fontFamily: colors.BOLD,
  //             padding: 4,
  //             fontSize: 16,
  //             paddingLeft: 8,
  //           }}>
  //           {item.day + ' Day'}
  //         </Text>
  //         <Text
  //           style={{
  //             color: '#fff',
  //             fontFamily: colors.BOLD,
  //             padding: 4,
  //             fontSize: 16,
  //             paddingLeft: 8,
  //           }}>
  //           {item.periods}
  //         </Text>
  //       </View>
  //       {item.schedule.map((obj, index) => {
  //         // console.log('kjnkjk.mlkl.', obj);
  //         return (
  //           <TouchableOpacity 
  //           onPress={()=>navigation.navigate("Reportcard",{obj})}
  //           style={[moreStyle.card, {margin: 5,  opacity: 0.9,backgroundColor:'rgba(255,255,255,0.06)',}]}>
  //             <View style={{flexDirection: 'row',justifyContent:'space-between',width:'100%'}}>
  //               <View
  //                 style={{
  //                   height: 40,
  //                   width: 40,
  //                   alignItems: 'center',
  //                   justifyContent: 'center',
  //                   borderRadius: 5,
  //                   backgroundColor:
  //                     index == 0
  //                       ? '#4ADE80'
  //                       : index == 1
  //                       ? '#4F77E4'
  //                       : index == 2
  //                       ? '#FB923C'
  //                       : index == 3
  //                       ? '#E47DB4'
  //                       : '#4ADE80',
  //                 }}>
  //                 <Text
  //                   style={{
  //                     fontSize: 16,
  //                     color: '#fff',
  //                     fontFamily: colors.BOLD,
  //                   }}>
  //                   {index + 1}
  //                 </Text>
  //               </View>

  //               <View style={{width:170,right:5,height:35,justifyContent:'space-between'}}>
  //                 <Text
  //                   style={{
  //                     color: '#fff',
  //                     fontFamily: colors.BOLD,
  //                     fontSize: 12,
  //                   }}>
  //                   {obj.courseName}
  //                 </Text>
  //                 <Text
  //                   style={{
  //                     color: '#fff',
  //                     fontFamily: colors.REGULAR,
  //                     fontSize: 12,
                   
  //                   }}>
  //                   {obj.building}
  //                 </Text>
  //               </View>

  //               <View style={{right:5,alignSelf:'flex-end'}}>
  //                 <Text
  //                   style={{
  //                     color: '#fff',
  //                     fontFamily: colors.REGULAR,
  //                     fontSize: 10,

  //                   }}>{obj.courseCode}
  //                 </Text>
  //               </View>
  //             </View>
  //           </TouchableOpacity>
  //         );
  //       })}
  //     </>
  //   );
  // };

  return (
    <ImageBackground source={require("../../../../Assets/moreImg.png")} style={{ flex: 1 }}>
    <Toptext a={true} title={"Acknowledgment"} navigation={navigation} />
   <ScrollView>
   <View style={{ padding: 12, paddingHorizontal: 16 }}>
       <Text style={{ 
       color: '#fff',
        fontFamily: colors.BOLD, fontSize: 14 
        
        }}>
           1-Lorem ipsum
       </Text>
       <Text style={{ color: '#fff', 
       opacity:.7,
       fontFamily: colors.REGULAR, paddingTop: 10 }}>
           Lorem Ipsum is simply dummy text of the printing and typesetting industry.
           Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
           when an unknown printer took a galley of type and scrambled it to make a type specimen book.
           It has survived not only five centuries, but also the leap into electronic typesetting,
           remaining essentially unchanged. It was popularised in the 1960s with the release of
           Letraset sheets containing Lorem Ipsum passages, and more recently with desktop
           publishing software like Aldus PageMaker including versions of Lorem Ipsum.
       </Text>
       <Text style={{  color: '#fff',
        fontFamily: colors.BOLD, fontSize: 14 ,marginTop:16 }}>
           2-Lorem ipsum
       </Text>
       <Text style={{ color: '#fff', fontFamily: colors.REGULAR,
       opacity:.7,
       paddingTop: 10 }}>
           Lorem Ipsum is simply dummy text of the printing and typesetting industry.
           Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
           when an unknown printer took a galley of type and scrambled it to make a type specimen book.
           It has survived not only five centuries, but also the leap into electronic typesetting,
           remaining essentially unchanged. It was popularised in the 1960s with the release of
           Letraset sheets containing Lorem Ipsum passages, and more recently with desktop
           publishing software like Aldus PageMaker including versions of Lorem Ipsum.
       </Text>
       <Text style={{  color: '#fff',
        fontFamily: colors.BOLD, fontSize: 14 ,marginTop:16 }}>
           3-Lorem ipsum
       </Text>
       <Text style={{ color: '#fff',
       opacity:.7,
       fontFamily: colors.REGULAR, paddingTop: 10 }}>
           Lorem Ipsum is simply dummy text of the printing and typesetting industry.
           Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
           when an unknown printer took a galley of type and scrambled it to make a type specimen book.
           It has survived not only five centuries, but also the leap into electronic typesetting,
           remaining essentially unchanged. It was popularised in the 1960s with the release of
           Letraset sheets containing Lorem Ipsum passages, and more recently with desktop
           publishing software like Aldus PageMaker including versions of Lorem Ipsum.
       </Text>

       <Button
       style={{marginTop:10}}
       title={"Accept"}
       onPress={()=>navigation.navigate("Premium")}
       />


   </View>
   </ScrollView>
</ImageBackground>
//     <ImageBackground
//       source={require('../../../../Assets/moreImg.png')}
//       style={{flex: 1}}>
//       <Toptext title={'Schedule'} a={true} navigation={navigation} />
//       {/* <View style={appSheet.container}> */}

//       <Card
//         radstyle={{
//           height: Dimensions.get('screen').height,
//         }}
//         opacityStyle={{
//           alignItems: 'center',
//           justifyContent: 'center',
//           // opacity:0,
//           backgroundColor: 'rgba(255,255,255,0.5)',
//         }}
//         // style={{ bottom: 20 }}
//       >
//         {/* {sepsc?.map((item)=>{
//     return(
//         <>
// <Text style={{ color: '#fff', fontFamily: colors.BOLD, padding: 4, fontSize: 16, paddingLeft: 8 }}>{item.day}</Text>
// </>
//     )
// })} */}

//         {/* {sepsc?.map((item, index) => {
//                         return (
//                             <MoreCardcomp
//                                 newshedule={true}
//                                 item={item} 
//                                 index={index}
//                                 navigation={navigation} />
//                         )
//                     })} */}
//         <View style={{height: '43%'}}>
//           <FlatList
//             data={sepsc}
//             renderItem={renderItem}
//             keyExtractor={item => item.id}
//             // extraData={selectedId}
//           />
//         </View>

//         {/* <Text style={{ color: '#fff', fontFamily: colors.BOLD, 
//                     marginTop:8,
//                     padding: 4, 
                    
//                     fontSize: 16, paddingLeft: 8 }}>B Day - Q1,Q2</Text>
//                     {["1", "2", "3"].map((item, index) => {
//                         return (
//                             <MoreCardcomp
//                                 newshedule={true}
//                                 index={index} navigation={navigation} />
//                         )
//                     })} */}
//       </Card>

//       {/* </View> */}
//     </ImageBackground>
  );
};

export default NewSchedule;

const styles = StyleSheet.create({});
