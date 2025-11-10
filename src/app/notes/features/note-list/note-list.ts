import { AfterViewInit, Component, inject } from '@angular/core';
import { AuthService } from '../../../auth/data-access/auth-service';
import { Router } from '@angular/router';
import { NoteService, Note } from '../../data-access/note-service';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

interface NoteForm {
  title: FormControl<string | null>;
  description: FormControl<string | null>;
}

@Component({
  selector: 'app-note-list',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './note-list.html',
  styles: ``,
})
export default class NoteList implements AfterViewInit{

  private _authSer = inject(AuthService);
  private _router = inject(Router);

  notesService = inject(NoteService);
  noteSelected: Note | null = null;

  private _formBuilder = inject(FormBuilder);

  form = this._formBuilder.group<NoteForm>({
    title: this._formBuilder.control(null, Validators.required),
    description: this._formBuilder.control(null),
  });

  ngAfterViewInit(){
    this.notesService.getNotes();
  }

  async singout(){
    await this._authSer.signOut();
    this._router.navigateByUrl('/auth/log-in');
  }

  newNote() {
    if (this.form.invalid) return;

    if (this.noteSelected) {
      //editar
      this.notesService.updateNote({
        title: this.form.value.title ?? '',
        description: this.form.value.description!,
        id: this.noteSelected.Id,
      });
    } else {
      this.notesService.insertNote({
        title: this.form.value.title ?? '',
        description: this.form.value.description!,
      });
    }

    this.form.reset();
    this.noteSelected = null;
  }

  editNote(note: Note) {
    this.noteSelected = note;

    this.form.setValue({
      title: this.noteSelected.title,
      description: this.noteSelected.description,
    });
  }

  deleteNote(note: Note) {
    this.notesService.deleteNote(note.Id);
  }

}
