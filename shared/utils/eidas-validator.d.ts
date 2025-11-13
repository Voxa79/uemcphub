import { EUComplianceConfig } from '../config/eu-compliance';
export interface EidasCertificate {
    id: string;
    userId: string;
    certificate: string;
    issuer: string;
    validFrom: number;
    validTo: number;
    assuranceLevel: string;
    authenticationTime: number;
}
export declare class EidasValidator {
    private config;
    constructor(config?: EUComplianceConfig);
    /**
     * Verifies an eIDAS certificate
     * @param certificate The certificate to verify
     * @returns Whether the certificate is valid
     */
    verifyCertificate(certificate: EidasCertificate): Promise<boolean>;
    /**
     * Checks if an issuer is trusted
     * @param issuer The issuer to check
     * @returns Whether the issuer is trusted
     */
    private isTrustedIssuer;
    /**
     * Checks if an assurance level meets requirements
     * @param assuranceLevel The assurance level to check
     * @returns Whether the assurance level meets requirements
     */
    private hasRequiredAssuranceLevel;
}
//# sourceMappingURL=eidas-validator.d.ts.map