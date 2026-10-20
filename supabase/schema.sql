-- ==============================================================================
-- SCHEMA DO SUPABASE PARA O SISTEMA RESTAURANTE HASSAN
-- Execute este script no SQL Editor do seu Dashboard Supabase (supabase.com)
-- ==============================================================================

-- 1. Habilitar extensões úteis
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Tabela de Categorias e Subcategorias do Cardápio
CREATE TABLE IF NOT EXISTS public.categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  subtitle TEXT,
  logo TEXT DEFAULT '🍽️',
  bannerImage TEXT,
  subcategories JSONB DEFAULT '[]'::jsonb,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Tabela de Produtos do Cardápio (com Preço Regular e Preço Promocional)
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  shortDescription TEXT,
  fullDescription TEXT,
  price NUMERIC(10,2) NOT NULL,
  promoPrice NUMERIC(10,2), -- Preço em promoção
  categoryId TEXT NOT NULL,
  subcategory TEXT,
  image TEXT NOT NULL,
  badge TEXT,
  tag TEXT,
  variations JSONB,
  suggestedIds JSONB,
  isAvailable BOOLEAN DEFAULT true,
  likesCount INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Se a tabela já existia sem promoPrice, adiciona a coluna com segurança:
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS promoPrice NUMERIC(10,2);

-- 4. Tabela de Pedidos
CREATE TABLE IF NOT EXISTS public.orders (
  id TEXT PRIMARY KEY,
  tableNumber TEXT NOT NULL,
  customerName TEXT NOT NULL,
  customerCpf TEXT,
  customerId TEXT,
  items JSONB NOT NULL,
  subtotal NUMERIC(10,2) NOT NULL,
  serviceFee NUMERIC(10,2) NOT NULL,
  total NUMERIC(10,2) NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('recebido', 'preparando', 'pronto', 'entregue', 'pago')),
  createdAt TEXT NOT NULL,
  isWaiterOrder BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Tabela de Mesas e Áreas do Salão
