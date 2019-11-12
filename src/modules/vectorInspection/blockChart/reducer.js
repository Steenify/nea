import update from 'react-addons-update';
import { GET_BLOCK_CHART } from './action';

const initialState = {
  ui: {
    isLoading: false,
    errorMessage: null,
  },
  data: {
    blockChart: null,
  },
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
        data: {
          blockChart: { $set: payload },
        },
      });
    case GET_BLOCK_CHART.ERROR:
      return update(state, {
        ui: {
          isLoading: { $set: false },
        },
        data: {
          blockChart: { $set: null },
        },
      });
    default:
      return state;
  }
};

export default reducer;
