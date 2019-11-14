import update from 'react-addons-update';
import { GET_BLOCK_SUMMARY_LANDED_DETAIL } from './action';

const defaultResponse = {
  inspectionDetails: [],
};

const initialState = {
  ui: {
    isLoading: false,
    errorMessage: null,
  },
  data: defaultResponse,
};

const reducer = (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    case GET_BLOCK_SUMMARY_LANDED_DETAIL.PENDING:
      return update(state, {
        ui: {
          isLoading: { $set: true },
        },
      });
    case GET_BLOCK_SUMMARY_LANDED_DETAIL.SUCCESS:
      return update(state, {
        ui: {
          isLoading: { $set: false },
        },
        data: { $set: payload },
      });
    case GET_BLOCK_SUMMARY_LANDED_DETAIL.ERROR:
      return update(state, {
        ui: {
          isLoading: { $set: false },
        },
        data: { $set: defaultResponse },
      });
    default:
      return state;
  }
};

export default reducer;
