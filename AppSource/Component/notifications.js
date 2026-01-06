import moment from "moment";
import PushNotification  from "react-native-push-notification";




const ShowNotifications =(title,message)=>{
    PushNotification.localNotification({
        title:title,
        message:message,
        channelId: 'your_channel_id', // Replace with your desired channel ID
    })
}

const handleScheduleNotifications = (title, message, date) => {
    const fireDate = moment(date, 'YYYY-MM-DD hh:mm a').toDate();

    PushNotification.localNotificationSchedule({
      date: fireDate,
      title: title,
      message: message,
      channelId: 'your_channel_id',
    });
  };

const handleCancle=()=>{
    PushNotification.cancleAllLocalNotifications()
}


export {handleScheduleNotifications,handleCancle,ShowNotifications}