import React from 'react';
import Layout from '../components/layout/Layout';
import JobInchargeProjectAcceptance from '../components/projects/JobInchargeProjectAcceptance';
import { useAuth } from '../contexts/AuthContext';

const ProjectAcceptancePage: React.FC = () => {
  const { currentUser } = useAuth();

  if (!currentUser) return null;

  return (
    <Layout title="Project Assignments">
      <JobInchargeProjectAcceptance 
        jobInchargeId={currentUser.id}
        jobInchargeName={currentUser.name || 'Job Incharge'}
      />
    </Layout>
  );
};

export default ProjectAcceptancePage;
