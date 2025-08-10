import React from 'react';
import { useUser } from '@clerk/clerk-react';
import { BarLoader } from 'react-spinners';

const Onboarding = () => {
  const { user, isLoaded } = useUser();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-screen">
        <BarLoader width="100%" color="red" />
      </div>
    );
  }
}

export default Onboarding;
