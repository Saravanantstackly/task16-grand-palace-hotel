export const initialState = {
  name: "",
  email: "",
  roomType: ""
};

export function bookingReducer(state, action) {

  switch (action.type) {

    case "SET_NAME":
      return {
        ...state,
        name: action.payload
      };

    case "SET_EMAIL":
      return {
        ...state,
        email: action.payload
      };

    case "SET_ROOM":
      return {
        ...state,
        roomType: action.payload
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}