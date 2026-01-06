import { StyleSheet, Text, View, FlatList, Dimensions,Modal, ImageBackground, ScrollView,TouchableOpacity } from 'react-native'
import React,{useState,useEffect} from 'react'
import ContactTeacherComp from '../../../../Component/MoreTab/ContactTeacherComp'
import Toptext from '../../../../Component/Toptext'
import { graderstyle } from '../../Grades/styles'
import Card from '../../../../Component/Card'
import { appSheet } from '../../../../Constants/stylesheet'
import AntDesign from 'react-native-vector-icons/AntDesign'
import Loading_Indicator from '../../../../Component/Loding_Indicator'

const Contactteacher = ({ navigation }) => {



    const techerData = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Z2lybHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
            name: 'Robert Jhonson',
            msg: 'olivia.rodriguez@gmail.com'
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Z2lybHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
            name: 'Robert Jhonson',
            msg: 'olivia.rodriguez@gmail.com'
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Z2lybHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
            name: 'Robert Jhonson',
            msg: 'olivia.rodriguez@gmail.com'
        },
        {
            id: 4,
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Z2lybHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
            name: 'Robert Jhonson',
            msg: 'olivia.rodriguez@gmail.com'
        },
    ]

    const [reportData, setReportData] = useState([]);
    const [totalPages, setTotalPages] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    // console.log('reportData of Home GTAs data', reportData);

   
  

    useEffect(() => {
        FetchReport();
      }, []);

      const FetchReport = async () => {
        setIsLoading(true)
        const username = '218387';
        const id = 'Orbit2005!';
        const apiUrl = `https://friscoisdhacapi.vercel.app/api/schedule?username=${username}&password=${id}`;
      
        try {
          const response = await fetch(apiUrl);
          const data = await response.json();
      
      
          setReportData(data.studentSchedule);
          setIsLoading(false); 

        } catch (error) {
          console.error('Fetch error:', error);
          setIsLoading(false); 
        }
      };

   

    return (
        <>
        {isLoading && <Loading_Indicator/>}
        <ImageBackground source={require("../../../../Assets/moreImg.png")} style={{ flex: 1 }}>
            <Toptext title={"Contact Teachers"} navigation={navigation} a={true} />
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
                style={{bottom:13}}
            >
                <ScrollView
                    style={{
                        width: Dimensions.get("screen").width,
                        height: Dimensions.get("screen").height
                    }}
                    contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
                >
                    <View style={{paddingHorizontal:12,paddingTop:10,paddingBottom:150}}>
                    <FlatList
                    showsVerticalScrollIndicator={false}
                        data={reportData}
                        renderItem={({ item }) => {
                            return (
                                <ContactTeacherComp item={item} navigation={navigation} />
                            )
                        }}
                    />
                    </View>

                 

                </ScrollView>
            </Card>




        </ImageBackground>




        </>
    )
}

export default Contactteacher

const styles = StyleSheet.create({})