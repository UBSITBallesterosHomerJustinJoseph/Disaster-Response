import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-incident-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './incident-report.html',
  styleUrls: ['./incident-report.css']
})
export class IncidentReport {
  date = signal('');
  location = signal('');
  incidentType = signal('');
  damageLevel = signal('');
  remarks = signal('');

  incidents: any[] = [];

  constructor(private firestore: Firestore) {
    const incidentCollection = collection(this.firestore, 'disaster_incidents');
    collectionData(incidentCollection, { idField: 'id' }).subscribe(data => this.incidents = data);
  }

  addIncident() {
    if (!this.date() || !this.location() || !this.incidentType() || !this.damageLevel() || !this.remarks()) {
      alert("All fields are required.");
      return;
    }
    const incidentCollection = collection(this.firestore, 'disaster_incidents');
    addDoc(incidentCollection, {
      date: this.date(),
      location: this.location(),
      incidentType: this.incidentType(),
      damageLevel: this.damageLevel(),
      remarks: this.remarks()
    });
    this.date.set(''); this.location.set(''); this.incidentType.set(''); this.damageLevel.set(''); this.remarks.set('');
  }

  updateIncident(id: string, newDate: string, newLocation: string, newType: string, newDamage: string, newRemarks: string) {
    const incidentDoc = doc(this.firestore, `disaster_incidents/${id}`);
    updateDoc(incidentDoc, { date: newDate, location: newLocation, incidentType: newType, damageLevel: newDamage, remarks: newRemarks });
  }

  deleteIncident(id: string) {
    const incidentDoc = doc(this.firestore, `disaster_incidents/${id}`);
    deleteDoc(incidentDoc);
  }
}
