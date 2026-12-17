/*
* File: employee-component.ts
* Author: Erős István
* Copyright: 2026, Erős István
* Group: Szoft II-E
* Date: 2026-12-10
* Github: https://github.com/erosistvan/
* Licenc: MIT
*/

import { Component, inject, signal } from '@angular/core';
import { EmployeeService } from '../shared/employee-service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-employee-component',
  styleUrl: './employee-component.css',
  templateUrl: './employee-component.html',
})
export class EmployeeComponent {
  employeeService = inject(EmployeeService)
  builder = inject(FormBuilder)

  employeeList = signal<any[]>([])
  isModalVisible = false

  employeeForm = this.builder.group({
    name: [''],
    city: [''],
    salary: [''],
    positionId: ['']
  })

  ngOnInit() {
    this.getEmployees()
  }
  getEmployees() {
    this.employeeService.findAll().subscribe({
      next: (res:any) => {
        console.log(res.data)
        this.employeeList.set(res.data)
      },
      error: () => {}
    })
  }

  save() {
    this.createEmployee()
  }
  createEmployee() {
    console.log('működik...')
    console.log(this.employeeForm.value)
    this.employeeService.create(this.employeeForm.value).subscribe({
      next: (res: any) => {
        console.log(res)
        if (res.success) {
          Swal.fire({
            title: 'A dolgozó felvétele sikerült',
            icon: 'success'
          })
        } else {
          Swal.fire({
            title: 'A dolgozó felvétele sikertelen',
            icon: 'error'
          })
        }
        this.hiddeModal()
        this.employeeForm.reset()
        this.getEmployees()
      },
      error: (err) => {
        console.error(err)
        Swal.fire({
          title: 'A dolgozó felvétele sikertelen',
          icon: 'error'
        })

      },
    })
  }

  showModal() {
    this.isModalVisible = true
  }
  hiddeModal() {
    this.isModalVisible = false
  }
   editEmployee(employee: any) {
        console.log('Employee updated:', employee);
    }
    updateEmployee(employee: any) {
        return this.employeeService.update(employee)
    }
    deleteEmployee(id: number) {
      Swal.fire({
        title: 'Biztosan törlöd a dolgozót?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Igen, törlés',
        cancelButtonText: 'Mégse',
      }).then((result) => {
        if (result.isConfirmed) {
          this.employeeService.delete(id).subscribe({
            next: (res: any) => {
              if (res.success) {
                Swal.fire({
                  title: 'A dolgozó törlése sikerült',
                  icon: 'success',
                })
                this.getEmployees()
              } else {
                Swal.fire({
                  title: 'A dolgozó törlése sikertelen',
                  icon: 'error',
                })
              }
            },
            error: (err) => {
              console.error(err)
              Swal.fire({
                title: 'A dolgozó törlése sikertelen',
                icon: 'error',
              })
            },
          })
        }
      })
    }
}
