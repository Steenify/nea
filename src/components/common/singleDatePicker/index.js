/* eslint-disable react/no-find-dom-node */
import React, { useState, useEffect, useRef } from 'react';
import { findDOMNode } from 'react-dom';
import { SingleDatePicker } from 'react-dates';
import moment from 'moment';

import { randomString } from 'utils';

import { ReactComponent as CalendarIcon } from 'assets/svg/calendar.svg';

const SingleDatePickerInput = props => {
  const { date, onChangeDate } = props;

  const [selectedDate, setDate] = useState(date);
  const [focused, setFocused] = useState(false);
  const datePickerRef = useRef(null);

  const today = moment();

  useEffect(() => {
    const handleDocumentClick = event => {
      if (focused) {
        if (!findDOMNode(datePickerRef.current).contains(event.target)) {
          setFocused(false);
        }
      }
    };
    document.addEventListener('click', handleDocumentClick, false);

    return function cleanup() {
      document.removeEventListener('click', handleDocumentClick, false);
    };
  });

  const handleDateChange = date => {
    setDate(date);
    if (onChangeDate) onChangeDate(date);
  };

  return (
    <SingleDatePicker
      date={selectedDate}
      onDateChange={handleDateChange}
      focused={focused}
      onFocusChange={({ focused }) => setFocused(focused)}
      id={randomString()}
      ref={datePickerRef}
      noBorder
      displayFormat="DD/MM/YYYY"
      firstDayOfWeek={1}
      numberOfMonths={1}
      isOutsideRange={day => today.diff(day) < 1}
      customInputIcon={<CalendarIcon />}
      inputIconPosition="after"
    />
  );
};

export default SingleDatePickerInput;
