import { Component,Input} from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cards',
  imports: [RouterLink],
  templateUrl: './cards.html',
  styleUrl: './cards.css'
})
export class Cards {
  @Input() Cards:any={
    title:'',
    description:'',
    image:'',
    price:0,
   id:''
  };

}