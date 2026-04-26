import { Component, OnInit } from '@angular/core';
import { FormulaireContact } from './formulaire-contact/formulaire-contact';
import { ListeContacts } from './liste-contacts/liste-contacts';
import { Contact } from './contact.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormulaireContact, ListeContacts],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  mesContacts: Contact[] = [];

  constructor() { }

  ngOnInit(): void {
    this.mesContacts = [
      { nom: 'Ali Benali',  email: 'ali@example.com',  telephone: '0600000001' },
      { nom: 'Sara Alami',  email: 'sara@example.com', telephone: '0600000002' },
    ];
  }

  // Getter statistiques
  get messageStatut(): string {
    if (this.mesContacts.length === 0) return 'Carnet vide';
    if (this.mesContacts.length === 1) return '1 contact';
    return `${this.mesContacts.length} contacts`;
  }

  get nombreContacts(): number {
    return this.mesContacts.length;
  }

  ajouterContact(contact: Contact): void {
    this.mesContacts = [...this.mesContacts, contact];
  }

  supprimerContact(index: number): void {
    this.mesContacts = this.mesContacts.filter((_, i) => i !== index);
    console.log(`Contact supprimé. Reste : ${this.mesContacts.length}`);
  }
}