import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { TripListing } from "./trip-listing/trip-listing";
import { AddTrip } from "./add-trip/add-trip";
import { EditTrip } from "./edit-trip/edit-trip";


export const routes: Routes = [
  { path: "add-trip", component: AddTrip },
  { path: "edit-trip", component: EditTrip },
  { path: "", component: TripListing, pathMatch: "full" },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}