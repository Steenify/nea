import update from 'react-addons-update';
import { combineReducers } from 'redux';
import { GLOGAL_ACTIONS, AUTHENTICATE_TOKEN } from './actions';

const initialState = {
  ui: {
    loading: false,
    isAuthenticated: false,
    redirectLink: '',
  },
  data: {
    user: {},
  },
};

const global = (state = initialState, action) => {
  switch (action.type) {
    case GLOGAL_ACTIONS.UPDATE_APP_LOADING:
      return update(state, {
        ui: {
          loading: { $set: action.payload },
        },
      });
    case GLOGAL_ACTIONS.UPDATE_USER_INFO: {
      return update(state, {
        data: {
          user: { $set: action.payload },
        },
      });
    }
    case AUTHENTICATE_TOKEN.SUCCESS: {
      return update(state, {
        ui: {
          redirectLink: { $set: 'menu' },
        },
      });
    }
    case AUTHENTICATE_TOKEN.ERROR: {
      return update(state, {
        ui: {
          redirectLink: { $set: 'blocked' },
        },
      });
    }
    default:
      return state;
  }
};

export default combineReducers({
  global,
});
