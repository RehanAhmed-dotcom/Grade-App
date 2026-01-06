import { StyleSheet, Text, TouchableOpacity, View, ImageBackground, Dimensions, ScrollView,FlatList,Image} from 'react-native'
import React, { useState,useEffect} from 'react'
import CheckBoxComp from '../../../Component/CheckBox'
import { checkliststyle } from './styles'
import { graderstyle } from '../Grades/styles'
import HeadText from '../../../Component/HeadText'
import Card from '../../../Component/Card'
import Button from '../../../Component/Button'
import Icon from 'react-native-vector-icons/AntDesign'
import { colors } from '../../../Constants/colors'
import Toptext from '../../../Component/Toptext'
import { images } from '../../../Constants/images'
import { heightPercentageToDP } from 'react-native-responsive-screen'
import { appSheet } from '../../../Constants/stylesheet'
import { AllGetAPI, AllGetAPIs2, AllPostApi } from '../../../Component/API/Fetch_Api'
import Loading_Indicator from '../../../Component/Loding_Indicator'
import { useSelector } from 'react-redux'
const Index = ({ navigation }) => {
  const user =useSelector(state =>state.user.user)
  
  const [state, setstate] = useState("0")
  const [checkIds, setcheckIds] = useState([])
  const [show, setShow] = useState([])
  const [category, setCategory] = useState([])
  const [selected_category, setSelected_category] = useState('')
  console.log('selected_category:::::',selected_category)
  console.log('category:::::',category)

  

  const [loading, setLoading] = useState(false);



  
  const setState = (a) => {
    setstate(a)
  }



  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      Allcategory()

    });
    return unsubscribe;
  }, [navigation]);



  
  


  const hitt = async (itm) => {
    setLoading(true)
    AllGetAPI({url: `updateTask/${itm}`})
      .then(res => {
        // console.log('response of api task', res);
        // setCheckedItemId(res.data)
    setLoading(false)
      })
      .catch(err => {
        console.log('err in dob error', err);
        setLoading(false)
      });
  };

  const showData = async (it) => {
    setLoading(true)
    AllPostApi({url: `allTask`,user_id:user.id,category:it})
      .then(res => {
        setShow(res.data)
        setLoading(false)
      })
      .catch(err => {
        console.log('err in dob error', err);
    setLoading(false)

      });
  };

  const Allcategory = async () => {
    AllGetAPIs2({url: `allCat`})
      .then(res => {
        console.log('response of api', res);
        setCategory(res.data)

       
      })
      .catch(err => {
        console.log('err in dob error', err);

      });
  };

  return (
    <ImageBackground source={images.appBg} style={{ flex: 1 }}>

{loading && <Loading_Indicator/>}

      <View>
        <Toptext title={"CheckList"} 
                check={true}

        />
        <View style={[checkliststyle.topView]}>
          <ScrollView horizontal={true}>
            {category.map((item, index) => {
              return (
                <View style={[styles.topView,{bottom:0}]}>
                <Text onPress={() => {setState(index),setSelected_category(item),showData(item)}} style={[graderstyle.text2, {
                    borderBottomWidth: 0, fontFamily: state == index ? colors.MEDIUM : colors.REGULAR,
                    color: state == index ? '#fff' : '#cbd5e1',
                }]}>{item}</Text>
                <View style={[styles.topView2, {
                    backgroundColor: selected_category == item ? colors.buttoncolo : null,
                    width: 60
                }]}>
    
                </View>
                {/*  */}
            </View>
                // <HeadText
                //   title={item}
                //   state={state}
                //   idx={index}
                //   onPress={() => setState(index)}
                // />
              )
            })}
          </ScrollView>

        </View>
      </View>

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
  

        <View style={{ width: Dimensions.get("screen").width, 
          paddingHorizontal: 12, bottom: 6 }}>
            <FlatList
              data={show}
              ItemSeparatorComponent={<View style={{ height: .5, backgroundColor: 'rgba(255,255,255,0.13)',top:6 }} />}
              renderItem={({ item, index }) => {
                return (
                  <CheckBoxComp
                    onClick={() => {
                      // checkradio(item)
                      // SelectItem(item.id, item)\  isChecked={item.isChecked}
                      // toggleItem(item.id)
                      hitt(item.id)
                   

                    }}
                   isChecked={item.check}
                    item={item}
                    cate={selected_category}
                  />
                )
              }}
            />

          </View>
          




      </Card>

      <View style={[checkliststyle.addbuttonView, {
bottom:heightPercentageToDP(12)
        //height: heightPercentageToDP(18)
      }]}>
        <TouchableOpacity onPress={() => navigation.navigate("AddTask")} style={checkliststyle.plusbutton}>
          <Icon name={"plus"} color={"#fff"} size={24} />
        </TouchableOpacity>
      </View>

    </ImageBackground>
  )
}

export default Index

const styles = StyleSheet.create({

  topView: {
    height: 30,
    width: 100,
    // backgroundColor:'green',
    alignItems: 'center',
    // flexDirection:'row',
    // justifyContent:'flex-end',
    margin: 10,
},
topView2: {
    height: 5,
    bottom: 5,

    borderRadius: 10,
    width: 60,
    backgroundColor: 'red',
    margin: 10,
}

})