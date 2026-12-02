"use strict";

// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: Taller
// =============================================================================

import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

// Creación del objeto configuración
const configuracion = Object.freeze({
  iva: 0.21,
  moneda: "€",
});

// Creación del objeto del emisor
const nombre = "Reparaciones Herrera";
const cif = "F35888888";
const ciudad = "Úbeda";
const proveedor = { nombre, cif, ciudad };

// Creación del objeto factura
const factura = {
  numero: "Factura de Reparación",
  fecha: "02/11/2026",
  vehiculo: {
    matricula: "9875GJF",
    modelo: "Ford Focus ST",
  },
  concepto: "Mano de obra",
  horas: 4,
  valorHoras: 12,
  pagada: false,
};

// Leer propiedades
console.log(`Número factura = ${factura.numero}`);
console.log(`Concepto = ${factura.concepto}`);
console.log(`Precio Unitario: ${factura["valorHoras"]}`);

const campo = "fecha";
console.log(`Fecha: ${factura[campo]}`);

// Añadir, modificar y borrar propiedades
factura.unidades = 5;
factura.pago = "Efectivo";
factura.textoAdicional = "Revisar IVA";
delete factura.textoAdicional;

// Calcular importe y mostrar la ficha en #ficha-principal
const importe = factura.horas * factura.valorHoras;

pintarFicha("#ficha-principal", `Factura: ${factura.numero}`, {
  Fecha: factura.fecha,
  Vehículo: factura.vehiculo.modelo,
  Matrícula: factura.vehiculo.matricula,
  Concepto: factura.concepto,
  Horas: factura.horas,
  Precio: `${factura.valorHoras} ${configuracion.moneda}`,
  Importe: `${importe} ${configuracion.moneda}`,
});
