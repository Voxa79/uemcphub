export interface EUComplianceConfig {
    dataResidency: {
        region: string;
        countryCode?: string;
    };
    encryption: {
        atRest: boolean;
        inTransit: boolean;
        tlsVersion: string;
    };
    eidas: {
        enabled: boolean;
        assuranceLevel: 'low' | 'substantial' | 'high';
        certificateValidation: boolean;
    };
    gdpr: {
        consentRequired: boolean;
        dataPortability: boolean;
        rightToErasure: boolean;
        privacyByDesign: boolean;
    };
    audit: {
        logRetentionDays: number;
        auditTrail: boolean;
    };
}
export declare const defaultEUComplianceConfig: EUComplianceConfig;
//# sourceMappingURL=eu-compliance.d.ts.map