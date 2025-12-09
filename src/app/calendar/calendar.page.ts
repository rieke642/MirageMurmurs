import { Component, OnInit } from '@angular/core';
import { Calendar } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { ModalController } from '@ionic/angular';
import { DreamDetailsComponent } from '../dream-details/dream-details.component';
import { Dream } from "../models/dream-data";
import { AuthService } from '../services/auth.service';
import { DreamStorageService } from '../services/dream-storage.service';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-calendar',
  templateUrl: 'calendar.page.html',
  styleUrls: ['calendar.page.scss'],
  standalone: false
})
export class CalendarPage implements OnInit {
  selectedDream: Dream | undefined;

  constructor(
    private modalController: ModalController,
    private authService: AuthService,
    private dreamStorageService: DreamStorageService
  ) {}

  ngOnInit(): void {
    localStorage.removeItem('dreamId');
    const calendarEl = document.getElementById('calendar') as HTMLElement;

    if (calendarEl) {
      const calendar = new Calendar(calendarEl, {
        plugins: [dayGridPlugin, interactionPlugin],
        initialView: 'dayGridMonth',
        firstDay: 1,
        events: [],
        dateClick: (info) => {
          const clickedDate = info.dateStr;
          const event = calendar.getEvents().find((e) => e.startStr === clickedDate);
          if (event) {
            this.selectedDream = this.createDreamFromEvent(event);
            this.openModal(this.selectedDream);
          }
        },
      });
      calendar.render();

      this.fetchDreamsFromFirestore(calendar);
    }
  }

  fetchDreamsFromFirestore(calendar: Calendar) {
    this.authService.user$.pipe(
      switchMap(user => {
        if (user) {
          return this.dreamStorageService.fetchDreamsForUser(user.uid);
        } else {
          return [];
        }
      })
    ).subscribe((querySnapshot) => {
      const dreams = querySnapshot.docs.map(doc => doc.data() as Dream);

      const events = dreams.map((dream) => {
        const formattedDate = this.formatDate(dream.date);
        return {
          dreamId: dream.dreamId,
          title: dream.title,
          start: formattedDate,
          extendedProps: {
            description: dream.description,
            scales: dream.scales,
            interpretation: dream.interpretation,
            dreamImage: dream.dreamImage,
            createdAt: dream.createdAt,
            year: dream.year,
            month: dream.month,
            userId: dream.userId,
          },
        };
      });
      events.forEach((event) => {
        calendar.addEvent(event);
      });
    });
  }

  formatDate(date: string): string {
    const [month, day, year] = date.split('/');
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }

  createDreamFromEvent(event: any): Dream {
    return {
      dreamId: event.extendedProps['dreamId'],
      title: event.title,
      date: event.startStr,
      description: event.extendedProps['description'],
      scales: event.extendedProps['scales'],
      interpretation: event.extendedProps['interpretation'],
      dreamImage: event.extendedProps['dreamImage'],
      createdAt: event.extendedProps['createdAt'],
      year: event.extendedProps['year'],
      month: event.extendedProps['month'],
      userId: event.extendedProps['userId']
    };
  }

  async openModal(dream: Dream) {
    localStorage.removeItem('dreamId');
    if (dream) {
      const modal = await this.modalController.create({
        component: DreamDetailsComponent,
        componentProps: { dreamId: dream.dreamId },
      });
      return await modal.present();
    }
  }
}
