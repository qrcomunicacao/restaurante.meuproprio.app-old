export type UserRole = 'cliente' | 'garcom' | 'cozinha' | 'gestor';

export interface VariationOption {
  id: string;
  name: string;
  priceDelta?: number;
}

export interface VariationGroup {
  id: string;
  title: string;
  subtitle?: string;
  required: boolean;
  min?: number;
  max?: number;
  options: VariationOption[];
}

export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  promoPrice?: number;
  categoryId: string;
  subcategory: string;
  image: string;
  badge?: string;
  tag?: string;
  variations?: VariationGroup[];
  suggestedIds?: string[];
  isAvailable?: boolean;
  likesCount?: number;
}

export interface Category {
  id: string;
  name: string;
  subtitle: string;
  logo: string;
  bannerImage?: string;
  subcategories: string[];
}

export interface CartItemVariation {
  groupId: string;
  groupTitle: string;
  optionId: string;
  optionName: string;
  priceDelta: number;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  unitPrice: number;
  totalPrice: number;
  quantity: number;
  image: string;
  variations: CartItemVariation[];
  notes?: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  image: string;
  variationsSummary?: string;
  notes?: string;
}

export interface Order {
  id: string;
  tableNumber: string;
  customerName: string;
  customerCpf?: string;
  customerId?: string;
  items: OrderItem[];
  subtotal: number;
  serviceFee: number;
  total: number;
  status: 'recebido' | 'preparando' | 'pronto' | 'entregue' | 'pago';
  createdAt: string; // ISO string or timestamp
  isWaiterOrder?: boolean;
}

export interface TableState {
  number: string;
  status: 'livre' | 'ocupada' | 'chamando_garcom' | 'pedindo_conta';
  area?: string;
  openedAt?: string;
  currentCustomers?: number;
  assignedWaiter?: string;
}

export interface RestaurantInfoData {
  name: string;
  cnpj?: string;
  address: string;
  phone?: string;
  whatsapp?: string;
  openingHours?: string;
  googleReviewUrl?: string;
  totalTables?: number;
  areas?: string[];
  bannerImage?: string;
  logoUrl?: string;
  serviceTaxRate?: number;
  pointsPerReal?: number;
  defaultTable?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  cpf: string;
  phone?: string;
  birthDate?: string;
  points: number;
  role: UserRole;
  avatarUrl?: string;
  memberSince?: string;
  likedProductIds?: string[];
  favoriteProductIds?: string[];
}

export interface StoryItem {
  id: string;
  title: string;
  badge: string;
  image: string;
  caption: string;
  linkAction?: string;
  mediaType?: 'image' | 'video';
  videoUrl?: string;
  buttonText?: string;
  buttonLink?: string;
  tag?: string;
  isRepeating?: boolean;
  repeatPeriod?: 'diario' | 'semanal' | 'mensal' | 'customizado';
  repeatTimes?: number; // 0 for infinite/continuous
  repeatDays?: string[]; // e.g. ['seg', 'qua', 'sex']
  createdAt?: string;
  expiresAt?: string; // 24h expiration
  isActive?: boolean;
  isUserStory?: boolean;
}
