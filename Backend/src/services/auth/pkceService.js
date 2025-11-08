// src/services/auth/pkceService.js
import crypto from 'crypto';
import { ValidationError } from '../../utils/errors.js';

export class PKCEService {
  /**
   * Generate code verifier
   */
  static generateCodeVerifier() {
    // 43-128 characters recommended
    return crypto.randomBytes(32).toString('hex');
  }

  /**
   * Generate code challenge from verifier (S256)
   */
  static generateCodeChallenge(codeVerifier) {
    return crypto
      .createHash('sha256')
      .update(codeVerifier)
      .digest('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
  }

  /**
   * Verify code challenge matches verifier
   */
  static verifyCodeChallenge(codeVerifier, codeChallenge) {
    const computedChallenge = this.generateCodeChallenge(codeVerifier);
    return computedChallenge === codeChallenge;
  }

  /**
   * Validate authorization request
   */
  static validateAuthRequest(params) {
    const {
      response_type,
      client_id,
      redirect_uri,
      scope,
      state,
      code_challenge,
      code_challenge_method,
    } = params;

    const errors = [];

    if (response_type !== 'code') errors.push('response_type must be "code"');
    if (!client_id) errors.push('client_id is required');
    if (!redirect_uri) errors.push('redirect_uri is required');
    if (!state) errors.push('state is required');
    if (!code_challenge) errors.push('code_challenge is required');
    if (code_challenge_method && code_challenge_method !== 'S256') {
      errors.push('Only S256 code challenge method is supported');
    }

    if (errors.length > 0) {
      throw new ValidationError(errors.join(', '));
    }

    return {
      response_type,
      client_id,
      redirect_uri,
      scope: scope || 'profile email',
      state,
      code_challenge,
      code_challenge_method: code_challenge_method || 'S256',
    };
  }
}
