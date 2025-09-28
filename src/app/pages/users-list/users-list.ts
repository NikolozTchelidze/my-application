import { Component, inject, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';
import { TableComponent } from '../../shared/components/table-component/table-component';

@Component({
  selector: 'app-users-list',
  imports: [CommonModule, TableComponent],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss'
})
export class UsersList implements OnInit {
  private dataService = inject(DataService);
  
  // Access signals from the shared data service
  users = this.dataService.users;
  usersLoading = this.dataService.usersLoading;
  usersError = this.dataService.usersError;

  // Define table columns
  columns = ['id', 'firstName', 'lastName', 'username', 'email', 'phone', 'age', 'gender','role'];

  ngOnInit() {
    // Load users data when component initializes
    if (this.users().length === 0 && !this.usersLoading()) {
      console.log('Loading users on component init...');
      this.dataService.loadUsers();
    }
  }

  // Load users method
  loadUsers() {
    console.log('Manually loading users...');
    this.dataService.loadUsers();
  }
}
