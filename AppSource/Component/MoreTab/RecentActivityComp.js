import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState, useEffect, useRef} from 'react';
import {images} from '../../Constants/images';
import {Gradpredictorstyle} from '../../Screens/Tabs/More/GradePredictor/styles';
import {colors} from '../../Constants/colors';
import {studeTimerStyle} from '../../Screens/Tabs/More/StudyTime/styles';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import moment from 'moment';
import {AllGetAPI} from '../API/Fetch_Api';
import Loading_Indicator from '../Loding_Indicator';

const RecentActivityComp = ({item}) => {

  console.log('item:::::::::::::::::',item)

  const [initialTime, setInitialTime] = useState(item.timer);
  const [loader, setLoader] = useState(false)
  const [isActive, setIsActive] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerIntervalRef = useRef(null);

  const timeStringToSeconds = timeString => {
    const parts = timeString.split(':');
    if (parts.length === 3) {
      const hours = parseInt(parts[0], 10) || 0;
      const minutes = parseInt(parts[1], 10) || 0;
      const seconds = parseInt(parts[2], 10) || 0;
      return hours * 3600 + minutes * 60 + seconds;
    }
    return 0; // Return 0 seconds if the format is invalid
  };

  const formatTime = time => {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(
      2,
      '0',
    )}:${String(seconds).padStart(2, '0')}`;
  };

  const startTimer = () => {
    setIsPlaying(true);
    setIsActive(false);
  };

  const pauseTimer = () => {
    setIsPlaying(false);
    setIsActive(false);
  };

  const resetTimer = () => {
    setRemainingTime(timeStringToSeconds(item.timer));
    setIsPlaying(false);
    setIsActive(true);
  };

  useEffect(() => {
    setRemainingTime(timeStringToSeconds(item.timer));
  }, [item.timer]);

  useEffect(() => {
    if (isPlaying && remainingTime > 0) {
      timerIntervalRef.current = setInterval(() => {
        setRemainingTime(prevTime => prevTime - 1);
      }, 1000);
    } else {
      clearInterval(timerIntervalRef.current);
    }

    if (isPlaying && remainingTime === 0) {
      hitAPITimerInteraction(item.id); // Call the API with the subject ID
    }

    return () => {
      clearInterval(timerIntervalRef.current);
    };
  }, [isPlaying, remainingTime]);

  const hitAPITimerInteraction = async id => {
    setLoader(true)
    AllGetAPI({url: `updateStudy/${id}`})
      .then(res => {
        console.log('res', res.done);
        // setAlltimer(res.data)
    setLoader(false)

      })
      .catch(err => {
        console.log('err in dob error', err);
    setLoader(false)

      });
  };

  return (
    <View style={studeTimerStyle.headeView}>
      {loader && <Loading_Indicator/>}
      <View style={studeTimerStyle.main} />
      <View
        style={{
          position: 'absolute',
          width: '100%',
          paddingHorizontal: 12,
          paddingVertical: 10,
        }}>
        <View style={studeTimerStyle.main2}>
          <Text
            style={[
              Gradpredictorstyle.text,
              {
                fontFamily: colors.MEDIUM,
                fontSize: 14,
                width: 250,
              },
            ]}>
            {item.text}
          </Text>
          <Text
            style={{fontSize: 13, color: 'white', fontFamily: colors.REGULAR}}>
            {item.done == '0' ? formatTime(remainingTime) : '00:00:00'}
          </Text>
        </View>
        <View style={studeTimerStyle.main3}>
          <Text
            style={[
              Gradpredictorstyle.text,
              {fontFamily: colors.MEDIUM, fontSize: 8},
            ]}>
            {'   '}
          </Text>
          <View style={studeTimerStyle.timeView}>
            <Text
              style={[
                Gradpredictorstyle.text,
                {fontSize: 12, fontFamily: colors.REGULAR, color: '#e4e4e7'},
              ]}>
              {moment(item.datetime).format('MMM,D,YYYY . hh:mm A')}
            </Text>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity onPress={resetTimer}>
                <Entypo
                  name={'controller-stop'}
                  size={20}
                  style={{color: isActive ? 'white' : 'rgba(185,185,185,0.3)'}}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  if (isPlaying) {
                    pauseTimer();
                  } else {
                    startTimer();
                  }
                }}>
                <Entypo
                  name={isPlaying ? 'controller-paus' : 'controller-play'}
                  size={20}
                  style={{color: isPlaying ? 'white' : 'rgba(185,185,185,0.3)'}}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default RecentActivityComp;

const styles = StyleSheet.create({});
