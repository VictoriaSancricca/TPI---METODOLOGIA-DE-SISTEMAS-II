class Carrito{

    constructor() {

        this.productos = JSON.parse(localStorage.getItem('carrito')) || [];
    }

    guardarCarrito() {

        localStorage.setItem('carrito', JSON.stringify(this.productos));
    }

    agregarProducto(producto) {

        const existe = this.productos.find(p => p.id == producto.id);

        if (existe) {

            existe.cantidad++;

        } else {

            this.productos.push({
                ...producto,
                cantidad: 1
            });
        }

        this.guardarCarrito();
    }

    eliminarProducto(id) {

        this.productos = this.productos.filter(p => p.id != id);

        this.guardarCarrito();
    }

    aumentarCantidad(id) {

        const producto = this.productos.find(p => p.id == id);

        if(producto){

            producto.cantidad++;

            this.guardarCarrito();
        }
    }

    disminuirCantidad(id) {

        const producto = this.productos.find(p => p.id == id);

        if(producto){

            producto.cantidad--;

            if(producto.cantidad <= 0){

                this.eliminarProducto(id);
            }

            this.guardarCarrito();
        }
    }

    obtenerTotal() {

        return this.productos.reduce((acc, producto) => {

            return acc + (producto.precio * producto.cantidad);

        }, 0);
    }

    vaciarCarrito() {

        this.productos = [];

        this.guardarCarrito();
    }
}

export { Carrito };