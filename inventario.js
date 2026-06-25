//FASE 1: Repositorio y Estructura 
//Defina una constante productos que sea un arreglo de objetos. Cada objeto debe tener: id, nombre, 
//precio, categoria y stock.
//4. Dentro del arreglo de productos agregue al menos 20 objetos. 
const productos = [
    { id: 0, nombre: "Laptop", precio: 1200, categoria: "Electrónica", stock: 10 },
    { id: 1, nombre: "Teléfono", precio: 800, categoria: "Electrónica", stock: 15 },
    { id: 2, nombre: "Tablet", precio: 600, categoria: "Electrónica", stock: 8 },
    { id: 3, nombre: "Notebook", precio: 1500, categoria: "Electrónica", stock: 5 },
    { id: 4, nombre: "Impresora", precio: 200, categoria: "Electrónica", stock: 12 },
    { id: 5, nombre: "Monitor", precio: 300, categoria: "Electrónica", stock: 20 },
    { id: 6, nombre: "Teclado", precio: 50, categoria: "Electrónica", stock: 25 },
    { id: 7, nombre: "Mouse", precio: 25, categoria: "Electrónica", stock: 30 },
    { id: 8, nombre: "Disco Duro", precio: 100, categoria: "Electrónica", stock: 15 },
    { id: 9, nombre: "Memoria RAM", precio: 80, categoria: "Electrónica", stock: 20 },
    { id: 10, nombre: "Placa Base", precio: 150, categoria: "Electrónica", stock: 10 },
    { id: 11, nombre: "Tarjeta Gráfica", precio: 300, categoria: "Electrónica", stock: 8 },
    { id: 13, nombre: "Cámara", precio: 500, categoria: "Electrónica", stock: 5 },
    { id: 14, nombre: "Auriculares", precio: 80, categoria: "Electrónica", stock: 20 },
    { id: 15, nombre: "Altavoces", precio: 120, categoria: "Electrónica", stock: 10 },
    { id: 16, nombre: "Router", precio: 60, categoria: "Electrónica", stock: 15 },
    { id: 17, nombre: "Switch", precio: 40, categoria: "Electrónica", stock: 25 },
    { id: 18, nombre: "Cargador", precio: 30, categoria: "Electrónica", stock: 50 },
    { id: 19, nombre: "Batería Externa", precio: 70, categoria: "Electrónica", stock: 20 },
    { id: 20, nombre: "Proyector", precio: 400, categoria: "Electrónica", stock: 5 }  

    ];
//FASE 2: Implementación y Análisis 

//. Use .forEach para mostrar los productos en consola. 
//o Requisito: Escriba la función primero como una función anónima tradicional y luego como una 
    

console.log("Productos en inventario:");
productos.forEach(function(producto) {
    console.log(
        `ID: ${producto.id}, Nombre: ${producto.nombre}, Precio: ${producto.precio}, Categoría: ${producto.categoria}, Stock: ${producto.stock}`
    );
});
//función flecha. 

productos.forEach(producto => {
    console.log(
        `ID: ${producto.id}, Nombre: ${producto.nombre}, Precio: ${producto.precio}, Categoría: ${producto.categoria}, Stock: ${producto.stock}`
    );
});

//o Reflexión: ¿Qué valor devuelve el método .forEach si intentas asignarlo a una variable? 

let resultado = productos.forEach(producto => {console.log(producto.nombre);});
console.log(resultado);


//2. Use .map para crear una lista de "etiquetas" que digan: "PRODUCTO: [nombre] - $[precio]". 
//o Reflexión: Explique por q

