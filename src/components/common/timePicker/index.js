import React, { useState } from 'react';
import TimePicker from 'rc-time-picker';
import moment from 'moment';
import { dateFromString } from 'utils';
import 'rc-time-picker/assets/index.css';

import { ReactComponent as TimePickerIcon } from 'assets/img/time-picker-icon.png';

const format = 'HH:mm';

const TimePickerInput = props => {
  const { onChangeTime, time, className, inputClassName } = props;
  const selectedTime = time ? dateFromString(time) || moment().minute(0) : null;

  const handleChangeTime = time => {
    if (onChangeTime) onChangeTime(time?.format('HH:mm') || '');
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
      inputIcon={TimePickerIcon}
      clearIcon={null}
      allowEmpty={false}
    />
  );
};

export default TimePickerInput;
