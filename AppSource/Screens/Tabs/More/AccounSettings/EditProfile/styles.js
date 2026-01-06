import { StyleSheet } from "react-native";

export const edistyle = StyleSheet.create({
    nameView:{
        flexDirection: 'row',
        borderBottomWidth: .5,
        borderBottomColor: 'rgba(255,255,255,0.3)',
        paddingVertical: 12,
        alignContent: 'center', justifyContent: 'space-between'
    },
    abView:{
        height: 200,
        width: '100%',
        backgroundColor:'rgba(255,255,255,0.07)',
        // alignItems:'center',
        // justifyContent: 'center',
        // borderWidth: .5,

        // borderColor: 'grey',
        borderRadius: 10,
        // position: 'absolute',
    }
})