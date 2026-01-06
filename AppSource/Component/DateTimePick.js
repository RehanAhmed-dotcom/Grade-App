import React, { useState } from "react";
import { Button, View } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";

const TimeAndDatePicker = ({ visible, handleConfirm, hidePicker, tyPe }) => {

  return (
    <View>
      <DateTimePickerModal
        isVisible={visible}
        mode={tyPe}
        onConfirm={handleConfirm}
        onCancel={hidePicker}
      />
    </View>
  );
};

export default TimeAndDatePicker;