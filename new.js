interface ProductByFront {
  id: string;
  name: string;
  price: Number; //3000
  images: string[]; // ['https://~~', 'https://~~']
}

interface ProductByBack {
  productId: string;
  product: string;
  price: Number; //3000.00
  images: string[]; // ['/images/~', '/images/~']
}

class mapToViewProduct {
  constructor(data: productApiResponse) {}

  getPrice(price: string) {
    return price;
  }

  getImages(paths: string) {
    return paths.map((path) => `${process.env.NEXT_PUBLIC_IMAGE}/${path}`);
  }

  mapper(data: productApiResponse) {
    return {
      id: data.productId,
      name: data.product,
      price: getPrice(),
      images: getImages(),
    };
  }
}
