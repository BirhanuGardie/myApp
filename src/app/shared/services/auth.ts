import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  constructor(private httpClient: HttpClient) {}
  baseURL = 'http://localhost:5036/api';
  createUser(formData: any) {
    return this.httpClient.post(this.baseURL + '/signup', formData);
  }
}
