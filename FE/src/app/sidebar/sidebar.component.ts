import { Component } from '@angular/core';
import { NavContentsComponent } from './components/nav-contents/nav-contents.component';
import { NavFooterComponent } from './components/nav-footer/nav-footer.component';
import { NavHeaderComponent } from './components/nav-header/nav-header.component';

@Component({
  selector: 'app-sidebar',
  imports: [NavContentsComponent, NavHeaderComponent, NavFooterComponent],
  standalone: true,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {

}
