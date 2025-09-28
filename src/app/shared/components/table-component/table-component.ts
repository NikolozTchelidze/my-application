import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-table-component',
  imports: [CommonModule],
  templateUrl: './table-component.html',
  styleUrl: './table-component.scss'
})
export class TableComponent {
  @Input() data: any[] = [];
  @Input() columns: string[] = [];
}
