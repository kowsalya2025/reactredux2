import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import store, { fetchRandomQuote } from "./store"; // ✅ make sure path is correct

function App() {
  const dispatch = useDispatch();
  const quote = useSelector((state) => state.quote.quote);
  const loading = useSelector((state) => state.quote.loading);
  const error = useSelector((state) => state.quote.error);

  useEffect(() => {
    dispatch(fetchRandomQuote());
  }, [dispatch]);

  return (
    <div className="p-4">
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      <p className="text-lg font-semibold">{quote.text}</p>
      <p className="text-sm text-gray-600">- {quote.author}</p>
      <button
        onClick={() => dispatch(fetchRandomQuote())}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        New Quote
      </button>
    </div>
  );
}

export default App;


