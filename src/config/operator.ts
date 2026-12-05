// Who runs this copy of Keystone. The legal pages read these values.
//
// Set them in the Figma Make file's environment variables (Settings → Secrets),
// or edit the fallbacks below. They are public information, so the NEXT_PUBLIC_
// prefix is correct here. Never put secrets in NEXT_PUBLIC_ variables.

export const operator = {
  /** The person or organization legally responsible for the app. */
  name: process.env.NEXT_PUBLIC_OPERATOR_NAME || '',
  /** Where people send privacy requests, accessibility feedback and complaints. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  /** A postal address for legal notices (required by some state privacy laws). */
  mailingAddress: process.env.NEXT_PUBLIC_MAILING_ADDRESS || '',
  /** The U.S. state whose law governs the Terms of Use. */
  governingState: process.env.NEXT_PUBLIC_GOVERNING_STATE || '',
  /** Date the current legal pages took effect. Update it whenever they change. */
  effectiveDate: 'December 5, 2026',
}

/** True when the legal pages still need the operator's details filled in. */
export const operatorDetailsMissing = !operator.name || !operator.contactEmail
