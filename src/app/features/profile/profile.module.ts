import { NgModule } from "@angular/core";
import { profileComponent } from "./profile/profile.component";
import { CommonModule } from "@angular/common";
import { RouterModule, Routes } from "@angular/router";
import { MaterialModule } from "src/app/material/material/material.module";

const routes: Routes = [
  { path: '', component: profileComponent }
];

@NgModule({
  declarations: [profileComponent],
  imports: [
    CommonModule,
    RouterModule,
    RouterModule.forChild(routes),
    MaterialModule
  ]
})
export class ProfileModule {}