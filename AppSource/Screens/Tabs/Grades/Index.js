import { FlatList, StyleSheet, ImageBackground, View, Text, Image, Dimensions, ScrollView } from 'react-native'
import React, { useState,useEffect} from 'react'
import GradesCard from '../../../Component/GradesCard'
import { gradeData } from '../../../Component/gradeData'
import { graderstyle } from './styles'
import { colors } from '../../../Constants/colors'
import Card from '../../../Component/Card'
import HeadText from '../../../Component/HeadText'
import Toptext from '../../../Component/Toptext'
import { images } from '../../../Constants/images'
import { appSheet } from '../../../Constants/stylesheet'
import Button from '../../../Component/Button'
import Loading_Indicator from '../../../Component/Loding_Indicator'


const Index = ({ navigation }) => {
  const [state, setstate] = useState('')
  const [loader, setLoader] = useState(false)
// console.log('state data::',state)

  const [All_Data, setAll_Data] = useState([])


  const setState = (a) => {
    setstate(a)
  }


  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      _showData(0)
  
    });
    return unsubscribe;
  }, [navigation]);

  


  
   
    

    const _showData = async(a) =>{
      setLoader(true)
      const username ='218387';
      const id = 'Orbit2005!'
      const quater=a == 0?1 :a== 1? 2:a == 2 ? 3 :a==3? 4 :null
      const apiUrl = `https://friscoisdhacapi.vercel.app/api/pastclasses?username=${username}&password=${id}&quarter=${quater}`;
    
      try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        setAll_Data(data.pastClasses)
        setLoader(false)

  
      } catch (error) {
        console.error('Fetch error:', error);
        setLoader(false)
  
      }
    }
  
  
    
      const [numericValues, setNumericValues] = useState([]);
      // console.log('kzjnckljkxklas,',numericValues)
    
      const extractNumericValues = () => {
        const extractedValues = All_Data?.currentClasses?.map((course) => {
          const numericPart = course.name.match(/- (\d+)/);
          return numericPart ? numericPart[1] : null;
        });
    
        setNumericValues(extractedValues);
      };


  return (

    // <View style={graderstyle.container}>
    <ImageBackground source={images.appBg} style={{ flex: 1 }}>
{loader && <Loading_Indicator/>}

      
      <Toptext title={"Grades"} />
      <View style={{
        flexDirection: 'row', alignItems: 'center',
        // marginTop: 20,
        justifyContent: 'space-around'
      }}>
        {["MP1", "MP2", "MP3", "MP4"].map((item, index) => {
          console.log('indexxxxxxxxxxxx',index)
          return (
            <HeadText
              title={item}
              state={state}
              idx={index}
              onPress={() => {
                _showData(index)
                setState(index)
              }}
            />
          )
        })}
      </View>
      {/* <View style={[appSheet.container, { marginTop: 0 }]}> */}

      <Card
        state={state}
        radstyle={{
          height: Dimensions.get("screen").height,

        }}
        opacityStyle={{
          alignItems: 'center',
          justifyContent: 'center',
          // opacity:0,
          backgroundColor: 'rgba(255,255,255,0.5)',

        }}
        style={{ bottom: 17 }}>
        <ScrollView
          style={{ height: Dimensions.get("screen").height }}
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
        >
          <View style={{ height: 15 }} />

          {All_Data[1]?.assignments.length != 0?
            <View style={{ width: Dimensions.get("screen").width,flex:1 }}>
              <FlatList
                data={All_Data}
                contentContainerStyle={{ 
                  paddingHorizontal: 10,
                  paddingBottom:50,
                  bottom: 15 }}
                renderItem={({ item, index }) => {
                  return (
                    <GradesCard 
                    item={item}
                      idx={index}
                      gradePredictor={true} 
                      navigation={navigation} />
                  )
                }}
              />
            </View>

            : 
            <View style={{
              flex: 1,
              // backgroundColor: 'red',
              alignItems: 'center',
              paddingTop:"50%"
              //  justifyContent: 'center'
            }}>

                <Image source={require("../../../Assets/cross.png")} style={{
                  height: 100,
                  resizeMode: 'contain',
                  width: 100
                }} />
                <Text style={{ fontFamily: colors.BOLD, fontSize: 16, color: '#d5393c' }}>An Error Occured</Text>
                <Text style={{
                  fontFamily: colors.REGULAR, fontSize: 14,
                  width: 320,
                  color: '#cbd5e1', textAlign: 'center', marginTop: 10
                }}>This may be because grades are currently unavailable. Visit your HAC website using a browser to check. </Text>
                <Button
                  buttontext={{
                    fontFamily: colors.MEDIUM,
                    fontSize: 16,
                    color: colors.white
                  }}
                  title={"Try again"} style={{
                    width: 130,
                    marginTop: 30,
                    height: 40,
                    borderRadius: 40, backgroundColor: "rgba(255,255,255,0.06)", borderWidth: .5, borderColor: 'rgba(255,255,255,0.20)'
                  }} />
            </View>
          }
        </ScrollView>
      </Card>
      {/* </View> */}


    </ImageBackground>
  )
}

export default Index

const styles = StyleSheet.create({})