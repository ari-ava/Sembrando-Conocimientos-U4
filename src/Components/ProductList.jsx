import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ProductList = ({ products, onEdit, onDelete }) => {
  const [filter, setFilter] = useState("todos");
  const [sortBy, setSortBy] = useState("nuevos");

  // Filtrar productos
  const filteredProducts = products.filter(product => {
    if (filter === "todos") return true;
    if (filter === "gratuitos") return product.price === 0;
    if (filter === "premium") return product.price > 0;
    return product.status === filter;
  });

  // Ordenar productos
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "nuevos":
        return new Date(b.createdAt) - new Date(a.createdAt);
      case "antiguos":
        return new Date(a.createdAt) - new Date(b.createdAt);
      case "precio-alto":
        return b.price - a.price;
      case "precio-bajo":
        return a.price - b.price;
      default:
        return 0;
    }
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "activo": return "bg-green-100 text-green-800";
      case "inactivo": return "bg-red-100 text-red-800";
      case "agotado": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "producto": return "📦";
      case "servicio": return "🎯";
      case "recurso": return "📚";
      default: return "📄";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      {/* Header con Filtros */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold text-orange-800">
          📋 Productos ({sortedProducts.length})
        </h2>
        
        <div className="flex flex-wrap gap-3">
          {/* Filtro */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="todos">Todos</option>
            <option value="activo">Activos</option>
            <option value="inactivo">Inactivos</option>
            <option value="gratuitos">Gratuitos</option>
            <option value="premium">Premium</option>
          </select>

          {/* Ordenar */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="nuevos">Más nuevos</option>
            <option value="antiguos">Más antiguos</option>
            <option value="precio-alto">Precio: Alto a Bajo</option>
            <option value="precio-bajo">Precio: Bajo a Alto</option>
          </select>
        </div>
      </div>

      {/* Lista de Productos */}
      <AnimatePresence>
        {sortedProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 text-gray-500"
          >
            <div className="text-4xl mb-4">📭</div>
            <p>No hay productos que coincidan con los filtros</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sortedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow"
              >
                {/* Header de la tarjeta */}
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getTypeIcon(product.type)}</span>
                    <h3 className="font-semibold text-gray-800 line-clamp-1">
                      {product.title}
                    </h3>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}>
                    {product.status}
                  </span>
                </div>

                {/* Imagen */}
                {product.image && (
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-32 object-cover rounded-lg mb-3"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                )}

                {/* Información */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Categoría:</span>
                    <span className="font-medium">{product.category}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Precio:</span>
                    <span className={`font-bold ${
                      product.price === 0 ? 'text-green-600' : 'text-orange-600'
                    }`}>
                      {product.price === 0 ? 'Gratuito' : `$${product.price}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tipo:</span>
                    <span className="font-medium capitalize">{product.type}</span>
                  </div>
                </div>

                {/* Descripción */}
                <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                  {product.description}
                </p>

                {/* Fecha */}
                <div className="text-xs text-gray-500 mb-4">
                  Creado: {new Date(product.createdAt).toLocaleDateString()}
                </div>

                {/* Acciones */}
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(product)}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
                  >
                    ✏️ Editar
                  </button>
                  <button
                    onClick={() => onDelete(product.id)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors"
                  >
                    🗑️ Eliminar
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductList;