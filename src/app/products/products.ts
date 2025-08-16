import { Component } from '@angular/core';
import { Api } from '../api';
import { Cards } from "../cards/cards";
@Component({
  selector: 'app-products',
  imports: [Cards],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
products: any;
  constructor(private api:Api){}
  items:any[]=[];
  ngOnInit()
  {
    this.api.getProducts().then(res => this.items =res);
  }

}