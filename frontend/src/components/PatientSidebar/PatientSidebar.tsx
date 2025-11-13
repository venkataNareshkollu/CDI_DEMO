import React from "react";
import { PatientSidebarProps } from "./types";

const PatientSidebar: React.FC<PatientSidebarProps> = ({ patient }) => {
  return (
    <div style={{ border: "1px solid #ccc", borderRadius: 8, padding: 16 }}>
      <h3>{patient.name}</h3>
      <p>{patient.gender}, {patient.age}</p>
      <p>MRN: {patient.mrn}</p>
      <p>HAR: {patient.har}</p>
    </div>
  );
};

export default PatientSidebar;
