// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// The WebAuthn verification, in one module the tests can double
// (lib/test/doubles/webauthn.ts): the cryptography is @simplewebauthn/server's.
export {
  generateAuthenticationOptions,
  generateRegistrationOptions,
  verifyAuthenticationResponse,
  verifyRegistrationResponse,
} from '@simplewebauthn/server'
