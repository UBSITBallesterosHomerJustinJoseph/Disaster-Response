import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-evacuation-center',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './evacuation-center.html',
  styleUrls: ['./evacuation-center.css']
})
export class EvacuationCenter {
  centerName = signal('');
  barangay = signal('');
  capacity = signal(0);
  currentPopulation = signal(0);
  status = signal('');

  centers: any[] = [];

  constructor(private firestore: Firestore) {
    const centerCollection = collection(this.firestore, 'evacuation_centers');
    collectionData(centerCollection, { idField: 'id' }).subscribe(data => this.centers = data);
  }

  addCenter() {
    if (!this.centerName() || !this.barangay() || !this.capacity() || !this.currentPopulation() || !this.status()) {
      alert("All fields are required.");
      return;
    }
    const centerCollection = collection(this.firestore, 'evacuation_centers');
    addDoc(centerCollection, {
      centerName: this.centerName(),
      barangay: this.barangay(),
      capacity: this.capacity(),
      currentPopulation: this.currentPopulation(),
      status: this.status()
    });
    this.centerName.set(''); this.barangay.set(''); this.capacity.set(0); this.currentPopulation.set(0); this.status.set('');
  }

  updateCenter(id: string, name: string, barangay: string, capacity: number, population: number, status: string) {
    const centerDoc = doc(this.firestore, `evacuation_centers/${id}`);
    updateDoc(centerDoc, { centerName: name, barangay, capacity, currentPopulation: population, status });
  }

  deleteCenter(id: string) {
    const centerDoc = doc(this.firestore, `evacuation_centers/${id}`);
    deleteDoc(centerDoc);
  }
}
