import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CreatepersonalityPage } from './createpersonality.page';

const routes: Routes = [
  {
    path: '',
    component: CreatepersonalityPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CreatepersonalityRoutingModule {}
