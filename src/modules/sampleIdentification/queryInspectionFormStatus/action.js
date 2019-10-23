/* eslint-disable no-console */
/* eslint-disable operator-linebreak */
import { getQueryInspectionFormStatuses } from 'services/sampleIdentification';
import { actionCreator, sortFunc, dateTimeFormatStrings } from 'utils';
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

  const filteredList = taskList
    .filter(item => {
      let check = true;
      if (searchType && searchText) {
        // console.log('Search', searchType, searchText);
        check =
          searchText === '' || item[searchType].toLowerCase().includes(searchText.toLowerCase());
      }
      if (datePickerValue) {
        const { startDate, endDate } = datePickerValue;
        const dateCompare = Moment(item[datePickerValue.selectedValue], dateTimeFormatStrings);
        console.log('date compare', dateCompare);
        if (endDate) {
          check = endDate.endOf('day').diff(dateCompare) >= 0 && check;
        }
        if (startDate) {
          check = dateCompare.diff(startDate.startOf('day')) >= 0 && check;
        }
      }
      if (filterValue) {
        // console.log('Filter', filterValue);
        const { regions, statuses } = filterValue;
        if (regions && regions.length > 0) {
          check = check && (regions.includes('All') || regions.includes(item.depositedBy));
        }
        if (statuses && statuses.length > 0) {
          check = check && (statuses.includes('All') || statuses.includes(item.sampleStatusCd));
        }
      }
      return check;
    })
    .sort((a, b) => sortFunc(a, b, sortValue));

  dispatch({
    type: FORM_QUERY_STATUS_FILTER,
    payload: filteredList,
  });
};

export const FORM_QUERY_STATUS_SEARCH = actionCreator('FORM_QUERY_STATUS_SEARCH');
export const formQueryStatusSearch = () => async dispatch => {
  try {
    dispatch({
      type: FORM_QUERY_STATUS_SEARCH.PENDING,
    });

    const { status, data } = await getQueryInspectionFormStatuses();
    //const data = dataSuccess;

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
