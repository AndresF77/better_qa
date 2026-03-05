import { Injectable, inject } from '@angular/core';
import {
  Observable,
  of,
  concat,
  BehaviorSubject,
  combineLatest,
} from 'rxjs';
import {
  catchError,
  map,
  shareReplay,
  switchMap,
  take,
  debounceTime,
  distinctUntilChanged,
  startWith,
} from 'rxjs/operators';
import { User } from '../models/user.model';
import { UsersService } from '../services/users.service';

@Injectable({ providedIn: 'root' })
export class UsersStore {
  private usersService = inject(UsersService);
  private error = new BehaviorSubject<string | null>(null);
  private load = new BehaviorSubject(0);

  private users$ = this.load.pipe(
    switchMap(() =>
      this.usersService.getUsers().pipe(
        catchError((e) => {
          this.error.next(e?.message ?? 'Failed to load users');
          return of([]);
        })
      )
    ),
    shareReplay(1)
  );

  loading$ = concat(of(true), this.users$.pipe(take(1), map(() => false)));
  error$ = this.error.asObservable();

  getFilteredUsers(filter$: Observable<string>): Observable<User[]> {
    const query$ = filter$.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      map((s) => s.trim().toLowerCase())
    );
    return combineLatest([this.users$, query$]).pipe(
      map(([users, query]) =>
        query
          ? users.filter((u) => u.username.toLowerCase().includes(query))
          : users
      ),
      shareReplay(1)
    );
  }

  reload(): void {
    this.error.next(null);
    this.load.next(this.load.value + 1);
  }
}