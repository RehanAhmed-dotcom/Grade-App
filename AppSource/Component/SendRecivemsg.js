import database from '@react-native-firebase/database';
import {Platform} from 'react-native';
export const senderMsg = async (
  msgValue,
  currentUserId,
  groupId,
  date,
  senderName,
) => {
  // console.log('reply in message', reply);
  try {
    return await database()
      .ref('groups/' + groupId + '/messages')
      .push({
        message: {
          text: msgValue,
          sendBy: currentUserId,
          senderName,
          date,
        },
      });
  } catch (error) {
    return error;
  }
};
