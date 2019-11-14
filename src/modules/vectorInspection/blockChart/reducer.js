import update from 'react-addons-update';
import { GET_BLOCK_CHART } from './action';

const defaultResponse = {
  levels: [],
  summary: {},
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
    case GET_BLOCK_CHART.PENDING:
      return update(state, {
        ui: {
          isLoading: { $set: true },
        },
      });
    case GET_BLOCK_CHART.SUCCESS:
      return update(state, {
        ui: {
          isLoading: { $set: false },
        },
        data: { $set: payload },
      });
    case GET_BLOCK_CHART.ERROR:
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
