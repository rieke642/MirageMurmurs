import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PersonalitiesRoutingModule } from './personalities-routing.module';

import { PersonalitiesPage } from './personalities.page';
import {TranslatePipe} from "@ngx-translate/core";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        PersonalitiesRoutingModule,
        TranslatePipe
    ],
  declarations: [PersonalitiesPage]
})
export class PersonalitiesModule {}
