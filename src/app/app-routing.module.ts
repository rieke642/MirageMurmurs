import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then(m => m.HomeModule) },
  {
    path: 'calendar',
    loadChildren: () => import('./calendar/calendar.module').then(m => m.CalendarModule)
  },
  {
    path: 'createdream',
    loadChildren: () => import('./createdream/createdream.module').then(m => m.CreatedreamModule)
  },
  {
    path: 'createpersonality',
    loadChildren: () => import('./createpersonality/createpersonality.module').then(m => m.CreatepersonalityModule)
  },
  {
    path: 'dreamsummary',
    loadChildren: () => import('./dreamsummary/dreamsummary.module').then(m => m.DreamsummaryModule)
  },
  {
    path: 'personalities',
    loadChildren: () => import('./personalities/personalities.module').then(m => m.PersonalitiesModule)
  },
  {
    path: 'statistics',
    loadChildren: () => import('./statistics/statistics.module').then(m => m.StatisticsModule)
  },
  {
    path: 'info',
    loadChildren: () => import('./info/info.module').then(m => m.InfoModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
