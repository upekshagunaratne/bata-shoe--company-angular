import { Component } from '@angular/core';
import { HeaderNav } from '../home-page/header-nav/header-nav.js';
import { RouterOutlet } from '@angular/router';
import { Footer } from "../home-page/footer/footer.js";
import { HeroSection } from '../home-page/hero-section/hero-section.js';
import { LoginComponent } from '../home-page/user-login/user-login.js';
import { MatGridListModule } from '@angular/material/grid-list';
import { SearchBar } from "../home-page/search-bar/search-bar.js";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderNav, Footer, HeroSection, LoginComponent, MatGridListModule, SearchBar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'Bata-UI';
}
