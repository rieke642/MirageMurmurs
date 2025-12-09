import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import {AlertController} from "@ionic/angular";
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {
  isLoginMode = true;

  constructor(private authService: AuthService,
              private router: Router,
              private translate: TranslateService,
              private alertController: AlertController) {}

  ngOnInit() {
    this.authService.user$.subscribe(user => {
      if (user) {
        this.router.navigate(['/home']);
      }
    });
  }

  async login() {
    const email = (document.getElementById('email') as HTMLTextAreaElement).value.trim();
    const password = (document.getElementById('password') as HTMLTextAreaElement).value.trim();

    if (password.length === 0 || email.length === 0) {
      this.translate.get('ENTER_EMAIL_PASSWORD').subscribe((translatedMessage: string) => {
        this.showCustomAlert(translatedMessage);
      });
      return;
    } else {
      try {
        await this.authService.logInWithEmail(email, password);
        await this.router.navigate(['/home']);
      } catch (error) {
        console.error('Login fehlgeschlagen:', error);
        this.translate.get('LOGIN_FAILURE').subscribe((translatedMessage: string) => {
          this.showCustomAlert(translatedMessage);
        });
        return;
      }
    }
  }

  async register() {
    const email = (document.getElementById('email') as HTMLTextAreaElement).value.trim();
    const password = (document.getElementById('password') as HTMLTextAreaElement).value.trim();

    if (password.length === 0 || email.length === 0) {
      this.translate.get('ENTER_EMAIL_PASSWORD').subscribe((translatedMessage: string) => {
        this.showCustomAlert(translatedMessage);
      });
      return;
    } else {
      try {
        await this.authService.signUpWithEmail(email, password);
        await this.router.navigate(['/home']);
      } catch (error) {
        this.translate.get('REGISTER_FAILURE').subscribe((translatedMessage: string) => {
          this.showCustomAlert(translatedMessage);
        });
        return;
      }
    }
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
  }

  async showCustomAlert(message: string) {
    const alert = await this.alertController.create({
      message: message,
      buttons: ['OK'],
      cssClass: 'custom-alert'
    });
    await alert.present();
  }
}
