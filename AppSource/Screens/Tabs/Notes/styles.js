import { StyleSheet } from "react-native";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import { colors } from "../../../Constants/colors";

export const Notesstyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#15152A'
    },
    card: {
        // backgroundColor: colors.tabbarcolor,
        width: wp(45),
        margin:10,
        // paddingVertical:4,
        // backgroundColor:'red',
        
        borderRadius: 10,
        padding: 6,
         paddingHorizontal:10
    },
    titleView: { flexDirection: 'row', justifyContent: 'space-between' },
    endView: { paddingVertical: 4 },
    text: {
        fontSize: 14,
        color: colors.white,
        fontFamily: colors.REGULAR
    }

})