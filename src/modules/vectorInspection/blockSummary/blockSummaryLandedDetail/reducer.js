import update from 'react-addons-update';
import { GET_BLOCK_SUMMARY_LANDED_DETAIL } from './action';

const initialState = {
  ui: {
    isLoading: false,
    errorMessage: null,
  },
  data: {
    list: [],
  },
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
        data: {
          list: { $set: [] },
        },
      });
    case GET_BLOCK_SUMMARY_LANDED_DETAIL.ERROR:
      return update(state, {
        ui: {
          isLoading: { $set: false },
        },
        data: {
          list: { $set: [] },
        },
      });
    default:
      return state;
  }
};

export default reducer;
