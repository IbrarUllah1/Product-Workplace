import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, FileText, User, GraduationCap, Briefcase, AlertCircle, MessageSquare, FileCheck } from 'lucide-react';
import type { AccountCreationWorkflow, MemberProfile } from '../../types/accountAccess';

export default function ManagerFinalApprovalPage() {
  const { workflowId } = useParams<{ workflowId: string }>();
  const navigate = useNavigate();
  
  const [workflow, setWorkflow] = useState<AccountCreationWorkflow | null>(null);
  const [profile, setProfile] = useState<MemberProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [decision, setDecision] = useState<'approve' | 'reject' | null>(null);
  const [comments, setComments] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchWorkflowAndProfile();
  }, [workflowId]);

  const fetchWorkflowAndProfile = async () => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/account-access/manager-review/${workflowId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (!response.ok) throw new Error('Failed to fetch data');
      
      const data = await response.json();
      setWorkflow(data.workflow);
      setProfile(data.profile);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitDecision = async () => {
    if (!decision) {
      alert('Please select a decision');
      return;
    }

    if (decision === 'reject' && !comments.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }

    setIsSubmitting(true);

    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/account-access/manager-final-approval/${workflowId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          decision,
          comments,
          timestamp: new Date().toISOString()
        })
      });

      if (!response.ok) throw new Error('Failed to submit decision');

      alert(`Account ${decision === 'approve' ? 'approved! Employee will be notified to set their permanent password.' : 'rejected. Employee will be notified.'}`);
      navigate('/manager/dashboard');

    } catch (error) {
      alert('Error submitting decision. Please try again.');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile details...</p>
        </div>
      </div>
    );
  }

  if (!workflow || !profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Profile Not Found</h2>
          <p className="text-gray-600">The employee profile could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Manager Final Approval
          </h1>
          <p className="text-gray-600">
            Review the completed profile and provide final approval
          </p>
        </div>

        {/* Status Banner */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-3">
          <FileCheck className="w-5 h-5 text-blue-600" />
          <div className="flex-1">
            <p className="font-medium text-blue-900">IT Verification Complete</p>
            <p className="text-sm text-blue-700">All documents have been verified. Awaiting your final approval.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Profile Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5" />
                Personal Information
              </h2>
              
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <InfoField label="Full Name" value={workflow.request?.fullName || 'N/A'} />
                  <InfoField label="Employee ID" value={workflow.itAccountCreation?.employeeId || 'N/A'} />
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <InfoField label="Work Email" value={workflow.itAccountCreation?.officialEmail || 'N/A'} />
                  <InfoField label="Personal Email" value={workflow.request?.personalEmail || 'N/A'} />
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <InfoField label="Phone" value={workflow.request?.phone || 'N/A'} />
                  <InfoField label="Date of Birth" value="N/A" />
                </div>
                
                <InfoField label="Address" value={profile.personalDetails?.address?.street ? `${profile.personalDetails.address.street}, ${profile.personalDetails.address.city}, ${profile.personalDetails.address.state}` : 'N/A'} />
                
                {profile.personalDetails?.emergencyContact && (
                  <div className="pt-4 border-t">
                    <h4 className="font-semibold text-gray-900 mb-2">Emergency Contact</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <InfoField label="Name" value={profile.personalDetails?.emergencyContact.name || 'N/A'} />
                      <InfoField label="Phone" value={profile.personalDetails?.emergencyContact.phone || 'N/A'} />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Educational Background */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                Educational Background
              </h2>
              
              <div className="space-y-4">
                {profile.educationalDetails && (
                  <>
                    <div className="grid md:grid-cols-2 gap-4">
                      <InfoField label="Degree" value={profile.educationalDetails?.highestQualification || 'N/A'} />
                      <InfoField label="Field of Study" value="General" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <InfoField label="Institution" value={profile.educationalDetails?.university || 'N/A'} />
                      <InfoField label="Graduation Year" value={profile.educationalDetails?.yearOfPassing?.toString() || 'N/A'} />
                    </div>
                  </>
                )}
                
                {profile.educationalDetails?.certifications && profile.educationalDetails.certifications.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Certifications</h4>
                    <div className="flex flex-wrap gap-2">
                      {profile.educationalDetails.certifications.map((cert: string, index: number) => (
                        <span key={index} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Professional Background */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                Professional Background
              </h2>
              
              <div className="space-y-4">
                {profile.professionalDetails && (
                  <>
                    <div className="grid md:grid-cols-2 gap-4">
                      <InfoField 
                        label="Previous Employer" 
                        value={profile.professionalDetails?.previousExperience || 'N/A'} 
                      />
                      <InfoField 
                        label="Years of Experience" 
                        value="N/A"
                      />
                    </div>
                    
                    {profile.professionalDetails?.specializations && profile.professionalDetails.specializations.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Specializations</h4>
                        <div className="flex flex-wrap gap-2">
                          {profile.professionalDetails.specializations.map((spec: string, index: number) => (
                            <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* IT Verification Notes */}
            {workflow.itVerification && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  IT Verification Report
                </h2>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">Documents Verified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">Identity Confirmed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">System Access Granted</span>
                  </div>
                  
                  {workflow.itVerification.notes && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-sm font-medium text-gray-700 mb-2">Verification Notes:</p>
                      <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">
                        {workflow.itVerification.notes}
                      </p>
                    </div>
                  )}
                  
                  <div className="text-xs text-gray-500 mt-4">
                    Verified by: {workflow.itVerification.verifiedBy} on{' '}
                    {new Date(workflow.itVerification.verifiedAt).toLocaleString()}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Decision Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Your Decision</h2>
              
              {/* Position Details Summary */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Position Details</h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-500">Position:</span>
                    <span className="ml-2 font-medium">{workflow.request?.position || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Department:</span>
                    <span className="ml-2 font-medium capitalize">{workflow.request?.department || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Access Level:</span>
                    <span className="ml-2 font-medium capitalize">{workflow.request?.requiredAccessLevel || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Start Date:</span>
                    <span className="ml-2 font-medium">
                      {workflow.request?.expectedStartDate ? new Date(workflow.request.expectedStartDate).toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Decision Buttons */}
              <div className="space-y-3 mb-6">
                <button
                  onClick={() => setDecision('approve')}
                  className={`w-full p-4 rounded-lg border-2 transition-all ${
                    decision === 'approve'
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-green-300'
                  }`}
                >
                  <CheckCircle className={`w-8 h-8 mx-auto mb-2 ${
                    decision === 'approve' ? 'text-green-600' : 'text-gray-400'
                  }`} />
                  <div className="font-semibold text-center">Approve</div>
                  <div className="text-xs text-gray-500 text-center mt-1">
                    Activate account
                  </div>
                </button>

                <button
                  onClick={() => setDecision('reject')}
                  className={`w-full p-4 rounded-lg border-2 transition-all ${
                    decision === 'reject'
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-200 hover:border-red-300'
                  }`}
                >
                  <XCircle className={`w-8 h-8 mx-auto mb-2 ${
                    decision === 'reject' ? 'text-red-600' : 'text-gray-400'
                  }`} />
                  <div className="font-semibold text-center">Reject</div>
                  <div className="text-xs text-gray-500 text-center mt-1">
                    Decline activation
                  </div>
                </button>
              </div>

              {/* Comments */}
              {decision && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Comments {decision === 'reject' && <span className="text-red-500">*</span>}
                  </label>
                  <textarea
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder={
                      decision === 'approve'
                        ? 'Optional: Add welcome message or instructions...'
                        : 'Required: Explain why this is being rejected...'
                    }
                  />
                </div>
              )}

              {/* Submit Button */}
              <button
                onClick={handleSubmitDecision}
                disabled={!decision || isSubmitting || (decision === 'reject' && !comments.trim())}
                className="w-full bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Final Decision'}
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                {decision === 'approve' 
                  ? 'Employee will be notified to set permanent password'
                  : decision === 'reject'
                  ? 'Employee and IT Admin will be notified'
                  : 'Select your decision above'
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Info Field Component
function InfoField({ label, value, isLink = false }: { label: string; value: string; isLink?: boolean }) {
  return (
    <div>
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      {isLink ? (
        <a href={value} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-600 hover:underline">
          {value}
        </a>
      ) : (
        <p className="font-medium text-gray-900">{value}</p>
      )}
    </div>
  );
}
