import { StyleSheet } from 'react-native'
import { colors } from '../../../Constants/colors'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

export const loginStyle = StyleSheet.create({
    text: {
        fontSize: 14,
        paddingHorizontal: 16,
        fontFamily: colors.BLACKFAMILY,
        paddingVertical: 6,
        color: 'white'
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center'
    },
    img: {
        flex: 1,
        justifyContent:'flex-end'
    },
    img2: {
height:hp(75),
width:wp(100),
marginTop:190
    },
    
    absouluteCard: {
        height: 50,
        backgroundColor: '#fff',
        margin: 10,
        borderRadius: 15,
        borderWidth: .3,

        opacity: .1
    },
    view: {
        position: 'absolute',
        width: '100%',
        top: 18
    }
})

