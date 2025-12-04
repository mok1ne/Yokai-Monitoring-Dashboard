export type ThreatLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type YokaiStatus = 'Active' | 'Captured';

export interface Yokai {
  id: string;
  name: string;
  threatLevel: ThreatLevel;
  location: string;
  status: YokaiStatus;
}