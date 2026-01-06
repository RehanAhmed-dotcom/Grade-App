const { StyleSheet } = require("react-native");

export const pomodoro = StyleSheet.create({
container:{
    borderBottomWidth: .5,
    paddingVertical: 12,
    borderBottomColor: "rgba(255,255,255,0.08)",
    flexDirection: 'row',
    justifyContent: 'space-between'

  },
  timeContainer:{
    flexDirection: 'row',
    paddingHorizontal: 40,
    marginTop: 40,
    alignItems: 'center', justifyContent: 'space-between'
  },
  timeView:{
    flexDirection: 'row',
    alignSelf: 'center',
    // width:90,
    justifyContent: "space-around"
  },
  loremView:{
    paddingHorizontal: 2 }
})