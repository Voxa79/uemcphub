// eIDAS Certificate Validator Utility
import { defaultEUComplianceConfig, EUComplianceConfig } from '../config/eu-compliance';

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

export class EidasValidator {
  private config: EUComplianceConfig;

  constructor(config?: EUComplianceConfig) {
    this.config = config || defaultEUComplianceConfig;
  }

  /**
   * Verifies an eIDAS certificate
   * @param certificate The certificate to verify
   * @returns Whether the certificate is valid
   */
  public async verifyCertificate(certificate: EidasCertificate): Promise<boolean> {
    try {
      // Check if eIDAS is enabled
      if (!this.config.eidas.enabled) {
        return false;
      }

      // Check if certificate is within validity period
      const now = Date.now();
      if (now < certificate.validFrom || now > certificate.validTo) {
        console.warn(`Certificate ${certificate.id} is not within validity period`);
        return false;
      }

      // Check certificate against trusted issuers
      const isTrusted = await this.isTrustedIssuer(certificate.issuer);
      if (!isTrusted) {
        console.warn(`Certificate ${certificate.id} is not from a trusted issuer`);
        return false;
      }

      // Check assurance level meets requirements
      const hasRequiredAssurance = this.hasRequiredAssuranceLevel(certificate.assuranceLevel);
      if (!hasRequiredAssurance) {
        console.warn(`Certificate ${certificate.id} does not meet assurance level requirements`);
        return false;
      }

      return true;
    } catch (error) {
      console.error('Error verifying eIDAS certificate', error);
      return false;
    }
  }

  /**
   * Checks if an issuer is trusted
   * @param issuer The issuer to check
   * @returns Whether the issuer is trusted
   */
  private async isTrustedIssuer(issuer: string): Promise<boolean> {
    // In a real implementation, this would check against a list of trusted issuers
    // For now, we'll assume all issuers are trusted for demonstration purposes
    // In practice, this would check against the EU Trusted Lists
    return true;
  }

  /**
   * Checks if an assurance level meets requirements
   * @param assuranceLevel The assurance level to check
   * @returns Whether the assurance level meets requirements
   */
  private hasRequiredAssuranceLevel(assuranceLevel: string): boolean {
    // Convert to lowercase for comparison
    const level = assuranceLevel.toLowerCase();
    const requiredLevel = this.config.eidas.assuranceLevel.toLowerCase();

    // Define assurance level hierarchy
    const assuranceLevels = {
      'low': 1,
      'substantial': 2,
      'high': 3
    };

    // Check if the certificate meets the required assurance level
    const certificateLevel = assuranceLevels[level as keyof typeof assuranceLevels] || 0;
    const required = assuranceLevels[requiredLevel as keyof typeof assuranceLevels] || 0;

    return certificateLevel >= required;
  }
}