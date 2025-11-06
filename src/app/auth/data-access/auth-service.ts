import { inject, Injectable } from '@angular/core';
import { SignInWithPasswordCredentials, SignUpWithPasswordCredentials } from '@supabase/supabase-js';

import { SupabaseService } from '../../shared/data-access/supabase-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private _supaBaseClient = inject(SupabaseService).supaClient;

  constructor(){
    this._supaBaseClient.auth.onAuthStateChange((session) => {
      console.log(session);
    })
  }

  session(){
    return this._supaBaseClient.auth.getSession();
  }

  signUp(credentials: SignUpWithPasswordCredentials){
    return this._supaBaseClient.auth.signUp(credentials);
  }

  signIn(credentials: SignInWithPasswordCredentials){
    return this._supaBaseClient.auth.signInWithPassword(credentials);
  }

  signOut(){
    return this._supaBaseClient.auth.signOut();
  }

  
}