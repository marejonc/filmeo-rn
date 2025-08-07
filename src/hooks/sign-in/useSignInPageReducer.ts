import { useReducer } from "react";

interface State {
  login: string;
  password: string;
  isPasswordObscure: boolean;
  hasError: boolean;
  isFilled: boolean;
  isEmpty: boolean;
}

const initialState: State = {
  login: "",
  password: "",
  isPasswordObscure: true,
  hasError: false,
  isFilled: false,
  isEmpty: true,
};

export enum SignInActionType {
  SET_LOGIN,
  SET_PASSWORD,
  TOGGLE_PASSWORD_VISIBILITY,
  SIGN_IN_SUCCESS,
  SIGN_IN_FAILURE,
}

type Action =
  | { type: SignInActionType.SET_LOGIN; login: string }
  | { type: SignInActionType.SET_PASSWORD; password: string }
  | { type: SignInActionType.TOGGLE_PASSWORD_VISIBILITY }
  | { type: SignInActionType.SIGN_IN_SUCCESS }
  | { type: SignInActionType.SIGN_IN_FAILURE };

function reducer(state: State, action: Action): State {
  let newState: State;

  switch (action.type) {
    case SignInActionType.SET_LOGIN:
      newState = { ...state, login: action.login, hasError: false };
      break;

    case SignInActionType.SET_PASSWORD:
      newState = { ...state, password: action.password, hasError: false };
      break;

    case SignInActionType.TOGGLE_PASSWORD_VISIBILITY:
      newState = { ...state, isPasswordObscure: !state.isPasswordObscure };
      break;

    case SignInActionType.SIGN_IN_FAILURE:
      newState = { ...state, hasError: true };
      break;

    default:
      return state;
  }

  newState.isFilled = Boolean(newState.login && newState.password);
  newState.isEmpty = Boolean(!newState.login && !newState.password);

  return newState;
}

export default function useSignInPageReducer() {
  return useReducer(reducer, initialState);
}
