"use strict";

// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: Taller
// =============================================================================

import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

//Actividad 1.1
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
factura.vehiculo.kilometros= 178000;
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
  Kilómetros: `${factura.vehiculo.kilometros} km`, 
  Concepto: factura.concepto,
  Horas: factura.horas,
  Precio: `${factura.valorHoras} ${configuracion.moneda}`,
  Importe: `${importe} ${configuracion.moneda}`,
});
//Actividad 1.2
//Crear alias y comparar con factura
const alias = factura;
console.log(alias === factura);//true

//Copia superficial
const copiaSuperficial = { ...factura, numero: "Otro numero"};
console.log(copiaSuperficial === factura);
console.log(copiaSuperficial.fecha === factura.fecha);

//Creación de duplicado con structuredClone()
const duplicado= structuredClone(factura);
duplicado.numero= "Factura de Configuración de Centralita";
duplicado.vehiculo.kilometros= 180000;
duplicado.fecha= "28/11/2026";

console.log(factura.vehiculo.modelo);
console.log(duplicado.vehiculo.modelo);

//Mostrar duplicado con el metodo
pintarFicha("#oferta", `Factura: ${duplicado.numero}`, {
    Fecha: duplicado.fecha,
    Vehículo: duplicado.vehiculo.modelo,
    Matrícula: duplicado.vehiculo.matricula,
    Kilómetros: `${duplicado.vehiculo.kilometros} km`, 
    Concepto: duplicado.concepto,
    Horas: duplicado.horas,
    Precio: `${duplicado.valorHoras} ${configuracion.moneda}`,
    Importe: `${importe} ${configuracion.moneda}`,
});
//Actividad 1.3
//Escribir objeto operaciones con método calcularBase(), calcularIva(), calcularTotal() con this





