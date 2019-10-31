import moment from 'moment-timezone';

const storeData = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.log('storeData', error);
  }
};

const getData = key => {
  let res = '';
  try {
    res = localStorage.getItem(key);
  } catch (error) {
    console.log('getData', error);
  }
  return res;
};

const actionCreator = (actionName, extraField = []) => {
  const actionType = {
    NAME: actionName,
    PENDING: `${actionName}_PENDING`,
    SUCCESS: `${actionName}_SUCCESS`,
    ERROR: `${actionName}_ERROR`,
  };
  extraField.forEach(field => {
    actionType[field] = `${actionName}_${field}`;
  });

  return actionType;
};

export const dateTimeFormatStrings = [
  'DD/MM/YYYY hh:mm',
  'DD/MM/YYYY hh:mm A',
  'DD/MM/YYYY HH:mm',
  'DD/MM/YYYY HH:mm:ss',
  'YYYY/MM/DD HH:mm:ss',
];

export const dateFormatString = 'DD MMM YYYY';
export const timeFormatString = 'hh:mm A';

export const dateStringFromDate = date => moment(date).format(dateFormatString);
export const timeStringFromDate = date => moment(date).format(timeFormatString);

const sortFunc = (a, b, sortValue) => {
  const { id, desc } = sortValue;
  const first = a[id];
  const second = b[id];
  const firstDate = moment(first, dateTimeFormatStrings, true);
  const secondDate = moment(second, dateTimeFormatStrings, true);
  if (firstDate.isValid() && secondDate.isValid()) {
    if (desc) {
      return firstDate.isSameOrBefore(secondDate) ? 1 : -1;
    }
    return firstDate.isSameOrAfter(secondDate) ? 1 : -1;
  }
  if (desc) {
    return first <= second ? 1 : -1;
  }
  return first >= second ? 1 : -1;
};

export { getData, storeData, actionCreator, sortFunc };
