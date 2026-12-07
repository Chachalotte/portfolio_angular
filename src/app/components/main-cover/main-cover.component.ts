import { Component, OnInit } from '@angular/core';
import { FooterComponent } from '../../shared/footer/footer.component';

@Component({
  selector: 'app-main-cover',
  templateUrl: './main-cover.component.html',
  imports: [FooterComponent],
  styleUrls: ['./main-cover.component.css']
})
export class MainCoverComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
