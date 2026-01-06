import { colors } from "../../../../Constants/colors";

const { StyleSheet } = require("react-native");

export const reportStyle = StyleSheet.create({
    cardContainer:{
        
        height: 150, backgroundColor:"rgba(255,255,255,0.05)",
        // margin: 6,
        // borderWidth:.2,
        borderColor:'#fff',
        marginHorizontal: 12,
        marginTop: 15,
        borderRadius: 10,

        alignItems: 'center', justifyContent: 'center'
    },
    coursecard:{
        flexDirection: 'row', 
        paddingLeft: 15,
        justifyContent: 'space-between',
        // backgroundColor:'red'
    },
    courseView:{ flex: 1 },
    headerText:{
        color: '#d1d5db',
        fontSize:14,
        marginTop:3,
        fontFamily:colors.REGULAR

    },
    headerText2:{
        color: '#fff',
        fontSize:12,
        marginTop:6,
        fontFamily:colors.BOLD

    }
})