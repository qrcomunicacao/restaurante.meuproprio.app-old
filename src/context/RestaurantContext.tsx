import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  CartItem,
  CartItemVariation,
  Category,
  Order,
  Product,
  StoryItem,
  TableState,
  UserProfile,
  UserRole,
} from '../types/restaurant';
import { CATEGORIES, PRODUCTS, RESTAURANT_INFO, STORIES } from '../data/mockData';
import { isSupabaseConfigured, getSupabaseConfig } from '../lib/supabase';
import { supabaseApi } from '../services/supabaseApi';

interface ToastState {
  message: string;
  submessage?: string;
  type?: 'success' | 'info' | 'error';
}

export type ManagerTab =
  | 'cadastro'
  | 'dados_restaurante'
  | 'cardapio'
  | 'indicadores'
  | 'mesas'
  | 'qrcodes'
  | 'stories'
  | 'atendimento'
  | 'supabase';

interface RestaurantContextType {
  // Navigation & Core States
  currentTable: string;
  setTableNumber: (num: string) => void;
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  currentUser: UserProfile | null;
  setCurrentUser: (u: UserProfile | null) => void;
  updateCurrentUser: (updated: Partial<UserProfile>) => void;

  // Manager Navigation
  managerTab: ManagerTab;
  setManagerTab: (tab: ManagerTab) => void;

  // Restaurant Info
  restaurantInfo: typeof RESTAURANT_INFO & {
    cnpj?: string;
    phone?: string;
    whatsapp?: string;
    openingHours?: string;
    googleReviewUrl?: string;
    totalTables?: number;
    areas?: string[];
  };
  updateRestaurantInfo: (
    updated: Partial<
      typeof RESTAURANT_INFO & {
        cnpj?: string;
        phone?: string;
        whatsapp?: string;
        openingHours?: string;
        googleReviewUrl?: string;
        totalTables?: number;
        areas?: string[];
      }
    >
  ) => void;

