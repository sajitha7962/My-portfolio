const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates incoming contact form payloads and returns structured field errors.
 */
export function validateContact(req, res, next) {
  const { name, email, subject, message } = req.body ?? {};
  const errors = {};

  const trimmedName = typeof name === 'string' ? name.trim() : '';
  const trimmedEmail = typeof email === 'string' ? email.trim() : '';
  const trimmedSubject = typeof subject === 'string' ? subject.trim() : '';
  const trimmedMessage = typeof message === 'string' ? message.trim() : '';

  if (!trimmedName) {
    errors.name = 'Name is required.';
  } else if (trimmedName.length < 2 || trimmedName.length > 100) {
    errors.name = 'Name must be between 2 and 100 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedSubject) {
    errors.subject = 'Subject is required.';
  } else if (trimmedSubject.length < 3 || trimmedSubject.length > 150) {
    errors.subject = 'Subject must be between 3 and 150 characters.';
  }

  if (!trimmedMessage) {
    errors.message = 'Message is required.';
  } else if (trimmedMessage.length < 10 || trimmedMessage.length > 2000) {
    errors.message = 'Message must be between 10 and 2000 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Please correct the highlighted fields.',
      errors,
    });
  }

  req.validatedContact = {
    name: trimmedName,
    email: trimmedEmail.toLowerCase(),
    subject: trimmedSubject,
    message: trimmedMessage,
  };

  return next();
}
