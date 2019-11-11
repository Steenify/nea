import { getLatestInspectionListingService } from 'services/vectorInspection';
import { actionCreator, sortFunc, filterFunc, actionTryCatchCreator } from 'utils';

export const defaultFilterValue = {
  sortValue: {
    id: 'roadName',
    label: 'Road Name',
    desc: true,
  },
  searchText: '',
  searchType: 'roadName',
};

export const LATEST_INSPECTION_LISTING_FILTER = 'LATEST_INSPECTION_LISTING_FILTER';
export const latestInspectionListingFilterAction = filterData => (dispatch, getState) => {
  const {
    vectorInspectionReducers: {
      latestInspectionListing: {
        data: { list },
      },
    },
  } = getState();
  const { sortValue } = filterData;
  const filteredList = list.filter(item => filterFunc(item, filterData)).sort((a, b) => sortFunc(a, b, sortValue));

  dispatch({
    type: LATEST_INSPECTION_LISTING_FILTER,
    payload: filteredList,
  });
};

export const GET_LATEST_INSPECTION_LISTING = actionCreator('GET_LATEST_INSPECTION_LISTING');
export const getLatestInspectionListingAction = () => async dispatch => {
  const onPending = () => {
    dispatch({
      type: GET_LATEST_INSPECTION_LISTING.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: GET_LATEST_INSPECTION_LISTING.SUCCESS,
      payload: data.InspectionSampleRodentResponseVO.listOfResponseVO,
    });
    dispatch(latestInspectionListingFilterAction(defaultFilterValue));
  };
  const onError = error => {
    dispatch({
      type: GET_LATEST_INSPECTION_LISTING.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(getLatestInspectionListingService(), onPending, onSuccess, onError);
};
