import { Component } from '@angular/core';
import { PRODUCTOS, Producto } from '../data/productos';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export interface PresupuestoLinea {
  producto: Producto;
  cantidad: number;
  precio: number;
}

@Component({
  selector: 'app-presupuesto',
  templateUrl: './presupuesto.component.html',
  styleUrls: ['./presupuesto.component.scss']
})
export class PresupuestoComponent {
  productos = PRODUCTOS;
  lineas: PresupuestoLinea[] = [];

  // Para cada línea, guardamos el texto de búsqueda y el estado de la lista
  filtros: { busqueda: string, mostrarLista: boolean }[] = [];

  agregarLinea() {
    this.lineas.push({
      producto: this.productos[0],
      cantidad: 1,
      precio: 0
    });
    this.filtros.push({ busqueda: '', mostrarLista: false });
  }

  eliminarLinea(index: number) {
    this.lineas.splice(index, 1);
    this.filtros.splice(index, 1);
  }

  filtrarProductos(index: number): Producto[] {
    const texto = this.filtros[index]?.busqueda?.toLowerCase() || '';
    return this.productos.filter(p => p.descripcion.toLowerCase().includes(texto));
  }

  seleccionarProducto(index: number, producto: Producto) {
    this.lineas[index].producto = producto;
    this.filtros[index].busqueda = producto.descripcion;
    this.filtros[index].mostrarLista = false;
  }

  get totalPresupuesto(): number {
    return this.lineas.reduce((acc, linea) => acc + (linea.cantidad * linea.precio), 0);
  }

  exportarPDF() {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Presupuesto', 14, 18);
    const body = this.lineas.map(linea => [
      linea.producto.descripcion,
      linea.producto.tipoUnidad,
      linea.cantidad,
      linea.precio,
      (linea.cantidad * linea.precio)
    ]);
    const table = autoTable(doc, {
      head: [['Producto', 'Tipo Unidad', 'Cantidad', 'Precio', 'Subtotal']],
      body,
      startY: 24
    });
    const finalY = (table as any)?.finalY || 36;
    doc.text(`Total: $${this.totalPresupuesto.toLocaleString()}`, 14, finalY + 12);
    doc.save('presupuesto.pdf');
  }
}
