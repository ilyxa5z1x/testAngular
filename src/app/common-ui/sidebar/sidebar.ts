import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { SidebarMenu } from '../../data/interfaces/sidebar.interface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class Sidebar {
  private router = inject(Router);
  
  readonly menuItems: SidebarMenu[] = [
    { label: 'Моя страница', icon: 'home', link: '' },
    { label: 'Чаты', icon: 'chats', link: 'chats' },
    { label: 'Поиск', icon: 'search', link: 'search' },
  ];
  goToLogin() {
    this.router.navigate(['/login']);
  }
}
