import { createStore, applyMiddleware, combineReducers } from "redux";
import {thunk} from "redux-thunk";

// Action types
const FETCH_QUOTE_START = "FETCH_QUOTE_START";
const FETCH_QUOTE_SUCCESS = "FETCH_QUOTE_SUCCESS";
const FETCH_QUOTE_ERROR = "FETCH_QUOTE_ERROR";

// Thunk action using Type.fit API
export const fetchRandomQuote = () => async (dispatch) => {
  dispatch({ type: FETCH_QUOTE_START });
  try {
    const response = await fetch("https://type.fit/api/quotes");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const randomIndex = Math.floor(Math.random() * data.length);
    const randomQuote = data[randomIndex];

    dispatch({
      type: FETCH_QUOTE_SUCCESS,
      payload: { text: randomQuote.text, author: randomQuote.author || "Unknown" },
    });
  } catch (err) {
    dispatch({ type: FETCH_QUOTE_ERROR, payload: err.message });
  }
};

// Initial state
const initialState = { loading: false, quote: { text: "Click button for quote!", author: "" }, error: null };

// Reducer
function quoteReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_QUOTE_START: return { ...state, loading: true, error: null };
    case FETCH_QUOTE_SUCCESS: return { ...state, loading: false, quote: action.payload };
    case FETCH_QUOTE_ERROR: return { ...state, loading: false, error: action.payload };
    default: return state;
  }
}

const rootReducer = combineReducers({ quote: quoteReducer });
const store = createStore(rootReducer, applyMiddleware(thunk));
export default store;





