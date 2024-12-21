import { useState, useEffect } from 'react';
import NaijaStates from 'naija-state-local-government';

export function useStateAndLga() {
  const [states, setStates] = useState([]);
  const [LGAs, setLGAs] = useState([]);
  const [selectedState, setSelectedState] = useState('');

  useEffect(() => {
    // Initialize states when the hook is mounted
    setStates(NaijaStates.states());
  }, []);

  useEffect(() => {
    // Update LGAs based on the selected state
    if (selectedState) {
      const lgas = NaijaStates.lgas(selectedState)?.lgas || [];
      setLGAs(lgas);
    } else {
      setLGAs([]);
    }
  }, [selectedState]);

  return {
    states,
    LGAs,
    selectedState,
    setSelectedState,
  };
}
