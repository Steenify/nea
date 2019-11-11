import update from 'react-addons-update';
import { GET_BLOCK_SUMMARY, FILTER_BLOCK_SUMMARY, SELECT_BLOCK_SUMMARY } from './action';

const initialState = {
  ui: {
    isLoading: false,
    errorMessage: null,
  },
  data: {
    list: [],
    filteredList: [],
    selectedBlock: null,
  },
};

const reducer = (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    case GET_BLOCK_SUMMARY.PENDING:
      return update(state, {
        ui: {
          isLoading: { $set: true },
        },
      });
    case GET_BLOCK_SUMMARY.SUCCESS:
      return update(state, {
        ui: {
          isLoading: { $set: false },
        },
        data: {
          list: { $set: payload },
          // filteredList: { $set: [] },
        },
      });
    case GET_BLOCK_SUMMARY.ERROR:
      return update(state, {
        ui: {
          isLoading: { $set: false },
        },
        data: {
          list: { $set: [] },
          filteredList: { $set: [] },
        },
      });
    case FILTER_BLOCK_SUMMARY:
      return update(state, {
        data: {
          filteredList: { $set: payload },
        },
      });
    case SELECT_BLOCK_SUMMARY:
      return update(state, {
        data: {
          selectedBlock: { $set: payload },
        },
      });
    default:
      return state;
  }
};

export default reducer;
