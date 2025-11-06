import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../data-access/auth-service';

interface SignUpForm {
  email: FormControl<null | string>,
  password: FormControl<null | string>,
}

@Component({
  selector: 'app-auth-sign-up',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './auth-sign-up.component.html',
  styleUrl: './auth-sign-up.css',
})
export default class AuthSignUp {

  private _formBuilder = inject(FormBuilder);

  private _authServ = inject(AuthService);

  form = this._formBuilder.group<SignUpForm>({
    email: new FormControl('', { validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { validators: [Validators.required] }),
  })

  async submit(){
    if(this.form.invalid) return

    try {
      const authRes = await this._authServ.signUp({
        email: this.form.value.email ?? '',
        password: this.form.value.password ?? ''
      })
      console.log(authRes);

      if(authRes.error) throw authRes.error;

      alert('Please Check your email.')
      
    } catch (error) {
      console.log(error)
    }
  }

}
