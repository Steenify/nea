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
  console.log(datePickerValue);
  const filteredList = taskList.filter(item => {
    let check = true;
    if (searchType && searchText) {
      check =
        searchText === '' ||
        item[searchType].toLowerCase().includes(searchText.toLowerCase());
    }
    if (datePickerValue) {
      const startDate = datePickerValue.startDate;
      const endDate = datePickerValue.endDate ? datePickerValue.endDate : today;
      const dateCompare = Moment(item[datePickerValue.selectedValue]);
      console.log(endDate, today, endDate.diff(dateCompare));
      check = endDate.diff(dateCompare) >= 0;
      if (startDate) {
        console.log(dateCompare.diff(startDate) >= 0);
        check = dateCompare.diff(startDate) >= 0 && check;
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
