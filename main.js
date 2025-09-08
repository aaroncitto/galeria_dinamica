const products = [
  {
    name: 'HP Essentials 255 G8 AMD',
    price: 289,
    stars: 4,
    reviews: 250,
    seller: 'PcComponentes',
    image:
      'https://thumb.pccomponentes.com/w-300-300/articles/1005/10057282/1639-hp-essential-255-g8-amd-3020e-8gb-256gb-ssd-156.jpg'
  },
  {
    name: 'Acer Aspire 3 Intel i5',
    price: 499,
    stars: 5,
    reviews: 120,
    seller: 'PcComponentes',
    image:
      'https://thumb.pccomponentes.com/w-530-530/articles/1083/10839661/1940-acer-aspire-3-a315-59-intel-core-i5-1235u-8gb-512gb-ssd-156-foto.jpg'
  },
  {
    name: 'Lenovo IdeaPad 3',
    price: 399,
    stars: 4,
    reviews: 300,
    seller: 'PcComponentes',
    image:
      'https://p1-ofp.static.pub/medias/bWFzdGVyfHJvb3R8MjY5MjEzfGltYWdlL3BuZ3xoODYvaDUzLzE0MTg2OTE5NTkxOTY2LnBuZ3w2ODgwOTdhZDhlODAwNTYzZmVlNDcwNzE5MGI3MzEzMWNiMTIxYmY5NWE3MzcxZDA1NzM2MzkwNWRlYzQ0MDU3/lenovo-laptop-ideapad-3-14-intel-subseries-hero.png'
  },
  {
    name: 'Asus VivoBook 15',
    price: 459,
    stars: 4,
    reviews: 180,
    seller: 'PcComponentes',
    image:
      'https://dlcdnwebimgs.asus.com/gain/aa0178bb-abdb-4d42-b56b-9ce4e4918657/'
  },
  {
    name: 'MSI Modern 14',
    price: 599,
    stars: 5,
    reviews: 95,
    seller: 'PcComponentes',
    image:
      'https://asset.msi.com/resize/image/global/product/product_1727063300d4cae0a53d42010af99b46f1941a67d7.png62405b38c58fe0f07fcef2367d8a9ba1/600.png'
  },
  {
    name: 'Apple MacBook Air M1',
    price: 999,
    stars: 5,
    reviews: 1500,
    seller: 'Apple Store',
    image:
      'https://www.yaphone.com/5448-thickbox_default/apple-macbook-air-m1-qwerty.jpg'
  },
  {
    name: 'Dell Inspiron 15',
    price: 549,
    stars: 4,
    reviews: 220,
    seller: 'PcComponentes',
    image:
      'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/inspiron-notebooks/15-3520/pdp/laptop-inspiron-15-3520-pdp-gallery-504x350-bk.psd?fmt=png-alpha&wid=570&hei=400'
  },
  {
    name: 'Huawei MateBook D15',
    price: 479,
    stars: 4,
    reviews: 340,
    seller: 'Huawei Store',
    image:
      'http://m.media-amazon.com/images/I/51PH9s+q0UL._UF894,1000_QL80_.jpg'
  },
  {
    name: 'Samsung Galaxy Book2',
    price: 529,
    stars: 4,
    reviews: 170,
    seller: 'Samsung Store',
    image:
      'https://images.samsung.com/is/image/samsung/p6pim/hk_en/feature/163944243/hk_en-feature-light--powerful--made-to-move-in-style-531376919?$FB_TYPE_A_MO_JPG$'
  },
  {
    name: 'LG Gram 16',
    price: 1199,
    stars: 5,
    reviews: 85,
    seller: 'LG Store',
    image: 'https://m.media-amazon.com/images/I/81pKId7SSYS.jpg'
  }
]

// Función para pintar productos
function renderProducts(list) {
  const gallery = document.getElementById('product-gallery')
  gallery.innerHTML = '' // Limpiar antes de renderizar

  list.forEach((product) => {
    const card = document.createElement('article')
    card.classList.add('product-card')

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p class="price">${product.price} €</p>
      <p>⭐ ${product.stars} | ${product.reviews} reseñas</p>
      <p><small>Vendido por: ${product.seller}</small></p>
    `

    gallery.appendChild(card)
  })
}

// Render inicial
renderProducts(products)

// Filtro por nombre
document.getElementById('searchInput').addEventListener('input', (e) => {
  const searchText = e.target.value.toLowerCase()
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(searchText)
  )
  renderProducts(filtered)
})
