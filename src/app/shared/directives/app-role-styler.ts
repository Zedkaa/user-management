import { Directive, ElementRef, HostBinding, Input, input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appRoleStyler]',
})
export class AppRoleStyler implements OnChanges {
  @Input('appRoleStyler') roleStyler!: 'ADMIN' | 'USER' | 'GUEST';

  @HostBinding('class') elementClass = '';

   constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges() {
    this.setStyle(this.roleStyler)
  }

  setStyle(role: 'ADMIN' | 'USER' | 'GUEST') {
    let roleClass = '';
    let emoji = '';

    switch (role) {
      case 'ADMIN':
        roleClass = ' bg-green-400/20 border border-green-200/10';
        emoji = '👑'
        break;
      case 'USER':
        roleClass = ' bg-blue-500/20 border border-blue-300/10';
        emoji = '🧑'
        break;
      case 'GUEST':
        roleClass = ' bg-red-500/20 border border-red-400/10';
        emoji = '🖐️'
        break;
    }
    this.elementClass = `${roleClass}`;
    this.renderer.setProperty(this.el.nativeElement, 'innerText', `${emoji}`);
  }
}
