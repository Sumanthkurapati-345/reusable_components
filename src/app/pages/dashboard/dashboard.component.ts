import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableComponent } from '../../shared/table/table.component'; 
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, TableComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  tabs = [
    {
      title: 'Counsellor Specialist',
      data: [
        {
          name: 'John Doe',
          campus: 'New York',
          addedBy: 'Admin',
          addedSince: '2 years',
        },
        {
          name: 'Jane Smith',
          campus: 'Los Angeles',
          addedBy: 'Manager',
          addedSince: '1 year',
        },
      ],
    },
    {
      title: 'Internal Specialist',
      data: [
        {
          name: 'Alice Johnson',
          campus: 'Chicago',
          addedBy: 'HR Team',
          addedSince: '6 months',
        },
        {
          name: 'Bob Williams',
          campus: 'Boston',
          addedBy: 'Team Lead',
          addedSince: '3 years',
        },
      ],
    },
    {
      title: 'External Specialist',
      data: [
        {
          name: 'Eve Adams',
          campus: 'Remote',
          addedBy: 'Contractor Manager',
          addedSince: '1.5 years',
        },
        {
          name: 'Charlie Brown',
          campus: 'San Francisco',
          addedBy: 'Admin',
          addedSince: '2 years',
        },
      ],
    },
    {
      title: 'SEND Specialist',
      data: [
        {
          name: 'Diana Prince',
          campus: 'Seattle',
          addedBy: 'Director',
          addedSince: '4 years',
        },
        {
          name: 'Mike Rogers',
          campus: 'Austin',
          addedBy: 'Supervisor',
          addedSince: '8 months',
        },
      ],
    },
  ];

  selectedTab = this.tabs[0];
  tableColumns = [
    { field: 'name', header: 'Name' },
    { field: 'campus', header: 'Campus' },
    { field: 'addedBy', header: 'Added By' },
    { field: 'addedSince', header: 'Added Since' },
  ];

  selectTab(tab: any) {
    this.selectedTab = tab;
  }
}
