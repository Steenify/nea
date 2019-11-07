const initialState = {
  ui: {
    isLoading: false,
  },
  data: {},
};

export default (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    default:
      return { ...state };
  }
};
