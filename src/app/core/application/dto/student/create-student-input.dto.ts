export interface CreateStudentInputDto {
  studentName: string;
  mobileNumber: string;
  city: string | null;
  emailAddress: string | null;
}