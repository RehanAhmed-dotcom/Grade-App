import { StyleSheet, Text, View, Platform, TouchableOpacity ,Dimensions,useWindowDimensions} from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/Entypo'
import { Notesstyle } from '../Screens/Tabs/Notes/styles'
import { colors } from '../Constants/colors'
import IconLock from 'react-native-vector-icons/Fontisto'
import Button from './Button'
import moment from 'moment'
import RenderHtml from 'react-native-render-html'

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const NotesTabCard = ({ item, navigation }) => {

console.log('notes data',item)
const mixedStyle = {
    body: {
      whiteSpace: 'normal',
      color: '#aaa',
      width:140,
    //   height:150,

    
    },
    p: {
      color: '#fff',
    },

  }
  const defaultTextProps = {
    numberOfLines: 8,
  };
    return (
        <TouchableOpacity

            // style={{height:"100%"}}
            onPress={() => navigation.navigate("EditNote",{item})}>
            <View style={[Notesstyle.card, {
                // backgroundColor: 'rgba(255,255,255,0.05)',
                borderRadius: 10,
            }]}>
                <View style={Notesstyle.titleView}>
                    <Text style={[Notesstyle.text, { fontFamily: colors.MEDIUM }]}>{item.heading}</Text>
                    <Icon name={"dots-three-horizontal"} color={"#fff"} size={18} />
                </View>
                <View style={Notesstyle.endView}>
                <RenderHtml 
        source={{ html: item.description ,}} 
        tagsStyles={mixedStyle}
        contentWidth={60}
        defaultTextProps={defaultTextProps}
        
        
    />
    <Text style={[Notesstyle.text, {
                        fontSize: 11,
                        fontFamily: colors.MEDIUM,
                        marginVertical:10,
                        // bottom:110s
                        
                    }]}>{moment(item.created_at).format('MMMM D, YYYY')}</Text>
   
                    
                </View>
            </View>
            <View style={{
                position: 'absolute',
                bottom: 0,
                top: 9,
                left: 10,
                right: 0,
                width: "90%", height: "95%",
                
            }}>
                <View style={{
                    height: "95%",
                    width: "100%",
                    backgroundColor: !item.status == 0 ? "rgba(255,255,255,0.08)" : '#000',
                    opacity: item.status === 0 ? .7 : 1,
                    borderRadius: 10,

                }}>



                </View>
                {item.status === 0 ? <View style={{ alignItems: 'center', position: 'absolute', alignSelf: 'center', top: "22%" }}>
                    <IconLock name={"locked"} color={"white"} size={30} />
                    <Button
                        buttontext={{
                            fontSize: 14,
                            fontFamily: colors.MEDIUM,
                            bottom: 2

                        }}
                        style={styles.lockButton}
                        title={"Unlock"}
                    />
                </View> : null}

            </View>
            {/* {item.a ? 
            <View style={{ position: 'absolute',
            alignSelf: 'center', top: "45%", bottom: 0 }}>
                <View style={{ alignItems: 'center' }}>
                    <IconLock name={"locked"} color={"white"} size={30} />
                    <Button
                        style={styles.lockButton}
                        title={"Unlock"}
                    />
                </View>
            </View> 
            : null} */}
        </TouchableOpacity>
    )
}

export default NotesTabCard

const styles = StyleSheet.create({
    lockButton: {
        width: 90,
        height: 28,
        borderRadius: 20,
        marginTop: 10,
        alignSelf: 'center'
    }
})