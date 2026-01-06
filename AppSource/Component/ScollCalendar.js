import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Calendar, LocaleConfig } from 'react-native-calendars';
import Icon from 'react-native-vector-icons/MaterialIcons'
import { colors } from '../Constants/colors';

const ScollCalendar = () => {
    const [selectedDay, setSelectedDay] = React.useState(new Date().toISOString().slice(0, 10))




    return (
        <Calendar

            renderArrow={(direction) => direction === 'left' ? <Icon name={"arrow-back-ios"} color={"#fff"} size={24} /> : <Icon name={"arrow-forward-ios"} color={"#fff"} size={24} />}
            theme={{
                backgroundColor: null,
                calendarBackground: null,
                textSectionTitleColor: '#b6c1cd',
                textSectionTitleDisabledColor: '#d9e1e8',
                selectedDayBackgroundColor: '#00adf5',
                selectedDayTextColor: '#ffffff',
                todayTextColor: '#fff',
                dayTextColor: '#fff',
                textDisabledColor: '#d9e1e8',
                dotColor: '#00adf5',
                selectedDotColor: '#ffffff',
                arrowColor: 'orange',
                disabledArrowColor: 'grey',
                monthTextColor: '#fff',
                indicatorColor: 'blue',
                textDayFontFamily: 'monospace',
                textMonthFontFamily: 'monospace',
                textDayHeaderFontFamily: 'monospace',
                textDayFontWeight: '300',
                textMonthFontWeight: 'bold',
                textDayHeaderFontWeight: '300',
                textDayFontSize: 16,
                textMonthFontSize: 16,
                textDayHeaderFontSize: 16
            }}

            markedDates={{
                [selectedDay]: {selected: true,selectedColor:colors.buttoncolo,
                disableTouchEvent: true,
                selectedTextColor: '#fff'
              },
                
                    }}
            // markedDates={{
            
            //     [selectedDay]: { selected: true },
            // }}
            // onDayPress={(day) => {
            //     setSelectedDay(day.dateString)
            // }}
        />
        // <Calendar


        //     markingType={'custom'}
        //     markedDates={{
        //         '2018-03-28': {
        //             customStyles: {
        //                 container: {
        //                     backgroundColor: 'black'
        //                 },
        //                 text: {
        //                     color: 'black',
        //                     fontWeight: 'bold'
        //                 }
        //             }
        //         },
        //         '2018-03-29': {
        //             customStyles: {
        //                 container: {
        //                     backgroundColor: 'black',
        //                     elevation: 2
        //                 },
        //                 text: {
        //                     color: 'blue'
        //                 }
        //             }
        //         }
        //     }}
        // />
    )
}

export default ScollCalendar

const styles = StyleSheet.create({})