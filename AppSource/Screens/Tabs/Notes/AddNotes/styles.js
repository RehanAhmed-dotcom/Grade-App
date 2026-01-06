import { StyleSheet } from "react-native";
import { colors } from "../../../../Constants/colors";

export const addNotestyle = StyleSheet.create({
container:{
    flex:1,
    backgroundColor:colors.PrimaryColor
},
headText:{
    color:colors.white,
    fontFamily:colors.MEDIUM,
    fontSize:16,
    marginTop:8,
    paddingLeft:20
}
})