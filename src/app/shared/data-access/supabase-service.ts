import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class SupabaseService {

  public supaClient: SupabaseClient;

  constructor(){
    this.supaClient = createClient(environment.SUPA_URL, environment.SUPA_KEY);
  }
  
}
