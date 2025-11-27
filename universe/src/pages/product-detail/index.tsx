import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import type { Producto } from '../../services/ecommerce/productos.services'
import { productosService } from '../../services/ecommerce/productos.services'

function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const [producto, setProducto] = useState<Producto | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        setLoading(true)
        const productos = await productosService.obtenerProductos()
        const encontrado = productos.find(p => p.id === Number(id))
        setProducto(encontrado || null)
      } catch (error) {
        console.error('Error al obtener producto:', error)
        setProducto(null)
      } finally {
        setLoading(false)
      }
    }

    if (id) fetchProducto()
  }, [id])

  if (loading) {
    return (
      <div className="container py-5">
        <p>Cargando producto...</p>
      </div>
    )
  }

  if (!producto) {
    return (
      <div className="container py-5">
        <h2>Producto no encontrado</h2>
        <p>El producto con id {id} no existe.</p>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <h1 className="mb-4 text-center">{producto.nombre}</h1>

      <div className="row justify-content-center">
        <div className="col-md-4 text-center mb-4">
          {producto.imagen ? (
            <img
              src={producto.imagen}
              alt={producto.nombre}
              className="img-fluid rounded"
              style={{ maxHeight: '300px', objectFit: 'cover' }}
            />
          ) : (
            <div className="border rounded d-flex align-items-center justify-content-center" style={{ height: '300px' }}>
              <span className="text-muted">Sin imagen</span>
            </div>
          )}
        </div>

        <div className="col-md-6">
          <h3 className="text-primary mb-3">
            ${producto.precio.toFixed(2)}
          </h3>

          <p className="mb-3">{producto.descripcion}</p>

          <p><strong>Categoría:</strong> {producto.categoria || 'Sin categoría'}</p>
          <p><strong>Stock:</strong> {producto.stock}</p>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
