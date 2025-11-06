import { inject, Injectable, signal } from '@angular/core';
import { SupabaseService } from '../../shared/data-access/supabase-service';

interface Note{
  Id: string,
  title: string,
  description: string | null,
  user_id: string
}

interface noteState{
  note: Note[],
  loading: boolean,
  error: boolean
}

@Injectable({
  providedIn: 'root',
})
export class NoteService {

  private _supaBase = inject(SupabaseService).supaClient;

  private _state = signal<noteState>({
    note: [],
    loading: false,
    error: false
  })


  getNotes(){

  }
}
