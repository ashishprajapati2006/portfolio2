export type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

export type ContactFormErrors = ContactFormData;

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  messageMin: 10,
  messageMax: 2000,
} as const;

const EMAIL_REGEX =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

/** Validates contact form fields and returns per-field errors and overall validity. */
export function validateContactForm(form: ContactFormData): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = { name: "", email: "", message: "" };
  let isValid = true;

  const trimmedName = form.name.trim();
  if (!trimmedName) {
    errors.name = "Name is required.";
    isValid = false;
  } else if (trimmedName.length < CONTACT_LIMITS.nameMin) {
    errors.name = `Name must be at least ${CONTACT_LIMITS.nameMin} characters.`;
    isValid = false;
  } else if (trimmedName.length > CONTACT_LIMITS.nameMax) {
    errors.name = `Name cannot exceed ${CONTACT_LIMITS.nameMax} characters.`;
    isValid = false;
  }

  const trimmedEmail = form.email.trim();
  if (!trimmedEmail) {
    errors.email = "Email is required.";
    isValid = false;
  } else if (!EMAIL_REGEX.test(trimmedEmail.toLowerCase())) {
    errors.email = "Please enter a valid email address.";
    isValid = false;
  }

  const trimmedMessage = form.message.trim();
  if (!trimmedMessage) {
    errors.message = "Message is required.";
    isValid = false;
  } else if (trimmedMessage.length < CONTACT_LIMITS.messageMin) {
    errors.message = `Message must be at least ${CONTACT_LIMITS.messageMin} characters.`;
    isValid = false;
  } else if (trimmedMessage.length > CONTACT_LIMITS.messageMax) {
    errors.message = `Message cannot exceed ${CONTACT_LIMITS.messageMax} characters.`;
    isValid = false;
  }

  return { isValid, errors };
}
