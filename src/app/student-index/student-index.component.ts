import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StudentService, Student } from '../student.service';

@Component({
  selector: 'app-student-index',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './student-index.component.html',
  styleUrls: ['./student-index.component.css']
})
export class StudentIndexComponent implements OnInit {
  students: Student[] = [];
  isLoading = false;
  message = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.getStudents();
  }

  getStudents(): void {
    this.isLoading = true;
    this.studentService.getStudents().subscribe({
      next: (data: Student[]) => {
        this.students = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching students', err);
        this.message = '❌ Failed to load students';
        this.isLoading = false;
      }
    });
  }

  deleteStudent(id: number | undefined): void {
    if (!id) return;

    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id).subscribe({
        next: () => {
          this.students = this.students.filter(s => s.id !== id);
          this.message = '🎉 Student deleted successfully!';
        },
        error: (err) => {
          console.error('Delete failed', err);
          this.message = '❌ Failed to delete student';
        }
      });
    }
  }

  // Optional: format date to dd/MM/yyyy
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }
}
