import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { WorkplaceTaskVerification } from '../../components/WorkplaceTaskVerification';
import { OfficerProfile, PracticalTask, TaskEvaluation } from '../../types';

interface PracticalTaskPageProps {
  currentOfficer: OfficerProfile;
  onTaskVerified: (task: PracticalTask, evaluation: TaskEvaluation) => void;
}

export const PracticalTaskPage: React.FC<PracticalTaskPageProps> = ({
  currentOfficer,
  onTaskVerified,
}) => {
  const [searchParams] = useSearchParams();
  const initialTaskId = searchParams.get('taskId') || searchParams.get('competencyId') || '';

  return (
    <div className="space-y-6">
      <WorkplaceTaskVerification
        currentOfficer={currentOfficer}
        initialTaskId={initialTaskId}
        onTaskVerified={onTaskVerified}
      />
    </div>
  );
};
