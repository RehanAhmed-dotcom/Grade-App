import { StyleSheet } from "react-native";
import { colors } from "../../../../Constants/colors";

export const Gradpredictorstyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#15152A'
    },
    main:
        { flexDirection: 'row' },
    main2: { flexDirection: 'row' },
    main3: { 
        paddingHorizontal: 12, 
        marginTop: 12 },
    circlestyle: {
        height: 150,
        // backgroundColor: 'blue',
        alignSelf: 'flex-start',
        width: 200
    },
    valuesView: {
        position: 'absolute', alignSelf: 'center',
        left: 0, right: 0, bottom: 0,
        top: '25%', 
        alignItems: 'center'
    },
    gradesView: {
        // backgroundColor: 'green',
        // justifyContent: 'space-between',
        paddingVertical: 4,
        paddingLeft: 10,
        // alignItems:'center',
        width: 400
    },
    majorView: {
        height: 70, width: "40%",
        // backgroundColor: colors.tabbarcolor,
        borderRadius: 10,
        justifyContent: 'center', paddingLeft: 4
    },
    text: {

        color: '#e4e4e7',

        fontFamily: colors.REGULAR
    },
    valueText: {
        color: '#fff',
        fontFamily: colors.BOLD,
        marginTop: 6,
        fontSize:16
    }

})