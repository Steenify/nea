export const GLOGAL_ACTIONS = {
  TOGGLE_MENU: 'TOGGLE_MENU',
};

export const toggleMenu = () => dispatch => {
  dispatch({
    type: GLOGAL_ACTIONS.TOGGLE_MENU,
  });
};
