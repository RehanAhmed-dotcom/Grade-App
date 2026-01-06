import { FlatList, StyleSheet, Text, View, TouchableOpacity, ImageBackground, Dimensions, ScrollView } from 'react-native'
import React,{useEffect,useState} from 'react'
import NotesTabCard from '../../../Component/NotesTabCard'
import { Notesdata } from '../../../Component/Nodesdata'
import { Notesstyle } from './styles'
import MasonryList from '@react-native-seoul/masonry-list';
import Input from '../../../Component/Input'
import { colors } from '../../../Constants/colors'
import Toptext from '../../../Component/Toptext'
import { checkliststyle } from '../CheckList/styles'
import Icon from 'react-native-vector-icons/AntDesign'
import { images } from '../../../Constants/images'
import Card from '../../../Component/Card'
import { AllGetAPI } from '../../../Component/API/Fetch_Api'
import Loading_Indicator from '../../../Component/Loding_Indicator'
// import Icon from 'react-native-vector-icons/AntDesign'

const Index = ({ navigation }) => {

  const [loading, setLoading] = useState(false)

const [show, setShow] = useState([])
// const [searchQuery, setSearchQuery] = useState('');
// const [filteredData, setFilteredData] = useState([]);
  

// const filtered = show.filter(item => item.includes(searchQuery));

// console.log('apiData:', show);
//   console.log('filteredData:', filtered);


useEffect(() => {
  const unsubscribe = navigation.addListener('focus', () => {
    showData()
  });
  return unsubscribe;
}, [navigation]);



  const showData = async () => {
  setLoading(true)
    const id ='218387'
    AllGetAPI({url: `allNote/${id}`})
      .then(res => {
        // console.log('response of api', res);
        setShow(res.data)
    setLoading(false)

       
      })
      .catch(err => {
        console.log('err in dob error', err);
    setLoading(false)

      });
  };



  return (
    <ImageBackground source={images.appBg} style={{ flex: 1 }}>
      {loading && <Loading_Indicator/>}

      <Toptext title={"My Notes"} />

  


        <Card radstyle={{
          height: Dimensions.get("screen").height,

        }}
          opacityStyle={{
            alignItems: 'center',
            justifyContent: 'center',
            // opacity:0,
            backgroundColor: 'rgba(255,255,255,0.5)',

          }}
          style={{ marginTop: 40 }}
        >
          <ScrollView
          showsVerticalScrollIndicator={false}
            style={{ height: Dimensions.get("screen").height }}
            contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
          >


            <View style={{
              width: Dimensions.get("screen").width,
              paddingTop: 25,
              paddingBottom:200,
              // backgroundColor:'red'

            }}>

              <MasonryList
                data={show}

                style={{height: Dimensions.get("screen").height,}}
                // style={{ paddingBottom: 80,backgroundColor:'red' }}
                numColumns={2}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => <NotesTabCard item={item} navigation={navigation} />}

              />
            </View>
          </ScrollView>
        </Card>
      <View style={{ position: 'absolute', width: '100%', top:25 }}>
        <Input placeholder={"Search here"}
          a={true}
          myIcon={<Icon name={"search1"} color={"white"} size={22} />}
          style={{
            paddingLeft: 40,
            borderWidth: 0,
            borderRadius: 30, backgroundColor: "#334155"
          }}
          placeholderTextColor={"#cbd5e1"}
         
          />
      </View>
      {/* */}

      <View style={[checkliststyle.addbuttonView, { bottom: 0, top: "82%", right: 0, left: "83%" }]}>
        <TouchableOpacity onPress={() => navigation.navigate("AddNotes")} style={checkliststyle.plusbutton}>
          <Icon name={"plus"} color={"#fff"} size={24} />
        </TouchableOpacity>
      </View>

    </ImageBackground>
  )
}

export default Index

const styles = StyleSheet.create({})