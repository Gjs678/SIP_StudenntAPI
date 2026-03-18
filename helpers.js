const crypto = require('crypto');

/**
 * Generate a short unique ID (UUID v4 based)
 */
function generateId() {
  return crypto.randomUUID();
}

/**
 * Parse JSON body from incoming request stream
 * Returns a Promise that resolves to parsed object or rejects on error
 */
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
      // Prevent payload too large (1MB limit)
      if (body.length > 1_000_000) {
        reject(new Error('Request body too large.'));
      }
    });

    req.on('end', () => {
      if (!body) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON in request body.'));
      }
    });

    req.on('error', reject);
  });
}

/**
 * Send a structured JSON response
 */
function sendResponse(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload, null, 2));
}

/**
 * Send a success response
 */
function sendSuccess(res, statusCode, data, meta = {}) {
  sendResponse(res, statusCode, { success: true, ...meta, data });
}

/**
 * Send an error response
 */
function sendError(res, statusCode, message) {
  sendResponse(res, statusCode, { success: false, message });
}

module.exports = { generateId, parseBody, sendSuccess, sendError };