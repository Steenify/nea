import { getListTasksClaim } from 'services';

export const GLOBAL_ACTIONS = {
  GET_LIST_TASKS_CLAIM: 'GET_LIST_TASKS_CLAIM',
};

export const fetchListTasksClaim = () => async (dispatch) => {
  const { data } = await getListTasksClaim();

  return dispatch({
    type: GLOBAL_ACTIONS.GET_LIST_TASKS_CLAIM,
    payload: data.graviTrapFindVOList || [],
  });
};
