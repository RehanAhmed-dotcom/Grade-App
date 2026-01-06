import { StyleSheet } from "react-native";
import { colors } from "./colors";

export const appSheet = StyleSheet.create({
    container:{
        flex: 1, backgroundColor: colors.senderColor,
        marginTop: 10,
        borderTopLeftRadius: 30, borderTopRightRadius: 30
    }
 
})