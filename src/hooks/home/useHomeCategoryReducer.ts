import Movie from "@/src/domain/movie/movie";
import { useReducer } from "react";

const maxInitialDataSize = 10;

interface HomeCategoryState {
  isLoading: boolean;
  error: string | null;
  initialData: Movie[];
  data: Movie[];
}

const initialState: HomeCategoryState = {
  isLoading: false,
  error: null,
  initialData: [],
  data: [],
};

export enum HomeCategoryActionType {
  SET_LOADING,
  SET_ERROR,
  SET_DATA,
}

type Action =
  | { type: HomeCategoryActionType.SET_LOADING; isLoading: boolean }
  | { type: HomeCategoryActionType.SET_ERROR; error: string | null }
  | { type: HomeCategoryActionType.SET_DATA; data: Movie[] };

function reducer(state: HomeCategoryState, action: Action): HomeCategoryState {
  switch (action.type) {
    case HomeCategoryActionType.SET_LOADING:
      state.isLoading = action.isLoading;
      break;

    case HomeCategoryActionType.SET_ERROR:
      state.error = action.error;
      break;

    case HomeCategoryActionType.SET_DATA:
      if (state.initialData.length === 0) {
        state.initialData = action.data.slice(0, maxInitialDataSize);
      }
      state.data = action.data;
      break;

    default:
      return state;
  }

  return state;
}

export function usePopularMoviesReducer() {
  return useReducer(reducer, initialState);
}

export function useFavoriteMoviesReducer() {
  return useReducer(reducer, initialState);
}