CREATE TABLE IF NOT EXISTS public.restaurant_tables (
  number TEXT PRIMARY KEY,
  status TEXT NOT NULL CHECK (status IN ('livre', 'ocupada', 'chamando_garcom', 'pedindo_conta')),
  area TEXT DEFAULT 'Salão Principal', -- Área do salão vinculada à mesa
  openedAt TEXT,
  currentCustomers INTEGER DEFAULT 0,
  assignedWaiter TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Se a tabela já existia sem area, adiciona a coluna com segurança:
ALTER TABLE public.restaurant_tables ADD COLUMN IF NOT EXISTS area TEXT DEFAULT 'Salão Principal';

-- 6. Tabela de Stories Promocionais (24 Horas)
CREATE TABLE IF NOT EXISTS public.stories (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  badge TEXT,
  image TEXT NOT NULL,
  caption TEXT,
  linkAction TEXT,
  mediaType TEXT DEFAULT 'image',
  videoUrl TEXT,
  buttonText TEXT,
  buttonLink TEXT,
  tag TEXT,
  isRepeating BOOLEAN DEFAULT false,
  repeatPeriod TEXT,
  repeatTimes INTEGER DEFAULT 0,
  repeatDays JSONB,
  createdAt TEXT,
  expiresAt TEXT,
  isActive BOOLEAN DEFAULT true,
  isUserStory BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. Tabela de Informações Gerais, Contatos e Configuração do Salão
CREATE TABLE IF NOT EXISTS public.restaurant_info (
  id TEXT PRIMARY KEY DEFAULT 'main',
  name TEXT NOT NULL DEFAULT 'Hassan Cozinha Árabe',
  cnpj TEXT DEFAULT '38.452.912/0001-44',
  address TEXT DEFAULT 'Av. Dr. Cardoso de Melo, 1467 - Vila Olímpia, São Paulo - SP',
  phone TEXT DEFAULT '(11) 3842-1200',
  whatsapp TEXT DEFAULT '(11) 99876-5432',
  openingHours TEXT DEFAULT 'Segunda a Domingo: 11h30 às 23h30',
  googleReviewUrl TEXT DEFAULT 'https://g.page/r/restaurantehassan/review',
  totalTables INTEGER DEFAULT 40,
  areas JSONB DEFAULT '["Salão Principal", "Varanda", "Deck Externo", "Área VIP"]'::jsonb,
  info JSONB,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. Tabela de Perfis de Usuários e Fidelidade
CREATE TABLE IF NOT EXISTS public.profiles (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  cpf TEXT,
  phone TEXT,
  birthDate TEXT,
  points INTEGER DEFAULT 0,
  role TEXT DEFAULT 'cliente' CHECK (role IN ('cliente', 'garcom', 'cozinha', 'gestor')),
  avatarUrl TEXT,
  memberSince TEXT,
  likedProductIds JSONB,
  favoriteProductIds JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- POLÍTICAS DE ACESSO (Row Level Security - RLS)
-- Permite leitura e escrita com a chave Anon Key para o funcionamento mobile/web
-- ==============================================================================

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.restaurant_tables ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.restaurant_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Public write categories" ON public.categories FOR ALL USING (true);

CREATE POLICY "Public read products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Public write products" ON public.products FOR ALL USING (true);

CREATE POLICY "Public read orders" ON public.orders FOR SELECT USING (true);
CREATE POLICY "Public write orders" ON public.orders FOR ALL USING (true);

CREATE POLICY "Public read tables" ON public.restaurant_tables FOR SELECT USING (true);
CREATE POLICY "Public write tables" ON public.restaurant_tables FOR ALL USING (true);

CREATE POLICY "Public read stories" ON public.stories FOR SELECT USING (true);
CREATE POLICY "Public write stories" ON public.stories FOR ALL USING (true);

CREATE POLICY "Public read restaurant_info" ON public.restaurant_info FOR SELECT USING (true);
CREATE POLICY "Public write restaurant_info" ON public.restaurant_info FOR ALL USING (true);

CREATE POLICY "Public read profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Public write profiles" ON public.profiles FOR ALL USING (true);

-- Habilitar Realtime para Pedidos, Mesas, Produtos, Categorias e Stories
ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
ALTER PUBLICATION supabase_realtime ADD TABLE public.restaurant_tables;
ALTER PUBLICATION supabase_realtime ADD TABLE public.products;
ALTER PUBLICATION supabase_realtime ADD TABLE public.categories;
ALTER PUBLICATION supabase_realtime ADD TABLE public.stories;
ALTER PUBLICATION supabase_realtime ADD TABLE public.restaurant_info;

-- ==============================================================================
-- CARGA INICIAL DE DADOS (SEEDS DO SISTEMA RESTAURANTE HASSAN)
-- ==============================================================================

-- 1. Dados do Restaurante, Quantidade de Mesas e Áreas do Salão
INSERT INTO public.restaurant_info (id, name, cnpj, address, phone, whatsapp, openingHours, googleReviewUrl, totalTables, areas, info)
VALUES (
  'main',
  'Hassan Cozinha Árabe',
  '38.452.912/0001-44',
  'Av. Dr. Cardoso de Melo, 1467 - Vila Olímpia, São Paulo - SP',
  '(11) 3842-1200',
  '(11) 99876-5432',
  'Segunda a Domingo: 11h30 às 23h30',
  'https://g.page/r/restaurantehassan/review',
  40,
  '["Salão Principal", "Varanda", "Deck Externo", "Área VIP"]'::jsonb,
  '{"name": "Hassan Cozinha Árabe", "cnpj": "38.452.912/0001-44", "address": "Av. Dr. Cardoso de Melo, 1467 - Vila Olímpia, São Paulo - SP", "phone": "(11) 3842-1200", "whatsapp": "(11) 99876-5432", "openingHours": "Segunda a Domingo: 11h30 às 23h30", "googleReviewUrl": "https://g.page/r/restaurantehassan/review", "totalTables": 40, "areas": ["Salão Principal", "Varanda", "Deck Externo", "Área VIP"]}'::jsonb
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  cnpj = EXCLUDED.cnpj,
  address = EXCLUDED.address,
  phone = EXCLUDED.phone,
  whatsapp = EXCLUDED.whatsapp,
  openingHours = EXCLUDED.openingHours,
  googleReviewUrl = EXCLUDED.googleReviewUrl,
  totalTables = EXCLUDED.totalTables,
  areas = EXCLUDED.areas,
  updated_at = now();

-- 2. Categorias e Subcategorias de Produtos
INSERT INTO public.categories (id, name, subtitle, logo, order_index, subcategories) VALUES
  ('rodizios', 'Rodízios', 'Buffet Árabe Individual', '👑', 0, '["Tradicional", "Vegetariano", "Vegano", "Especiais"]'::jsonb),
  ('salgados', 'Salgados', 'Esfihas & Kibes', '🥟', 1, '["Esfihas Abertas", "Esfihas Fechadas", "Kibes", "Falafel"]'::jsonb),
  ('porcoes', 'Porções', 'Mini Salgados & Petiscos', '🍢', 2, '["Mini Salgados", "Falafel"]'::jsonb),
  ('pastas', 'Pastas', 'Homus, Coalhada & Dips', '🧆', 3, '["Pastas Tradicionais", "Trios", "Pães Sírios"]'::jsonb),
  ('pratos', 'Pratos', 'Carnes, Arrozes & Charutos', '🍲', 4, '["Charutos", "Kibes", "Grelhados", "Arrozes", "Cordeiro"]'::jsonb),
  ('monte-seu-prato', 'Monte seu prato', 'Principal + 3 Acompanhamentos', '🍽️', 5, '["Carnes & Grelhados", "Charutos", "Vegetarianos"]'::jsonb),
  ('saladas', 'Saladas', 'Tabule, Fatuche & Frescor', '🥗', 6, '["Tradicionais", "Com Queijo"]'::jsonb),
  ('bebidas', 'Bebidas', 'Limonadas, Sucos & Cervejas', '🍹', 7, '["Limonadas Especiais", "Refrigerantes", "Sucos Naturais", "Cervejas", "Chás"]'::jsonb),
  ('sobremesas', 'Sobremesas', 'Doces Folhados & Halawa', '🍯', 8, '["Doces Folhados", "Sorvetes", "Doces Típicos"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  subtitle = EXCLUDED.subtitle,
  logo = EXCLUDED.logo,
  order_index = EXCLUDED.order_index,
  subcategories = EXCLUDED.subcategories;

-- 3. Produtos do Cardápio (com Preços Normais e Preços Promocionais)
INSERT INTO public.products (id, name, shortDescription, fullDescription, price, promoPrice, categoryId, subcategory, image, badge, isAvailable) VALUES
  ('rodizio-arabe-individual', 'Rodízio Árabe Tradicional', 'O autêntico festival com mais de 20 especialidades árabes à vontade.', 'Festival completo com esfihas abertas e fechadas, kibes fritos e assados, charutinhos de folha de uva e repolho, trio de pastas (homus, babaganush e coalhada seca), kafta na brasa, arroz marroquino e pão sírio quentinho à vontade.', 94.90, 84.90, 'rodizios', 'Tradicional', 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80', 'MAIS PEDIDO', true),
  ('esfiha-aberta-carne', 'Esfiha Aberta de Carne', 'Massa fininha e crocante, recheada com carne temperada e toque de limão.', 'Massa fresca artesanal assada em forno de alta temperatura, carne moída nobre temperada com especiarias árabes exclusivas, cebola fininha e limão.', 9.50, 7.90, 'salgados', 'Esfihas Abertas', 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&auto=format&fit=crop&q=80', 'PROMOÇÃO', true),
  ('esfiha-aberta-queijo', 'Esfiha Aberta de Queijo', 'Queijo derretido de alta qualidade com suave toque de zaatar aromático.', 'Massa fina artesanal coberta com blend especial de queijos derretidos com orégano e especiarias sírias.', 10.50, NULL, 'salgados', 'Esfihas Abertas', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80', 'CLÁSSICO', true),
  ('kibe-frito-unidade', 'Kibe Frito Tradicional', 'Casquinha sequinha e crocante com recheio de carne e nozes.', 'Trigo fino hidratado com carne moída, temperado com hortelã fresca e recheado com carne refogada.', 11.90, 9.90, 'salgados', 'Kibes', 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80', 'DESTAQUE', true),
  ('trio-de-pastas', 'Trio de Pastas Tradicionais', 'Homus, Babaganush e Coalhada Seca acompanhados de 2 pães sírios.', 'Porção generosa das 3 pastas árabes mais consagradas: Homus cremoso com azeite extravirgem, Babaganush defumado e Coalhada Seca pura, servidos com pães quentes.', 44.90, 39.90, 'pastas', 'Trios', 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=600&auto=format&fit=crop&q=80', 'TOP CHEF', true),
  ('charuto-folha-uva', 'Charuto de Folha de Uva', 'Charutinhos de folha de uva recheados com arroz e carne moída.', 'Folhas de uva frescas enroladas à mão com recheio suculento de carne moída, arroz agulhinha e especiarias orientais.', 48.00, NULL, 'pratos', 'Charutos', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80', NULL, true),
  ('limonada-hassan', 'Limonada Hassan Especial', 'Limonada suíça cremosa batida com água de flor de laranjeira e hortelã.', 'Refrescante limonada suíça artesanal, preparada na hora e batida com folhas frescas de hortelã e aroma libanês.', 14.90, 11.90, 'bebidas', 'Limonadas Especiais', 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80', 'EXCLUSIVO', true),
  ('baklawa-pistache', 'Baklawa de Pistache', 'Massa folhada artesanal recheada com pistache puro e calda de flor de laranjeira.', 'O mais famoso doce do Oriente Médio com dezenas de camadas finíssimas de massa folhada amanteigada e pistache turco selecionado.', 16.90, NULL, 'sobremesas', 'Doces Folhados', 'https://images.unsplash.com/photo-1519869325930-281384150729?w=600&auto=format&fit=crop&q=80', NULL, true)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  shortDescription = EXCLUDED.shortDescription,
  fullDescription = EXCLUDED.fullDescription,
  price = EXCLUDED.price,
  promoPrice = EXCLUDED.promoPrice,
  categoryId = EXCLUDED.categoryId,
  subcategory = EXCLUDED.subcategory,
  image = EXCLUDED.image,
  badge = EXCLUDED.badge,
  isAvailable = EXCLUDED.isAvailable;

-- 4. Stories Promocionais do Restaurante
INSERT INTO public.stories (id, title, badge, image, caption, tag, buttonText, buttonLink, isRepeating, repeatPeriod, isActive) VALUES
  ('story-rodizio', 'Festival Árabe Completo', 'FESTIVAL', 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80', 'Mais de 20 especialidades clássicas servidas à vontade.', 'RODÍZIO', 'Ver Cardápio & Pedir', 'rodizios', true, 'semanal', true),
  ('story-esfihas', 'Esfihas Quentinhas', 'PROMOÇÃO', 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&auto=format&fit=crop&q=80', 'Massa crocante saindo do forno de minuto em minuto. Apenas R$ 7,90 hoje!', 'PROMOÇÃO', 'Pedir Esfiha', 'salgados', true, 'diario', true),
  ('story-pastas', 'Trio de Pastas Artesanal', 'CLÁSSICO', 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=600&auto=format&fit=crop&q=80', 'Homus cremoso, Babaganush defumado e Coalhada Seca pura com pão sírio quentinho.', 'HAPPY HOUR', 'Conhecer Pastas', 'pastas', true, 'semanal', true)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  badge = EXCLUDED.badge,
  image = EXCLUDED.image,
  caption = EXCLUDED.caption,
  tag = EXCLUDED.tag,
  buttonText = EXCLUDED.buttonText,
  buttonLink = EXCLUDED.buttonLink,
  isRepeating = EXCLUDED.isRepeating,
  repeatPeriod = EXCLUDED.repeatPeriod,
  isActive = EXCLUDED.isActive;

-- 5. Mesas Iniciais do Salão (1 a 40)
INSERT INTO public.restaurant_tables (number, status, area, currentCustomers)
SELECT 
  LPAD(i::text, 2, '0') as number,
  CASE 
    WHEN i IN (5, 12, 39) THEN 'ocupada'
    WHEN i = 7 THEN 'chamando_garcom'
    WHEN i = 18 THEN 'pedindo_conta'
    ELSE 'livre'
  END as status,
  CASE 
    WHEN i <= 15 THEN 'Salão Principal'
    WHEN i <= 25 THEN 'Varanda'
    WHEN i <= 35 THEN 'Deck Externo'
    ELSE 'Área VIP'
  END as area,
  CASE 
    WHEN i = 39 THEN 3
    WHEN i = 12 THEN 4
    WHEN i = 5 THEN 2
    ELSE 0
  END as currentCustomers
FROM generate_series(1, 40) as s(i)
ON CONFLICT (number) DO UPDATE SET
  status = EXCLUDED.status,
  area = EXCLUDED.area,
  currentCustomers = EXCLUDED.currentCustomers;

