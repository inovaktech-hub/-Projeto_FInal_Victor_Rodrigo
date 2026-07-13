import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideAngularModule, Home, Compass, MessageSquare, Bookmark, Settings, Sparkles, LogOut
} from 'lucide-angular';
import { BrandLogoComponent } from '../../../../shared/components/brand-logo/brand-logo.component';

/** Sidebar (desktop) e bottom nav (mobile) da área logada. */
@Component({
  selector: 'app-sidebar-nav',
  standalone: true,
  imports: [LucideAngularModule, RouterLink, RouterLinkActive, BrandLogoComponent],
  templateUrl: './sidebar-nav.component.html',
  styleUrl: './sidebar-nav.component.scss'
})
export class SidebarNavComponent {
  @Input() chefAiActive = false;
  @Input() initials = '';
  @Output() chefAiToggled = new EventEmitter<void>();
  @Output() loggedOut = new EventEmitter<void>();

  readonly sparklesIcon = Sparkles;
  readonly logOutIcon = LogOut;

  /** Cada item aponta para uma rota filha da área logada. */
  readonly navItems = [
    { route: '/app/descobrir', icon: Home, label: 'Descobrir' },
    { route: '/app/explorar', icon: Compass, label: 'Explorar' },
    { route: '/app/matches', icon: MessageSquare, label: 'Matches' },
    { route: '/app/salvos', icon: Bookmark, label: 'Salvos' },
    { route: '/app/config', icon: Settings, label: 'Config' }
  ];
}
