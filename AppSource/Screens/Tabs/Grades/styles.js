import { StyleSheet } from "react-native";
import { colors } from "../../../Constants/colors";

export const graderstyle = StyleSheet.create({
container:{
    flex:1,
    backgroundColor:'#15152A'
},
gradertext:{fontSize:20,
    textAlign:"center",
    color:'#fff',fontFamily:colors.BOLD},
text:{
    fontSize:12,
    color:colors.white,
    fontFamily:colors.BOLD
},
tex2:{
    fontSize:10,
    color:colors.white,
    fontFamily:colors.REGULAR
},
text2:{
    color:colors.white,
    fontSize:14,
    // borderBottomColor:colors.buttoncolo,
    width:100,
    textAlign:'center',
    paddingVertical:4,

    borderBottomWidth:7,
    fontFamily:colors.MEDIUM
},
cardcomp:{ 
    height: 70,
    margin:6,
    borderRadius:10,
    paddingHorizontal:4,
    backgroundColor:colors.tabbarcolor,
    borderWidth:.5,
    borderColor:'white',
    justifyContent:'center' },
    progressView:{ height: 40, width: 40, 
        alignItems:'center',
        justifyContent:'center',
        borderWidth: 3, borderColor: 'white', borderRadius: 30 }
})