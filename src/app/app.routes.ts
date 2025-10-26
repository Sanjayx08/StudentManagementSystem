import { Routes } from '@angular/router';
import { LoginpageComponent } from './Pages/loginpage/loginpage.component';
import { StudentCreateComponent } from './student-create/student-create.component';
import { StudentIndexComponent } from './student-index/student-index.component';
import { StudentEditComponent } from './student-edit/student-edit.component';
import { StudentDetailsComponent } from './student-details/student-details.component';

export const routes: Routes = [
  { path: '', redirectTo: 'students', pathMatch: 'full' },
  { path: 'students', component: StudentIndexComponent },
  { path: 'students/create', component: StudentCreateComponent },
  { path: 'students/edit/:id', component: StudentEditComponent },
  { path: 'students/details/:id', component: StudentDetailsComponent }
];
