export interface CertificateStatusHistory {

  id: number;

  certificateId: number;

  actorType: string;

  previousStatus: string;

  newStatus: string;

  changedAt: string;

}
