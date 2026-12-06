export interface Product {
  id: number;
  title: string;
  price: number;
  rating: number;
  discountPercentage: number;
  thumbnail: string;
  category: string;
}

export interface ProductReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface ProductDetails extends Product {
  description: string;
  brand: string;
  stock: number;
  images: string[];
  reviews: ProductReview[];
  availabilityStatus: string;
  warrantyInformation: string;
  shippingInformation: string;
  returnPolicy: string;
}
