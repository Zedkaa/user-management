import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'roleTranslate',
})
export class RoleTranslatePipe implements PipeTransform {
  transform(role: 'ADMIN' | 'USER' | 'GUEST'): string {
    switch (role) {
      case 'ADMIN':
        return 'مدیر';
      case 'USER':
        return 'کاربر';
      case 'GUEST':
        return 'مهمان';
      default:
        return role;
    }
  }
}
