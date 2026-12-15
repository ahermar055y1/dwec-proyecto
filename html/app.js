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
    fecha: "2026-11-02",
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
factura.vehiculo.kilometros = 178000;
factura.unidades = 5;
factura.pago = "Efectivo";
factura.textoAdicional = "Revisar IVA";
delete factura.textoAdicional;

//Actividad 1.2
//Crear alias y comparar con factura
const alias = factura;
console.log(alias === factura); //true

//Copia superficial
const copiaSuperficial = { ...factura, numero: "Otro numero" };
console.log(copiaSuperficial === factura);
console.log(copiaSuperficial.fecha === factura.fecha);

//Creación de duplicado con structuredClone()
const duplicado = structuredClone(factura);
duplicado.numero = "Factura de Configuración de Centralita";
duplicado.vehiculo.kilometros = 180000;
duplicado.fecha = "2026-11-28";
duplicado.horas = 1;
duplicado.importePieza = 0;

console.log(factura.vehiculo.modelo);
console.log(duplicado.vehiculo.modelo);

//Actividad 1.3
//Escribir objeto operaciones con método calcularBase(), calcularIva(), calcularTotal() con this
const operaciones = {
    calcularBase() {
        return this.horas * this.valorHoras + this.importePieza;
    },
    calcularIva() {
        const iva = this.calcularBase() * configuracion.iva;
        return Math.round(iva * 100) / 100;
    },
    calcularTotal() {
        return this.calcularBase() + this.calcularIva();
    }
}

//Asignar métodos a la factura, después de duplicar
factura.calcularBase = operaciones.calcularBase;
factura.calcularIva = operaciones.calcularIva;
factura.calcularTotal = operaciones.calcularTotal;

duplicado.calcularBase = operaciones.calcularBase;
duplicado.calcularIva = operaciones.calcularIva;
duplicado.calcularTotal = operaciones.calcularTotal;

console.log(factura.calcularBase());
console.log(duplicado.calcularBase());

//Pintar las dos fichas
function pintarFacturas() {
    pintarResumen("#ficha-principal", factura, calcularTotales(factura));
    pintarResumen("#oferta", duplicado, calcularTotales(duplicado));
}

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
// console.log(factura.cliente.direccion.ciudad);  TypeError: direccion es undefined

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

//1.5. Implementación · Una función de pintado para todas las facturas

//Escribe calcularTotales(factura), que devuelva un objeto { base, iva, total }.
function calcularTotales(factura) {
    const base = factura.calcularBase();
    const iva = factura.calcularIva();
    const total = factura.calcularTotal();
    return { base, iva, total };
}

//Escribe pintarResumen(selector, factura, totales) desestructurando los dos objetos en los parámetros. Incluye el cliente anidado y un valor predeterminado para el teléfono.
function pintarResumen(selector, {
    numero,
    fecha,
    cliente: { nombre, nif, telefono = "Sin indicar", direccion },
    vehiculo: { matricula, modelo = "Sin indicar", kilometros, seguro },
    concepto,
    horas,
    valorHoras,
    importePieza
}, { base, iva, total }) {

    //Mostrar la fecha en formato dd/mm/aaaa desestructurando el array
    const [anio, mes, dia] = fecha.split("-");

    pintarFicha(selector, `Factura: ${numero}`, {
        Fecha: `${dia}/${mes}/${anio}`,
        Cliente: nombre,
        NIF: nif,
        Telefono: telefono,
        Vehículo: modelo,
        Matrícula: matricula,
        Direccion: direccion?.calle ?? "Sin indicar",
        Ciudad: direccion?.ciudad ?? "Sin indicar",
        Seguro: seguro?.compania ?? "Sin aseguradora",
        Kilómetros: `${kilometros} km`,
        Concepto: concepto,
        Horas: horas,
        Precio: `${valorHoras} ${configuracion.moneda}`,
        ImportePieza: `${importePieza} ${configuracion.moneda}`,
        Importe: `${horas * valorHoras} ${configuracion.moneda}`,
        Base: `${base} ${configuracion.moneda}`,
        IVA: `${iva} ${configuracion.moneda}`,
        Total: `${total} ${configuracion.moneda}`
    });
}

pintarFacturas();