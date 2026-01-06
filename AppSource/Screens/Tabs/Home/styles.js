import { StyleSheet } from "react-native";
import { colors } from "../../../Constants/colors";

export const homestyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#15152A'
    },
    hometext: {
        color: colors.white,
        fontFamily: colors.MEDIUM,
        fontSize: 22
    },
    nametext: {
        color: colors.white,
        fontSize: 12,
        fontFamily: colors.REGULAR
    },
    screenstyle: {
        marginTop: "5%",
        paddingHorizontal: 12
    },
    iconstyle: { height: 15, width: 15 },
    card: {
        height: 80,
        marginLeft: 4,
        marginRight: 4,

        paddingHorizontal: 8,
        width: "48%",
        marginTop: '4%',
        elevation: 3,
        opacity: 0.05,

        borderRadius: 10,
        backgroundColor: colors.white,
        justifyContent: 'center'
    },
    cardData: {
        flexDirection: 'row',
        marginTop: 10,
        justifyContent: "space-around"
    },
    assignment: {
        flexDirection: 'row',
        // paddingHorizontal: 6,
        alignItems: 'center',
        justifyContent: 'space-between'
    }
})