import { actionCreator, filterFunc, actionTryCatchCreator } from 'utils';
import { getTrackListingService, saveUrgentSampleService } from 'services/vectorInspection';
import moment from 'moment';

export const defaultFilterValue = {
  searchText: '',
  searchType: 'inspectionId',
  datePickerValue: {
    startDate: moment().subtract(30, 'days'),
    endDate: moment(),
  },
  filterValue: null,
  sortValue: {
    id: 'inspectionDate',
    label: 'Inspection Date',
    desc: false,
  },
};

export const VECTOR_INSPECTION_GET_TRACK_LISTING_FILTER = 'VECTOR_INSPECTION_GET_TRACK_LISTING_FILTER';
export const getTrackListingFilterAction = filterData => (dispatch, getState) => {
  const {
    vectorInspectionReducers: {
      trackStatus: {
        data: { samples },
      },
    },
  } = getState();

  const filteredSamples = samples.filter(item => filterFunc(item, filterData));

  dispatch({
    type: VECTOR_INSPECTION_GET_TRACK_LISTING_FILTER,
    payload: filteredSamples,
  });
};

export const VECTOR_INSPECTION_GET_TRACK_LISTING = actionCreator('VECTOR_INSPECTION_GET_TRACK_LISTING');
export const getTrackListingAction = params => async dispatch => {
  const onPending = () => {
    dispatch({ type: VECTOR_INSPECTION_GET_TRACK_LISTING.PENDING });
  };
  const onSuccess = data => {
    dispatch({
      type: VECTOR_INSPECTION_GET_TRACK_LISTING.SUCCESS,
      payload: data,
    });

    dispatch(getTrackListingFilterAction(defaultFilterValue));
  };
  const onError = error => {
    dispatch({ type: VECTOR_INSPECTION_GET_TRACK_LISTING.ERROR, payload: error });
  };

  await actionTryCatchCreator(getTrackListingService(params), onPending, onSuccess, onError);
};

export const VECTOR_INSPECTION_SAMPLE_TRACK_SAVE_URGENT = actionCreator('VECTOR_INSPECTION_SAMPLE_TRACK_SAVE_URGENT');
export const saveUrgentAction = params => async dispatch => {
  const onPending = () => {
    dispatch({ type: VECTOR_INSPECTION_SAMPLE_TRACK_SAVE_URGENT.PENDING });
  };
  const onSuccess = data => {
    dispatch({
      type: VECTOR_INSPECTION_SAMPLE_TRACK_SAVE_URGENT.SUCCESS,
      payload: data,
    });
  };
  const onError = error => {
    dispatch({ type: VECTOR_INSPECTION_SAMPLE_TRACK_SAVE_URGENT.ERROR, payload: error });
  };

  await actionTryCatchCreator(saveUrgentSampleService(params), onPending, onSuccess, onError);
};
