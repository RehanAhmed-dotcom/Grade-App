import React from 'react';
import {
  StyleSheet,
  View,
  Modal,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList
} from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign'

import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { colors } from '../Constants/colors';

const District_Modal = ({loader, close,title}) => {


    const district_data=[
        {
            id:1,
            heading:'Frisco ISD',
            link:'https://hac.friscoisd.org/homeaccess/'
        },
        {
            id:2,
            heading:'Frisco ISD',
            link:'https://hac.friscoisd.org/homeaccess/'
        },
        {
            id:3,
            heading:'Frisco ISD',
            link:'https://hac.friscoisd.org/homeaccess/'
        },
        {
            id:4,
            heading:'Frisco ISD',
            link:'https://hac.friscoisd.org/homeaccess/'
        },
        {
            id:5,
            heading:'Frisco ISD',
            link:'https://hac.friscoisd.org/homeaccess/'
        },
        {
            id:6,
            heading:'Frisco ISD',
            link:'https://hac.friscoisd.org/homeaccess/'
        },
        {
            id:7,
            heading:'Frisco ISD',
            link:'https://hac.friscoisd.org/homeaccess/'
        },

    ]

    const renderItem=({item,index})=>{
        return(
            <TouchableOpacity 
            onPress={()=>{title(item.link),close()}}
            activeOpacity={0.6} style={styles.list}>
                <Text style={styles.heading}>{item.heading}</Text>
                <Text style={styles.link}>{item.link}</Text>
                <View style={styles.line}></View>
            </TouchableOpacity>
        )
    }


  return (
    <Modal transparent={true} animationType={'none'} visible={loader}>
      <View style={styles.modalBackground}>
      <View style={styles.activityIndicatorWrapper}>

        <View style={{marginHorizontal:15}}>

<View style={{flexDirection:'row',justifyContent:'space-between',marginTop:20}}>
    <Text style={styles.select}>Selected District</Text>
    <TouchableOpacity 
    onPress={()=>close()}
    style={styles.close}>
<AntDesign name="close" size={17} color="#fff"/>
    </TouchableOpacity>
</View>

<View style={styles.seacrh}>
<TextInput
style={styles.feild}
placeholder='Search District'
/>
</View>

<Text style={styles.our}>Our Supported Districts:</Text>


<View style={{marginTop:20,height:hp(55)}}>
    <FlatList
    data={district_data}
    renderItem={renderItem}/>
</View>

        </View>

        </View> 
      </View>
    </Modal>
  );
};
export default District_Modal;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-around',
    backgroundColor: 'transparent',
  },
  activityIndicatorWrapper: {
    backgroundColor: '#3D3D40',
    height:hp(80),
    width:wp(80),
    borderRadius: 10,
    display: 'flex',
    // alignItems: 'center',
    // justifyContent: 'space-around',
  },
  select: {
    color: '#fff',
    fontSize: 18,
    fontFamily:colors.BOLD,
  },
  our: {
    color: '#95CCFF',
    fontSize: 14,
    fontFamily:colors.BOLD,
    marginTop:18,
  },
  heading:{
    color: '#fff',
    fontSize: 14,
    fontFamily:colors.BOLD,
  },
  link:{
    color: '#CBD5E1',
    fontSize: 14,
    fontFamily:colors.REGULAR,
    marginTop:8,
  },
  progressText: {
    marginTop: 10,
    fontWeight: 'bold',
  },
  close:{
    backgroundColor: 'rgba(255,255,255,0.09)',
    height:wp(7),
    width:wp(7),
    borderRadius:wp(3.5),
alignItems:'center',
justifyContent:'center'
  },
  seacrh:{
    backgroundColor: 'rgba(208,148,236,0.3)',
    height:hp(6.5),
    width:wp(71),
    borderWidth:1,
    borderColor:'#7380F6',
    borderRadius: 10,
    marginTop:20
  },
  feild:{
    fontFamily:colors.REGULAR,
    fontSize:14,
    color:'#fff',
    paddingLeft:10
  },
  list:{
    margin:5
  },
  line:{
    width:wp(80),
    height:0.9,
    backgroundColor:'rgba(255,255,255,0.09)',
    marginTop:15
  },

});
