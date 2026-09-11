import React from 'react';
import { FutureSkillsForecaster } from '../../components/FutureSkillsForecaster';
import { OfficerProfile } from '../../types';

interface FutureSkillsPageProps {
  currentOfficer: OfficerProfile;
}

export const FutureSkillsPage: React.FC<FutureSkillsPageProps> = ({ currentOfficer }) => {
  return (
    <div className="space-y-6">
      <FutureSkillsForecaster currentOfficer={currentOfficer} />
    </div>
  );
};
