import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  Product,
  Category,
  Order,
  TableState,
  StoryItem,
  UserProfile,
} from '../types/restaurant';

/**
 * Service to communicate with Supabase Postgres tables.
 * Gracefully degrades if Supabase is not configured or if tables are not yet created.
 */

// Helper to check if an error is because the table doesn't exist yet
const isTableMissingError = (error: any) => {
  if (!error) return false;
  return (
    error.code === '42P01' || // relation does not exist
    error.message?.includes('does not exist') ||
    error.message?.includes('relation') ||
    error.code === 'PGRST116' ||
    error.status === 404
  );
};

export const supabaseApi = {
  // CATEGORIES & SUBCATEGORIES
  async fetchCategories(): Promise<Category[] | null> {
    if (!supabase) return null;
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('order_index', { ascending: true });
      if (error) {
        if (!isTableMissingError(error)) {
          console.warn('[Supabase] Erro ao buscar categorias:', error.message);
        }
        return null;
      }
      return data as Category[];
    } catch (err) {
      console.warn('[Supabase] Falha ao carregar categorias:', err);
      return null;
    }
  },

  async upsertCategory(category: Category): Promise<boolean> {
    if (!supabase) return false;
    try {
      const { error } = await supabase.from('categories').upsert(category, {
        onConflict: 'id',
      });
      if (error && !isTableMissingError(error)) {
        console.warn('[Supabase] Erro ao salvar categoria:', error.message);
      }
      return !error;
    } catch {
      return false;
    }
  },

  async upsertCategoriesBulk(categories: Category[]): Promise<boolean> {
    if (!supabase || categories.length === 0) return false;
    try {
      const payload = categories.map((cat, idx) => ({
        id: cat.id,
        name: cat.name,
        subtitle: cat.subtitle,
        logo: cat.logo,
        bannerImage: cat.bannerImage,
        subcategories: cat.subcategories || [],
        order_index: idx,
      }));
      const { error } = await supabase.from('categories').upsert(payload, {
        onConflict: 'id',
      });
      return !error;
    } catch {
      return false;
    }
  },

  async deleteCategory(id: string): Promise<boolean> {
    if (!supabase) return false;
    try {
      const { error } = await supabase.from('categories').delete().eq('id', id);
      return !error;
    } catch {
      return false;
    }
  },

  // PRODUCTS (COM PREÇO NORMAL E PREÇO EM PROMOÇÃO)
  async fetchProducts(): Promise<Product[] | null> {
    if (!supabase) return null;
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('name');
      if (error) {
        if (!isTableMissingError(error)) {
          console.warn('[Supabase] Erro ao buscar produtos:', error.message);
        }
        return null;
      }
      return data as Product[];
    } catch (err) {
      console.warn('[Supabase] Falha de rede ao buscar produtos:', err);
      return null;
    }
  },

  async upsertProduct(product: Product): Promise<boolean> {
    if (!supabase) return false;
    try {
      const { error } = await supabase.from('products').upsert(product, {
        onConflict: 'id',
      });
      if (error && !isTableMissingError(error)) {
        console.warn('[Supabase] Erro ao salvar produto:', error.message);
      }
      return !error;
    } catch {
      return false;
    }
  },

  async upsertProductsBulk(products: Product[]): Promise<boolean> {
    if (!supabase || products.length === 0) return false;
    try {
      const payload = products.map((p) => ({
        id: p.id,
        name: p.name,
        shortDescription: p.shortDescription || p.name,
        fullDescription: p.fullDescription || p.shortDescription || p.name,
        price: p.price,
        promoPrice: p.promoPrice || null,
        categoryId: p.categoryId,
        subcategory: p.subcategory || 'Geral',
        image: p.image,
        badge: p.badge || null,
        tag: p.tag || null,
        variations: p.variations || [],
        suggestedIds: p.suggestedIds || [],
        isAvailable: p.isAvailable !== false,
        likesCount: p.likesCount || 0,
      }));
      const { error } = await supabase.from('products').upsert(payload, {
        onConflict: 'id',
      });
      return !error;
    } catch {
      return false;
    }
  },

  async deleteProduct(id: string): Promise<boolean> {
    if (!supabase) return false;
    try {
      const { error } = await supabase.from('products').delete().eq('id', id);
      return !error;
    } catch {
      return false;
    }
  },

  // ORDERS
  async fetchOrders(): Promise<Order[] | null> {
    if (!supabase) return null;
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('createdAt', { ascending: false });
      if (error) {
        if (!isTableMissingError(error)) {
          console.warn('[Supabase] Erro ao buscar pedidos:', error.message);
        }
        return null;
      }
      return data as Order[];
    } catch (err) {
      console.warn('[Supabase] Falha ao carregar pedidos:', err);
      return null;
    }
  },

  async createOrder(order: Order): Promise<boolean> {
    if (!supabase) return false;
    try {
      const { error } = await supabase.from('orders').insert([order]);
      if (error && !isTableMissingError(error)) {
        console.warn('[Supabase] Erro ao criar pedido:', error.message);
      }
      return !error;
    } catch {
      return false;
    }
  },

  async updateOrderStatus(orderId: string, status: Order['status']): Promise<boolean> {
    if (!supabase) return false;
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', orderId);
      return !error;
    } catch {
      return false;
    }
  },

  // MESAS DO SALÃO & ÁREAS
  async fetchTables(): Promise<Record<string, TableState> | null> {
    if (!supabase) return null;
    try {
      const { data, error } = await supabase.from('restaurant_tables').select('*');
      if (error) {
        if (!isTableMissingError(error)) {
          console.warn('[Supabase] Erro ao buscar mesas:', error.message);
        }
        return null;
      }
      if (data && data.length > 0) {
        const tableMap: Record<string, TableState> = {};
        data.forEach((row: any) => {
          tableMap[row.number] = row as TableState;
        });
        return tableMap;
      }
      return null;
    } catch {
      return null;
    }
  },

  async updateTable(table: TableState): Promise<boolean> {
    if (!supabase) return false;
    try {
      const { error } = await supabase.from('restaurant_tables').upsert(table, {
        onConflict: 'number',
      });
      return !error;
    } catch {
      return false;
    }
  },

  async upsertTablesBulk(tables: TableState[]): Promise<boolean> {
    if (!supabase || tables.length === 0) return false;
    try {
      const { error } = await supabase.from('restaurant_tables').upsert(tables, {
        onConflict: 'number',
      });
      return !error;
    } catch {
      return false;
    }
  },

  async deleteTable(number: string): Promise<boolean> {
    if (!supabase) return false;
    try {
      const { error } = await supabase.from('restaurant_tables').delete().eq('number', number);
      return !error;
    } catch {
      return false;
    }
  },

  // STORIES (24H & REPETIÇÃO)
  async fetchStories(): Promise<StoryItem[] | null> {
    if (!supabase) return null;
    try {
      const { data, error } = await supabase
        .from('stories')
        .select('*')
        .order('createdAt', { ascending: false });
      if (error) {
        if (!isTableMissingError(error)) {
          console.warn('[Supabase] Erro ao buscar stories:', error.message);
        }
        return null;
      }
      return data as StoryItem[];
    } catch {
      return null;
    }
  },

  async upsertStory(story: StoryItem): Promise<boolean> {
    if (!supabase) return false;
    try {
      const { error } = await supabase.from('stories').upsert(story, {
        onConflict: 'id',
      });
      return !error;
    } catch {
      return false;
    }
  },

  async upsertStoriesBulk(stories: StoryItem[]): Promise<boolean> {
    if (!supabase || stories.length === 0) return false;
    try {
      const payload = stories.map((s) => ({
        id: s.id,
        title: s.title,
        badge: s.badge || null,
        image: s.image,
        caption: s.caption || '',
        linkAction: s.linkAction || null,
        mediaType: s.mediaType || 'image',
        videoUrl: s.videoUrl || null,
        buttonText: s.buttonText || null,
        buttonLink: s.buttonLink || null,
        tag: s.tag || null,
        isRepeating: s.isRepeating || false,
        repeatPeriod: s.repeatPeriod || null,
        repeatTimes: s.repeatTimes || 0,
        repeatDays: s.repeatDays || null,
        createdAt: s.createdAt || new Date().toISOString(),
        expiresAt: s.expiresAt || null,
        isActive: s.isActive !== false,
        isUserStory: s.isUserStory || false,
      }));
      const { error } = await supabase.from('stories').upsert(payload, {
        onConflict: 'id',
      });
      return !error;
    } catch {
      return false;
    }
  },

  async deleteStory(id: string): Promise<boolean> {
    if (!supabase) return false;
    try {
      const { error } = await supabase.from('stories').delete().eq('id', id);
      return !error;
    } catch {
      return false;
    }
  },

  // DADOS DO RESTAURANTE, QUANTIDADE DE MESAS & ÁREAS DO SALÃO
  async fetchRestaurantInfo(): Promise<any | null> {
    if (!supabase) return null;
    try {
      const { data, error } = await supabase
        .from('restaurant_info')
        .select('*')
        .eq('id', 'main')
        .maybeSingle();
      if (error) {
        if (!isTableMissingError(error)) {
          console.warn('[Supabase] Erro ao buscar dados do restaurante:', error.message);
        }
        return null;
      }
      if (!data) return null;

      // Retorna tanto colunas diretas quanto info mesclados
      return {
        ...(data.info || {}),
        name: data.name || data.info?.name,
        cnpj: data.cnpj || data.info?.cnpj,
        address: data.address || data.info?.address,
        phone: data.phone || data.info?.phone,
        whatsapp: data.whatsapp || data.info?.whatsapp,
        openingHours: data.openingHours || data.info?.openingHours,
        googleReviewUrl: data.googleReviewUrl || data.info?.googleReviewUrl,
        totalTables: data.totalTables || data.info?.totalTables,
        areas: data.areas || data.info?.areas,
      };
    } catch {
      return null;
    }
  },

  async saveRestaurantInfo(info: any): Promise<boolean> {
    if (!supabase) return false;
    try {
      const rowPayload = {
        id: 'main',
        name: info.name,
        cnpj: info.cnpj,
        address: info.address,
        phone: info.phone,
        whatsapp: info.whatsapp,
        openingHours: info.openingHours,
        googleReviewUrl: info.googleReviewUrl,
        totalTables: info.totalTables || 40,
        areas: info.areas || ['Salão Principal', 'Varanda', 'Deck Externo', 'Área VIP'],
        info: info,
        updated_at: new Date().toISOString(),
      };
      const { error } = await supabase.from('restaurant_info').upsert(rowPayload, {
        onConflict: 'id',
      });
      return !error;
    } catch {
      return false;
    }
  },

  // USER PROFILES
  async fetchUserProfile(userId: string): Promise<UserProfile | null> {
    if (!supabase) return null;
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();
      if (error) return null;
      return data as UserProfile | null;
    } catch {
      return null;
    }
  },

  async upsertUserProfile(profile: UserProfile): Promise<boolean> {
    if (!supabase) return false;
    try {
      const { error } = await supabase.from('profiles').upsert(profile, {
        onConflict: 'id',
      });
      return !error;
    } catch {
      return false;
    }
  },

  // REALTIME SUBSCRIPTIONS
  subscribeToOrders(onUpdate: (order: Order) => void, onInsert: (order: Order) => void) {
    if (!supabase) return () => {};
    try {
      const channel = supabase
        .channel('realtime:orders')
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'orders' },
          (payload) => onInsert(payload.new as Order)
        )
        .on(
          'postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'orders' },
          (payload) => onUpdate(payload.new as Order)
        )
        .subscribe();

      return () => {
        supabase?.removeChannel(channel);
      };
    } catch (e) {
      console.warn('[Supabase Realtime] Falha ao inscrever canal de pedidos:', e);
      return () => {};
    }
  },

  subscribeToTables(onUpdate: (table: TableState) => void) {
    if (!supabase) return () => {};
    try {
      const channel = supabase
        .channel('realtime:restaurant_tables')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'restaurant_tables' },
          (payload) => onUpdate(payload.new as TableState)
        )
        .subscribe();

      return () => {
        supabase?.removeChannel(channel);
      };
    } catch (e) {
      console.warn('[Supabase Realtime] Falha ao inscrever canal de mesas:', e);
      return () => {};
    }
  },

  subscribeToProducts(onUpdate: (prod: Product) => void, onDelete: (id: string) => void) {
    if (!supabase) return () => {};
    try {
      const channel = supabase
        .channel('realtime:products')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'products' },
          (payload) => {
            if (payload.eventType === 'DELETE') {
              onDelete((payload.old as any).id);
            } else {
              onUpdate(payload.new as Product);
            }
          }
        )
        .subscribe();

      return () => {
        supabase?.removeChannel(channel);
      };
    } catch {
      return () => {};
    }
  },

  subscribeToCategories(onUpdate: (cat: Category) => void, onDelete: (id: string) => void) {
    if (!supabase) return () => {};
    try {
      const channel = supabase
        .channel('realtime:categories')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'categories' },
          (payload) => {
            if (payload.eventType === 'DELETE') {
              onDelete((payload.old as any).id);
            } else {
              onUpdate(payload.new as Category);
            }
          }
        )
        .subscribe();

      return () => {
        supabase?.removeChannel(channel);
      };
    } catch {
      return () => {};
    }
  },

  subscribeToStories(onUpdate: (story: StoryItem) => void, onDelete: (id: string) => void) {
    if (!supabase) return () => {};
    try {
      const channel = supabase
        .channel('realtime:stories')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'stories' },
          (payload) => {
            if (payload.eventType === 'DELETE') {
              onDelete((payload.old as any).id);
            } else {
              onUpdate(payload.new as StoryItem);
            }
          }
        )
        .subscribe();

      return () => {
        supabase?.removeChannel(channel);
      };
    } catch {
      return () => {};
    }
  },

  subscribeToRestaurantInfo(onUpdate: (info: any) => void) {
    if (!supabase) return () => {};
    try {
      const channel = supabase
        .channel('realtime:restaurant_info')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'restaurant_info' },
          (payload) => {
            onUpdate(payload.new);
          }
        )
        .subscribe();

      return () => {
        supabase?.removeChannel(channel);
      };
    } catch {
      return () => {};
    }
  },

  // UPLOAD COMPLETO DE TODOS OS DADOS DO SISTEMA PARA O SUPABASE
  async uploadAllSystemData(data: {
    restaurantInfo: any;
    categories: Category[];
    products: Product[];
    tables: TableState[];
    stories: StoryItem[];
  }): Promise<{
    success: boolean;
    categoriesCount: number;
    productsCount: number;
    tablesCount: number;
    storiesCount: number;
    restaurantInfoSaved: boolean;
    errors: string[];
  }> {
    if (!supabase) {
      return {
        success: false,
        categoriesCount: 0,
        productsCount: 0,
        tablesCount: 0,
        storiesCount: 0,
        restaurantInfoSaved: false,
        errors: ['Supabase não configurado. Adicione VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.'],
      };
    }

    const errors: string[] = [];
    let categoriesCount = 0;
    let productsCount = 0;
    let tablesCount = 0;
    let storiesCount = 0;
    let restaurantInfoSaved = false;

    // 1. Dados do Restaurante, quantidade de mesas e áreas
    try {
      const okInfo = await this.saveRestaurantInfo(data.restaurantInfo);
      if (okInfo) {
        restaurantInfoSaved = true;
      } else {
        errors.push('Tabela restaurant_info: não foi possível salvar.');
      }
    } catch (e: any) {
      errors.push(`restaurant_info: ${e?.message || e}`);
    }

    // 2. Categorias e subcategorias
    try {
      if (data.categories.length > 0) {
        const okCats = await this.upsertCategoriesBulk(data.categories);
        if (okCats) {
          categoriesCount = data.categories.length;
        } else {
          errors.push('Tabela categories: falha no envio em lote.');
        }
      }
    } catch (e: any) {
      errors.push(`categories: ${e?.message || e}`);
    }

    // 3. Produtos (com Preço Regular e Preço Promoção)
    try {
      if (data.products.length > 0) {
        const okProds = await this.upsertProductsBulk(data.products);
        if (okProds) {
          productsCount = data.products.length;
        } else {
          errors.push('Tabela products: falha no envio em lote.');
        }
      }
    } catch (e: any) {
      errors.push(`products: ${e?.message || e}`);
    }

    // 4. Mesas do salão e áreas
    try {
      if (data.tables.length > 0) {
        const okTables = await this.upsertTablesBulk(data.tables);
        if (okTables) {
          tablesCount = data.tables.length;
        } else {
          errors.push('Tabela restaurant_tables: falha no envio em lote.');
        }
      }
    } catch (e: any) {
      errors.push(`restaurant_tables: ${e?.message || e}`);
    }

    // 5. Stories 24h & Repetição
    try {
      if (data.stories.length > 0) {
        const okStories = await this.upsertStoriesBulk(data.stories);
        if (okStories) {
          storiesCount = data.stories.length;
        } else {
          errors.push('Tabela stories: falha no envio em lote.');
        }
      }
    } catch (e: any) {
      errors.push(`stories: ${e?.message || e}`);
    }

    const overallSuccess =
      restaurantInfoSaved ||
      categoriesCount > 0 ||
      productsCount > 0 ||
      tablesCount > 0 ||
      storiesCount > 0;

    return {
      success: overallSuccess,
      categoriesCount,
      productsCount,
      tablesCount,
      storiesCount,
      restaurantInfoSaved,
      errors,
    };
  },
};
