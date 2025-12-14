import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { UserService } from './core/services/user-service';
import { UserModel } from './core/models/user.model';
import { RoleTranslatePipe } from './shared/pipes/role-translate-pipe';
import { AppRoleStyler } from './shared/directives/app-role-styler';

@Component({
  selector: 'app-root',
  imports: [ RoleTranslatePipe , AppRoleStyler],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  userService = inject(UserService)
  protected readonly title = signal('mignet-test');
  userData = signal<UserModel[]>(this.userService.getUser()) 
  randomUser = signal(0)
  adminCount = computed(()=> 
    this.userData().filter((item)=> item.role === 'ADMIN').length
  )

   addRandomUser() {
    const roles = ['ADMIN', 'USER', 'GUEST'] as const;
    const randomRole = roles[Math.floor(Math.random() * roles.length)];
    this.randomUser.update((value) => value + 1); 

    const newUser: UserModel = {
      id: this.userData().length + 1,
      fullName: `کاربر تصادفی ${this.randomUser()}`,
      role: randomRole,
    };

    this.userData.update(users => [...users, newUser]);
  }
}
