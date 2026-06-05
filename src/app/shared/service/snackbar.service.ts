import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(private snackbar:MatSnackBar) { }
  opensnackbar(msg:string){
    this.snackbar.open(msg,'Closed',{
      horizontalPosition:'left',
      verticalPosition:'top',
      duration:4000
    })
  }
}
