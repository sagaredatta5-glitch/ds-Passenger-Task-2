import { Component, OnInit } from '@angular/core';
import { PassengerService } from '../../service/passenger.service';
import { Ipass } from '../../model/passs';

@Component({
  selector: 'app-pass-dashbord',
  templateUrl: './pass-dashbord.component.html',
  styleUrls: ['./pass-dashbord.component.scss']
})
export class PassDashbordComponent implements OnInit {

  passarry:Array<Ipass> =[]
  checkeddata!:number
  constructor(private _passservice:PassengerService) { }

  ngOnInit(): void {
this._passservice.fetchdata()
.subscribe(res=>{
  this.passarry=res
})
  }

  
  get getcheckeddata():number{
   return this.checkeddata=this.passarry.filter(t=>t.checkedIn).length
  }

}
