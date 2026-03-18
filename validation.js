const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

/**
 * Validates student fields for creation (all fields required)
 * Returns { valid: true } or { valid: false, message: '...' }
 */
function validateStudentCreate(data) {
  const { name, email, course, year } = data;

  if (!name || typeof name !== 'string' || name.trim() === '') {
    return { valid: false, message: 'Field "name" is required and must be a non-empty string.' };
  }

  if (!email || typeof email !== 'string' || email.trim() === '') {
    return { valid: false, message: 'Field "email" is required.' };
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    return { valid: false, message: 'Field "email" must be a valid email address (e.g. user@example.com).' };
  }

  if (!course || typeof course !== 'string' || course.trim() === '') {
    return { valid: false, message: 'Field "course" is required and must be a non-empty string.' };
  }

  if (year === undefined || year === null || year === '') {
    return { valid: false, message: 'Field "year" is required.' };
  }

  const yearNum = Number(year);
  if (!Number.isInteger(yearNum) || yearNum < 1 || yearNum > 4) {
    return { valid: false, message: 'Field "year" must be an integer between 1 and 4.' };
  }

  return { valid: true };
}

/**
 * Validates student fields for update (at least one field required, all provided fields validated)
 * Returns { valid: true } or { valid: false, message: '...' }
 */
function validateStudentUpdate(data) {
  const { name, email, course, year } = data;

  const hasAtLeastOne = name !== undefined || email !== undefined || course !== undefined || year !== undefined;
  if (!hasAtLeastOne) {
    return { valid: false, message: 'At least one field (name, email, course, year) must be provided for update.' };
  }

  if (name !== undefined) {
    if (typeof name !== 'string' || name.trim() === '') {
      return { valid: false, message: 'Field "name" must be a non-empty string.' };
    }
  }

  if (email !== undefined) {
    if (typeof email !== 'string' || email.trim() === '') {
      return { valid: false, message: 'Field "email" must be a non-empty string.' };
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      return { valid: false, message: 'Field "email" must be a valid email address (e.g. user@example.com).' };
    }
  }

  if (course !== undefined) {
    if (typeof course !== 'string' || course.trim() === '') {
      return { valid: false, message: 'Field "course" must be a non-empty string.' };
    }
  }

  if (year !== undefined) {
    const yearNum = Number(year);
    if (!Number.isInteger(yearNum) || yearNum < 1 || yearNum > 4) {
      return { valid: false, message: 'Field "year" must be an integer between 1 and 4.' };
    }
  }

  return { valid: true };
}

module.exports = { validateStudentCreate, validateStudentUpdate };