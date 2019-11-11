import React, { useState } from 'react';
import TimePicker from 'rc-time-picker';
// import 'rc-time-picker/assets/index.css';

import TimePickerIcon from 'assets/img/time-picker-icon.png';

const format = 'h:mm';

const TimePickerInput = props => {
  const { onChangeTime, time, className, inputClassName } = props;
  const [selectedTime, setSelectedTime] = useState(time);

  const handleChangeTime = time => {
    setSelectedTime(time);
    if (onChangeTime) onChangeTime(time);

    console.log(time && time.format(format));
  };

  return (
    <TimePicker
      showSecond={false}
      defaultValue={selectedTime}
      className={className}
      onChange={handleChangeTime}
      inputClassName={inputClassName}
      format={format}
      use24Hours
      placeholder="Time"
    />
  );
};

export default TimePickerInput;
