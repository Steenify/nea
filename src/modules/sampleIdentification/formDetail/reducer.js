import update from 'react-addons-update';
import { GET_FORM_WITH_FORM_ID, GET_SAMPLE_INFO } from './action';

const initialState = {
  ui: {
    isLoading: false,
    errorMessage: null,
  },
  data: {
    formDetail: null,
  },
};

const reducer = (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    case GET_FORM_WITH_FORM_ID.PENDING:
    case GET_SAMPLE_INFO.PENDING: {
      return update(state, {
        ui: {
          isLoading: { $set: true },
        },
      });
    }
    case GET_FORM_WITH_FORM_ID.SUCCESS:
    case GET_SAMPLE_INFO.SUCCESS: {
      return update(state, {
        ui: {
          isLoading: { $set: false },
          errorMessage: { $set: null },
        },
        data: {
          formDetail: { $set: payload },
        },
      });
    }
    case GET_FORM_WITH_FORM_ID.ERROR:
    case GET_SAMPLE_INFO.ERROR: {
      return update(state, {
        ui: {
          isLoading: { $set: false },
          errorMessage: { $set: payload },
        },
        data: {
          formDetail: { $set: null },
        },
      });
    }
    default:
      return state;
  }
};

export default reducer;
