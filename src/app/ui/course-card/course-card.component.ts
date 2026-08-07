import { Component, input, output, inject } from "@angular/core";
import { Course } from "../../models/course.model";
import { RouterLink } from "@angular/router";
import { EnrollmentStore } from "../../store/enrollment.store";
@Component({
selector: "tms-course-card",
standalone: true,
imports:[RouterLink],
templateUrl: "./course-card.component.html",
styleUrl: "./course-card.component.scss",
})
export class CourseCardComponent {
    enrollmentStore = inject(EnrollmentStore);
course = input.required<Course>();
enrollClicked = output<Course>();
}

