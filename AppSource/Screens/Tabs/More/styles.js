import { StyleSheet } from "react-native";
import { colors } from "../../../Constants/colors";

export const moreStyle = StyleSheet.create({
    container:{
        flex:1
    },
    card:{
        flexDirection: 'row',
        height: 70,
        borderRadius:16,
        opacity: 0.05,
        backgroundColor: colors.white,
        alignItems:'center',
        borderWidth: .6,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    absoluteCard:{
        position: 'absolute',
        flexDirection: 'row',
        height: 70,
        width: '100%',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: .6,
        borderColor: 'rgba(255,255,255,0.1)',
        borderRadius:16,

    },
    iconstyle:{
        height:50,
        width:50
    }
})