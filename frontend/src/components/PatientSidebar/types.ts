export interface Patient {
  name: string;
  gender: string;
  age: number;
  mrn: string;
  har: string;
}

export interface PatientSidebarProps {
  patient: Patient;
}
