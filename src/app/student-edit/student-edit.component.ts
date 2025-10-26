import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { StudentService, Student } from '../student.service';
import { identity } from 'rxjs';

@Component({
  selector: 'app-student-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './student-edit.component.html',
  styleUrls: ['./student-edit.component.css']
})
export class StudentEditComponent implements OnInit {
  studentForm!: FormGroup;
  genders = ['Male', 'Female', 'Other'];
  courses = [
    '1st Standard', '2nd Standard', '3rd Standard', '4th Standard', '5th Standard',
    '6th Standard', '7th Standard', '8th Standard', '9th Standard', '10th Standard',
    '11th Standard', '12th Standard'
  ];

  studentId!: number;
  isLoading = false;
  message = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService
  ) {
    this.studentForm = this.fb.group({
      id:[''],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      dateOfBirth: ['', Validators.required],
      gender: ['', Validators.required],
      course: ['', Validators.required],
      percentage: ['', [Validators.required, Validators.min(0), Validators.max(100)]],
      admissionDate: ['', Validators.required],
      address: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Get the student ID from the route
    this.studentId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.studentId) {
      this.isLoading = true;
      this.studentService.getStudent(this.studentId).subscribe({
        next: (data: Student) => {
          // Patch the form with backend data
          this.studentForm.patchValue({
            id: this.studentId,
            name: data.name,
            email: data.email,
            phone: data.phone,
            dateOfBirth: data.dateOfBirth,
            gender: data.gender,
            course: data.course,
            percentage: data.percentage,
            admissionDate: data.admissionDate,
            address: data.address
          });
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Failed to fetch student', err);
          alert('❌ Failed to load student data.');
          this.router.navigate(['/students']);
        }
      });
    } else {
      alert('Invalid student ID.');
      this.router.navigate(['/students']);
    }
  }

  onSubmit(): void {
    if (this.studentForm.valid) {
      const updatedStudent: Student = this.studentForm.value;
      console.log(updatedStudent)
      console.log(this.studentId)
      this.studentService.updateStudent(this.studentId, updatedStudent).subscribe({
        next: () => {
          alert('🎉 Student Updated Successfully!');
          this.router.navigate(['/students']);
        },
        error: (err) => {
          console.error('Update failed', err);
          alert('❌ Failed to update student.');
        }
      });
    } else {
      this.studentForm.markAllAsTouched();
    }
  }
}
