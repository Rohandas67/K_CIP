import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SkillDecayTracker } from '../../components/SkillDecayTracker';
import { OfficerProfile } from '../../types';

interface DecayTrackerPageProps {
  currentOfficer: OfficerProfile;
}

export const DecayTrackerPage: React.FC<DecayTrackerPageProps> = ({ currentOfficer }) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <SkillDecayTracker
        officer={currentOfficer}
        onRefreshCompetency={(compName) => {
          navigate(`/assessments?competency=${encodeURIComponent(compName)}`);
        }}
      />
    </div>
  );
};
