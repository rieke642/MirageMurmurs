import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InfoPage } from './info.page';
import { InfoRoutingModule } from './info-routing.module';
import {TranslatePipe} from "@ngx-translate/core";

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    InfoRoutingModule,
    TranslatePipe
  ],
  declarations: [InfoPage]
})
export class InfoModule {}
