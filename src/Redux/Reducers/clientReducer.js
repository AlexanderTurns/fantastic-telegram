import { SET_LANGUAGE,SET_ROLE,SET_THEME,SET_USER } from "../Actions/clientActions";
const ClientState = {
  user: { name: "", email: "", password: "" },
  addressList: [{ city: "", country: "" }],
  creditCards: [{ creditcardNumber: "", expirationDate: "" }],
  roles: [],
  theme: "",
  language: "",
};



export function ClientReducer(state = ClientState, action) {
  switch (action.type) {
    case SET_USER:
      return { ...state, user: action.user };
    case SET_THEME:
      return { ...state, theme: action.theme };
    case SET_ROLE:
      return { ...state, roles: [state.roles,...action.roles] };
    case SET_LANGUAGE:
      return { ...state, language: action.language };
    default:
      return state;
  }
}
