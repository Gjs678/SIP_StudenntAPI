const fs = require('fs');
const path = require('path');
const { generateId } = require('./helpers');

const DATA_FILE = path.join(__dirname, 'data/students.json');


function ensureDataFile() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

// Read all students from JSON file
function readStudents() {
  ensureDataFile();
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

// Write students array to JSON file
function writeStudents(students) {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2), 'utf8');
}

// Get all students (with optional filtering and pagination)
function getAllStudents({ page, limit, year, course, name } = {}) {
  let students = readStudents();

  // Filter by year
  if (year !== undefined) {
    students = students.filter(s => s.year === Number(year));
  }

  // Filter by course (case-insensitive partial match)
  if (course !== undefined) {
    students = students.filter(s =>
      s.course.toLowerCase().includes(course.toLowerCase())
    );
  }

  // Filter by name (case-insensitive partial match)
  if (name !== undefined) {
    students = students.filter(s =>
      s.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  const total = students.length;

  // Pagination
  if (page !== undefined || limit !== undefined) {
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, parseInt(limit) || 5);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;

    return {
      students: students.slice(startIndex, endIndex),
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
        hasNext: endIndex < total,
        hasPrev: pageNum > 1,
      },
    };
  }

  return { students, pagination: null };
}

// Get a single student by ID
function getStudentById(id) {
  const students = readStudents();
  return students.find(s => s.id === id) || null;
}

// Create a new student
function createStudent({ name, email, course, year }) {
  const students = readStudents();
  const now = new Date().toISOString();

  const newStudent = {
    id: generateId(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    course: course.trim(),
    year: Number(year),
    createdAt: now,
    updatedAt: now,
  };

  students.push(newStudent);
  writeStudents(students);
  return newStudent;
}

// Update an existing student
function updateStudent(id, fields) {
  const students = readStudents();
  const index = students.findIndex(s => s.id === id);

  if (index === -1) return null;

  const updated = {
    ...students[index],
    ...fields,
    id,                              // prevent ID override
    createdAt: students[index].createdAt, // preserve original createdAt
    updatedAt: new Date().toISOString(),
  };

  if (fields.email) updated.email = fields.email.trim().toLowerCase();
  if (fields.name)  updated.name  = fields.name.trim();
  if (fields.course) updated.course = fields.course.trim();
  if (fields.year)  updated.year  = Number(fields.year);

  students[index] = updated;
  writeStudents(students);
  return updated;
}

// Delete a student by ID
function deleteStudent(id) {
  const students = readStudents();
  const index = students.findIndex(s => s.id === id);

  if (index === -1) return null;

  const deleted = students[index];
  students.splice(index, 1);
  writeStudents(students);
  return deleted;
}

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};