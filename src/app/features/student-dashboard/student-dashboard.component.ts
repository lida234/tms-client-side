import { Component, computed, signal, inject} from "@angular/core";
import { CourseCardComponent } from "../../ui/course-card/course-card.component";
import { RouterLink } from "@angular/router";
import { Course } from "../../models/course.model";
import { rxResource } from "@angular/core/rxjs-interop";
import { CourseService } from "../../services/course.service";
import { EnrollmentStore } from "../../store/enrollment.store";
import { EnrollmentListComponent } from "../enrollment-list/enrollment-list.component";
import { Router } from '@angular/router';

@Component({
  selector: "app-student-dashboard",
  standalone: true,
  imports: [CourseCardComponent, RouterLink,EnrollmentListComponent],
  templateUrl: "./student-dashboard.component.html",
  styleUrl: "./student-dashboard.component.scss",
})
export class StudentDashboardComponent {
  enrollmentStore = inject(EnrollmentStore);
  private api = inject(CourseService);
  studentName = signal("Liya Kebede");
  earnedCredits = signal(45);

  graduationStatus = computed(() =>
    this.earnedCredits() >= 120
      ? "Eligible for Graduation"
      : "In Progress"
  );

  registerForClass() {
    this.earnedCredits.update((c) => c + 3);
  }

  selectedCourse = signal<Course | null>(null);

  
  handleEnroll(course: Course) {
  this.selectedCourse.set(course);

  this.enrollmentStore.addEnrollment({
    id: crypto.randomUUID(),
    studentId: 1,
    studentName: this.studentName(),
    courseId: course.id,
    courseName: course.title,
    status: "Pending",
    enrolledAt: new Date().toISOString()
  });
  

  console.log("Enrollment requested for:", course.title);
}

  coursesResource = rxResource({
  stream: () => this.api.getAll(),
  });
}