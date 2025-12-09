import { Injectable } from '@angular/core';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  Auth,
  User as FirebaseUser,
  onAuthStateChanged, User
} from 'firebase/auth';
import { BehaviorSubject, Observable } from 'rxjs';
import {createUserWithEmailAndPassword} from "@angular/fire/auth";

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private auth: Auth;
  user$: Observable<FirebaseUser | null>;
  private initializedSubject = new BehaviorSubject<boolean>(false);
  public initialized$ = this.initializedSubject.asObservable();

  constructor() {
    this.auth = getAuth();

    this.user$ = new Observable(observer => {
      onAuthStateChanged(this.auth, (user) => {
        if (user) {
          observer.next(user);
        } else {
          observer.next(null);
        }
      });
    });

    this.auth.onAuthStateChanged(() => {
      this.initializedSubject.next(true);
    });
  }

  async logInWithEmail(email: string, password: string) {
    try {
      const userCredential = await signInWithEmailAndPassword(this.auth, email, password);
      console.log('Benutzer eingeloggt:', userCredential.user);
    } catch (error) {
      console.error('Login mit E-Mail und Passwort fehlgeschlagen:', error);
    }
  }

  signOut() {
    localStorage.removeItem('user');
    return signOut(this.auth);
  }

  async signUpWithEmail(email: string, password: string) {
    try {
      const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
      console.log('Benutzer registriert:', userCredential.user);
    } catch (error) {
      console.error('Registrierung fehlgeschlagen:', error);
    }
  }


}
