import update from 'react-addons-update';
import { combineReducers } from 'redux';
import uiReducer from 'pages/ui/reducer';
import myWorkspaceReducer from 'pages/myworkspace/reducer';
import { GLOGAL_ACTIONS } from './actions';

const initialState = {
  ui: {
    loading: false,
    showMenu: false,
  },
  data: {},
};

const global = (state = initialState, action) => {
  switch (action.type) {
    case GLOGAL_ACTIONS.TOGGLE_MENU:
      return update(state, {
        ui: {
          showMenu: { $set: !state.ui.showMenu },
        },
      });

    default:
      return state;
  }
};

export default combineReducers({
  global,
  uiReducer,
  myWorkspaceReducer,
});
