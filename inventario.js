//FASE 1: Repositorio y Estructura 
//Defina una constante productos que sea un arreglo de objetos. Cada objeto debe tener: id, nombre, 
//precio, categoria y stock.
//4. Dentro del arreglo de productos agregue al menos 20 objetos. 

const productos = [
    { id: 1, nombre: "Laptop", precio: 800, categoria: "Tecnología", stock: 10 },
    { id: 2, nombre: "Smartphone", precio: 600, categoria: "Tecnología", stock: 15 },
    { id: 3, nombre: "Tablet", precio: 400, categoria: "Tecnología", stock: 5 },
    { id: 4, nombre: "Monitor", precio: 200, categoria: "Tecnología", stock: 8 },
    { id: 5, nombre: "Teclado", precio: 50, categoria: "Tecnología", stock: 20 },
    { id: 6, nombre: "Mouse", precio: 30, categoria: "Tecnología", stock: 25 },
    { id: 7, nombre: "Cámara", precio: 300, categoria: "Fotografía", stock: 12 },
    { id: 8, nombre: "Lente", precio: 150, categoria: "Fotografía", stock: 7 },
    { id: 9, nombre: "Trípode", precio: 100, categoria: "Fotografía", stock: 10 },
    { id: 10, nombre: "Micrófono", precio: 80, categoria: "Audio", stock: 18 },
    { id: 11, nombre: "Auriculares", precio: 120, categoria: "Audio", stock: 14 },
    { id: 12, nombre: "Altavoz", precio: 200, categoria: "Audio", stock: 9 },
    { id: 13, nombre: "Televisor", precio: 1000, categoria: "Electrodomésticos", stock: 6 },
    { id: 14, nombre: "Refrigerador", precio: 1500, categoria: "Electrodomésticos", stock: 4 },
    { id: 15, nombre: "Lavadora", precio: 800, categoria: "Electrodomésticos", stock: 3 },
    { id: 16, nombre: "Secadora", precio: 700, categoria: "Electrodomésticos", stock: 2 },
    { id: 17, nombre: "Plancha", precio: 100, categoria: "Electrodomésticos", stock: 5 },
    { id: 18, nombre: "Aspiradora", precio: 250, categoria: "Electrodomésticos", stock: 7 },
    { id: 19, nombre: "Cafetera", precio: 150, categoria: "Electrodomésticos", stock: 10 },
    { id: 20, nombre: "Tostadora", precio: 80, categoria: "Electrodomésticos", stock: 12 }
];   

//FASE 2: Implementación y Análisis 

//. Use .forEach para mostrar los productos en consola. 
//o Requisito: Escriba la función primero como una función anónima tradicional y luego como una 
    

productos.forEach(function(producto){
    console.log(producto);
});
//función flecha. 
productos.forEach(producto => {
    console.log(producto);
});

//o Reflexión: ¿Qué valor devuelve el método .forEach si intentas asignarlo a una variable? 
let resultado = productos.forEach(producto => {
    console.log(producto.nombre);
});

console.log(resultado); 



//2. Use .map para crear una lista de "etiquetas" que digan: "PRODUCTO: [nombre] - $[precio]". 
//o Reflexión: Explique por q

const etiquetas = productos.map(producto =>
    `PRODUCTO: ${producto.nombre} - $${producto.precio}`
);

console.log(etiquetas);

//3
const productosTecnologia = productos.filter(producto =>
    producto.categoria === "Tecnología" && producto.stock > 0
);

console.log(productosTecnologia);

//. Use .find para localizar un producto por su id único. o Reflexión: Si existieran dos productos con el mismo id, ¿qué devolvería el método?.
const productoEncontrado = productos.find(producto => producto.id === 5);
console.log(productoEncontrado);

// 5. Use .reduce para obtener el valor monetario total de todo el stock disponible (precio * stock).
//  o Requisito obligatorio: Debe incluir una Tabla de Traza que muestre el valor del acumulador,
//  del precio actual y del resultado parcial en cada iteración. 

const valorTotalStock = productos.reduce((acumulador, producto) => {
    const valorProducto = producto.precio * producto.stock;
    console.log(`Acumulador: ${acumulador}, Precio Actual: ${producto.precio}, Stock: ${producto.stock}, Valor Producto: ${valorProducto}`);
    return acumulador + valorProducto;
}, 0);

console.log(`Valor total del stock: $${valorTotalStock}`);

//6. Use .some para verificar si algún producto cuesta más de $500. o Reflexión: ¿Cuál es la diferencia entre el valor devuelto por .some y el devuelto por .filter?.
const hayProductosCaros = productos.some(producto => producto.precio > 500);
console.log(`¿Hay productos caros? ${hayProductosCaros}`);


//FASE 3: El Desafío del Contexto 
//1. Intente agregar un método al objeto de un producto usando una función flecha que intente imprimir 
//su propio nombre usando this.nombre: 
// Reflexión: Muestre el resultado (que será undefined o error) y explique técnicamente por qué las 
//funciones flecha fallan en este escenario según el ámbito léxico. 

// FASE 3

productos[0].mostrarNombre = () => {
    console.log(this.nombre);
};

productos[0].mostrarNombre();
