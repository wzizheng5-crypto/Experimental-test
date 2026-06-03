namespace StudentEnrollment.API.Models
{
    public class Student
    {
        public int Id { get; set; }

        public string StudentName { get; set; }

        public string Programme { get; set; }

        public string EnrollmentStatus { get; set; }
    }
}