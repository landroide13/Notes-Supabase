import { computed, inject, Injectable, signal } from '@angular/core';
import { SupabaseService } from '../../shared/data-access/supabase-service';
import { AuthService } from '../../auth/data-access/auth-service';

export interface Note{
  Id: string,
  title: string,
  description: string | null,
  user_id: string
}

interface noteState{
  notes: Note[],
  loading: boolean,
  error: boolean
}

@Injectable({
  providedIn: 'root',
})
export class NoteService {

  private _supaBase = inject(SupabaseService).supaClient;
  private _authService = inject(AuthService);

  private _state = signal<noteState>({
    notes: [],
    loading: false,
    error: false
  })

  //Selectors
  notes = computed(() => this._state().notes);
  loading = computed(() => this._state().loading);
  error = computed(() => this._state().error);

  async getNotes(){
    try {
      this._state.update((state) => ({
        ...state,
        loading: true,
      }));
      const {
        data: { session },
      } = await this._authService.session();
      const { data } = await this._supaBase
        .from('notes')
        .select()
        .eq('user_id', session?.user.id)
        .returns<Note[]>();

      if (data) {
        this._state.update((state) => ({
          ...state,
          notes: data,
        }));
      }
    } catch (error) {
      this._state.update((state) => ({
        ...state,
        error: true,
      }));
    } finally {
      this._state.update((state) => ({
        ...state,
        loading: false,
      }));
    }
  }

  async insertNote(note: { title: string; description: null | string }) {
    try {
      const {
        data: { session },
      } = await this._authService.session();
        await this._supaBase.from('notes').insert({
          user_id: session?.user.id,
          title: note.title,
          description: note.description,
        });
        this.getNotes();
    } catch (error) {
      this._state.update((state) => ({
        ...state,
        error: true,
      }));
    }
  }

  async updateNote(note: {
    title: string;
    description: null | string;
    id: string;
  }) {
    try {
      await this._supaBase
        .from('notes')
        .update({
          ...note,
        })
        .eq('id', note.id);
      this.getNotes();
    } catch (error) {
      this._state.update((state) => ({
        ...state,
        error: true,
      }));
    }
  }

  async deleteNote(id: string) {
    try {
      await this._supaBase.from('notes').delete().eq('id', id);
      this.getNotes();
    } catch (error) {
      this._state.update((state) => ({
        ...state,
        error: true,
      }));
    }
  }
}
