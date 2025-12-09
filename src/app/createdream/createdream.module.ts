import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CreatedreamRoutingModule } from './createdream-routing.module';
import { CreatedreamPage } from './createdream.page';
import { Router } from '@angular/router';
import {TranslatePipe} from "@ngx-translate/core";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInputModule} from "@angular/material/input";
import {MatDatepickerModule} from "@angular/material/datepicker";
import {MatNativeDateModule} from "@angular/material/core";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        CreatedreamRoutingModule,
        MatFormFieldModule,
        MatInputModule,
        MatDatepickerModule,
        MatNativeDateModule,
        TranslatePipe
    ],
  declarations: [CreatedreamPage]
})
export class CreatedreamModule {
}
