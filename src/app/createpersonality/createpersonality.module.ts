import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CreatepersonalityRoutingModule } from './createpersonality-routing.module';

import { CreatepersonalityPage } from './createpersonality.page';
import {TranslatePipe} from "@ngx-translate/core";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        CreatepersonalityRoutingModule,
        TranslatePipe
    ],
  declarations: [CreatepersonalityPage]
})
export class CreatepersonalityModule {}
