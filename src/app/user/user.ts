import { Component } from '@angular/core';
import { RegistrationComponent} from './registration/registration';
@Component({
  selector: 'app-user',
  imports: [RegistrationComponent],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {}
