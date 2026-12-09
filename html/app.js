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
  cliente: {
    nombre: "Jose López",
    nif: "26558817Y",
  },
  vehiculo: {
    matricula: "9875GJF",
    modelo: "Ford Focus ST",
  },
  importePieza: 15,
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
  Cliente: factura.cliente.nombre,
  NIF: factura.cliente.nif,
  Vehículo: factura.vehiculo.modelo,
  Matrícula: factura.vehiculo.matricula,
  Kilómetros: `${factura.vehiculo.kilometros} km`, 
  ImportePieza: factura.importePieza,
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
duplicado.horas= 1;
duplicado.importePieza= 0;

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
    Importe: `${duplicado.importe} ${configuracion.moneda}`,
});
//Actividad 1.3
//Escribir objeto operaciones con método calcularBase(), calcularIva(), calcularTotal() con this
const operaciones={
  calcularBase(){
    return this.horas * this.valorHoras + this.importePieza;
  },
 calcularIva() {
  const iva = this.calcularBase() * configuracion.iva;
  return Math.round(iva * 100) / 100;
  },
  calcularTotal(){
    return this.calcularBase() + this.calcularIva();
  }
}
//Asignar métodos a la factura, después de duplicar
factura.calcularBase= operaciones.calcularBase;
factura.calcularIva= operaciones.calcularIva;
factura.calcularTotal= operaciones.calcularTotal;

duplicado.calcularBase= operaciones.calcularBase;
duplicado.calcularIva= operaciones.calcularIva;
duplicado.calcularTotal= operaciones.calcularTotal;

console.log(factura.calcularBase());
console.log(duplicado.calcularBase());

const dImporte= duplicado.horas * duplicado.valorHoras;
//Pintar las dos fichas 
function pintarFacturas(){
  pintarFicha("#ficha-principal", `Factura: ${factura.numero}`, {
  Fecha: factura.fecha,
  Cliente: factura.cliente.nombre,
  NIF: factura.cliente.nif,
  Vehículo: factura.vehiculo.modelo,
  Matrícula: factura.vehiculo.matricula,
  Kilómetros: `${factura.vehiculo.kilometros} km`, 
  Concepto: factura.concepto,
  Horas: factura.horas,
  Precio: `${factura.valorHoras} ${configuracion.moneda}`,
  ImportePieza: `${factura.importePieza} ${configuracion.moneda}`,
  Importe: `${importe} ${configuracion.moneda}`,
  Base: `${factura.calcularBase()} ${configuracion.moneda}`,
  IVA: `${factura.calcularIva()} ${configuracion.moneda}`,
  Total: `${factura.calcularTotal()} ${configuracion.moneda}`
});
  pintarFicha("#oferta", `Factura: ${duplicado.numero}`, {
    Fecha: duplicado.fecha,
    Cliente: duplicado.cliente.nombre,
    NIF: duplicado.cliente.nif,
    Vehículo: duplicado.vehiculo.modelo,
    Matrícula: duplicado.vehiculo.matricula,
    Direccion: duplicado.cliente.direccion?.calle ?? "Sin indicar",
    Ciudad: duplicado.cliente.direccion?.ciudad ?? "Sin indicar",
    Seguro: duplicado.vehiculo.seguro?.compania ?? "Sin aseguradora",
    Kilómetros: `${duplicado.vehiculo.kilometros} km`, 
    Concepto: duplicado.concepto,
    Horas: duplicado.horas,
    ImportePieza: `${duplicado.importePieza} ${configuracion.moneda}`,
    Precio: `${duplicado.valorHoras} ${configuracion.moneda}`,
    Importe: `${dImporte} ${configuracion.moneda}`,
    Base: `${duplicado.calcularBase()} ${configuracion.moneda}`,
    IVA: `${duplicado.calcularIva()} ${configuracion.moneda}`,
    Total: `${duplicado.calcularTotal()} ${configuracion.moneda}`
});
}
pintarFacturas();
//Al pulsar «Recalcular total», suma una unidad a la factura principal, vuelve a pintar y muestra el total con mostrarEstado(). Usa una función flecha como manejador.
const botonRecalcular = document.querySelector("#recalcular");

//Añadir una hora cada vez que se pulse el boton recalcular
botonRecalcular.addEventListener("click", () => {
  factura.horas += 1;
  pintarFacturas();
  mostrarEstado(`Total recalculado: ${factura.calcularTotal()} ${configuracion.moneda}`);
});
//1.4 Implementación - Datos que pueden faltar
//1.Comprobación del TypeError
// console.log(factura.cliente.direccion.ciudad); // TypeError: direccion es undefined

console.log(factura.cliente?.direccion?.ciudad); // undefined
console.log(factura.cliente?.direccion?.ciudad ?? "Sin indicar"); // Sin indicar

// Al duplicado le añadimos una dirección de envío (solo a la copia).
duplicado.cliente.direccion = {
  calle: "Calle Atalaya",
  ciudad: "Úbeda"
};

console.log(duplicado.cliente.direccion?.ciudad ?? "Sin indicar"); // Úbeda

// Métodos opcionales: solo se llaman si existen.
factura.aplicarDescuento?.(); // No existe: no se llama y no hay error.

// Exigencia propia del ámbito: Taller mecánico.
// Añadimos un seguro al vehículo del duplicado.
duplicado.vehiculo.seguro = {
  compania: "Mapfre"
};

console.log(factura.vehiculo.seguro?.compania ?? "Sin aseguradora");
console.log(duplicado.vehiculo.seguro?.compania ?? "Sin aseguradora");

pintarFacturas();

