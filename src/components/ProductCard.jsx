import React from 'react';

/**
 * Component yang menampilkan kartu produk.
 * Menerima props: name (string), price (number), isAvailable (boolean).
 * * @param {{ name: string, price: number, isAvailable: boolean }} props
 */
const ProductCard = ({ name, price, isAvailable }) => {
  
  // Fungsi untuk memformat harga menjadi format Rupiah (Rp. 1.000.000)
  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(number);
  };

  // Logika Conditional Rendering
  const priceDisplay = isAvailable 
    ? (
      <p className="product-price">
        {formatRupiah(price)}
      </p>
    )
    : (
      <p className="product-status-oos" style={{ color: 'gray' }}>
        Stok Habis
      </p>
    );

  return (
    // Menggunakan Fragment untuk struktur
    <>
      <div className={`product-card ${isAvailable ? 'available' : 'unavailable'}`}>
        <h3 className="product-name">{name}</h3>
        
        <div className="product-details">
          {/* Menampilkan harga/status berdasarkan ketersediaan */}
          {priceDisplay}
          
          <p className="product-availability">
            {isAvailable ? 
              <span className="text-green-600">Tersedia</span> : 
              <span className="text-red-600">Tidak Tersedia</span>
            }
          </p>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
