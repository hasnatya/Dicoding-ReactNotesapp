import { useCallback, useEffect, useState } from 'react';
import { getActiveNotes } from '../utils/network-data.js';

function useNotes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setError('');

    const response = await getActiveNotes();

    if (response.error) {
      setError('Unable to load your notes.');
      setNotes([]);
    } else {
      setNotes(response.data);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  return {
    notes,
    loading,
    error,
    refreshNotes: fetchNotes,
  };
}

export default useNotes;