export interface CertificateRequest {

  id: number;

  trainingCenterId: number;

  courseId: number;

  studentIds: number[];

  requestedAt: string;

}
