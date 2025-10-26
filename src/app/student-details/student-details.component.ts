import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { StudentService, Student } from '../student.service';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './student-details.component.html',
  styleUrls: ['./student-details.component.css']
})
export class StudentDetailsComponent implements OnInit {
  studentId!: number;
  studentData: Student | null = null;
  isLoading = false;
  message = '';

  constructor(
    private route: ActivatedRoute,
    private studentService: StudentService
  ) {}

  ngOnInit(): void {
    this.studentId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.studentId) {
      this.isLoading = true;
      this.studentService.getStudent(this.studentId).subscribe({
        next: (data: Student) => {
          this.studentData = data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Failed to fetch student', err);
          this.message = '❌ Failed to load student data.';
          this.isLoading = false;
        }
      });
    } else {
      this.message = 'Invalid student ID.';
    }
  }

  // Optional: format date to dd/MM/yyyy
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // months are 0-indexed
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }
}
