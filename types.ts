
export interface ServiceItem {
  id: string;
  titleHindi: string;
  titleEnglish: string;
  description: string;
  icon?: string;
}

export enum ApplicationStatus {
  PENDING = 'Pending',
  IN_PROCESS = 'In Process',
  COMPLETED = 'Completed'
}
