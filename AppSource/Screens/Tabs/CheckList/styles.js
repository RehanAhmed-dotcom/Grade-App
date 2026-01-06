import { StyleSheet } from "react-native";
import { colors } from "../../../Constants/colors";

export const checkliststyle = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#15152A'
    },
    plusbutton: {
        height: 60,
        width: 60,
        borderRadius: 30,
        right: 10,
        backgroundColor: colors.buttoncolo,
        alignItems: 'center',
        justifyContent: 'center'
    },
    addbuttonView: {
        position: 'absolute',
        bottom: 0,
        alignSelf: 'flex-end'
    },
    topView: {
        flexDirection: 'row',
        alignItems: 'center',
      
        // backgroundColor:'red',
        justifyContent: 'space-around'
    }
})