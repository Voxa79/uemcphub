// EU Compliance Configuration
export interface EUComplianceConfig {
  // Data residency requirements
  dataResidency: {
    region: string; // Default: 'EU'
    countryCode?: string; // Specific country code if needed
  };
  
  // Encryption requirements
  encryption: {
    atRest: boolean; // Default: true
    inTransit: boolean; // Default: true
    tlsVersion: string; // Default: 'TLS1.3'
  };
  
  // eIDAS requirements
  eidas: {
    enabled: boolean; // Default: true
    assuranceLevel: 'low' | 'substantial' | 'high'; // Default: 'substantial'
    certificateValidation: boolean; // Default: true
  };
  
  // GDPR requirements
  gdpr: {
    consentRequired: boolean; // Default: true
    dataPortability: boolean; // Default: true
    rightToErasure: boolean; // Default: true
    privacyByDesign: boolean; // Default: true
  };
  
  // Audit requirements
  audit: {
    logRetentionDays: number; // Default: 365
    auditTrail: boolean; // Default: true
  };
}

export const defaultEUComplianceConfig: EUComplianceConfig = {
  dataResidency: {
    region: 'EU'
  },
  encryption: {
    atRest: true,
    inTransit: true,
    tlsVersion: 'TLS1.3'
  },
  eidas: {
    enabled: true,
    assuranceLevel: 'substantial',
    certificateValidation: true
  },
  gdpr: {
    consentRequired: true,
    dataPortability: true,
    rightToErasure: true,
    privacyByDesign: true
  },
  audit: {
    logRetentionDays: 365,
    auditTrail: true
  }
};