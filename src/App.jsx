import './App.css'
import { useCallback, useEffect, useReducer, useState } from 'react';
import MyButton from './components/MyButton';
import MyItem from './components/MyItem';
import storiesReducer from './reducers/storiesReducer';
import axios from 'axios';

const INITIAL_STORIES_STATE = {
  data: [],
  isLoading: false,
  isError: false,
};

function App() {
  // const [query, setQuery] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [state, dispatch] = useReducer(storiesReducer, INITIAL_STORIES_STATE);
  const { data: stories, isLoading, isError } = state;

  const fetchStories = useCallback( async () => {
    if (!searchTerm.trim()) {
      dispatch({ type: 'STORIES_RESET' });
      return;
    }
    const controller = new AbortController();
    const endpoint = `https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(searchTerm)}`;

    dispatch({ type: 'STORIES_FETCH_INIT' });
    try {
      const result = await axios.get(endpoint, { signal: controller.signal });
      const normalizedHits = result.data.hits.map((hit) => ({
        ...hit,
        id: Number(hit.objectID),
      }));
      dispatch({ type: 'STORIES_FETCH_SUCCESS', payload: normalizedHits });
      
    } catch (error) {
      dispatch({ type: 'STORIES_FETCH_FAILURE' });
    }


  }, [searchTerm]);

  useEffect(() => {
     fetchStories();
  }, [fetchStories]);

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col  gap-6 px-6 text-center">
      <h1 className="text-4xl font-bold tracking-tight">Vite + React + Tailwind</h1>
      <form onSubmit={(event) => {
        event.preventDefault();
        setSearchTerm(searchTerm.trim());
      }} className="flex gap-2">
        <input
          id="query"
          type="text"
          value={searchTerm}
          onChange={(event) => {
            const nextTerm = event.target.value;
            if (!nextTerm.trim()) {
              setSearchTerm('');
            }
            setSearchTerm(nextTerm);
          }}
          className="flex-auto rounded-md border-2 border-gray-300 bg-white px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <MyButton type="submit">Search</MyButton>
      </form>

      {isLoading ? (
        <p>Loading...</p>
      ) : isError ? (
        <p>Something went wrong...</p>
      ) : (
        stories.map((item) => (
          <MyItem
            key={item.id}
            item={item}
          />
        ))
      )}
    </main>
  )
}

export default App
