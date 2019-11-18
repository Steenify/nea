import moment from 'moment-timezone';
import { toast } from 'react-toastify';
import { FilterType } from 'components/common/filter';

export const storeData = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.log('storeData', error);
  }
};

export const getData = key => {
  let res = '';
  try {
    res = localStorage.getItem(key);
  } catch (error) {
    console.log('getData', error);
  }
  return res;
};

export const actionCreator = (actionName, extraField = []) => {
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

export const actionTryCatchCreator = async (service, onPending, onSucess, onError) => {
  try {
    if (onPending) onPending();
    const { status, data } = await service;
    if (status === 200) {
      const errorArray = data.errorMessage || data.errorMessageList || [];
      // TODO: remove !data.status
      if (!data.status || data.status === 'Pass') {
        if (onSucess) onSucess(data);
        if (errorArray.length > 0) {
          toast.error(errorArray.join(', '));
        }
      } else {
        throw errorArray.join(', ');
      }
    } else {
      throw String(`HTTP code ${status}`);
    }
  } catch (error) {
    if (typeof error === 'object') {
      toast.error(error.message);
    } else {
      toast.error(error);
    }
    if (onError) onError(error);
    throw error;
  }
};

export const dateTimeFormatStrings = [
  'DD/MM/YYYY hh:mm',
  'DD/MM/YYYY hh:mm A',
  'DD/MM/YYYY HH:mm',
  'DD/MM/YYYY HH:mm:ss',
  'YYYY/MM/DD HH:mm:ss',
  'hh:mm A',
];

export const dateFormatString = 'DD/MM/YYYY';
export const time12FormatString = 'hh:mm A';
export const time24FormatString = 'HH:mm';

export const dateStringFromDate = date => moment(date).format(dateFormatString);
export const time12StringFromDate = date => moment(date).format(time12FormatString);
export const time24StringFromDate = date => moment(date).format(time24FormatString);
export const dateFromString = string => moment(string, dateTimeFormatStrings);

export const filterFunc = (item, filterData) => {
  const { searchText, searchType, filterValue, datePickerValue } = filterData;
  let check = true;
  if (searchType && searchText) {
    // console.log('Search', searchType, searchText);
    check =
      searchText === '' || (item[searchType] && item[searchType].toLowerCase().includes(searchText.toLowerCase()));
  }
  if (datePickerValue) {
    const { startDate, endDate } = datePickerValue;
    const dateCompare = moment(item[datePickerValue.selectedValue], dateTimeFormatStrings);
    if (endDate) {
      check = endDate.endOf('day').diff(dateCompare) >= 0 && check;
    }
    if (startDate) {
      check = dateCompare.diff(startDate.startOf('day')) >= 0 && check;
    }
  }
  if (filterValue) {
    // console.log('Filter', filterValue, Object.keys(filterValue));
    const keys = Object.keys(filterValue);
    keys.forEach(key => {
      // console.log(filterValue[key], item[key]);
      if (filterValue[key].type === FilterType.COMPARE) {
        const { values } = filterValue[key];
        values.forEach(value => {
          const floatValue = parseFloat(item[key]);
          if (floatValue) {
            console.log(`return ${floatValue} ${value.comparision} `);
            check = check && Function(`return ${floatValue} ${value.comparision} `)();
          } else {
            check = check && false;
          }
        });
      } else if (filterValue[key]?.length > 0 && item[key]) {
        check = check && filterValue[key].includes(item[key]);
      }
    });
  }
  return check;
};

export const sortFunc = (a, b, sortValue) => {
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

export const randomString = () =>
  Math.random()
    .toString(36)
    .substring(2, 15) +
  Math.random()
    .toString(36)
    .substring(2, 15);

export const getFilterArrayOfListForKey = (list, key) => {
  return Array.from(new Set(list.map(item => item[key]).sort()));
};

export const queryString = params =>
  typeof params === 'object'
    ? Object.keys(params)
        .map(key => key + '=' + params[key])
        .join('&')
    : '';
// export { getData, storeData, actionCreator, actionTryCatchCreator, sortFunc };
