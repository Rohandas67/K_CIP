import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { SourceGroundedQuiz } from '../../components/SourceGroundedQuiz';
import { OfficerProfile } from '../../types';

interface AssessmentPageProps {
  currentOfficer: OfficerProfile;
  onUpdateOfficer: (officer: OfficerProfile) => void;
}

export const AssessmentPage: React.FC<AssessmentPageProps> = ({
  currentOfficer,
  onUpdateOfficer,
}) => {
  const [searchParams] = useSearchParams();
  const initialComp = searchParams.get('competency') || '';

  const handleComplete = (score: number, passed: boolean) => {
    if (passed) {
      onUpdateOfficer({
        ...currentOfficer,
        competencyScore: Math.min(100, currentOfficer.competencyScore + 3),
      });
    }
  };

  return (
    <div className="space-y-6">
      <SourceGroundedQuiz
        initialCompetencyName={initialComp}
        onCompleteQuiz={handleComplete}
      />
    </div>
  );
};
