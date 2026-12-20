import { useState } from 'react';
import { useNavigate } from 'react-router';
import { addToSavedTodos } from '../helper';

/** Saves tasks to the visitor's list and opens it. */
export default function useStartList() {
  const navigate = useNavigate();
  const [failed, setFailed] = useState(false);
  const start = (tasks) => {
    if (addToSavedTodos(tasks).saved) navigate('/app');
    else setFailed(true);
  };
  return { start, failed };
}
