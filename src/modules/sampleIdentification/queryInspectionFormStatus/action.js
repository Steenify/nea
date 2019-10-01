/* eslint-disable no-console */
/* eslint-disable operator-linebreak */
import { getQueryInspectionFormStatuses } from 'services/sampleIdentification';
import { actionCreator } from 'utils';
import { dataSuccess } from 'constants/fake-sample-claim-tasks';
import Moment from 'moment';

export const FORM_QUERY_STATUS_FILTER = 'FORM_QUERY_STATUS_FILTER';
export const formQueryStatusFilter = ({
  searchText,
  searchType,
  sortValue,
  filterValue,
  datePickerValue,
}) => (dispatch, getState) => {
  const {
    sampleIdentificationReducers: {
      queryInspectionFormStatus: {
        data: { taskList },
      },
    },
  } = getState();

  const today = Moment();
  const filteredList = taskList
    .filter(item => {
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
        const endDate = datePickerValue.endDate
          ? datePickerValue.endDate
          : today;
        const dateCompare = Moment(item[datePickerValue.selectedValue]);
        check = endDate.diff(dateCompare) >= 0 && check;
        if (startDate) {
          check = dateCompare.diff(startDate) >= 0 && check;
        }
      }
      if (filterValue) {
        // console.log('Filter', filterValue);
        const { regions, statuses } = filterValue;
        if (regions && regions.length > 0) {
          check =
            check &&
            (regions.includes('All') || regions.includes(item.depositedBy));
        }
        if (statuses && statuses.length > 0) {
          check =
            check &&
            (statuses.includes('All') ||
              statuses.includes(item.sampleStatusCd));
        }
      }
      return check;
    })
    .sort((a, b) => {
      if (sortValue.desc) {
        return a[sortValue.id] < b[sortValue.id];
      }
      return a[sortValue.id] > b[sortValue.id];
    });

  dispatch({
    type: FORM_QUERY_STATUS_FILTER,
    payload: filteredList,
  });
};

export const FORM_QUERY_STATUS_SEARCH = actionCreator(
  'FORM_QUERY_STATUS_SEARCH',
);
export const formQueryStatusSearch = () => async dispatch => {
  try {
    dispatch({
      type: FORM_QUERY_STATUS_SEARCH.PENDING,
    });

    const {
      status,
      //data
    } = await getQueryInspectionFormStatuses();
    const data = dataSuccess;

    if (status === 200 && data.status === 'Pass') {
      dispatch({
        type: FORM_QUERY_STATUS_SEARCH.SUCCESS,
        payload: data.sampleIdList,
      });
      dispatch(
        formQueryStatusFilter({
          sortValue: {
            id: 'breedingDate',
            label: 'Breeding Detection',
            desc: false,
          },
        }),
      );
    } else {
      dispatch({
        type: FORM_QUERY_STATUS_SEARCH.ERROR,
        payload: 'Status not pass',
      });
    }
  } catch (error) {
    dispatch({
      type: FORM_QUERY_STATUS_SEARCH.ERROR,
      payload: error,
    });
  }
};
