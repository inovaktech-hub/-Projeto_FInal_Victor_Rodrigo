import { Component, signal } from '@angular/core';
import { LucideAngularModule, Bell } from 'lucide-angular';
import { NotificationsService } from '../../../../core/services/notifications.service';

/** Sino do topo: badge de não lidas + dropdown com as notificações. */
@Component({
  selector: 'app-notifications-bell',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './notifications-bell.component.html',
  styleUrl: './notifications-bell.component.scss'
})
export class NotificationsBellComponent {
  readonly bellIcon = Bell;
  readonly open = signal(false);

  readonly notifications = this.service.notifications;
  readonly unread = this.service.unreadCount;

  constructor(private readonly service: NotificationsService) {}

  toggle(): void {
    this.open.update((v) => !v);
    if (this.open()) {
      // Abrir o painel marca tudo como lido
      this.service.markAllRead();
    }
  }

  close(): void {
    this.open.set(false);
  }
}
