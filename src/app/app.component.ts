import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AuthService } from "./services/auth.service";
import {getAuth, User} from "firebase/auth";
import { TranslateService } from '@ngx-translate/core';
import { Storage } from '@ionic/storage-angular';

@Component({
    selector: 'app-root',
    templateUrl: 'app.component.html',
    styleUrls: ['app.component.scss'],
    encapsulation: ViewEncapsulation.None,
    standalone: false
})
export class AppComponent implements OnInit {
  loggedIn = false;

  constructor(
    private authService: AuthService,
    private translate: TranslateService,
    private storage: Storage
  ) {
  }

  ngOnInit() {
    this.storage.create().then(() => {
      this.storage.get('language').then((storedLanguage) => {
        if (storedLanguage) {
          this.translate.use(storedLanguage);
        } else {
          this.translate.setDefaultLang('en');
        }
      });
    });

    this.authService.initialized$.subscribe(initialized => {
      if (initialized) {
        this.authService.user$.subscribe((user: User | null) => {
          if (user) {
            this.loggedIn = true;
            console.log('Benutzer ist eingeloggt:', user);
          } else {
            this.loggedIn = false;
            console.log('Kein Benutzer eingeloggt');
          }
        });
      }
    });
  }

}
