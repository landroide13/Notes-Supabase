import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../data-access/auth-service';
import { Router, RouterLink } from '@angular/router';

interface SignUpForm {
  email: FormControl<null | string>,
  password: FormControl<null | string>,
}

@Component({
  selector: 'app-auth-log-in',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: 'auth-log-in.component.html',
  styleUrl: './auth-log-in.css',
})
export default class AuthLogIn {

  private _formBuilder = inject(FormBuilder);

  private _authServ = inject(AuthService);

  private _router = inject(Router);

  form = this._formBuilder.group<SignUpForm>({
    email: new FormControl('', { validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { validators: [Validators.required] }),
  })

  async submit(){
    if(this.form.invalid) return

    try {
      const { data, error } = await this._authServ.signIn({
        email: this.form.value.email ?? '',
        password: this.form.value.password ?? ''
      })
      console.log(data);

      if(error) throw error;

      this._router.navigateByUrl('/');
      
    } catch (error) {
      if(error instanceof Error){
        console.log(error)
      }
    }
  }
  

}
