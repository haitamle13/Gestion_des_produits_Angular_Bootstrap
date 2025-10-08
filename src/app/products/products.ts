import { Component, OnInit } from '@angular/core';

// ✅ Interface pour typer les produits
interface Product {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-products',
  standalone: false, // ← ou true si tu utilises Angular standalone
  templateUrl: './products.html',
  styleUrls: ['./products.css'] // ✅ corriger ici : "styleUrls" (avec "s")
})
export class Products implements OnInit { // ✅ bonne convention de nom

  public products: Product[] = [];
  private allProducts: Product[] = [];
  public Keyword: string = "";

  constructor() {}

  ngOnInit(): void {
    this.allProducts = [
      { id: 1, name: "computer", price: 560 },
      { id: 2, name: "printer", price: 660 },
      { id: 3, name: "laptob", price: 760 },
      { id: 4, name: "mouse", price: 860 }
    ];

    this.products = [...this.allProducts]; // clone pour recherche
  }

  deleteProduct(p: Product) {
    this.products = this.products.filter(prod => prod.id !== p.id);
    this.allProducts = this.allProducts.filter(prod => prod.id !== p.id);
  }

  search() {
    const keyword = this.Keyword.toLowerCase();
    this.products = this.allProducts.filter(p =>
      p.name.toLowerCase().includes(keyword)
    );
  }
}
