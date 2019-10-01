/* eslint-disable no-console */
/* eslint-disable operator-linebreak */
import { getQueriesStatus } from 'services/sampleIdentification';
import { actionCreator } from 'utils';
import { dataSuccess } from 'constants/fake-sample-claim-tasks';
import Moment from 'moment';

export const SAMPLE_QUERY_STATUS_FILTER = 'SAMPLE_QUERY_STATUS_FILTER';
export const sampleQueryStatusFilter = ({
  searchText,
  searchType,
  sortValue,
  filterValue,
  datePickerValue,
}) => (dispatch, getState) => {
  const {
    sampleIdentificationReducers: {
      querySampleStatus: {
        data: { taskList },
      },
    },
  } = getState();

  const today = Moment();
  const filteredList = taskList.filter(item => {
    let check = true;
    if (searchType && searchText) {
      // console.log('Search', searchType, searchText);
      check =
        searchText === '' ||
        item[searchType].toLowerCase().includes(searchText.toLowerCase());
    }
    if (datePickerValue) {
      // console.log('Date Picker', datePickerValue);
      const { startDate } = datePickerValue;
      const endDate = datePickerValue.endDate ? datePickerValue.endDate : today;
      const dateCompare = Moment(item[datePickerValue.selectedValue]);
      check = endDate.diff(dateCompare) >= 0 && check;
      if (startDate) {
        check = dateCompare.diff(startDate) >= 0 && check;
      }
    }
    if (filterValue) {
      // console.log('Filter', filterValue);
      const { regions, officerNames, labAnalystNames, statuses } = filterValue;
      if (regions && regions.length > 0) {
        check =
          check &&
          (regions.includes('All') || regions.includes(item.depositedBy));
      }
      if (officerNames && officerNames.length > 0) {
        check = check && officerNames.includes(item.sendBy);
      }
      if (labAnalystNames && labAnalystNames.length > 0) {
        check = check && labAnalystNames.includes(item.receivedBy);
      }
      if (statuses && statuses.length > 0) {
        check =
          check &&
          (statuses.includes('All') || statuses.includes(item.sampleStatusCd));
      }
    }
    return check;
  });

  const urgentList = filteredList
    .filter(item => {
      return item.isUrgentCase === 'True';
    })
    .sort((a, b) => {
      if (sortValue.desc) {
        return a[sortValue.id] < b[sortValue.id];
      }
      return a[sortValue.id] > b[sortValue.id];
    });

  const lateList = filteredList
    .filter(item => {
      const breedingDate = new Date(item.breedingDate);
      return (
        item.isUrgentCase !== 'True' &&
        today.diff(breedingDate, 'days', true) > 2
      );
    })
    .sort((a, b) => {
      if (sortValue.desc) {
        return a[sortValue.id] < b[sortValue.id];
      }
      return a[sortValue.id] > b[sortValue.id];
    });

  const normalList = filteredList
    .filter(item => {
      const breedingDate = new Date(item.breedingDate);
      return (
        item.isUrgentCase !== 'True' &&
        today.diff(breedingDate, 'days', true) <= 2
      );
    })
    .sort((a, b) => {
      if (sortValue.desc) {
        return a[sortValue.id] < b[sortValue.id];
      }
      return a[sortValue.id] > b[sortValue.id];
    });

  dispatch({
    type: SAMPLE_QUERY_STATUS_FILTER,
    payload: [...urgentList, ...lateList, ...normalList],
  });
};

export const SAMPLE_QUERY_STATUS_SEARCH = actionCreator(
  'SAMPLE_QUERY_STATUS_SEARCH',
);
export const sampleQueryStatusSearch = () => async dispatch => {
  try {
    dispatch({
      type: SAMPLE_QUERY_STATUS_SEARCH.PENDING,
    });

    const {
      status,
      //data
    } = await getQueriesStatus();
    const data = dataSuccess;

    if (status === 200 && data.status === 'Pass') {
      dispatch({
        type: SAMPLE_QUERY_STATUS_SEARCH.SUCCESS,
        payload: data.sampleIdList,
      });
      dispatch(
        sampleQueryStatusFilter({
          sortValue: {
            id: 'breedingDate',
            label: 'Breeding Detection',
            desc: false,
          },
        }),
      );
    } else {
      dispatch({
        type: SAMPLE_QUERY_STATUS_SEARCH.ERROR,
        payload: 'Status not pass',
      });
    }
  } catch (error) {
    dispatch({
      type: SAMPLE_QUERY_STATUS_SEARCH.ERROR,
      payload: error,
    });
  }
};
