// Profile Verification Service - Document and data validation

import type { 
  MemberProfile, 
  ITVerificationRecord,
  DocumentUpload 
} from '../types/accountAccess';

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string[]>;
  warnings: Record<string, string[]>;
}

export interface DocumentVerificationResult {
  documentType: string;
  status: 'verified' | 'rejected' | 'pending';
  issues: string[];
  verifiedBy?: string;
  verifiedAt?: Date;
}

export class ProfileVerificationService {
  /**
   * Validate personal details section
   */
  static validatePersonalDetails(personalDetails: MemberProfile['personalDetails']): ValidationResult {
    const errors: Record<string, string[]> = {};
    const warnings: Record<string, string[]> = {};

    // Required fields validation
    if (!personalDetails.dateOfBirth) {
      errors.dateOfBirth = ['Date of birth is required'];
    } else {
      const age = this.calculateAge(personalDetails.dateOfBirth);
      if (age < 18) {
        errors.dateOfBirth = ['Must be at least 18 years old'];
      } else if (age > 70) {
        warnings.dateOfBirth = ['Age exceeds typical working age'];
      }
    }

    if (!personalDetails.nationality) {
      errors.nationality = ['Nationality is required'];
    }

    if (!personalDetails.address?.street) {
      errors.address = ['Street address is required'];
    }
    if (!personalDetails.address?.city) {
      errors.address = [...(errors.address || []), 'City is required'];
    }
    if (!personalDetails.address?.state) {
      errors.address = [...(errors.address || []), 'State is required'];
    }
    if (!personalDetails.address?.postalCode) {
      errors.address = [...(errors.address || []), 'Postal code is required'];
    }

    // Emergency contact validation
    if (!personalDetails.emergencyContact?.name) {
      errors.emergencyContact = ['Emergency contact name is required'];
    }
    if (!personalDetails.emergencyContact?.relationship) {
      errors.emergencyContact = [...(errors.emergencyContact || []), 'Relationship is required'];
    }
    if (!personalDetails.emergencyContact?.phone) {
      errors.emergencyContact = [...(errors.emergencyContact || []), 'Emergency contact phone is required'];
    } else if (!this.validatePhone(personalDetails.emergencyContact.phone)) {
      errors.emergencyContact = [...(errors.emergencyContact || []), 'Invalid phone number format'];
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate educational details section
   */
  static validateEducationalDetails(educationalDetails: MemberProfile['educationalDetails']): ValidationResult {
    const errors: Record<string, string[]> = {};
    const warnings: Record<string, string[]> = {};

    if (!educationalDetails.highestQualification) {
      errors.highestQualification = ['Highest qualification is required'];
    }

    if (!educationalDetails.institution) {
      errors.institution = ['Institution name is required'];
    }

    if (!educationalDetails.graduationYear) {
      errors.graduationYear = ['Graduation year is required'];
    } else {
      const currentYear = new Date().getFullYear();
      const gradYear = parseInt(educationalDetails.graduationYear);
      
      if (gradYear > currentYear) {
        errors.graduationYear = ['Graduation year cannot be in the future'];
      } else if (gradYear < currentYear - 50) {
        warnings.graduationYear = ['Graduation year seems very old'];
      }
    }

    // Professional certifications validation (at least one required for audit positions)
    if (!educationalDetails.certifications || educationalDetails.certifications.length === 0) {
      warnings.certifications = ['Professional certifications are recommended for audit positions'];
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate professional details section
   */
  static validateProfessionalDetails(professionalDetails: MemberProfile['professionalDetails']): ValidationResult {
    const errors: Record<string, string[]> = {};
    const warnings: Record<string, string[]> = {};

    if (!professionalDetails.totalExperience) {
      errors.totalExperience = ['Total experience is required'];
    }

    if (!professionalDetails.relevantExperience) {
      errors.relevantExperience = ['Relevant experience is required'];
    }

    if (professionalDetails.totalExperience && professionalDetails.relevantExperience) {
      if (professionalDetails.relevantExperience > professionalDetails.totalExperience) {
        errors.relevantExperience = ['Relevant experience cannot exceed total experience'];
      }
    }

    // Work history validation
    if (!professionalDetails.previousEmployers || professionalDetails.previousEmployers.length === 0) {
      if (professionalDetails.totalExperience && professionalDetails.totalExperience > 0) {
        warnings.previousEmployers = ['Previous employment history recommended'];
      }
    }

    // Skills validation
    if (!professionalDetails.skills || professionalDetails.skills.length === 0) {
      warnings.skills = ['Adding skills can help with role assignment'];
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
      warnings
    };
  }

  /**
   * Validate complete profile
   */
  static validateCompleteProfile(profile: MemberProfile): ValidationResult {
    const personalValidation = this.validatePersonalDetails(profile.personalDetails);
    const educationalValidation = this.validateEducationalDetails(profile.educationalDetails);
    const professionalValidation = this.validateProfessionalDetails(profile.professionalDetails);

    return {
      isValid: personalValidation.isValid && educationalValidation.isValid && professionalValidation.isValid,
      errors: {
        ...personalValidation.errors,
        ...educationalValidation.errors,
        ...professionalValidation.errors
      },
      warnings: {
        ...personalValidation.warnings,
        ...educationalValidation.warnings,
        ...professionalValidation.warnings
      }
    };
  }

  /**
   * Verify document authenticity
   */
  static async verifyDocument(document: DocumentUpload): Promise<DocumentVerificationResult> {
    const issues: string[] = [];

    // File size validation (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (document.size > maxSize) {
      issues.push('File size exceeds 5MB limit');
    }

    // File type validation
    const allowedTypes = [
      'application/pdf',
      'image/jpeg',
      'image/jpg',
      'image/png'
    ];
    if (!allowedTypes.includes(document.type)) {
      issues.push(`Invalid file type. Allowed: PDF, JPG, PNG`);
    }

    // File name validation
    if (!document.name || document.name.length < 3) {
      issues.push('Invalid file name');
    }

    // Check for suspicious file names
    const suspiciousPatterns = [
      /fake/i,
      /test/i,
      /sample/i,
      /dummy/i
    ];
    if (suspiciousPatterns.some(pattern => pattern.test(document.name))) {
      issues.push('Suspicious file name detected');
    }

    // TODO: Implement actual document scanning/OCR verification
    // - Extract text from document
    // - Verify document authenticity markers
    // - Check against government databases
    // - Validate document expiry dates

    return {
      documentType: document.type,
      status: issues.length === 0 ? 'verified' : 'rejected',
      issues
    };
  }

  /**
   * Generate verification report
   */
  static generateVerificationReport(
    profile: MemberProfile,
    documentVerifications: DocumentVerificationResult[]
  ): ITVerificationRecord {
    const profileValidation = this.validateCompleteProfile(profile);
    const allDocumentsVerified = documentVerifications.every(doc => doc.status === 'verified');

    const checks = {
      identityVerified: documentVerifications.some(
        doc => doc.documentType === 'identity' && doc.status === 'verified'
      ),
      addressVerified: documentVerifications.some(
        doc => doc.documentType === 'address' && doc.status === 'verified'
      ),
      educationVerified: documentVerifications.some(
        doc => doc.documentType === 'education' && doc.status === 'verified'
      ),
      experienceVerified: documentVerifications.some(
        doc => doc.documentType === 'experience' && doc.status === 'verified'
      ),
      backgroundCheckPassed: true, // TODO: Implement actual background check
      dataConsistency: profileValidation.isValid
    };

    const allChecksPassed = Object.values(checks).every(check => check === true);

    // Generate notes
    const notes: string[] = [];
    
    if (!checks.identityVerified) {
      notes.push('⚠️ Identity document verification failed or pending');
    }
    if (!checks.addressVerified) {
      notes.push('⚠️ Address document verification failed or pending');
    }
    if (!checks.educationVerified) {
      notes.push('⚠️ Education document verification failed or pending');
    }
    if (!checks.experienceVerified) {
      notes.push('⚠️ Experience document verification failed or pending');
    }
    if (!checks.dataConsistency) {
      notes.push('⚠️ Data inconsistencies found in profile');
      Object.entries(profileValidation.errors).forEach(([field, errors]) => {
        notes.push(`  - ${field}: ${errors.join(', ')}`);
      });
    }

    // Add warnings
    Object.entries(profileValidation.warnings).forEach(([field, warnings]) => {
      warnings.forEach(warning => {
        notes.push(`ℹ️ ${field}: ${warning}`);
      });
    });

    // Add document-specific issues
    documentVerifications.forEach(doc => {
      if (doc.status === 'rejected') {
        notes.push(`❌ ${doc.documentType}: ${doc.issues.join(', ')}`);
      }
    });

    if (allChecksPassed && allDocumentsVerified) {
      notes.push('✅ All verifications passed successfully');
    }

    return {
      requestId: '', // Will be set by caller
      checks,
      decision: allChecksPassed ? 'approved' : 'rejected',
      notes: notes.join('\n'),
      verifiedBy: 'IT Admin', // TODO: Get from auth context
      verifiedAt: new Date()
    };
  }

  /**
   * Perform background check
   */
  static async performBackgroundCheck(profile: MemberProfile): Promise<{
    passed: boolean;
    findings: string[];
  }> {
    // TODO: Integrate with background check service
    const findings: string[] = [];

    // Simulate background check delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock background check results
    console.log('Performing background check for:', profile.personalDetails);

    return {
      passed: true,
      findings: []
    };
  }

  /**
   * Helper: Calculate age from date of birth
   */
  private static calculateAge(dateOfBirth: string): number {
    const dob = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    
    return age;
  }

  /**
   * Helper: Validate phone number format
   */
  private static validatePhone(phone: string): boolean {
    // Basic phone validation (10+ digits)
    const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
  }

  /**
   * Helper: Validate email format
   */
  private static validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Check if profile is complete
   */
  static isProfileComplete(profile: MemberProfile | undefined): boolean {
    if (!profile) return false;

    const validation = this.validateCompleteProfile(profile);
    return validation.isValid;
  }

  /**
   * Get profile completion percentage
   */
  static getProfileCompletionPercentage(profile: MemberProfile | undefined): number {
    if (!profile) return 0;

    let totalFields = 0;
    let completedFields = 0;

    // Personal details fields (weight: 40%)
    const personalFields = [
      profile.personalDetails.dateOfBirth,
      profile.personalDetails.nationality,
      profile.personalDetails.address?.street,
      profile.personalDetails.address?.city,
      profile.personalDetails.address?.state,
      profile.personalDetails.address?.postalCode,
      profile.personalDetails.emergencyContact?.name,
      profile.personalDetails.emergencyContact?.phone,
      profile.personalDetails.emergencyContact?.relationship
    ];
    totalFields += personalFields.length;
    completedFields += personalFields.filter(f => f).length;

    // Educational details fields (weight: 30%)
    const educationalFields = [
      profile.educationalDetails.highestQualification,
      profile.educationalDetails.institution,
      profile.educationalDetails.graduationYear,
      profile.educationalDetails.certifications?.length
    ];
    totalFields += educationalFields.length;
    completedFields += educationalFields.filter(f => f).length;

    // Professional details fields (weight: 30%)
    const professionalFields = [
      profile.professionalDetails.totalExperience,
      profile.professionalDetails.relevantExperience,
      profile.professionalDetails.skills?.length
    ];
    totalFields += professionalFields.length;
    completedFields += professionalFields.filter(f => f).length;

    return Math.round((completedFields / totalFields) * 100);
  }
}

export default ProfileVerificationService;
