import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { UsersStore } from '@better-qa/users-lib';
import { UsersTableComponent } from './users-table/users-table.component';

@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, UsersTableComponent],
  templateUrl: './users-page.component.html',
  styleUrls: ['./users-page.component.css'],
})
export class UsersPageComponent {
  private store = inject(UsersStore);

  filter = new FormControl('', { nonNullable: true });
  users$ = this.store.getFilteredUsers(this.filter.valueChanges);
  loading$ = this.store.loading$;
  error$ = this.store.error$;
}
