namespace student.db;

using { student.db } from '../db/student';
service Attendance {
    entity Attendance as projection on db.students;

}
