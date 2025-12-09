import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DreamsummaryPage } from './dreamsummary.page';

const routes: Routes = [
  {
    path: '',
    component: DreamsummaryPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DreamsummaryRoutingModule {}
