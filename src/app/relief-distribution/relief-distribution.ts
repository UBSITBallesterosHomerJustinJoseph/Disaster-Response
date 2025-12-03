import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-relief-distribution',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './relief-distribution.html',
  styleUrls: ['./relief-distribution.css']
})
export class ReliefDistribution {
  date = signal('');
  barangay = signal('');
  numberOfFamilies = signal(0);
  reliefItems = signal('');
  distributedBy = signal('');

  records: any[] = [];

  constructor(private firestore: Firestore) {
    const reliefCollection = collection(this.firestore, 'relief_distribution');
    collectionData(reliefCollection, { idField: 'id' }).subscribe(data => this.records = data);
  }

  addRecord() {
    if (!this.date() || !this.barangay() || !this.numberOfFamilies() || !this.reliefItems() || !this.distributedBy()) {
      alert("All fields are required.");
      return;
    }
    const reliefCollection = collection(this.firestore, 'relief_distribution');
    addDoc(reliefCollection, {
      date: this.date(),
      barangay: this.barangay(),
      numberOfFamilies: this.numberOfFamilies(),
      reliefItems: this.reliefItems(),
      distributedBy: this.distributedBy()
    });
    this.date.set(''); this.barangay.set(''); this.numberOfFamilies.set(0); this.reliefItems.set(''); this.distributedBy.set('');
  }

  updateRecord(id: string, date: string, barangay: string, numFamilies: number, items: string, distributedBy: string) {
    const reliefDoc = doc(this.firestore, `relief_distribution/${id}`);
    updateDoc(reliefDoc, { date, barangay, numberOfFamilies: numFamilies, reliefItems: items, distributedBy });
  }

  deleteRecord(id: string) {
    const reliefDoc = doc(this.firestore, `relief_distribution/${id}`);
    deleteDoc(reliefDoc);
  }
}
