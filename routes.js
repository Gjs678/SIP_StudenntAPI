const {
  httpGetAllStudents,
  httpGetStudentById,
  httpCreateStudent,
  httpUpdateStudent,
  httpDeleteStudent,
} = require('./controller');

const { sendError } = require('./helpers');


const STUDENTS_BASE = /^\/students\/?$/;           
const STUDENTS_ID   = /^\/students\/([^/]+)\/?$/;  

function router(req, res) {
  const { method, pathname } = req;


  if (STUDENTS_BASE.test(pathname)) {
    if (method === 'GET')    return httpGetAllStudents(req, res);
    if (method === 'POST')   return httpCreateStudent(req, res);

    return sendError(res, 405, `Method "${method}" is not allowed on /students. Use GET or POST.`);
  }

  
  const idMatch = pathname.match(STUDENTS_ID);
  if (idMatch) {
    const id = decodeURIComponent(idMatch[1]);

    if (method === 'GET')    return httpGetStudentById(req, res, id);
    if (method === 'PUT')    return httpUpdateStudent(req, res, id);
    if (method === 'DELETE') return httpDeleteStudent(req, res, id);

    return sendError(res, 405, `Method "${method}" is not allowed on /students/:id. Use GET, PUT, or DELETE.`);
  }


  return sendError(res, 404, `Route "${method} ${pathname}" not found. Check the API documentation.`);
}

module.exports = { router };