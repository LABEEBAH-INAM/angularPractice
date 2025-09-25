import { CommonModule, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule,CommonModule,NgIf],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css'
})
export class ReactiveForm {

  name=new FormControl("labeebah");
  password=new FormControl("123pooip");

  displayValue(){
    console.log(this.name.value, this.password.value);
   

   
  }
  setValue(){
    this.name.setValue("Maaz");
    this.password.setValue("po986hhjhj12");
    }


    // Form grouping
    profileForm = new FormGroup({
      name: new FormControl('labeebah',[Validators.required,Validators.maxLength(15)]),
      password: new FormControl('ss',[Validators.required,Validators.minLength(6)]),
      email:new FormControl('labeebah@gmail.com',[Validators.required, Validators.email]),
    })

    onSubmit(){
      console.log(this.profileForm.value); 
       
    }
    setValue2(){
      this.profileForm.setValue({
        name:"Hadi",
        password:"hadi123456",
        email:"hadi@gmail.com"
      })
      
    }
    get nameControl(){
        return this.profileForm.get('name');

      }
      get emailControl(){
        return this.profileForm.get('email');
      }

      get passwordControl(){
        return this.profileForm.get('password');
        
      }
    }

