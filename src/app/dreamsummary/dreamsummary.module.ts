import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DreamsummaryRoutingModule } from './dreamsummary-routing.module';

import { DreamsummaryPage } from './dreamsummary.page';
import {TranslatePipe} from "@ngx-translate/core";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        DreamsummaryRoutingModule,
        TranslatePipe
    ],
  declarations: [DreamsummaryPage]
})
export class DreamsummaryModule {}