  // Categories & Subcategories
  categories: Category[];
  addCategory: (cat: Omit<Category, 'id'> & { id?: string }) => void;
  updateCategory: (id: string, updated: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  addSubcategory: (categoryId: string, subcategoryName: string) => void;
  deleteSubcategory: (categoryId: string, subcategoryName: string) => void;

  // Salon Areas & Table Quantity
  salonAreas: string[];
  addSalonArea: (name: string) => void;
  removeSalonArea: (name: string) => void;
  setTotalTablesCount: (count: number) => void;
  updateTableArea: (tableNum: string, area: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (
    product: Product,
    quantity: number,
    variations: CartItemVariation[],
    notes?: string
  ) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartItemQty: (cartItemId: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartItemCount: number;

  // Orders & Bill
  orders: Order[];
  placeOrder: (tableNum?: string, customCpf?: string, customName?: string) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  markOrderDelivered: (orderId: string) => void;
  readyOrders: Order[];
  tableOrders: Order[];
  getTableOrders: (tableNum: string) => Order[];
  getTableTotal: (tableNum: string) => {
    subtotal: number;
    serviceFee: number;
    total: number;
    count: number;
  };
  allTableItemsTotal: number;
  allTableServiceFee: number;
  allTableGrandTotal: number;
  myItemsTotal: number;
  myServiceFee: number;
  myGrandTotal: number;
  hasActiveOrdersForTable: boolean;

  // Table Management
  tables: Record<string, TableState>;
  callWaiter: (tableNum?: string) => void;
  requestBill: (tableNum?: string) => void;
  payBill: (tableNum: string, method: string, discountPoints?: number) => void;

  // Products
  products: Product[];
  toggleProductAvailability: (id: string) => void;
  addProduct: (product: Omit<Product, 'id'> & { id?: string }) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Likes & Favorites
  userLikes: string[];
  userFavorites: string[];
  toggleLikeProduct: (productId: string) => void;
  toggleFavoriteProduct: (productId: string) => void;
  isProductLiked: (productId: string) => boolean;
  isProductFavorite: (productId: string) => boolean;
  getProductLikes: (productId: string) => number;

  // Stories (Gestor & Promoções)
  stories: StoryItem[];
  addStory: (story: Omit<StoryItem, 'id'>) => void;
  updateStory: (id: string, updated: Partial<StoryItem>) => void;
  deleteStory: (id: string) => void;
  toggleStoryActive: (id: string) => void;

  // UI Modals & Views
  activeCategory: string | null;
  setActiveCategory: (catId: string | null) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (p: Product | null) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isTableModalOpen: boolean;
  setIsTableModalOpen: (open: boolean) => void;
  isBillOpen: boolean;
  setIsBillOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isStoriesOpen: boolean;
  setIsStoriesOpen: (open: boolean) => void;
  currentStoryIndex: number;
  setCurrentStoryIndex: (idx: number) => void;
  isRememberStoriesOpen: boolean;
  setIsRememberStoriesOpen: (open: boolean) => void;
  isLoyaltyOpen: boolean;
  setIsLoyaltyOpen: (open: boolean) => void;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
  isProfileEditModalOpen: boolean;
  setIsProfileEditModalOpen: (open: boolean) => void;
  isHistoryModalOpen: boolean;
  setIsHistoryModalOpen: (open: boolean) => void;
  isRestaurantInfoModalOpen: boolean;
  setIsRestaurantInfoModalOpen: (open: boolean) => void;
  orderSentModalOrder: Order | null;
  setOrderSentModalOrder: (o: Order | null) => void;

  // Search & Filters
  searchQuery: string;
  setSearchQuery: (q: string) => void;

  // Toast
  toast: ToastState | null;
  showToast: (message: string, submessage?: string, type?: 'success' | 'info') => void;
  hideToast: () => void;

  // Authentication
  loginUser: (identifier: string, pass: string) => boolean;
  registerUser: (data: {
    name: string;
    email: string;
    cpf: string;
    phone?: string;
    birthDate?: string;
  }) => UserProfile;
  logout: () => void;
  quickSwitchToUser: (role: UserRole) => void;

  // Supabase Database
  isSupabaseConfigured: boolean;
  supabaseConfig: { isConfigured: boolean; url: string; hasAnonKey: boolean };
  syncWithSupabase: () => Promise<void>;
  isSyncingSupabase: boolean;
  uploadAllDataToSupabase: () => Promise<{ success: boolean; message: string; details?: any }>;
  isUploadingSupabase: boolean;
}

const RestaurantContext = createContext<RestaurantContextType | null>(null);

const SEED_USERS: UserProfile[] = [
  {
    id: 'user-client-1',
    name: 'Rafael Silveira',
    email: 'rafael.silveira@gmail.com',
    cpf: '447.371.870-03',
    phone: '(11) 98765-4321',
    birthDate: '15/04/1992',
    memberSince: '4 meses',
    points: 340,
    role: 'cliente',
    avatarUrl:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    likedProductIds: ['esfiha-aberta-carne', 'limonada-hassan', 'kibe-frito-unidade'],
    favoriteProductIds: ['rodizio-arabe-individual', 'limonada-hassan', 'trio-de-pastas'],
  },
  {
    id: 'user-waiter-1',
    name: 'Marcos Vinícius (Garçom)',
    email: 'marcos.garcom@restaurantehassan.com.br',
    cpf: '222.333.444-55',
    phone: '(11) 97123-4567',
    points: 120,
    role: 'garcom',
  },
  {
    id: 'user-chef-1',
    name: 'Chef Rodrigo (Cozinha)',
    email: 'cozinha@restaurantehassan.com.br',
    cpf: '333.444.555-66',
    phone: '(11) 96234-5678',
    points: 0,
    role: 'cozinha',
  },
  {
    id: 'user-manager-1',
    name: 'Renata Souza (Gerente)',
    email: 'gestor@restaurantehassan.com.br',
    cpf: '999.888.777-00',
    phone: '(11) 95345-6789',
    points: 580,
    role: 'gestor',
  },
];

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-seed-1',
    tableNumber: '39',
    customerName: 'Rafael Silveira',
    customerCpf: '447.371.870-03',
    customerId: 'user-client-1',
    items: [
      {
        id: 'ord-item-1',
        productId: 'rodizio-arabe-individual',
        name: 'RODÍZIO ÁRABE COMPLETO (INDIVIDUAL)',
        quantity: 2,
        unitPrice: 99.9,
        totalPrice: 199.8,
        image:
          'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80',
      },
      {
        id: 'ord-item-2',
        productId: 'limonada-hassan',
        name: 'LIMONADA SUÍÇA HASSAN',
        quantity: 2,
        unitPrice: 16.0,
        totalPrice: 32.0,
        image:
          'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80',
      },
      {
        id: 'ord-item-3',
        productId: 'kibe-frito-unidade',
        name: 'KIBE FRITO (UNIDADE)',
        quantity: 3,
        unitPrice: 12.0,
        totalPrice: 36.0,
        image:
          'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=600&auto=format&fit=crop&q=80',
      },
    ],
    subtotal: 267.8,
    serviceFee: 34.81,
    total: 302.61,
    status: 'entregue',
    createdAt: '20:15',
  },
  {
    id: 'ord-seed-2',
    tableNumber: '12',
    customerName: 'Felipe Amorim',
    items: [
      {
        id: 'ord-item-4',
        productId: 'rodizio-arabe-individual',
        name: 'RODÍZIO ÁRABE COMPLETO (INDIVIDUAL)',
        quantity: 2,
        unitPrice: 99.9,
        totalPrice: 199.8,
        image:
          'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80',
      },
    ],
    subtotal: 199.8,
    serviceFee: 25.97,
    total: 225.77,
    status: 'preparando',
    createdAt: '21:40',
  },
  {
    id: 'ord-seed-3',
    tableNumber: '05',
    customerName: 'Camila Torres',
    items: [
      {
        id: 'ord-item-5',
        productId: 'trio-de-pastas',
        name: 'TRIO DE PASTAS COM PÃO SÍRIO',
        quantity: 1,
        unitPrice: 59.0,
        totalPrice: 59.0,
        image:
          'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=600&auto=format&fit=crop&q=80',
      },
      {
        id: 'ord-item-6',
        productId: 'esfiha-aberta-carne',
        name: 'ESFIHA ABERTA DE CARNE',
        quantity: 4,
        unitPrice: 9.5,
        totalPrice: 38.0,
        image:
          'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&auto=format&fit=crop&q=80',
      },
    ],
    subtotal: 97.0,
    serviceFee: 12.61,
    total: 109.61,
    status: 'recebido',
    createdAt: '21:48',
  },
  {
    id: 'ord-seed-past-1',
    tableNumber: '18',
    customerName: 'Rafael Silveira',
    customerCpf: '447.371.870-03',
    customerId: 'user-client-1',
    items: [
      {
        id: 'ord-past-1',
        productId: 'rodizio-arabe-individual',
        name: 'RODÍZIO ÁRABE COMPLETO (INDIVIDUAL)',
        quantity: 3,
        unitPrice: 99.9,
        totalPrice: 299.7,
        image:
          'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80',
      },
      {
        id: 'ord-past-2',
        productId: 'limonada-hassan',
        name: 'LIMONADA SUÍÇA HASSAN',
        quantity: 3,
        unitPrice: 16.0,
        totalPrice: 48.0,
        image:
          'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80',
      },
      {
        id: 'ord-past-3',
        productId: 'esfiha-aberta-carne',
        name: 'ESFIHA ABERTA DE CARNE',
        quantity: 5,
        unitPrice: 9.5,
        totalPrice: 47.5,
        image:
          'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&auto=format&fit=crop&q=80',
      },
    ],
    subtotal: 395.2,
    serviceFee: 51.38,
    total: 446.58,
    status: 'pago',
    createdAt: 'Ontem, 21:10',
  },
  {
    id: 'ord-seed-past-2',
    tableNumber: '02',
    customerName: 'Rafael Silveira',
    customerCpf: '447.371.870-03',
    customerId: 'user-client-1',
    items: [
      {
        id: 'ord-past-4',
        productId: 'rodizio-arabe-individual',
        name: 'RODÍZIO ÁRABE COMPLETO (INDIVIDUAL)',
        quantity: 2,
        unitPrice: 99.9,
        totalPrice: 199.8,
        image:
          'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80',
      },
      {
        id: 'ord-past-5',
        productId: 'limonada-hassan',
        name: 'LIMONADA SUÍÇA HASSAN',
        quantity: 2,
        unitPrice: 16.0,
        totalPrice: 32.0,
        image:
          'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80',
      },
      {
        id: 'ord-past-6',
        productId: 'trio-de-pastas',
        name: 'TRIO DE PASTAS COM PÃO SÍRIO',
        quantity: 1,
        unitPrice: 59.0,
        totalPrice: 59.0,
        image:
          'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=600&auto=format&fit=crop&q=80',
      },
    ],
    subtotal: 290.8,
    serviceFee: 37.8,
    total: 328.6,
    status: 'pago',
    createdAt: '12/08/2026',
  },
];

export const RestaurantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Read table from URL if present (e.g. /mesa/001 or ?mesa=39)
  const getInitialTable = (): string => {
    try {
      const path = window.location.pathname;
      const match = path.match(/\/mesa\/([0-9a-zA-Z]+)/i);
      if (match && match[1]) {
        return match[1].padStart(2, '0');
      }
      const params = new URLSearchParams(window.location.search);
      const queryMesa = params.get('mesa');
      if (queryMesa) {
        return queryMesa.padStart(2, '0');
      }
    } catch {
      // fallback
    }
    return RESTAURANT_INFO.defaultTable;
  };

