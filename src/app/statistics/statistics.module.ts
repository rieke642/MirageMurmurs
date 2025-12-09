import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StatisticsPage } from './statistics.page';

import { StatisticsRoutingModule } from './statistics-routing.module';
import {TranslatePipe} from "@ngx-translate/core";

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    StatisticsRoutingModule,
    TranslatePipe
  ],
  declarations: [StatisticsPage]
})
export class StatisticsModule {}
