import { Component, HostListener, inject, OnInit } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';


@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive,
    MatButtonModule, MatIconModule, MatSidenavModule, MatToolbarModule
  ],
  selector: 'app-main-layout',
  styleUrl: './main-layout.scss',
  templateUrl: './main-layout.html',
})
export class MainLayout {


  //inicio ts basico
  protected isMobile = window.innerWidth < 992;
  protected isSidebarOpen = !this.isMobile;


  ngOnInit(): void {
    this.updateLayout();
  }

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar(): void {
    this.isSidebarOpen = false;
  }

  onMenuSelected(): void {
    if (this.isMobile) {
      this.closeSidebar();
    }
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    this.updateLayout();
  }

  private updateLayout(): void {
    const wasMobile = this.isMobile;
    this.isMobile = window.innerWidth < 992;

    if (wasMobile !== this.isMobile) {
      this.isSidebarOpen = !this.isMobile;
    }
  }

  //fin ts basico
}
