import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ContractInfoComponent } from "./contract-info/contract-info.component";
import { AuthGuard } from "../../core/gouards/auth.guard";

const routes: Routes = [
    // { path: '', component: MainDashboardComponent,canActivate: [AuthGuard] },
    { path: '', component: ContractInfoComponent,canActivate: [AuthGuard]},
 
  ];
  
  @NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
  })
  export class DocumentationRoutingModule  { }