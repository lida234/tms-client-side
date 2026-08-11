import { Component, input } from '@angular/core';
import { Enrollment } from "../../models/enrollment.model";

@Component({
  selector: 'tms-analytics-chart',
  standalone: true,
  imports: [],
  templateUrl: './analytics-chart.component.html',
  styleUrl: './analytics-chart.component.scss',
})
export class AnalyticsChartComponent {
  data = input.required<Enrollment[]>();
}
