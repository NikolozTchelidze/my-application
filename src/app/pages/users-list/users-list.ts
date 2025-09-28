import { Component, inject } from '@angular/core';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users-list',
  imports: [CommonModule],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss'
})
export class UsersList {
  private dataService = inject(DataService);
  
  // Access signals from the shared data service
  users = this.dataService.users;
  usersLoading = this.dataService.usersLoading;
  usersError = this.dataService.usersError;
}
