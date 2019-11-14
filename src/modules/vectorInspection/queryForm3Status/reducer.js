import update from 'react-addons-update';
import { QUERY_FORM3_STATUS_FILTER, GET_QUERY_FORM3_STATUS } from './action';

const initialState = {
  ui: {
    isLoading: false,
    errorMessage: null,
  },
  data: {
    list: [],
    filteredList: [],
  },
};

const reducer = (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    case GET_QUERY_FORM3_STATUS.PENDING:
      return update(state, {
        ui: {
          isLoading: { $set: true },
        },
      });
    case GET_QUERY_FORM3_STATUS.SUCCESS:
      return update(state, {
        ui: {
          isLoading: { $set: false },
        },
        data: {
          list: { $set: payload },
          filteredList: { $set: payload },
        },
      });
    case GET_QUERY_FORM3_STATUS.ERROR:
      return update(state, {
        ui: {
          isLoading: { $set: false },
        },
      });
    case QUERY_FORM3_STATUS_FILTER:
      return update(state, {
        data: {
          filteredList: { $set: payload },
        },
      });
    default:
      return state;
  }
};

export default reducer;