  const [currentTable, setCurrentTableState] = useState<string>(getInitialTable);
  const [currentRole, setRole] = useState<UserRole>('cliente');
  const [managerTab, setManagerTab] = useState<ManagerTab>('cardapio');

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('hassan_current_user');
    return saved ? JSON.parse(saved) : SEED_USERS[0];
  });

  const [cart, setCart] = useState<CartItem[]>([]);

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('hassan_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('hassan_products');
    return saved ? JSON.parse(saved) : PRODUCTS;
  });

  // Likes & Favorites
  const [userLikes, setUserLikes] = useState<string[]>(() => {
    const saved = localStorage.getItem('hassan_user_likes');
    return saved ? JSON.parse(saved) : ['esfiha-aberta-carne', 'limonada-hassan', 'kibe-frito-unidade'];
  });

  const [userFavorites, setUserFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('hassan_user_favorites');
    return saved
      ? JSON.parse(saved)
      : ['rodizio-arabe-individual', 'limonada-hassan', 'trio-de-pastas'];
  });

  const [likesCounts, setLikesCounts] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('hassan_likes_count');
    return saved
      ? JSON.parse(saved)
      : {
          'rodizio-arabe-individual': 94,
          'limonada-hassan': 78,
          'esfiha-aberta-carne': 63,
          'trio-de-pastas': 42,
          'kibe-frito-unidade': 51,
          'shawarma-mignon': 36,
        };
  });

  // Stories (Promotions & Updates)
  const [stories, setStories] = useState<StoryItem[]>(() => {
    const saved = localStorage.getItem('hassan_stories');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return STORIES.map((s, idx) => ({
      ...s,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      isActive: true,
      mediaType: 'image',
      tag: idx === 0 ? 'RODÍZIO' : idx === 1 ? 'ESPECIAL' : 'NOVIDADE',
      buttonText: 'Ver Detalhes',
      isRepeating: false,
    }));
  });

  // Categories & Subcategories
  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('hassan_categories');
    return saved ? JSON.parse(saved) : CATEGORIES;
  });

  // Salon Areas
  const [salonAreas, setSalonAreas] = useState<string[]>(() => {
    const saved = localStorage.getItem('hassan_salon_areas');
    return saved ? JSON.parse(saved) : ['Salão Principal', 'Varanda', 'Deck Externo', 'Área VIP'];
  });

  // Restaurant Information
  const [restaurantInfo, setRestaurantInfo] = useState(() => {
    const saved = localStorage.getItem('hassan_restaurant_info');
    return saved
      ? JSON.parse(saved)
      : {
          ...RESTAURANT_INFO,
          cnpj: '38.452.912/0001-44',
          phone: '(11) 3842-1200',
          whatsapp: '(11) 99876-5432',
          openingHours: 'Segunda a Domingo: 11h30 às 23h30',
          googleReviewUrl: 'https://g.page/r/restaurantehassan/review',
          totalTables: 40,
          areas: ['Salão Principal', 'Varanda', 'Deck Externo', 'Área VIP'],
        };
  });

  const [tables, setTables] = useState<Record<string, TableState>>(() => {
    const saved = localStorage.getItem('hassan_tables');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {}
    }
    const initialMap: Record<string, TableState> = {};
    for (let i = 1; i <= 40; i++) {
      const num = i.toString().padStart(2, '0');
      initialMap[num] = {
        number: num,
        status:
          i === 39 || i === 12 || i === 5
            ? 'ocupada'
            : i === 7
            ? 'chamando_garcom'
            : i === 18
            ? 'pedindo_conta'
            : 'livre',
        area: i <= 15 ? 'Salão Principal' : i <= 25 ? 'Varanda' : i <= 35 ? 'Deck Externo' : 'Área VIP',
        openedAt: i === 39 ? '20:15' : i === 12 ? '21:00' : undefined,
        currentCustomers: i === 39 ? 3 : i === 12 ? 4 : i === 5 ? 2 : 0,
      };
    }
    return initialMap;
  });

  // Modals & Navigation
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [isBillOpen, setIsBillOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isStoriesOpen, setIsStoriesOpen] = useState(false);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [isRememberStoriesOpen, setIsRememberStoriesOpen] = useState(false);
  const [isLoyaltyOpen, setIsLoyaltyOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isProfileEditModalOpen, setIsProfileEditModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [isRestaurantInfoModalOpen, setIsRestaurantInfoModalOpen] = useState(false);
  const [orderSentModalOrder, setOrderSentModalOrder] = useState<Order | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<ToastState | null>(null);

  // Supabase Database States & Sync
  const [isSyncingSupabase, setIsSyncingSupabase] = useState(false);
  const [isUploadingSupabase, setIsUploadingSupabase] = useState(false);
  const supabaseConfig = getSupabaseConfig();

  const syncWithSupabase = async () => {
    if (!isSupabaseConfigured) return;
    setIsSyncingSupabase(true);
    try {
      const [remoteCategories, remoteProducts, remoteOrders, remoteTables, remoteStories, remoteInfo] = await Promise.all([
        supabaseApi.fetchCategories(),
        supabaseApi.fetchProducts(),
        supabaseApi.fetchOrders(),
        supabaseApi.fetchTables(),
        supabaseApi.fetchStories(),
        supabaseApi.fetchRestaurantInfo(),
      ]);

      if (remoteCategories && remoteCategories.length > 0) {
        setCategories(remoteCategories);
      }
      if (remoteProducts && remoteProducts.length > 0) {
        setProducts(remoteProducts);
      }
      if (remoteOrders && remoteOrders.length > 0) {
        setOrders(remoteOrders);
      }
      if (remoteTables && Object.keys(remoteTables).length > 0) {
        setTables((prev) => ({ ...prev, ...remoteTables }));
      }
      if (remoteStories && remoteStories.length > 0) {
        setStories(remoteStories);
      }
      if (remoteInfo) {
        setRestaurantInfo((prev: any) => ({ ...prev, ...remoteInfo }));
        if (remoteInfo.areas && remoteInfo.areas.length > 0) {
          setSalonAreas(remoteInfo.areas);
        }
      }
    } catch (e) {
      console.warn('[Supabase] Erro ao sincronizar dados:', e);
    } finally {
      setIsSyncingSupabase(false);
    }
  };

  const uploadAllDataToSupabase = async () => {
    if (!isSupabaseConfigured) {
      showToast(
        'Supabase não configurado',
        'Configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY nos Secrets.',
        'info'
      );
      return { success: false, message: 'Supabase não configurado' };
    }

    setIsUploadingSupabase(true);
    try {
      const res = await supabaseApi.uploadAllSystemData({
        restaurantInfo: {
          ...restaurantInfo,
          totalTables: Object.keys(tables).length,
          areas: salonAreas,
        },
        categories,
        products,
        tables: Object.values(tables),
        stories,
      });

      if (res.success) {
        showToast(
          'Dados enviados ao Supabase!',
          `${res.categoriesCount} categorias, ${res.productsCount} pratos, ${res.tablesCount} mesas e ${res.storiesCount} stories gravados.`,
          'success'
        );
        return {
          success: true,
          message: 'Dados enviados com sucesso ao Supabase',
          details: res,
        };
      } else {
        const errMsg = res.errors.join('; ') || 'Algumas tabelas podem precisar ser criadas primeiro.';
        showToast('Aviso ao enviar dados', errMsg.slice(0, 80), 'info');
        return {
          success: false,
          message: errMsg,
          details: res,
        };
      }
    } catch (e: any) {
      showToast('Erro ao subir dados', e?.message || 'Falha de conexão', 'info');
      return {
        success: false,
        message: e?.message || 'Erro inesperado',
      };
    } finally {
      setIsUploadingSupabase(false);
    }
  };

  useEffect(() => {
    if (isSupabaseConfigured) {
      syncWithSupabase();

      // Realtime listener for incoming orders
      const unsubscribeOrders = supabaseApi.subscribeToOrders(
        (updatedOrder) => {
          setOrders((prev) =>
            prev.map((o) => (o.id === updatedOrder.id ? { ...o, ...updatedOrder } : o))
          );
        },
        (insertedOrder) => {
          setOrders((prev) => {
            if (prev.some((o) => o.id === insertedOrder.id)) return prev;
            return [insertedOrder, ...prev];
          });
        }
      );

      // Realtime listener for table changes
      const unsubscribeTables = supabaseApi.subscribeToTables((updatedTable) => {
        setTables((prev) => ({
          ...prev,
          [updatedTable.number]: updatedTable,
        }));
      });

      // Realtime listener for products
      const unsubscribeProducts = supabaseApi.subscribeToProducts(
        (updatedProd) => {
          setProducts((prev) => {
            const exists = prev.some((p) => p.id === updatedProd.id);
            if (exists) return prev.map((p) => (p.id === updatedProd.id ? updatedProd : p));
            return [updatedProd, ...prev];
          });
        },
        (deletedId) => {
          setProducts((prev) => prev.filter((p) => p.id !== deletedId));
        }
      );

      // Realtime listener for categories
      const unsubscribeCategories = supabaseApi.subscribeToCategories(
        (updatedCat) => {
          setCategories((prev) => {
            const exists = prev.some((c) => c.id === updatedCat.id);
            if (exists) return prev.map((c) => (c.id === updatedCat.id ? updatedCat : c));
            return [...prev, updatedCat];
          });
        },
        (deletedId) => {
          setCategories((prev) => prev.filter((c) => c.id !== deletedId));
        }
      );

      // Realtime listener for stories
      const unsubscribeStories = supabaseApi.subscribeToStories(
        (updatedStory) => {
          setStories((prev) => {
            const exists = prev.some((s) => s.id === updatedStory.id);
            if (exists) return prev.map((s) => (s.id === updatedStory.id ? updatedStory : s));
            return [updatedStory, ...prev];
          });
        },
        (deletedId) => {
          setStories((prev) => prev.filter((s) => s.id !== deletedId));
        }
      );

      // Realtime listener for restaurant info
      const unsubscribeInfo = supabaseApi.subscribeToRestaurantInfo((updatedInfo) => {
        setRestaurantInfo((prev: any) => ({ ...prev, ...updatedInfo }));
      });

      return () => {
        unsubscribeOrders();
        unsubscribeTables();
        unsubscribeProducts();
        unsubscribeCategories();
        unsubscribeStories();
        unsubscribeInfo();
      };
    }
  }, []);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('hassan_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('hassan_salon_areas', JSON.stringify(salonAreas));
  }, [salonAreas]);

  useEffect(() => {
    localStorage.setItem('hassan_tables', JSON.stringify(tables));
  }, [tables]);

  useEffect(() => {
    localStorage.setItem('hassan_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('hassan_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('hassan_stories', JSON.stringify(stories));
  }, [stories]);

  useEffect(() => {
    localStorage.setItem('hassan_user_likes', JSON.stringify(userLikes));
  }, [userLikes]);

  useEffect(() => {
    localStorage.setItem('hassan_user_favorites', JSON.stringify(userFavorites));
  }, [userFavorites]);

  useEffect(() => {
    localStorage.setItem('hassan_likes_count', JSON.stringify(likesCounts));
  }, [likesCounts]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('hassan_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('hassan_current_user');
    }
  }, [currentUser]);

  const setTableNumber = (num: string) => {
    const formatted = num.replace(/\D/g, '').slice(-3) || '01';
    setCurrentTableState(formatted);
    window.history.replaceState(null, '', `/mesa/${formatted}`);
  };

  const showToast = (message: string, submessage?: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, submessage, type });
  };

  const hideToast = () => {
    setToast(null);
  };

  const updateCurrentUser = (updated: Partial<UserProfile>) => {
    if (!currentUser) return;
    const next = { ...currentUser, ...updated };
    setCurrentUser(next);
    showToast('Dados cadastrais atualizados!', undefined, 'success');
  };

  const updateRestaurantInfo = (
    updated: Partial<
      typeof RESTAURANT_INFO & {
        cnpj?: string;
        phone?: string;
        whatsapp?: string;
        openingHours?: string;
        googleReviewUrl?: string;
        totalTables?: number;
        areas?: string[];
      }
    >
  ) => {
    setRestaurantInfo((prev: any) => {
      const next = { ...prev, ...updated };
      localStorage.setItem('hassan_restaurant_info', JSON.stringify(next));
      if (isSupabaseConfigured) {
        supabaseApi.saveRestaurantInfo(next);
      }
      return next;
    });
    showToast('Dados do restaurante salvos!', undefined, 'success');
  };

  // Likes & Favorites logic
  const toggleLikeProduct = (productId: string) => {
    setUserLikes((prev) => {
      const isAlready = prev.includes(productId);
      const next = isAlready ? prev.filter((id) => id !== productId) : [...prev, productId];
      setLikesCounts((c) => ({
        ...c,
        [productId]: Math.max(0, (c[productId] || 15) + (isAlready ? -1 : 1)),
      }));
      showToast(isAlready ? 'Curtida removida' : 'Você curtiu este prato! ❤️', undefined, 'info');
      return next;
    });
  };

  const toggleFavoriteProduct = (productId: string) => {
    setUserFavorites((prev) => {
      const isAlready = prev.includes(productId);
      const next = isAlready ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(
        isAlready ? 'Removido dos favoritos' : 'Adicionado aos seus favoritos! ⭐',
        undefined,
        'success'
      );
      return next;
    });
  };

  const isProductLiked = (productId: string) => userLikes.includes(productId);
  const isProductFavorite = (productId: string) => userFavorites.includes(productId);
  const getProductLikes = (productId: string) => likesCounts[productId] || 15;

  // Stories Management (Gestor)
  const addStory = (newStory: Omit<StoryItem, 'id'>) => {
    const id = `story-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;
    const fullStory: StoryItem = {
      ...newStory,
      id,
      createdAt: newStory.createdAt || new Date().toISOString(),
      expiresAt:
        newStory.expiresAt || new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      isActive: newStory.isActive !== false,
      mediaType: newStory.mediaType || 'image',
    };
    setStories((prev) => [fullStory, ...prev]);
    if (isSupabaseConfigured) {
      supabaseApi.upsertStory(fullStory);
    }
    showToast('Story Publicado!', 'Disponível no cardápio pelas próximas 24h', 'success');
  };

  const updateStory = (id: string, updated: Partial<StoryItem>) => {
    setStories((prev) => {
      const next = prev.map((s) => (s.id === id ? { ...s, ...updated } : s));
      const target = next.find((s) => s.id === id);
      if (target && isSupabaseConfigured) {
        supabaseApi.upsertStory(target);
      }
      return next;
    });
    showToast('Story Atualizado', 'Alterações salvas com sucesso', 'success');
  };

  const deleteStory = (id: string) => {
    setStories((prev) => prev.filter((s) => s.id !== id));
    if (isSupabaseConfigured) {
      supabaseApi.deleteStory(id);
    }
    showToast('Story Removido', 'Story excluído com sucesso', 'info');
  };

  const toggleStoryActive = (id: string) => {
    setStories((prev) => {
      const next = prev.map((s) => (s.id === id ? { ...s, isActive: !s.isActive } : s));
      const target = next.find((s) => s.id === id);
      if (target && isSupabaseConfigured) {
        supabaseApi.upsertStory(target);
      }
      return next;
    });
  };

  // Product CRUD
  const toggleProductAvailability = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const updated = !p.isAvailable;
          const nextProduct = { ...p, isAvailable: updated };
          if (isSupabaseConfigured) {
            supabaseApi.upsertProduct(nextProduct);
          }
          showToast(
            updated ? 'Item Ativado' : 'Item Pausado',
            `${p.name} agora está ${updated ? 'disponível' : 'indisponível'}.`,
            'info'
          );
          return nextProduct;
        }
        return p;
      })
    );
  };

  const addProduct = (newProd: Omit<Product, 'id'> & { id?: string }) => {
    const id =
      newProd.id ||
      newProd.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
        '-' +
        Date.now().toString().slice(-4);
    const fullProduct: Product = {
      ...newProd,
      id,
      isAvailable: newProd.isAvailable !== false,
    };
    setProducts((prev) => [fullProduct, ...prev]);
    if (isSupabaseConfigured) {
      supabaseApi.upsertProduct(fullProduct);
    }
    showToast('Prato Cadastrado!', `${fullProduct.name} foi adicionado ao cardápio.`, 'success');
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts((prev) => {
      const next = prev.map((p) => (p.id === id ? { ...p, ...updated } : p));
      const target = next.find((p) => p.id === id);
      if (target && isSupabaseConfigured) {
        supabaseApi.upsertProduct(target);
      }
      return next;
    });
    showToast('Prato Atualizado!', 'As informações foram salvas com sucesso.', 'success');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (isSupabaseConfigured) {
      supabaseApi.deleteProduct(id);
    }
    showToast('Prato Removido', 'O item foi excluído do cardápio.', 'info');
  };

  // Categories & Subcategories CRUD
  const addCategory = (cat: Omit<Category, 'id'> & { id?: string }) => {
    const id = cat.id || cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newCategory: Category = {
      ...cat,
      id,
      subcategories: cat.subcategories || [],
    };
    setCategories((prev) => [...prev, newCategory]);
    if (isSupabaseConfigured) {
      supabaseApi.upsertCategory(newCategory);
    }
    showToast('Categoria Criada!', `${newCategory.name} foi adicionada ao cardápio.`, 'success');
  };

  const updateCategory = (id: string, updated: Partial<Category>) => {
    setCategories((prev) => {
      const next = prev.map((c) => (c.id === id ? { ...c, ...updated } : c));
      const target = next.find((c) => c.id === id);
      if (target && isSupabaseConfigured) {
        supabaseApi.upsertCategory(target);
      }
      return next;
    });
    showToast('Categoria Atualizada!', 'Alterações salvas com sucesso.', 'success');
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    if (isSupabaseConfigured) {
      supabaseApi.deleteCategory(id);
    }
    showToast('Categoria Removida', 'Categoria excluída com sucesso.', 'info');
  };

  const addSubcategory = (categoryId: string, subcategoryName: string) => {
    const trimmed = subcategoryName.trim();
    if (!trimmed) return;
    setCategories((prev) => {
      const next = prev.map((c) => {
        if (c.id === categoryId) {
          if (c.subcategories.includes(trimmed)) return c;
          const updatedSub = [...c.subcategories, trimmed];
          const updatedCat = { ...c, subcategories: updatedSub };
          if (isSupabaseConfigured) {
            supabaseApi.upsertCategory(updatedCat);
          }
          return updatedCat;
        }
        return c;
      });
      return next;
    });
    showToast('Subcategoria Adicionada!', `${trimmed} agora faz parte da categoria.`, 'success');
  };

  const deleteSubcategory = (categoryId: string, subcategoryName: string) => {
    setCategories((prev) => {
      const next = prev.map((c) => {
        if (c.id === categoryId) {
          const updatedSub = c.subcategories.filter((s) => s !== subcategoryName);
          const updatedCat = { ...c, subcategories: updatedSub };
          if (isSupabaseConfigured) {
            supabaseApi.upsertCategory(updatedCat);
          }
          return updatedCat;
        }
        return c;
      });
      return next;
    });
    showToast('Subcategoria Removida', `${subcategoryName} foi removida.`, 'info');
  };

  // Salon Areas & Table Quantity CRUD
  const addSalonArea = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed || salonAreas.includes(trimmed)) return;
    const nextAreas = [...salonAreas, trimmed];
    setSalonAreas(nextAreas);
    updateRestaurantInfo({ areas: nextAreas });
    showToast('Área Adicionada!', `Área "${trimmed}" cadastrada com sucesso.`, 'success');
  };

  const removeSalonArea = (name: string) => {
    const nextAreas = salonAreas.filter((a) => a !== name);
    setSalonAreas(nextAreas);
    updateRestaurantInfo({ areas: nextAreas });
    showToast('Área Removida', `Área "${name}" removida.`, 'info');
  };

  const setTotalTablesCount = (newCount: number) => {
    const count = Math.max(1, Math.min(200, newCount));
    setTables((prev) => {
      const nextMap: Record<string, TableState> = {};
      for (let i = 1; i <= count; i++) {
        const num = i.toString().padStart(2, '0');
        if (prev[num]) {
          nextMap[num] = prev[num];
        } else {
          nextMap[num] = {
            number: num,
            status: 'livre',
            area: salonAreas[0] || 'Salão Principal',
            currentCustomers: 0,
          };
        }
      }
      if (isSupabaseConfigured) {
        supabaseApi.upsertTablesBulk(Object.values(nextMap));
      }
      return nextMap;
    });

    updateRestaurantInfo({ totalTables: count });
    showToast('Mesas Atualizadas!', `Total de mesas ajustado para ${count}.`, 'success');
  };

  const updateTableArea = (tableNum: string, area: string) => {
    setTables((prev) => {
      if (!prev[tableNum]) return prev;
      const updated = { ...prev[tableNum], area };
      const next = { ...prev, [tableNum]: updated };
      if (isSupabaseConfigured) {
        supabaseApi.updateTable(updated);
      }
      return next;
    });
    showToast('Mesa Atualizada', `Mesa ${tableNum} vinculada à área "${area}".`, 'info');
  };

  // Cart operations
  const addToCart = (
    product: Product,
    quantity: number,
    variations: CartItemVariation[],
    notes?: string
  ) => {
    const variationsDelta = variations.reduce((sum, v) => sum + (v.priceDelta || 0), 0);
    const effectiveBasePrice =
      product.promoPrice && product.promoPrice > 0 ? product.promoPrice : product.price;
    const unitPrice = effectiveBasePrice + variationsDelta;
    const totalPrice = unitPrice * quantity;

    const cartItemId = `${product.id}-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 6)}`;

    const newItem: CartItem = {
      cartItemId,
      productId: product.id,
      name: product.name,
      unitPrice,
      totalPrice,
      quantity,
      image: product.image,
      variations,
      notes,
    };

    setCart((prev) => [...prev, newItem]);
    showToast(
      'Adicionado ao pedido!',
      `${quantity}x ${product.name} foi colocado na comanda.`,
      'success'
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const updateCartItemQty = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartItemId === cartItemId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            return {
              ...item,
              quantity: newQty,
              totalPrice: item.unitPrice * newQty,
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Orders operations
  const placeOrder = (
    customTableNum?: string,
    customCpf?: string,
    customName?: string
  ): Order => {
    const tableNum = customTableNum || currentTable;
    const customerName = customName || currentUser?.name || 'Cliente';
    const customerCpf = customCpf || currentUser?.cpf;

    const subtotal = cartTotal;
    const serviceFee = subtotal * RESTAURANT_INFO.serviceTaxRate;
    const total = subtotal + serviceFee;

    const orderId = `ord-${Date.now().toString(36)}`;
    const newOrder: Order = {
      id: orderId,
      tableNumber: tableNum,
      customerName,
      customerCpf,
      customerId: currentUser?.id,
      items: cart.map((c) => ({
        id: `oi-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        productId: c.productId,
        name: c.name,
        quantity: c.quantity,
        unitPrice: c.unitPrice,
        totalPrice: c.totalPrice,
        image: c.image,
        variationsSummary: c.variations.map((v) => v.optionName).join(', '),
        notes: c.notes,
      })),
      subtotal,
      serviceFee,
      total,
      status: 'recebido',
      createdAt: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      isWaiterOrder: currentRole === 'garcom' || currentRole === 'gestor',
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();

    const tableUpdate: TableState = {
      ...(tables[tableNum] || { number: tableNum }),
      status: 'ocupada',
      openedAt: tables[tableNum]?.openedAt || newOrder.createdAt,
    };

    // Update table state
    setTables((prev) => ({
      ...prev,
      [tableNum]: tableUpdate,
    }));

    if (isSupabaseConfigured) {
      supabaseApi.createOrder(newOrder);
      supabaseApi.updateTable(tableUpdate);
    }

    // Award loyalty points
    if (currentUser) {
      const earned = Math.floor(subtotal * RESTAURANT_INFO.pointsPerReal);
      setCurrentUser((prevUser) => {
        if (!prevUser) return null;
        const updated = {
          ...prevUser,
          points: prevUser.points + earned,
        };
        if (isSupabaseConfigured) {
          supabaseApi.upsertUserProfile(updated);
        }
        return updated;
      });
    }

    setOrderSentModalOrder(newOrder);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          return { ...o, status };
        }
        return o;
      })
    );
    if (isSupabaseConfigured) {
      supabaseApi.updateOrderStatus(orderId, status);
    }
  };

  const markOrderDelivered = (orderId: string) => {
    updateOrderStatus(orderId, 'entregue');
    showToast('Pedido Entregue', 'O garçom serviu os itens na mesa.', 'success');
  };

  const readyOrders = orders.filter((o) => o.status === 'pronto');

  const tableOrders = orders.filter(
    (o) => o.tableNumber === currentTable && o.status !== 'pago'
  );

  const getTableOrders = (tableNum: string) => {
    return orders.filter((o) => o.tableNumber === tableNum && o.status !== 'pago');
  };

  const getTableTotal = (tableNum: string) => {
    const list = getTableOrders(tableNum);
    const subtotal = list.reduce((sum, o) => sum + o.subtotal, 0);
    const serviceFee = list.reduce((sum, o) => sum + o.serviceFee, 0);
    const total = subtotal + serviceFee;
    const count = list.reduce(
      (sum, o) => sum + o.items.reduce((s, it) => s + it.quantity, 0),
      0
    );
    return { subtotal, serviceFee, total, count };
  };

  // Table wide calculations
  const allTableItemsTotal = tableOrders.reduce((sum, o) => sum + o.subtotal, 0);
  const allTableServiceFee = tableOrders.reduce((sum, o) => sum + o.serviceFee, 0);
  const allTableGrandTotal = allTableItemsTotal + allTableServiceFee;

  // Personal user calculations
  const myOrders = tableOrders.filter(
    (o) =>
      o.customerId === currentUser?.id ||
      (currentUser?.name && o.customerName === currentUser.name)
  );
  const myItemsTotal = myOrders.reduce((sum, o) => sum + o.subtotal, 0);
  const myServiceFee = myOrders.reduce((sum, o) => sum + o.serviceFee, 0);
  const myGrandTotal = myItemsTotal + myServiceFee;

  const hasActiveOrdersForTable = tableOrders.length > 0;

  // Waiter & Bill Actions
  const callWaiter = (tableNum?: string) => {
    const num = tableNum || currentTable;
    const updated: TableState = {
      ...(tables[num] || { number: num }),
      status: 'chamando_garcom',
    };
    setTables((prev) => ({
      ...prev,
      [num]: updated,
    }));
    if (isSupabaseConfigured) {
      supabaseApi.updateTable(updated);
    }
    showToast(
      'Garçom Notificado!',
      `Um atendente já está se dirigindo à Mesa ${num}.`,
      'info'
    );
  };

  const requestBill = (tableNum?: string) => {
    const num = tableNum || currentTable;
    const updated: TableState = {
      ...(tables[num] || { number: num }),
      status: 'pedindo_conta',
    };
    setTables((prev) => ({
      ...prev,
      [num]: updated,
    }));
    if (isSupabaseConfigured) {
      supabaseApi.updateTable(updated);
    }
    showToast(
      'Conta Solicitada',
      `O garçom foi avisado que a Mesa ${num} deseja fechar a conta.`,
      'info'
    );
  };

  const payBill = (tableNum: string, method: string, discountPoints: number = 0) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.tableNumber === tableNum && o.status !== 'pago') {
          return { ...o, status: 'pago' };
        }
        return o;
      })
    );

    const clearedTable: TableState = {
      number: tableNum,
      status: 'livre',
      openedAt: undefined,
      currentCustomers: 0,
    };

    // Free the table
    setTables((prev) => ({
      ...prev,
      [tableNum]: clearedTable,
    }));

    if (isSupabaseConfigured) {
      supabaseApi.updateTable(clearedTable);
    }

    if (discountPoints > 0 && currentUser) {
      setCurrentUser((prev) =>
        prev
          ? {
              ...prev,
              points: Math.max(0, prev.points - discountPoints),
            }
          : null
      );
    }

    showToast(
      'Pagamento Confirmado!',
      `Conta da Mesa ${tableNum} paga via ${method}. Mesa liberada.`,
      'success'
    );
  };

  // Auth Operations
  const loginUser = (identifier: string, _pass: string): boolean => {
    const cleanId = identifier.trim().toLowerCase();
    const found = SEED_USERS.find(
      (u) =>
        u.email.toLowerCase() === cleanId ||
        u.cpf.replace(/\D/g, '') === cleanId.replace(/\D/g, '')
    );

    if (found) {
      setCurrentUser(found);
      setRole(found.role);
      showToast('Bem-vindo(a)!', `Logado como ${found.name}`, 'success');
      return true;
    }

    // Dynamic mock login
    const newUser: UserProfile = {
      id: `user-${Date.now()}`,
      name: identifier.includes('@') ? identifier.split('@')[0] : 'Cliente Hassan',
      email: identifier.includes('@') ? identifier : `${cleanId}@email.com`,
      cpf: identifier.includes('.') ? identifier : '123.456.789-00',
      points: 100,
      role: 'cliente',
      memberSince: '1 mês',
      likedProductIds: ['esfiha-aberta-carne', 'limonada-hassan'],
      favoriteProductIds: ['rodizio-arabe-individual'],
    };
    setCurrentUser(newUser);
    setRole('cliente');
    showToast('Conta criada com sucesso!', 'Você ganhou 100 pontos de boas-vindas!', 'success');
    return true;
  };

  const registerUser = (data: {
    name: string;
    email: string;
    cpf: string;
    phone?: string;
    birthDate?: string;
  }): UserProfile => {
    const newUser: UserProfile = {
      id: `user-${Date.now()}`,
      name: data.name,
      email: data.email,
      cpf: data.cpf,
      phone: data.phone,
      birthDate: data.birthDate,
      points: 150,
      role: 'cliente',
      memberSince: 'Recém-chegado',
      likedProductIds: ['esfiha-aberta-carne'],
      favoriteProductIds: ['rodizio-arabe-individual'],
    };
    setCurrentUser(newUser);
    setRole('cliente');
    showToast('Cadastro realizado!', 'Você ganhou 150 pontos no Clube Hassan!', 'success');
    return newUser;
  };

  const logout = () => {
    setCurrentUser(null);
    setRole('cliente');
    showToast('Sessão encerrada', 'Você saiu da sua conta', 'info');
  };

  const quickSwitchToUser = (role: UserRole) => {
    const userForRole = SEED_USERS.find((u) => u.role === role) || {
      id: `user-quick-${role}`,
      name:
        role === 'gestor'
          ? 'Renata Souza (Gerente)'
          : role === 'garcom'
          ? 'Marcos (Garçom)'
          : role === 'cozinha'
          ? 'Chef Cozinha'
          : 'Rafael Silveira',
      email: `${role}@restaurantehassan.com.br`,
      cpf: '000.000.000-00',
      points: 200,
      role,
    };
    setCurrentUser(userForRole);
    setRole(role);
    if (role === 'gestor') {
      setManagerTab('cardapio');
    }
    showToast('Perfil alternado!', `Agora você está como ${role.toUpperCase()}`, 'info');
  };

  return (
    <RestaurantContext.Provider
      value={{
        currentTable,
        setTableNumber,
        currentRole,
        setRole,
        currentUser,
        setCurrentUser,
        updateCurrentUser,
        managerTab,
        setManagerTab,
        restaurantInfo,
        updateRestaurantInfo,
        cart,
        addToCart,
        removeFromCart,
        updateCartItemQty,
        clearCart,
        cartTotal,
        cartItemCount,
        orders,
        placeOrder,
        updateOrderStatus,
        markOrderDelivered,
        readyOrders,
        tableOrders,
        getTableOrders,
        getTableTotal,
        allTableItemsTotal,
        allTableServiceFee,
        allTableGrandTotal,
        myItemsTotal,
        myServiceFee,
        myGrandTotal,
        hasActiveOrdersForTable,
        tables,
        callWaiter,
        requestBill,
        payBill,
        products,
        toggleProductAvailability,
        addProduct,
        updateProduct,
        deleteProduct,
        userLikes,
        userFavorites,
        toggleLikeProduct,
        toggleFavoriteProduct,
        isProductLiked,
        isProductFavorite,
        getProductLikes,
        stories,
        addStory,
        updateStory,
        deleteStory,
        toggleStoryActive,
        activeCategory,
        setActiveCategory,
        selectedProduct,
        setSelectedProduct,
        isCartOpen,
        setIsCartOpen,
        isTableModalOpen,
        setIsTableModalOpen,
        isBillOpen,
        setIsBillOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isStoriesOpen,
        setIsStoriesOpen,
        currentStoryIndex,
        setCurrentStoryIndex,
        isRememberStoriesOpen,
        setIsRememberStoriesOpen,
        isLoyaltyOpen,
        setIsLoyaltyOpen,
        isDrawerOpen,
        setIsDrawerOpen,
        isProfileEditModalOpen,
        setIsProfileEditModalOpen,
        isHistoryModalOpen,
        setIsHistoryModalOpen,
        isRestaurantInfoModalOpen,
        setIsRestaurantInfoModalOpen,
        orderSentModalOrder,
        setOrderSentModalOrder,
        searchQuery,
        setSearchQuery,
        toast,
        showToast,
        hideToast,
        loginUser,
        registerUser,
        logout,
        quickSwitchToUser,
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        addSubcategory,
        deleteSubcategory,
        salonAreas,
        addSalonArea,
        removeSalonArea,
        setTotalTablesCount,
        updateTableArea,
        isSupabaseConfigured,
        supabaseConfig,
        syncWithSupabase,
        isSyncingSupabase,
        uploadAllDataToSupabase,
        isUploadingSupabase,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
};

export const useRestaurant = () => {
  const context = useContext(RestaurantContext);
  if (!context) {
    throw new Error('useRestaurant must be used within a RestaurantProvider');
  }
  return context;
};
