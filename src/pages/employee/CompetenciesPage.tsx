import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CompetencyGapView } from '../../components/CompetencyGapView';
import { OfficerProfile } from '../../types';

interface CompetenciesPageProps {
  currentOfficer: OfficerProfile;
  onUpdateOfficer: (officer: OfficerProfile) => void;
}

export const CompetenciesPage: React.FC<CompetenciesPageProps> = ({
  currentOfficer,
  onUpdateOfficer,
}) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <CompetencyGapView
        officer={currentOfficer}
        onNavigateToQuiz={(compName) => {
          navigate(`/assessments?competency=${encodeURIComponent(compName)}`);
        }}
        onNavigateToTask={(compId) => {
          navigate(`/tasks?competencyId=${encodeURIComponent(compId)}`);
        }}
        onUpdateOfficer={onUpdateOfficer}
      />
    </div>
  );
};
