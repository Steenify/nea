/* eslint-disable no-console */
/* eslint-disable operator-linebreak */
import { getQueriesStatus } from 'services/sampleIdentification';
import { actionCreator, sortFunc, dateTimeFormatStrings } from 'utils';
import { dataSuccess } from 'constants/api-fake-data/fake-sample-claim-tasks';
import Moment from 'moment';
import { toast } from 'react-toastify';
import { throwError } from 'rxjs';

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
        if (endDate) {
          check = endDate.endOf('day').diff(dateCompare) >= 0 && check;
        }
        if (startDate) {
          check = dateCompare.diff(startDate.startOf('day')) >= 0 && check;
        }
      }
      if (filterValue) {
        // console.log('Filter', filterValue);
        const { regions, officerNames, labAnalystNames, statuses } = filterValue;
        if (regions && regions.length > 0) {
          check = check && (regions.includes('All') || regions.includes(item.ro));
        }
        if (officerNames && officerNames.length > 0) {
          check = check && officerNames.includes(item.officerName);
        }
        if (labAnalystNames && labAnalystNames.length > 0) {
          check = check && labAnalystNames.includes(item.labAnalystName);
        }
        if (statuses && statuses.length > 0) {
          check = check && (statuses.includes('All') || statuses.includes(item.sampleStatus));
        }
      }
      return check;
    })
    .sort((a, b) => sortFunc(a, b, sortValue));

  dispatch({
    type: SAMPLE_QUERY_STATUS_FILTER,
    payload: filteredList,
  });
};

export const SAMPLE_QUERY_STATUS_SEARCH = actionCreator('SAMPLE_QUERY_STATUS_SEARCH');
export const sampleQueryStatusSearch = () => async dispatch => {
  try {
    dispatch({
      type: SAMPLE_QUERY_STATUS_SEARCH.PENDING,
    });

    const { status, data } = await getQueriesStatus();

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: SAMPLE_QUERY_STATUS_SEARCH.SUCCESS,
          payload: data.sampleIdList,
        });
        dispatch(
          sampleQueryStatusFilter({
            sortValue: {
              id: 'breedingDectionDate',
              label: 'Breeding Detection',
              desc: false,
            },
          }),
        );
        return data.sampleIdList;
      }
      throw data.errorMessageList.join(', ');
    } else {
      throw String(`HTTP code ${status}`);
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: SAMPLE_QUERY_STATUS_SEARCH.ERROR,
      payload: error,
    });
    throw error;
  }
};
