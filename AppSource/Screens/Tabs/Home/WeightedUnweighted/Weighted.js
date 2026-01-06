import { ImageBackground, StyleSheet, Text, View, FlatList, Dimensions, ScrollView,TouchableOpacity,Image } from 'react-native'
import React,{useState,useEffect} from 'react'
import Toptext from '../../../../Component/Toptext'
import { data } from '../../../../Component/data'
import CardList from '../../../../Component/CardList'
import { colors } from '../../../../Constants/colors'
import Card from '../../../../Component/Card'
import MoreCardcomp from '../../../../Component/MoreCardcomp'
import HomeCard from '../../../../Component/HomeCard'
import { heightPercentageToDP } from 'react-native-responsive-screen'
import WeightedCard from '../../../../Component/WeigtedCard'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Header from '../../../../Component/Header'
import { images } from '../../../../Constants/images'
import { homestyle } from '../styles'
import Loading_Indicator from '../../../../Component/Loding_Indicator'
import { graderstyle } from '../../Grades/styles'
import WeightFlatlist from './WeightFlatlist'






const Weighted = ({ navigation,route }) => {
    const {header} = route.params;
    const [transcript, setTranscript] = useState([]);
    const [cumulativeGPA, setCumulativeGPA] = useState(0.0);
    const [selectedCourse, setSelectedCourse] = useState('0');
    const [gpas, setGPAs] = useState([]);
  const [loader, setLoader] = useState(false);
  const [All_Data, setAll_Data] = useState([])




    useEffect(() => {
        ALlData()
        GPA()
        _showData()
    }, [])
    

    let sem1TotalCredits = 0;
    let sem1TotalGradePoints = 0;
    let sem2TotalCredits = 0;
    let sem2TotalGradePoints = 0;
  
    const ALlData = async () => {
        setLoader(true)
        const username = '218387';
        const id = 'Orbit2005!';
  
      const apiUrl = `https://friscoisdhacapi.vercel.app/api/transcript?username=${username}&password=${id}`;
  
      try {
        const response = await fetch(apiUrl);
        const data = await response.json();
  
        setTranscript(data.studentTranscript);

        setLoader(false);
      } catch (error) {
        console.error('Fetch error:', error);
        setLoader(false);
      }
    };
    const GPA = async () => {

        const username = '218387';
        const id = 'Orbit2005!';
      const apiUrl = `https://friscoisdhacapi.vercel.app/api/gpa?username=${username}&password=${id}`;
  
      try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        setGPAs(data)
  
        // setLoader(false);
      } catch (error) {
        console.error('Fetch error:', error);
        // setLoader(false);
      }
    };

    const _showData = async(a) =>{
      const username ='218387';
      const id = 'Orbit2005!'
      const quater=1
      const apiUrl = `https://friscoisdhacapi.vercel.app/api/pastclasses?username=${username}&password=${id}&quarter=${quater}`;
    
      try {
        const response = await fetch(apiUrl);
        const data = await response.json();

          setAll_Data(data.pastClasses)



  
      } catch (error) {
        console.error('Fetch error:', error);
  
      }
    }



    // const renderItem = ({ item }) => {
    //   console.log('item:::::::',item.name)
    //     return (
       
          
    //             <TouchableOpacity 
    //             // onPress={()=>setSelectedCourse(course)}
    //             style={styles.card}
    //           >
    //             <Text style={{color:'white',fontFamily:colors.MEDIUM,fontSize:14,width:152,textAlign:'center'}}>{item.name.split(/(- \d+)/).reverse()}</Text>
    //             </TouchableOpacity>
      
    //     );
    //   };

      
    return (


        <>

{loader && <Loading_Indicator/>}

        <ImageBackground source={require("../../../../Assets/moreImg.png")} style={{ flex: 1 }}>
            <Toptext title={header} a={true} navigation={navigation} />
            <View style={{ alignItems: 'center' }}>
           <View style={{flexDirection:"row"}}>
            <View style={styles.card2}>
            <Text style={[homestyle.nametext, {left:10}]}>{'Cumulative'}</Text>
                <Text style={[homestyle.nametext, { color: '#fff', fontSize: 22, fontFamily: colors.BOLD,left: 6, }]}>{gpas.weightedGPA}</Text>
           
            </View>
            <View style={styles.card2}>
            <Text style={[homestyle.nametext, {left:10}]}>{'This year'}</Text>
                <Text style={[homestyle.nametext, { color: '#fff', fontSize: 22, fontFamily: colors.BOLD,left: 6, }]}>{gpas.unweightedGPA}</Text>
           
            </View>
           </View>

            </View>
            <View>
                <View style={{ marginHorizontal: 12, marginTop: 10 }}>
                    <View style={{
                        height: 180, backgroundColor: 'rgba(255,255,255,0.05)',
                        justifyContent: 'center',
                        paddingHorizontal: 12,
                        borderRadius: 10,
                        width: '100%'
                    }}>
                        <View style={{
                            flexDirection: 'row',
                            borderBottomWidth: 1,
                            borderBottomColor: "rgba(255,255,255,0.08)",
                            paddingVertical: 24,
                            alignItems: 'center', justifyContent: 'space-between'
                        }}>
                            <Text style={styles.texh1}>Semister 1 this year:</Text>
                            <Text style={styles.texh2}>{selectedCourse?.sem1Grade?.length>0?selectedCourse?.sem1Grade:'0.0'}</Text>
                        </View>
                        <View style={{
                            flexDirection: 'row',
                            paddingVertical: 24,
                            alignItems: 'center', justifyContent: 'space-between'
                        }}>
                            <Text style={styles.texh1}>Semister 2 this year:</Text>
                            <Text style={styles.texh2}>{selectedCourse?.sem2Grade?.length>0?selectedCourse?.sem2Grade:'0.0'}</Text>
                        </View>
                    </View>
                </View>

                <Card radstyle={{
                height: Dimensions.get("screen").height,
                width:Dimensions.get("screen").width

            }}
                opacityStyle={{
                    // alignItems: 'center',
                    // justifyContent: 'center',
                    // opacity:0,
                    backgroundColor: 'rgba(255,255,255,0.5)',

                }}
            >
   {All_Data[1]?.assignments.length != 0?
            <View style={{height:'70%'}}>
              <FlatList
                data={All_Data}
                contentContainerStyle={{ 
                  // paddingHorizontal: 10,
                  paddingBottom:50,
                  // bottom: 15 
                }}
                renderItem={({ item, index }) => {
                  return (
                    <WeightFlatlist
                    item={item}
                      navigation={navigation} />
                  )
                }}
              />
            </View>
:null}

            </Card>
              
            </View>


        </ImageBackground>

      
        
</>
    )
}

