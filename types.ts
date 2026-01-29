
export interface Product {
  id: string;
  name: string;
  category: 'Machinery' | 'Seeds';
  description: string;
  image: string;
}

export interface BusinessInfo {
  name: string;
  proprietor: string;
  location: string;
  gstNumber: string;
  established: string;
  turnover: string;
  natureOfBusiness: string;
}
