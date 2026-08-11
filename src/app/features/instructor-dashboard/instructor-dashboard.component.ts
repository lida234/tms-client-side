import { Component, inject } from "@angular/core";
import { EnrollmentStore } from "../../store/enrollment.store";
import { AnalyticsChartComponent } from "../../ui/analytics-chart/analytics-chart.component";

@Component({
  selector: "app-instructor-dashboard",
  standalone: true,
  imports: [AnalyticsChartComponent],
  templateUrl: "./instructor-dashboard.component.html",
  styleUrl: "./instructor-dashboard.component.scss",
})
export class InstructorDashboardComponent {
  store = inject(EnrollmentStore);
}