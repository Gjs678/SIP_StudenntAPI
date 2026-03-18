const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require('./model');

const { validateStudentCreate, validateStudentUpdate } = require('./validation');
const { parseBody, sendSuccess, sendError } = require('./helpers');

// GET /students
// Supports: ?page=1&limit=5&year=2&course=CS&name=John
async function httpGetAllStudents(req, res) {
  try {
    const { page, limit, year, course, name } = req.query;
    const result = getAllStudents({ page, limit, year, course, name });

    const meta = result.pagination
      ? { pagination: result.pagination }
      : { total: result.students.length };

    sendSuccess(res, 200, result.students, meta);
  } catch (err) {
    sendError(res, 500, 'Internal server error: ' + err.message);
  }
}

// GET /students/:id
async function httpGetStudentById(req, res, id) {
  try {
    const student = getStudentById(id);
    if (!student) {
      return sendError(res, 404, `Student with ID "${id}" not found.`);
    }
    sendSuccess(res, 200, student);
  } catch (err) {
    sendError(res, 500, 'Internal server error: ' + err.message);
  }
}

// POST /students
async function httpCreateStudent(req, res) {
  try {
    let body;
    try {
      body = await parseBody(req);
    } catch (parseErr) {
      return sendError(res, 400, parseErr.message);
    }

    const validation = validateStudentCreate(body);
    if (!validation.valid) {
      return sendError(res, 400, validation.message);
    }

    const student = createStudent(body);
    sendSuccess(res, 201, student, { message: 'Student created successfully.' });
  } catch (err) {
    sendError(res, 500, 'Internal server error: ' + err.message);
  }
}

// PUT /students/:id
async function httpUpdateStudent(req, res, id) {
  try {
    const existing = getStudentById(id);
    if (!existing) {
      return sendError(res, 404, `Student with ID "${id}" not found.`);
    }

    let body;
    try {
      body = await parseBody(req);
    } catch (parseErr) {
      return sendError(res, 400, parseErr.message);
    }

    const validation = validateStudentUpdate(body);
    if (!validation.valid) {
      return sendError(res, 400, validation.message);
    }

    const updated = updateStudent(id, body);
    sendSuccess(res, 200, updated, { message: 'Student updated successfully.' });
  } catch (err) {
    sendError(res, 500, 'Internal server error: ' + err.message);
  }
}

// DELETE /students/:id
async function httpDeleteStudent(req, res, id) {
  try {
    const deleted = deleteStudent(id);
    if (!deleted) {
      return sendError(res, 404, `Student with ID "${id}" not found.`);
    }
    sendSuccess(res, 200, deleted, { message: 'Student deleted successfully.' });
  } catch (err) {
    sendError(res, 500, 'Internal server error: ' + err.message);
  }
}

module.exports = {
  httpGetAllStudents,
  httpGetStudentById,
  httpCreateStudent,
  httpUpdateStudent,
  httpDeleteStudent,
};