import { Component, inject } from '@angular/core';
import { AuthService } from '../../../auth/data-access/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-note-list',
  imports: [],
  templateUrl: './note-list.html',
  styles: ``,
})
export default class NoteList {

  private _authSer = inject(AuthService);
  private _router = inject(Router);


  async singout(){
    await this._authSer.signOut();
    this._router.navigateByUrl('/auth/log-in');
  }

}
