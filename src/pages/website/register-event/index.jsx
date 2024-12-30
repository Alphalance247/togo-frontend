import React from 'react';
import { useAppSelector } from '../../../hooks/redux';
import { selectCurrentScreen, selectFirstStepCompleted } from '../../../reducers/eventSlice';
import StepOne from "./step-one";
import Steptwo from "./step-two";

export default function EventRegistration() {
  const currentScreen = useAppSelector(selectCurrentScreen);
  const firstStepCompleted = useAppSelector(selectFirstStepCompleted);

  return (
    <div className="min-h-screen bg-white">
      {currentScreen === 'first' || !firstStepCompleted ? <StepOne /> : <Steptwo />}
    </div>
  );
}

