export interface Producto {
  codigo: string;
  descripcion: string;
  familia: string;
  tipoUnidad: 'Unidad' | 'Pack' | 'Pallet';
  contenido: number;
  pesoUnidad: number;
  pesoCaja?: number;
  pesoPallet?: number;
}

export const PRODUCTOS: Producto[] = [
  { codigo: '7798441630018', descripcion: 'YM x500 Gs Don Julian TRADICIONAL', familia: 'YM Elaborada', tipoUnidad: 'Unidad', contenido: 1, pesoUnidad: 500 },
  { codigo: '779844163001C', descripcion: 'YM "Pack" 10x500 Don Julian TRADICIONAL', familia: 'YM Elaborada', tipoUnidad: 'Pack', contenido: 10, pesoUnidad: 500, pesoCaja: 5000 },
  { codigo: '779844163001P', descripcion: 'YM Pallet 10x500 Don Julian TRADICIONAL', familia: 'YM Elaborada', tipoUnidad: 'Pallet', contenido: 24, pesoUnidad: 500, pesoPallet: 120000 },
  { codigo: '7798441630049', descripcion: 'YM 500 Grs Caricias de Mate TRADICIONAL', familia: 'YM Elaborada', tipoUnidad: 'Unidad', contenido: 1, pesoUnidad: 500 },
  { codigo: '779844163004C', descripcion: 'YM "Pack" 10x500 Caricias de Mate TRADICIONAL', familia: 'YM Elaborada', tipoUnidad: 'Pack', contenido: 10, pesoUnidad: 500, pesoCaja: 5000 },
  { codigo: '779844163004P', descripcion: 'YM "Pallet" 10x500 Caricias de Mate TRADICIONAL', familia: 'YM Elaborada', tipoUnidad: 'Pallet', contenido: 24, pesoUnidad: 500, pesoPallet: 120000 },
  { codigo: '7798441630032', descripcion: 'YM 500 Grs. Caricias de Mate SUAVE', familia: 'YM Elaborada', tipoUnidad: 'Unidad', contenido: 1, pesoUnidad: 500 },
  { codigo: '779844163003C', descripcion: 'YM "Pack" 10x500 Grs. Caricias de Mate SUAVE', familia: 'YM Elaborada', tipoUnidad: 'Pack', contenido: 10, pesoUnidad: 500, pesoCaja: 5000 },
  { codigo: '779844163003P', descripcion: 'YM "Pallet" 10x500 Grs. Caricias de Mate SUAVE', familia: 'YM Elaborada', tipoUnidad: 'Pallet', contenido: 24, pesoUnidad: 500, pesoPallet: 120000 },
  { codigo: '7798441630063', descripcion: 'YM 500 Grs Mate y Playa Terere', familia: 'YM Elaborada', tipoUnidad: 'Unidad', contenido: 1, pesoUnidad: 500 },
  { codigo: '3232323232325', descripcion: 'YM "Pack" 10x500 Mate y Playa Terere', familia: 'YM Elaborada', tipoUnidad: 'Pack', contenido: 10, pesoUnidad: 500, pesoCaja: 5000 },
  { codigo: '4747474747478', descripcion: 'YM "Pallet" 10x500 Mate y Playa Terere', familia: 'YM Elaborada', tipoUnidad: 'Pallet', contenido: 24, pesoUnidad: 500, pesoPallet: 120000 },
  { codigo: '7798441630056', descripcion: 'YM 500 Grs. Mate y Playa TRADICIONAL', familia: 'YM Elaborada', tipoUnidad: 'Unidad', contenido: 1, pesoUnidad: 500 },
  { codigo: '3232659898785', descripcion: 'YM "Pack" 10x500 Mate y Playa TRADICIONAL', familia: 'YM Elaborada', tipoUnidad: 'Pack', contenido: 10, pesoUnidad: 500, pesoCaja: 5000 },
  { codigo: '9696987458458', descripcion: 'YM Pallet 10x500 Mate y Playa TRADICIONAL', familia: 'YM Elaborada', tipoUnidad: 'Pallet', contenido: 24, pesoUnidad: 500, pesoPallet: 120000 },
  { codigo: '7798441630025', descripcion: 'YM 500 grs Mateite (YM compuesta c/ te verde)', familia: 'YM Elaborada', tipoUnidad: 'Unidad', contenido: 1, pesoUnidad: 500 },
  { codigo: '7747896547896', descripcion: 'YM "Pack" 10x500 Mateite (Compuesta c/ te verde)', familia: 'YM Elaborada', tipoUnidad: 'Pack', contenido: 10, pesoUnidad: 500, pesoCaja: 5000 },
  { codigo: '7798441630100', descripcion: 'YM x1000 Gs Caricias de Mate TRADICIONAL', familia: 'YM Elaborada', tipoUnidad: 'Unidad', contenido: 1, pesoUnidad: 1000 },
  { codigo: '0000000000001', descripcion: 'YM x1000 Gs Don Julian TRADICIONAL', familia: 'YM Elaborada', tipoUnidad: 'Pack', contenido: 10, pesoUnidad: 1000, pesoCaja: 10000 },
  { codigo: '0000000000002', descripcion: 'YM x1000 Gs Caricias de Mate TRADICIONAL', familia: 'YM Elaborada', tipoUnidad: 'Pack', contenido: 10, pesoUnidad: 1000, pesoCaja: 10000 },
  { codigo: '0000000000003', descripcion: 'YM x1000 Gs Caricias de Mate SUAVE', familia: 'YM Elaborada', tipoUnidad: 'Pack', contenido: 10, pesoUnidad: 1000, pesoCaja: 10000 },
  { codigo: '0000000000004', descripcion: 'YM x1000 Gs Mate y Playa Terere', familia: 'YM Elaborada', tipoUnidad: 'Pack', contenido: 10, pesoUnidad: 1000, pesoCaja: 10000 },
  { codigo: '0000000000005', descripcion: 'YM x1000 Gs Mate y Playa TRADICIONAL', familia: 'YM Elaborada', tipoUnidad: 'Pack', contenido: 10, pesoUnidad: 1000, pesoCaja: 10000 },
  { codigo: '0000000000006', descripcion: 'YM x1000 Gs Mateite (YM compuesta c/ te verde)', familia: 'YM Elaborada', tipoUnidad: 'Pack', contenido: 10, pesoUnidad: 1000, pesoCaja: 10000 }
];
