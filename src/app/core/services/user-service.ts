import { Injectable } from '@angular/core';
import { UserModel } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  user:UserModel[] = [
    {
      id: 1,
      fullName: 'علی رضایی',
      role: 'ADMIN',
    },
    {
      id: 2,
      fullName: 'مریم احمدی',
      role: 'USER',
    },
    {
      id: 3,
      fullName: 'حسین محمدی',
      role: 'GUEST',
    },
    {
      id: 4,
      fullName: 'سارا کریمی',
      role: 'USER',
    },
    {
      id: 5,
      fullName: 'رضا جعفری',
      role: 'ADMIN',
    },
  ]

  getUser () {
    return [...this.user]
  }
}
