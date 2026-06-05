import { Component, Inject, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-pass-count',
  templateUrl: './pass-count.component.html',
  styleUrls: ['./pass-count.component.scss']
})
export class PassCountComponent implements OnInit {

  @Input() totalpass!:number
  @Input() checkeddata!:number
  constructor() { }

  ngOnInit(): void {
  }

}
