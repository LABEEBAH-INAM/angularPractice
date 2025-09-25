import {  CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';
// recipe.model.ts
export interface Recipe {
  id: number;
  title: string;
  shortDescription: string;
}
@Component({
  selector: 'app-all-recepies',
  imports: [NgFor,CommonModule],
  standalone: true,
  templateUrl: './all-recepies.html',
  styleUrl: './all-recepies.css'
})


export class AllRecepies {
recepies: Recipe[] = [
  { 
    id: 1,
    title: "Chicken Biryani",
    shortDescription: "Aromatic basmati rice cooked with marinated chicken, saffron, and a blend of Indian spices."
  },
  { 
    id: 2,
    title: "Daal Chana",
    shortDescription: "A comforting lentil curry made with split chickpeas, onions, tomatoes, and mild spices."
  },
  { 
    id: 3,
    title: "BBQ Platter",
    shortDescription: "Grilled chicken, beef kebabs, and lamb chops marinated in smoky BBQ spices."
  },
  { 
    id: 4,
    title: "Chicken Tikka",
    shortDescription: "Tender chicken pieces marinated in yogurt and spices, cooked in a clay oven."
  },
  { 
    id: 5,
    title: "Zinger Burger",
    shortDescription: "A crispy fried chicken fillet served in a bun with lettuce, mayo, and cheese."
  },
  { 
    id: 6,
    title: "Vegetable Chowmein",
    shortDescription: "Stir-fried noodles tossed with fresh vegetables, soy sauce, and a hint of garlic."
  },
  { 
    id: 7,
    title: "Beef Nihari",
    shortDescription: "A rich, slow-cooked beef stew simmered overnight with aromatic spices."
  },
  { 
    id: 8,
    title: "Palak Paneer",
    shortDescription: "Creamy spinach curry cooked with cubes of Indian cottage cheese and spices."
  },
  { 
    id: 9,
    title: "Fish Curry",
    shortDescription: "Delicate fish pieces simmered in a tangy tomato and coconut-based curry sauce."
  },
  { 
    id: 10,
    title: "Gulab Jamun",
    shortDescription: "Soft, spongy milk-solid dumplings soaked in cardamom-flavored sugar syrup."
  }
];

viewRecipe(id:number){
  alert('viewing recipe with ID'+id)
}

}
