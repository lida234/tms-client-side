import { Component, inject, OnInit, effect, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { RouterLink } from "@angular/router";
import { Enrollment } from '../../models/enrollment.model';
import { EnrollmentStore } from '../../store/enrollment.store';
@Component({
  selector: 'tms-enrollment-list',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule, MatSortModule, RouterLink],
  templateUrl: './enrollment-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EnrollmentListComponent {

  store = inject(EnrollmentStore);
  displayedColumns = ['studentName', 'courseName', 'status', 'actions'];
  dataSource = new MatTableDataSource<Enrollment>();

  readonly paginator = viewChild.required(MatPaginator);
  readonly sort = viewChild.required(MatSort);

  constructor() {
    effect(() => {
      this.dataSource.data = this.store.entities();
    });

    effect(() => {
      this.dataSource.paginator = this.paginator();
      this.dataSource.sort = this.sort();
    });
    //this.store.loadEnrollments();
  }
  ngOnInit() {
this.store.loadEnrollments();
// Start listening for SignalR/live updates.
    this.store.listenForLiveUpdates();
  }
  onApprove(id: string) {
    this.store.approveEnrollment(id);
  }
}
