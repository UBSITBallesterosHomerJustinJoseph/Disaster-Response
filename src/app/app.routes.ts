import { Routes } from '@angular/router';
import { EvacuationCenter } from './evacuation-center/evacuation-center';
import { IncidentReport } from './incident-report/incident-report';
import { ReliefDistribution } from './relief-distribution/relief-distribution';
import { Home } from './home/home';


export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'evacuation-center', component: EvacuationCenter },
  { path: 'incident-report', component: IncidentReport },
  { path: 'relief-distribution', component: ReliefDistribution }
];
