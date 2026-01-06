import { StyleSheet, Text, TouchableOpacity, View,Modal} from 'react-native'
import React,{useState} from 'react'
import { homestyle } from '../Screens/Tabs/Home/styles'
import { images } from '../Constants/images'
import Header from './Header'
import { colors } from '../Constants/colors'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const HomeCard = ({ item, a, sTime, navigation, state, header, weigted, at,index,onPress,apidata,saveChange}) => {
  console.log("state checkkk",state)

  const [modalVisible, setModalVisible] = useState(true);
  return (
    <View style={{}}>
      {!at ?
        <TouchableOpacity 
        onPress={() => navigation.navigate("Weighted", {
          header: !state ? "Weigted GPA" : "Unweighted GPA"
        })}
        >
          <View style={[styles.card,{}]}>
            <Text style={[homestyle.nametext, { left: 10,}]}>{saveChange == 'b'?(!saveChange?item.title:item.tt2):saveChange == 'a'?(saveChange?item.title:item.tt2):!saveChange?(saveChange?item.title:item.tt2):null}</Text>
            <View style={[homestyle.cardData, { width: wp(40), }]}>
              <Text style={[homestyle.nametext, { color: '#fff', fontSize: 24, fontFamily: colors.BOLD,left: 6, }]}>{!saveChange? apidata?.unweightedGPA:saveChange == 'b'? apidata?.unweightedGPA:saveChange =='a'? apidata?.weightedGPA:null}</Text>
              {!sTime ?
                <View style={{ left: hp(4) }}>

                  <Header icon3={images.Arrow} style={homestyle.iconstyle}
                    cardiconstyle={{ top: 3, left: 2 }}
                  />
                </View>
                : null}
            </View>
          </View>
        </TouchableOpacity> :
        <></>
        // <TouchableOpacity onPress={onPress}>
        //   <View style={[styles.card,{height:110}]}>
        //     <View style={{ flexDirection: 'row', alignItems: 'center',
        //     paddingHorizontal:10,
        //     justifyContent: 'space-between' }}>
        //       <View>
        //         <Text style={homestyle.nametext}>{item.title2}</Text>
        //         {/* <Text style={[homestyle.nametext, { color: '#fff', fontSize: 24, 
        //         paddingTop:4,
        //         fontFamily: colors.BOLD }]}>{item.gpa2}</Text> */}

        //       </View>

        //       <View>
        //         <Header icon3={images.icon1} style={homestyle.iconstyle}
        //           cardiconstyle={{ 
        //             tintColor:at && index == 0 ?  '#F8A271' :'#71F8D8',
        //             resizeMode: 'contain', height: 30, width: 30 }}
        //         />
        //       </View>

        //     </View>
        //     <Text style={homestyle.nametext}>{item.title2}</Text>
        //     <View>
        //       <Text style={[homestyle.nametext, { color: '#fff', fontSize: 24, fontFamily: colors.BOLD }]}>{item.gpa2}</Text>
        //         <View>
        //           <Header icon3={images.icon1} style={homestyle.iconstyle}
        //           cardiconstyle={{resizeMode:'contain',height:30,width:30}}
        //           />
        //         </View>
        //     </View>
        //   </View>
        // </TouchableOpacity>
      }

    </View>


  )
}

export default HomeCard

const styles = StyleSheet.create({
  card: {
    height: 80, backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 10,
    justifyContent: 'center',
    margin: 4,
    width: wp(45)
  }
})