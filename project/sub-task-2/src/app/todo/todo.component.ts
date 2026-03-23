import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Item {
  id: number;
  name: string;
  date: string;
  selected?: boolean;
  struck?: boolean;
}

@Component({
    selector: 'app-todo.component',
    imports :[CommonModule,FormsModule],
    templateUrl: './todo.component.html',
    styleUrl: './todo.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TodoComponent {

    items: Item[] = [
    { id: 1, name: 'Lorem Ipsum is simply dummy text...', date: '01/06/2024' },
    { id: 2, name: 'It is a long established fact...', date: '01/05/2024', struck: true },
    { id: 3, name: 'There are many variations...', date: '01/05/2024' },
    { id: 4, name: 'Many desktop publishing...', date: '01/11/2024', struck: true },
    { id: 5, name: 'Contrary to popular belief', date: '01/08/2024' }
  ];

  selectedItem: Item | null = null;

  fromDate: string = '';
  toDate: string = '';

  

  applyFilter() {
    console.log('Filter applied:', this.fromDate, this.toDate);
  }

  resetFilter() {
    this.fromDate = '';
    this.toDate = '';
  }

  editItem(item: Item) {
    this.selectedItem = { ...item };
  }

  save() {
    if (!this.selectedItem) return;

    const index = this.items.findIndex(i => i.id === this.selectedItem!.id);
    this.items[index] = this.selectedItem;
    this.selectedItem = null;
  }
  closePanel() {
    this.selectedItem = null;
  }

  deleteItem(id: number) {
    this.items = this.items.filter(item => item.id !== id);
  }
}
