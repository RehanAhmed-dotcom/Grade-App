import { ImageBackground, StyleSheet, Text, ScrollView, Dimensions, View,FlatList, Image,TouchableOpacity} from 'react-native'
import React,{useState,useEffect} from 'react'
import { images } from '../../../../Constants/images'
import { appSheet } from '../../../../Constants/stylesheet'
import Toptext from '../Toptext'
import Card from '../Card'
import { reportStyle } from '../../Screens/Tabs/Notes/ReportCard/styles'
import { colors } from '../../Constants/colors'

const ProgressReport = ({ navigation,route}) => {
    const obj =route?.params?.obj
  
    console.log('itwm',obj)
    const [reportData, setReportData] = useState([]);
    console.log('reportdatak::::::::',reportData)

    const username = '218387';
    const id = 'Orbit2005!';


    useEffect(() => {
        if(obj){
            setReportData([obj])
        }else{
            FetchReport()
        }
      }, []);

      const FetchReport = async (page) => {
        const apiUrl = `https://friscoisdhacapi.vercel.app/api/schedule?username=${username}&password=${id}`;
      
        try {
            // setIsLoading(true)
          const response = await fetch(apiUrl);
          const data = await response.json();
      
          console.log('response of Home GTAs data', data);
      
          setReportData(data.studentSchedule);
        } catch (error) {
          console.error('Fetch error:', error);
        //   setIsLoading(false); 
        }
      };


    // const renderItem =({item})=>{
    //     return(
    //         <View style={reportStyle.cardContainer}>
    //         <View style={reportStyle.coursecard}>
    //             <View style={reportStyle.courseView}>
    //                 <Text style={reportStyle.headerText}>Course Code</Text>
    //                 <Text style={reportStyle.headerText2}>{item.courseCode}</Text>
    //             </View>
    //             <View style={reportStyle.courseView}>
    //                 <Text style={reportStyle.headerText}>Course Name</Text>
    //                 <Text style={reportStyle.headerText2}>{item.courseName}</Text>
    //             </View>
    //             <View style={reportStyle.courseView}>
    //                 <Text style={reportStyle.headerText}>Teacher Name</Text>
    //                 <Text style={reportStyle.headerText2}>{item.teacher}</Text>
    //             </View>
    //         </View>
            
    //         <View style={[reportStyle.coursecard, { marginTop: 20 }]}>
    //             <View style={reportStyle.courseView}>
    //                 <Text style={reportStyle.headerText}>Room No</Text>
    //                 <Text style={reportStyle.headerText2}>{item.room}</Text>
    //             </View>
    //             <View style={reportStyle.courseView}>
    //                 <Text style={reportStyle.headerText}>Att.Credit</Text>
    //                 <Text style={reportStyle.headerText2}>{item.periods}</Text>
    //             </View>
    //             <View style={reportStyle.courseView}>
    //                 <Text style={reportStyle.headerText}>Ern.Credit</Text>
    //                 <Text style={reportStyle.headerText2}>B +</Text>
    //             </View>
    //         </View>
    
      
    
    //     </View>
    //     )
    // }


    return (
        <ImageBackground source={require("../../Assets/moreImg.png")} style={{ flex: 1 }}>
            <Toptext
                a={true}
                navigation={navigation}
                title={"Progress Report"}

            />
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
                style={{ bottom: 13 }}
            >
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
                }}>This may be because progress report are currently unavailable. Visit your HAC website using a browser to check. </Text>
                <TouchableOpacity
                style={{width:100,height:30,borderRadius:20,backgroundColor:colors.PrimaryColor,alignItems:'center',justifyContent:'center'}}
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
            </Card>



        </ImageBackground>
    )
}

export default ProgressReport

const styles = StyleSheet.create({})