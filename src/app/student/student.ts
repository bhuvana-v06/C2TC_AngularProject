import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class StudentComponent {
  student = {
    name: '',
    course: '',
    age: 0,
    fees: 0,
    joiningDate: '',
    isActive: false
  };

  toggleActive() {
    console.log("Button clicked");
    this.student = {
      name: 'Bhuvaneswari',
      course: 'Java Full Stack',
      age: 20,
      fees: 33000,
      joiningDate: '2025-03-06',
      isActive: true
    };
  }

  //Two-way binding
  userInput: string = '';

}
