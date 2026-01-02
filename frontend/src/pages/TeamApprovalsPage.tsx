import React from 'react';
import Layout from '../components/layout/Layout';
import PartnerApprovalDashboard from '../components/team/PartnerApprovalDashboard';
import { useAuth } from '../contexts/AuthContext';

const TeamApprovalsPage: React.FC = () => {
  const { currentUser } = useAuth();

  if (!currentUser) return null;

  return (
    <Layout title="Team Member Approvals">
      <PartnerApprovalDashboard partnerId={currentUser.id} />
    </Layout>
  );
};

export default TeamApprovalsPage;
