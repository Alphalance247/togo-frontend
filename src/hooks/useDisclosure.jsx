import { useState } from 'react';

export default function useDisclosure(initialState = false) {
  const [isOpen, setIsOpen] = useState(initialState);

  const toggle = () => {
    setIsOpen(!isOpen); // Toggle between true and false
  };

  const onOpen = () => {
    setIsOpen(true); // Set the state to true (open)
  };

  const onClose = () => {
    setIsOpen(false); // Set the state to false (closed)
  };

  return { isOpen, toggle, onOpen, onClose };
}