export default Weighted

const styles = StyleSheet.create({
    texh1: {
        fontFamily: colors.REGULAR,
        fontSize: 14,
        color: '#fff'
    },
    texh2: {
        fontFamily: colors.BOLD,
        fontSize: 16,
        color: '#fff'
    },
    card:{
        flexDirection: 'row',
        height: 70,
        width:340,
        borderRadius:16,
        backgroundColor:'rgba(255, 255, 255, 0.09)',
        alignItems:'center',
        borderWidth: .6,
        borderColor: 'rgba(255,255,255,0.1)',
        justifyContent:'space-between',
        margin:5
    },
    // absoluteCard:{
    //     position: 'absolute',
    //     flexDirection: 'row',
    //     height: 70,
    //     width: '100%',
    //     borderRadius: 8,
    //     alignItems: 'center',
    //     justifyContent: 'space-between',
    //     borderWidth: .6,
    //     borderColor: 'rgba(255,255,255,0.1)',
    //     borderRadius:16,

    // },
    csrdtext1:{
        fontFamily:colors.BOLD,
        fontSize:16,
        color:'white'
    },
    csrdtext2:{
        fontFamily:colors.REGULAR,
        fontSize:14,
        color:'white'
    },
    yearview:{
        backgroundColor:'rgba(255, 255, 255, 0.09)',
        width:80,
        height:30,
        borderRadius:20,
        alignItems:'center',
        justifyContent:'center',
        alignSelf:'flex-end',
        borderWidth: .6,
        borderColor: 'rgba(255,255,255,0.1)',
        margin:6
    },
    card2: {
        height: 80, backgroundColor: 'rgba(255,255,255,0.06)',
        borderRadius: 10,
        justifyContent:'space-evenly',
        margin: 4,
        width: wp(45)
      }
})