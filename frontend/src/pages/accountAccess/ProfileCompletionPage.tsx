import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, GraduationCap, Briefcase, Upload, CheckCircle, AlertCircle, Save } from 'lucide-react';
import type { MemberProfile } from '../../types/accountAccess';

export default function ProfileCompletionPage() {
  const navigate = useNavigate();
  const [currentSection, setCurrentSection] = useState<'personal' | 'education' | 'professional'>('personal');
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Personal Information
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [emergencyContactName, setEmergencyContactName] = useState('');
  const [emergencyContactPhone, setEmergencyContactPhone] = useState('');

  // Education
  const [highestDegree, setHighestDegree] = useState('');
  const [fieldOfStudy, setFieldOfStudy] = useState('');
  const [university, setUniversity] = useState('');
  const [graduationYear, setGraduationYear] = useState('');
  const [certifications, setCertifications] = useState<string[]>([]);
  const [newCertification, setNewCertification] = useState('');

  // Professional
  const [previousEmployer, setPreviousEmployer] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState('');
  const [specializations, setSpecializations] = useState<string[]>([]);
  const [newSpecialization, setNewSpecialization] = useState('');
  const [linkedInProfile, setLinkedInProfile] = useState('');

  // Documents
  const [uploadedDocuments, setUploadedDocuments] = useState<{ [key: string]: File | null }>({
    identityProof: null,
    addressProof: null,
    educationCertificate: null,
    experienceLetter: null
  });

  const addCertification = () => {
    if (newCertification.trim()) {
      setCertifications([...certifications, newCertification.trim()]);
      setNewCertification('');
    }
  };

  const removeCertification = (index: number) => {
    setCertifications(certifications.filter((_, i) => i !== index));
  };

  const addSpecialization = () => {
    if (newSpecialization.trim()) {
      setSpecializations([...specializations, newSpecialization.trim()]);
      setNewSpecialization('');
    }
  };

  const removeSpecialization = (index: number) => {
    setSpecializations(specializations.filter((_, i) => i !== index));
  };

  const handleFileUpload = (documentType: string, file: File | null) => {
    setUploadedDocuments(prev => ({
      ...prev,
      [documentType]: file
    }));
  };

  const handleSaveAndContinue = async () => {
    // Validate current section
    if (currentSection === 'personal') {
      if (!dateOfBirth || !address || !city || !emergencyContactName || !emergencyContactPhone) {
        alert('Please fill all required personal information fields');
        return;
      }
      setCurrentSection('education');
    } else if (currentSection === 'education') {
      if (!highestDegree || !fieldOfStudy || !university) {
        alert('Please fill all required education fields');
        return;
      }
      setCurrentSection('professional');
    } else {
      // Final submission
      await handleFinalSubmit();
    }
  };

  const handleFinalSubmit = async () => {
    // Validate all sections
    if (!uploadedDocuments.identityProof || !uploadedDocuments.addressProof || !uploadedDocuments.educationCertificate) {
      alert('Please upload all required documents');
      return;
    }

    setIsSaving(true);
    setSaveStatus('idle');

    try {
      const profileData: Partial<MemberProfile> = {
        employeeId: 'current-employee-id', // TODO: Get from auth
        personalDetails: {
          fullName: '', // TODO: Get from request
          personalPhone: emergencyContactPhone, // Using emergency contact phone as personal phone
          emergencyContact: {
            name: emergencyContactName,
            relationship: 'Emergency Contact',
            phone: emergencyContactPhone
          },
          address: {
            street: address,
            city,
            state,
            zipCode,
            country: 'USA'
          }
        },
        educationalDetails: {
          highestQualification: highestDegree,
          university,
          yearOfPassing: parseInt(graduationYear) || 2024,
          certifications,
          documents: []
        },
        professionalDetails: {
          previousExperience: previousEmployer,
          specializations,
          softwareSkills: [],
          references: []
        },
        submittedAt: new Date(),
        status: 'submitted'
      };

      // Create FormData for file uploads
      const formData = new FormData();
      formData.append('profileData', JSON.stringify(profileData));
      
      Object.entries(uploadedDocuments).forEach(([key, file]) => {
        if (file) {
          formData.append(key, file);
        }
      });

      // TODO: Replace with actual API call
      const response = await fetch('/api/account-access/complete-profile', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: formData
      });

      if (!response.ok) throw new Error('Failed to save profile');

      setSaveStatus('success');

      // Redirect to status page
      setTimeout(() => {
        navigate('/account-access/status');
      }, 2000);

    } catch (error) {
      setSaveStatus('error');
      console.error('Error saving profile:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const progressPercentage = 
    currentSection === 'personal' ? 33 :
    currentSection === 'education' ? 66 : 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Complete Your Profile
          </h1>
          <p className="text-gray-600">
            Fill in your details to complete the account setup process
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Profile Completion</span>
            <span className="text-sm font-medium text-gray-700">{progressPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-green-500 to-emerald-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          <button
            onClick={() => setCurrentSection('personal')}
            className={`flex-1 min-w-[150px] px-4 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors ${
              currentSection === 'personal'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <User className="w-4 h-4" />
            Personal
          </button>
          <button
            onClick={() => setCurrentSection('education')}
            className={`flex-1 min-w-[150px] px-4 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors ${
              currentSection === 'education'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            Education
          </button>
          <button
            onClick={() => setCurrentSection('professional')}
            className={`flex-1 min-w-[150px] px-4 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors ${
              currentSection === 'professional'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            Professional
          </button>
        </div>

        {/* Status Messages */}
        {saveStatus === 'success' && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-green-900">Profile Saved Successfully!</p>
              <p className="text-sm text-green-700 mt-1">
                Your profile has been submitted for IT verification. Redirecting...
              </p>
            </div>
          </div>
        )}

        {saveStatus === 'error' && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-red-700">Failed to save profile. Please try again.</p>
          </div>
        )}

        {/* Form Sections */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {/* Personal Information Section */}
          {currentSection === 'personal' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <User className="w-5 h-5" />
                Personal Information
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Zip Code
                  </label>
                  <input
                    type="text"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter zip code"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Street Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Enter street address"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter city"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    State/Province <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter state"
                  />
                </div>
              </div>

              <div className="pt-6 border-t">
                <h3 className="font-semibold text-gray-900 mb-4">Emergency Contact</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contact Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={emergencyContactName}
                      onChange={(e) => setEmergencyContactName(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Full name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contact Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={emergencyContactPhone}
                      onChange={(e) => setEmergencyContactPhone(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="+1 (555) 000-0000"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Document Upload - Identity & Address */}
              <div className="pt-6 border-t">
                <h3 className="font-semibold text-gray-900 mb-4">Required Documents</h3>
                <div className="space-y-4">
                  <DocumentUpload
                    label="Identity Proof (Passport/Driver's License)"
                    required
                    file={uploadedDocuments.identityProof}
                    onChange={(file) => handleFileUpload('identityProof', file)}
                  />
                  <DocumentUpload
                    label="Address Proof (Utility Bill/Bank Statement)"
                    required
                    file={uploadedDocuments.addressProof}
                    onChange={(file) => handleFileUpload('addressProof', file)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Education Section */}
          {currentSection === 'education' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                Educational Background
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Highest Degree <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={highestDegree}
                    onChange={(e) => setHighestDegree(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select degree</option>
                    <option value="bachelor">Bachelor's Degree</option>
                    <option value="master">Master's Degree</option>
                    <option value="phd">PhD/Doctorate</option>
                    <option value="diploma">Diploma</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Field of Study <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={fieldOfStudy}
                    onChange={(e) => setFieldOfStudy(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g., Accounting, Business Administration"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    University/Institution <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Institution name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Graduation Year
                  </label>
                  <input
                    type="number"
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="YYYY"
                    min="1950"
                    max={new Date().getFullYear()}
                  />
                </div>
              </div>

              {/* Certifications */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Professional Certifications
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newCertification}
                    onChange={(e) => setNewCertification(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCertification())}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g., CPA, ACCA, CIA"
                  />
                  <button
                    type="button"
                    onClick={addCertification}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {certifications.map((cert, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm flex items-center gap-2"
                    >
                      {cert}
                      <button
                        onClick={() => removeCertification(index)}
                        className="hover:text-green-600"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Education Certificate Upload */}
              <div className="pt-6 border-t">
                <DocumentUpload
                  label="Education Certificate/Degree"
                  required
                  file={uploadedDocuments.educationCertificate}
                  onChange={(file) => handleFileUpload('educationCertificate', file)}
                />
              </div>
            </div>
          )}

          {/* Professional Section */}
          {currentSection === 'professional' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                Professional Background
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Previous Employer
                  </label>
                  <input
                    type="text"
                    value={previousEmployer}
                    onChange={(e) => setPreviousEmployer(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Company name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    value={yearsOfExperience}
                    onChange={(e) => setYearsOfExperience(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="0"
                    min="0"
                    max="50"
                  />
                </div>
              </div>

              {/* Specializations */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Areas of Specialization
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newSpecialization}
                    onChange={(e) => setNewSpecialization(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecialization())}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g., Financial Audit, Tax Planning"
                  />
                  <button
                    type="button"
                    onClick={addSpecialization}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {specializations.map((spec, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm flex items-center gap-2"
                    >
                      {spec}
                      <button
                        onClick={() => removeSpecialization(index)}
                        className="hover:text-blue-600"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  LinkedIn Profile (Optional)
                </label>
                <input
                  type="url"
                  value={linkedInProfile}
                  onChange={(e) => setLinkedInProfile(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>

              {/* Experience Letter Upload */}
              <div className="pt-6 border-t">
                <DocumentUpload
                  label="Experience Letter (if applicable)"
                  required={false}
                  file={uploadedDocuments.experienceLetter}
                  onChange={(file) => handleFileUpload('experienceLetter', file)}
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8 pt-6 border-t">
            {currentSection !== 'personal' && (
              <button
                onClick={() => {
                  if (currentSection === 'education') setCurrentSection('personal');
                  else if (currentSection === 'professional') setCurrentSection('education');
                }}
                className="px-6 py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
            )}
            <button
              onClick={handleSaveAndContinue}
              disabled={isSaving}
              className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              {currentSection === 'professional'
                ? (isSaving ? 'Submitting...' : 'Submit Profile')
                : 'Save & Continue'
              }
            </button>
          </div>
        </div>

        {/* Help Info */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>💡 Tip:</strong> You can save your progress at any time. All required fields are marked with an asterisk (*).
            Your information will be verified by IT Admin before account activation.
          </p>
        </div>
      </div>
    </div>
  );
}

// Document Upload Component
function DocumentUpload({ 
  label, 
  required, 
  file, 
  onChange 
}: { 
  label: string;
  required: boolean;
  file: File | null;
  onChange: (file: File | null) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-green-500 transition-colors">
        {!file ? (
          <label className="flex flex-col items-center justify-center cursor-pointer">
            <Upload className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-sm text-gray-600">Click to upload or drag and drop</span>
            <span className="text-xs text-gray-500 mt-1">PDF, JPG, PNG (max 10MB)</span>
            <input
              type="file"
              onChange={(e) => onChange(e.target.files?.[0] || null)}
              accept=".pdf,.jpg,.jpeg,.png"
              className="hidden"
              required={required}
            />
          </label>
        ) : (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm text-gray-700">{file.name}</span>
            </div>
            <button
              onClick={() => onChange(null)}
              className="text-red-600 hover:text-red-700 text-sm"
            >
              Remove
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
