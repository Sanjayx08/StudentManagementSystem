import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { StudentService, Student } from '../student.service';

@Component({
  selector: 'app-student-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student-create.component.html',
  styleUrls: ['./student-create.component.css']
})
export class StudentCreateComponent {
  studentForm!: FormGroup;
  genders = ['Male', 'Female', 'Other'];
  courses = [
    '1st Standard', '2nd Standard', '3rd Standard', '4th Standard', '5th Standard',
    '6th Standard', '7th Standard', '8th Standard', '9th Standard', '10th Standard',
    '11th Standard', '12th Standard'
  ];
  isLoading = false;
  message = '';

  constructor(private fb: FormBuilder, private studentService: StudentService) {
    this.studentForm = this.fb.group({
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

  onSubmit(): void {
    if (this.studentForm.valid) {
      const formData: Student = this.studentForm.value;
      this.isLoading = true;
      this.message = '';

      // ✅ Call API to save data
      this.studentService.addStudent(formData).subscribe({
        next: (res: Student) => {
          window.alert('🎉 Student created successfully!');
          this.isLoading = false;
          this.studentForm.reset();
        },
        error: (err: any) => {
          console.error('Error:', err);
          window.alert('❌ Failed to create student. Check API connection.');
          this.isLoading = false;
        }        
      });
    } else {
      window.alert('⚠ Please fill all required fields.');
      this.studentForm.markAllAsTouched();
    }
  }
}
