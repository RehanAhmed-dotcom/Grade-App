import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  TextInput,
  Modal,
  Image,
  ImageBackground,
  Dimensions,
} from 'react-native';
import Config from 'react-native-config';
import React, {useState,useEffect,useRef} from 'react';

import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {colors} from '../Constants/colors';
import {images} from '../Constants/images';
import {chatSheet} from '../Screens/Tabs/Grades/Chat/style';
import Icon from 'react-native-vector-icons/FontAwesome5';
import database from '@react-native-firebase/database';
import { useSelector } from 'react-redux';
import { recieverMsg, senderMsg } from './SendRecivemsg';
import moment from 'moment';
import axios from 'axios';



const ChatComp = ({navigation}) => {


const user =useSelector(state =>state.user.user)
// console.log('redexu user chat',user)
const flatListRef = useRef(null);
const [messages, setMessages] = useState([]);
const [GPTAns, setGPTAns] = useState([]);
const [members, setMembers] = useState([]);
const [Message, setMessage] = useState('');
console.log('GPTAns',GPTAns)

    // const userData = {
    //     id:user.id,
    //     name:user.name,
    //     birthday:user.birthdate,
    //     counselor:user.counselor,
    //   };
    
      // useEffect(() => {
      //   _getMeesages();
      //   _updateChatCount();
      // }, []);

      // const getUsers = () => {
      //   try {
      //     database()
      //       .ref(`users`)
      //       .on('value', dataSnapshot => {
      //         let users = [];
      //         // console.log('data', dataSnapshot);
      //         dataSnapshot.forEach(child => {
      //           // console.log('child', child);
      //           users.push({
      //             name: `${child.val().data.fullname} `,
      //             id: child.val().data.id,
      //           });
      //         });
      //         // console.log('users', users);
      //         setMembers(users.reverse());
      //       });
      //   } catch (err) {
      //     console.log('err in catch', err);
      //   }
      // };
    
      // const _updateChatCount = async () => {
      //   try {
      //     database()
      //       .ref('users/' + userData?.id.replace(/[^a-zA-Z0-9 ]/g, ''))
    
      //       .once('value', snapshot => {
      //         if (snapshot.val() != null) {
      //           database()
      //             .ref('users/' + userData?.id.replace(/[^a-zA-Z0-9 ]/g, ''))
      //             .update({
      //               counter: 0,
      //             });
      //         }
      //       });
      //   } catch (error) {}
      // };
    
      // const _getMeesages = async () => {
      //   // console.log('fff');
      //   try {
      //     database()
      //       .ref(`groups/${'-NM91ncLA6k5_RAOSDzu'}/messages`)
      //       .on('value', dataSnapshot => {
      //         let msgs = [];
      //         dataSnapshot.forEach(child => {
      //           // console.log('[[object]]', child);
      //           msgs.push({
      //             msg: child.val().message.text,
      //             sendBy: child.val().message.sendBy,
      //             senderName: child.val().message.senderName,
      //             profile_image: child.val().message.profile_image,
      //             date: child.val().message.date,
      //           });
      //         });
      //       //   console.log('new messages ',msgs)
      //         setnewmessages(msgs.reverse());
      //       });
      //     database()
      //       .ref(`groups/${'-NM91ncLA6k5_RAOSDzu'}/members`)
      //       .on('value', dataSnapshot => {
      //         let userArr = [];
      //         dataSnapshot.forEach(child => {
      //           // console.log("member specific",child.val().firstname);
      //           if (child.val()) {
      //             userArr.push(`${child.val().fullname}`);
      //           }
      //         });
      //         setGroupMembers(userArr);
      //       });
      //   } catch (err) {}
      // };
      // console.log('group', groupMembers);
      // const handleSned = mesg => {
      //   console.log('object',Message)
      //   if (Message) {
      //   //   var str = mesg;
      //     // var str2 = str.replace(/[^a-zA-Z@ ]/g, '');
      //     // var str2 = str.replace(/ \([^)]*\) /g, '');
      //     // var modifiedStr = str2.replace(/[^a-zA-Z0-9@]/g, ' ');
    
      //   //   var str2 = str.replace(/\s*\(.*?\)\s*/g, '');
      //   //   var modifiedStr = messages.replace(/[^a-zA-Z0-9@\s+]/g, '');
    
      //     setMessage('');
      //     senderMsg(
      //       Message,
      //       `${userData.id}`,
      //       '-NM91ncLA6k5_RAOSDzu',
      //       Date.now(),
      //       `${userData.name}`,
      //     )
      //       .then(() => {
      //         // console.log('lkkkk');
      //       })
      //       .catch(err => {
      //         console.log('err', err);
      //       });
      //   }
      // };
  
const API_Key=Config.OPENAI_API_KEY;
const apiCall = async () => {
  setMessage('')
  try {
    const data = {
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: Message }],
      max_tokens: 700,
      temperature: 0.6,
      top_p: 0.7,
    };

    // Update the state with the user's message first
    setGPTAns((prevChat) => [...prevChat, { type: 'user', text: Message, date: new Date() }]);

    // Introduce a delay before triggering the API call and updating with the bot's response
    setTimeout(async () => {
      try {
        const response = await axios.post(
          'https://api.openai.com/v1/chat/completions',
          data,
          {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${API_Key}`,
            },
          }
        );

        const text = response.data.choices[0].message.content.trim();

        // Update the state with the bot's response
        setGPTAns((prevChat) => [...prevChat, { type: 'bot', text, date: new Date() }]);
      } catch (err) {
        console.log('Error in API call:', err);
      }
    }, 3000); // Adjust the delay (in milliseconds) as needed
  } catch (err) {
    console.log('Error preparing API call:', err);
  }
};



// Assuming GPTAns state initialization is like this:
// const [GPTAns, setGPTAns] = useState([]);

// Use useEffect to scroll to the bottom of the FlatList when GPTAns is updated




    
    //   const handleSend = () => {
    //     setMessage('');
    //     if (message) {
    //       senderMsg(
    //         message,
    //         user.id.replace(/[^a-zA-Z0-9 ]/g, ''),
    //         // guestData.email.replace(/[^a-zA-Z0-9 ]/g, ''),
    //         Date.now(),
    //       );
    //       _chatUsers();
    
    //       recieverMsg(
    //         message,
    //         user.id.replace(/[^a-zA-Z0-9 ]/g, ''),
    //         // guestData.email.replace(/[^a-zA-Z0-9 ]/g, ''),
    //         Date.now(),
    //       );
    //       _chatUsers();
    //     }
    //   };


  const rXdata = [
    {
      id: 1,
      title: 'hello',
    },
  ];

  return (
    <View
      style={[
        chatSheet.container,
        {
          // backgroundColor:'red',
          flex: 1,
          borderRadius: 20,
          // borderBottomLeftRadius:20,borderBottomRightRadius:20
        },
      ]}>
      <View
        style={{
          backgroundColor: 'rgba(255,255,255,0.1)',
          height: 70,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          alignItems: 'center',
          flexDirection: 'row',
          paddingHorizontal: 15,
          justifyContent: 'space-between',
        }}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <View
            style={{
              height: 40,
              width: 40,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: colors.buttoncolo,
              borderRadius: 30,
            }}>
            <Image source={images.ai} style={{height: 25, width: 25}} />
          </View>
          <View style={{paddingLeft: 10}}>
            <Text
              style={{color: '#fff', fontSize: 15, fontFamily: colors.MEDIUM}}>
              Ai Study Assistant
            </Text>
            {/* <Text
              style={{
                color: '#6b7280',
                fontSize: 12,
                marginTop: 3,
                fontFamily: colors.REGULAR,
              }}>
              Online
            </Text> */}
          </View>
        </View>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            height: 30,
            width: 30,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 15,
            backgroundColor: 'rgba(255,255,255,0.08)',
          }}>
          <Feather
            name={'x'}
            size={18}
            color={'#fff'}
            onPress={() => navigation.goBack()}
          />
        </TouchableOpacity>
      </View>

        <View>
          <Text
            style={{
              textAlign: 'center',
              color: colors.white,
              fontFamily: colors.MEDIUM,
              marginTop: 10,
            }}>
            Today
          </Text>
        </View>
        <View style={{ flex: 1 }}>
  <FlatList
    data={GPTAns}
    ref={flatListRef}
    onContentSizeChange={() => flatListRef.current.scrollToEnd({ animated: true })}
    contentContainerStyle={{}}
    renderItem={({ item, index }) => {
      return (
        <View style={{}}>
          {item.type === 'user' ? (
            <View>
              <View style={chatSheet.rightView}>
                <Text style={chatSheet.regulrtxt}>{item.text}</Text>
              </View>
              <View style={{ alignSelf: 'flex-end' }}>
                <Text style={chatSheet.chatTime}>
                  {moment(item.date).format('hh:mm A')}
                </Text>
              </View>
            </View>
          ) : item.type === 'bot' ? (
            <View>
              <View style={chatSheet.leftView}>
                <Text style={chatSheet.regulrtxt}>{item.text}</Text>
              </View>
              <View style={{ left: 15 }}>
                <Text style={chatSheet.chatTime}>
                  {moment(item.date).format('hh:mm A')}
                </Text>
              </View>
            </View>
          ) : null}
        </View>
      );
    }}
  />
</View>

      <View style={{alignSelf: 'center',  marginVertical: hp(2),height:hp(8)}}>
        <View style={chatSheet.chatSendBox}>
          <TextInput
            style={{
              width: 200,
              left: 10,
              color: 'white',
              borderRadius: 15,
              // backgroundColor:"rgba(255,255,255,0.1)",
              fontFamily: colors.REGULAR,
            }}
            placeholder="Type here..."
            placeholderTextColor={'white'}
            multiline={true}
            value={Message}
            onChangeText={setMessage}
          />

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingRight: 10,
            }}>
         
            <TouchableOpacity 
            onPress={()=>apiCall()}>
              <Image
                source={images.send}
                style={{height: 30, width: 30, resizeMode: 'contain'}}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
  
    </View>
  );
};

export default ChatComp;
