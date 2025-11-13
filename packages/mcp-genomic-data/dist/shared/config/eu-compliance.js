"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultEUComplianceConfig = void 0;
exports.defaultEUComplianceConfig = {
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
//# sourceMappingURL=eu-compliance.js.map