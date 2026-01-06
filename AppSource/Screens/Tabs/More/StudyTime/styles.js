import { colors } from "../../../../Constants/colors";

const { StyleSheet } = require("react-native");

export const studeTimerStyle = StyleSheet.create({
    container: {
        flex: 1
    },
    main: {
        height: 100,
        paddingHorizontal: 10,
        opacity:0.05,
        backgroundColor: colors.white, 
        borderWidth: .5, 
        borderColor: '#fff', 
        borderRadius: 5, 
        padding: 5,
        elevation:3,
    },
    cards:{
        height: 190,
        borderWidth: .5,
        borderRadius: 10,
        opacity:.1,
        paddingHorizontal: 6,
        borderColor: '#fff',
        backgroundColor: colors.white
      },
    timerView:{ flexDirection: 'row',
    justifyContent:'space-between',
    paddingHorizontal:12,
    marginTop:"7%",
    alignItems: 'center', },
    recentText:{ 
        color: '#fff', 
        fontFamily: colors.BOLD, 
        fontSize: 16
    },
    main2: { 
        flexDirection: 'row', 
        justifyContent: 'space-between' },
    main3: {
        justifyContent: 'space-between',
        height: 70,
    },
    iconstyle: { 
        height: 20, 
        width: 20, 
        resizeMode: 'contain' },
    timeView: {
        flexDirection: 'row',
        paddingBottom: 12,
        justifyContent: "space-between"
    },
    headeView: { 
        marginTop: 15,
        // height:150
     }
})