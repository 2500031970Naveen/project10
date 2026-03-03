import React from "react";

const StudentAttendanceDashboard = () => {
  const student = {
    name: "M.Naveen kumar",
    regNo: "2500031970",
    department: "Computer Science Engineering",
  };

  const subjects = [
    { name: "Data Structures", attendance: 82 },
    { name: "Operating Systems", attendance: 74 },
    { name: "Database Systems", attendance: 65 },
    { name: "Computer Networks", attendance: 58 },
    { name: "Software Engineering", attendance: 91 },
  ];

  // Function to get color based on attendance
  const getColor = (percentage) => {
    if (percentage > 75) return "bg-green-100 border-green-500 text-green-800";
    if (percentage >= 60)
      return "bg-yellow-100 border-yellow-500 text-yellow-800";
    return "bg-red-100 border-red-500 text-red-800";
  };

  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Navigation Bar */}
      <nav className="bg-blue-600 text-white p-4 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:justify-between">
          <h1 className="text-xl font-bold">Student Attendance Dashboard</h1>
          <div className="mt-2 md:mt-0 text-sm md:text-base">
            <p><span className="font-semibold">Name:</span> {student.name}</p>
            <p><span className="font-semibold">Reg No:</span> {student.regNo}</p>
            <p><span className="font-semibold">Department:</span> {student.department}</p>
          </div>
        </div>
      </nav>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto p-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject, index) => (
          <div
            key={index}
            className={`border-l-4 p-5 rounded-lg shadow-md ${getColor(
              subject.attendance
            )}`}
          >
            <h2 className="text-lg font-semibold">{subject.name}</h2>
            <p className="text-2xl font-bold mt-2">
              {subject.attendance}%
            </p>
            <p className="mt-1 text-sm">
              {subject.attendance > 75
                ? "Excellent Attendance"
                : subject.attendance >= 60
                ? "Average Attendance"
                : "Low Attendance - Improve Required"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentAttendanceDashboard;