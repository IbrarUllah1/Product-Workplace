import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Calendar, MapPin, GraduationCap, Briefcase, Award, Save, AlertCircle, CheckCircle } from 'lucide-react';
import { MemberProfile } from '../types/accountAccess';

const ProfileCompletionPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<'personal' | 'educational' | 'professional'>('personal');
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  // Form state
  const [personalInfo, setPersonalInfo] = useState({
    fullName: 'Sarah Johnson',
    dateOfBirth: '',
    gender: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA',
  });

  const [educationalInfo, setEducationalInfo] = useState({
    highestDegree: '',
    fieldOfStudy: '',
    university: '',
    graduationYear: new Date().getFullYear(),
    certifications: [] as string[],
  });

  const [professionalInfo, setProfessionalInfo] = useState({
    totalExperience: 0,
    previousEmployer: '',
    specializations: [] as string[],
    skills: [] as string[],
  });

  const [newCertification, setNewCertification] = useState('');
  const [newSpecialization, setNewSpecialization] = useState('');
  const [newSkill, setNewSkill] = useState('');

  const validateForm = (): boolean => {
    const newErrors: string[] = [];

    // Personal Info validation
    if (!personalInfo.dateOfBirth) newErrors.push('Date of Birth is required');
    if (!personalInfo.gender) newErrors.push('Gender is required');
    if (!personalInfo.address) newErrors.push('Address is required');
    if (!personalInfo.city) newErrors.push('City is required');
    if (!personalInfo.state) newErrors.push('State is required');
    if (!personalInfo.zipCode) newErrors.push('Zip Code is required');

    // Educational Info validation
    if (!educationalInfo.highestDegree) newErrors.push('Highest Degree is required');
    if (!educationalInfo.fieldOfStudy) newErrors.push('Field of Study is required');
    if (!educationalInfo.university) newErrors.push('University is required');

    // Professional Info validation
    if (professionalInfo.totalExperience < 0) newErrors.push('Total Experience must be positive');
    if (professionalInfo.specializations.length === 0) newErrors.push('At least one specialization is required');
    if (professionalInfo.skills.length === 0) newErrors.push('At least one skill is required');

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      alert('❌ Please fill in all required fields');
      return;
    }

    setIsSaving(true);
    
    try {
      // API call would go here
      await new Promise(resolve => setTimeout(resolve, 1500));

      const profile: MemberProfile = {
        personalInfo: {
          ...personalInfo,
          dateOfBirth: new Date(personalInfo.dateOfBirth),
          gender: personalInfo.gender as 'male' | 'female' | 'other' | 'prefer-not-to-say',
        },
        educationalInfo,
        professionalInfo,
        completedAt: new Date(),
      };

      console.log('Profile Completed:', profile);
      
      alert('✅ Profile completed successfully!\n\nIT Admin will verify your information within 24 hours.');
      navigate('/status-tracker');
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('❌ Error saving profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const addItem = (type: 'certification' | 'specialization' | 'skill', value: string) => {
    if (!value.trim()) return;

    switch (type) {
      case 'certification':
        setEducationalInfo({ ...educationalInfo, certifications: [...educationalInfo.certifications, value] });
        setNewCertification('');
        break;
      case 'specialization':
        setProfessionalInfo({ ...professionalInfo, specializations: [...professionalInfo.specializations, value] });
        setNewSpecialization('');
        break;
      case 'skill':
        setProfessionalInfo({ ...professionalInfo, skills: [...professionalInfo.skills, value] });
        setNewSkill('');
        break;
    }
  };

  const removeItem = (type: 'certification' | 'specialization' | 'skill', index: number) => {
    switch (type) {
      case 'certification':
        setEducationalInfo({
          ...educationalInfo,
          certifications: educationalInfo.certifications.filter((_, i) => i !== index),
        });
        break;
      case 'specialization':
        setProfessionalInfo({
          ...professionalInfo,
          specializations: professionalInfo.specializations.filter((_, i) => i !== index),
        });
        break;
      case 'skill':
        setProfessionalInfo({
          ...professionalInfo,
          skills: professionalInfo.skills.filter((_, i) => i !== index),
        });
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Complete Your Profile</h1>
          <p className="text-gray-600 mt-2">Step 5 of 8: Profile Information</p>
        </div>

        {/* Progress */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Overall Progress</span>
            <span className="text-sm font-bold text-blue-600">Step 5/8</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '62.5%' }} />
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-yellow-900 mb-1">Complete Within 24 Hours</h3>
              <p className="text-sm text-yellow-800">
                Please complete your profile within 24 hours. After 48 hours, your manager will be notified. 
                After 72 hours, your account will be temporarily locked.
              </p>
            </div>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveSection('personal')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeSection === 'personal'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <User className="w-5 h-5" />
                Personal Info
              </div>
            </button>
            <button
              onClick={() => setActiveSection('educational')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeSection === 'educational'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <GraduationCap className="w-5 h-5" />
                Education
              </div>
            </button>
            <button
              onClick={() => setActiveSection('professional')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeSection === 'professional'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Briefcase className="w-5 h-5" />
                Professional
              </div>
            </button>
          </div>

          <div className="p-6">
            {/* Personal Information Section */}
            {activeSection === 'personal' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={personalInfo.fullName}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date of Birth <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={personalInfo.dateOfBirth}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, dateOfBirth: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Gender <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={personalInfo.gender}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, gender: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                      <option value="prefer-not-to-say">Prefer not to say</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={personalInfo.address}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, address: e.target.value })}
                    placeholder="Street address"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={personalInfo.city}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, city: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      State <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={personalInfo.state}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, state: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Zip Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={personalInfo.zipCode}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, zipCode: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Educational Information Section */}
            {activeSection === 'educational' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Highest Degree <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={educationalInfo.highestDegree}
                      onChange={(e) => setEducationalInfo({ ...educationalInfo, highestDegree: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Degree</option>
                      <option value="High School">High School</option>
                      <option value="Associate">Associate</option>
                      <option value="Bachelor's">Bachelor's</option>
                      <option value="Master's">Master's</option>
                      <option value="Doctorate">Doctorate</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Field of Study <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={educationalInfo.fieldOfStudy}
                      onChange={(e) => setEducationalInfo({ ...educationalInfo, fieldOfStudy: e.target.value })}
                      placeholder="e.g., Accounting"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      University <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={educationalInfo.university}
                      onChange={(e) => setEducationalInfo({ ...educationalInfo, university: e.target.value })}
                      placeholder="University name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Graduation Year <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={educationalInfo.graduationYear}
                      onChange={(e) => setEducationalInfo({ ...educationalInfo, graduationYear: parseInt(e.target.value) })}
                      min="1950"
                      max={new Date().getFullYear()}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Certifications
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={newCertification}
                      onChange={(e) => setNewCertification(e.target.value)}
                      placeholder="e.g., CPA, CIA, CISA"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      onKeyPress={(e) => e.key === 'Enter' && addItem('certification', newCertification)}
                    />
                    <button
                      onClick={() => addItem('certification', newCertification)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {educationalInfo.certifications.map((cert, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                        {cert}
                        <button onClick={() => removeItem('certification', index)} className="text-blue-600 hover:text-blue-800">×</button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Professional Information Section */}
            {activeSection === 'professional' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Total Experience (years) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={professionalInfo.totalExperience}
                      onChange={(e) => setProfessionalInfo({ ...professionalInfo, totalExperience: parseInt(e.target.value) || 0 })}
                      min="0"
                      max="50"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Previous Employer
                    </label>
                    <input
                      type="text"
                      value={professionalInfo.previousEmployer}
                      onChange={(e) => setProfessionalInfo({ ...professionalInfo, previousEmployer: e.target.value })}
                      placeholder="Company name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Specializations <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={newSpecialization}
                      onChange={(e) => setNewSpecialization(e.target.value)}
                      placeholder="e.g., Financial Audit, Tax Compliance"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      onKeyPress={(e) => e.key === 'Enter' && addItem('specialization', newSpecialization)}
                    />
                    <button
                      onClick={() => addItem('specialization', newSpecialization)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {professionalInfo.specializations.map((spec, index) => (
                      <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                        {spec}
                        <button onClick={() => removeItem('specialization', index)} className="text-green-600 hover:text-green-800">×</button>
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Skills <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      placeholder="e.g., Data Analysis, Risk Assessment"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      onKeyPress={(e) => e.key === 'Enter' && addItem('skill', newSkill)}
                    />
                    <button
                      onClick={() => addItem('skill', newSkill)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {professionalInfo.skills.map((skill, index) => (
                      <span key={index} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                        {skill}
                        <button onClick={() => removeItem('skill', index)} className="text-purple-600 hover:text-purple-800">×</button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Errors */}
        {errors.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <h3 className="font-bold text-red-900 mb-2">Please fix the following errors:</h3>
            <ul className="list-disc list-inside text-sm text-red-800 space-y-1">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleSubmit}
            disabled={isSaving}
            className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            {isSaving ? 'Saving...' : 'Save & Submit Profile'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileCompletionPage;
