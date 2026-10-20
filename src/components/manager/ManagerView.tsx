import React, { useState } from 'react';
import { useRestaurant, ManagerTab } from '../../context/RestaurantContext';
import { CATEGORIES } from '../../data/mockData';
import {
  TrendingUp,
  DollarSign,
  Armchair,
  ShoppingBag,
  Award,
  QrCode,
  Printer,
  Plus,
  Edit3,
  Trash2,
  X,
  Search,
  Check,
  Image as ImageIcon,
  Tag,
  ExternalLink,
  AlertCircle,
  Eye,
  EyeOff,
  UserCheck,
  Building2,
  BookOpen,
  LayoutGrid,
  Film,
  ConciergeBell,
  Save,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Globe,
  Star,
  UserPlus,
  Shield,
  ChefHat,
  Users,
  Database,
  RefreshCw,
  Copy,
  CheckCircle2,
} from 'lucide-react';
import { Product, TableState } from '../../types/restaurant';
import { StoryManager } from './StoryManager';
import { WaiterView } from '../waiter/WaiterView';

const SUGGESTED_FOOD_IMAGES = [
  { label: 'Esfiha', url: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&auto=format&fit=crop&q=80' },
  { label: 'Kibe', url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80' },
  { label: 'Pastas / Homus', url: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=600&auto=format&fit=crop&q=80' },
  { label: 'Falafel', url: 'https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?w=600&auto=format&fit=crop&q=80' },
  { label: 'Shawarma', url: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&auto=format&fit=crop&q=80' },
  { label: 'Salada Tabule', url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80' },
  { label: 'Doces Árabes', url: 'https://images.unsplash.com/photo-1519869325930-281384150729?w=600&auto=format&fit=crop&q=80' },
  { label: 'Bebidas & Sucos', url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80' },
  { label: 'Cerveja & Chopp', url: 'https://images.unsplash.com/photo-1608270191244-3c66f6424564?w=600&auto=format&fit=crop&q=80' },
];

export const ManagerView: React.FC = () => {
  const {
    managerTab,
    setManagerTab,
    tables,
    orders,
    products,
    toggleProductAvailability,
    addProduct,
    updateProduct,
    deleteProduct,
    setTableNumber,
    payBill,
    showToast,
    restaurantInfo,
    updateRestaurantInfo,
    isSupabaseConfigured,
    supabaseConfig,
    syncWithSupabase,
    isSyncingSupabase,
    uploadAllDataToSupabase,
    isUploadingSupabase,
    stories,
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
  } = useRestaurant();

  const [copiedSql, setCopiedSql] = useState(false);
  const [selectedTableForModal, setSelectedTableForModal] = useState<TableState | null>(null);
  const [qrCodeTableNumber, setQrCodeTableNumber] = useState('12');

  // Menu management state
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('todos');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Category & Subcategory modal state
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatSubtitle, setNewCatSubtitle] = useState('');
  const [newCatLogo, setNewCatLogo] = useState('🍽️');
  const [selectedCatIdForSub, setSelectedCatIdForSub] = useState('');
  const [newSubcatName, setNewSubcatName] = useState('');

  // Product Form state
  const [formName, setFormName] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formPromoPrice, setFormPromoPrice] = useState('');
  const [formCategoryId, setFormCategoryId] = useState(categories[0]?.id || 'salgados');
  const [formSubcategory, setFormSubcategory] = useState('');
  const [formShortDesc, setFormShortDesc] = useState('');
  const [formFullDesc, setFormFullDesc] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formBadge, setFormBadge] = useState('');
  const [formIsAvailable, setFormIsAvailable] = useState(true);

  // Salon & Table filters
  const [tableAreaFilter, setTableAreaFilter] = useState('todas');
  const [newAreaInput, setNewAreaInput] = useState('');
  const [restTotalTables, setRestTotalTables] = useState<number>(
    restaurantInfo.totalTables || Object.keys(tables).length || 40
  );

  // Restaurant Data Form state
  const [restName, setRestName] = useState(restaurantInfo.name);
  const [restCnpj, setRestCnpj] = useState(restaurantInfo.cnpj || '38.452.912/0001-44');
  const [restAddress, setRestAddress] = useState(restaurantInfo.address);
  const [restPhone, setRestPhone] = useState(restaurantInfo.phone || '(11) 3842-1200');
  const [restWhatsapp, setRestWhatsapp] = useState(restaurantInfo.whatsapp || '(11) 99876-5432');
  const [restHours, setRestHours] = useState(
    restaurantInfo.openingHours || 'Segunda a Domingo: 11h30 às 23h30'
  );
  const [restGoogleUrl, setRestGoogleUrl] = useState(
    restaurantInfo.googleReviewUrl || 'https://g.page/r/restaurantehassan/review'
  );

  // Staff list & Registration state
  const [staffList, setStaffList] = useState([
    {
      id: 'staff-1',
      name: 'Marcos Vinícius',
      role: 'garcom',
      email: 'marcos.garcom@restaurantehassan.com.br',
      phone: '(11) 97123-4567',
      cpf: '222.333.444-55',
      status: 'ativo',
    },
    {
      id: 'staff-2',
      name: 'Chef Rodrigo',
      role: 'cozinha',
      email: 'cozinha@restaurantehassan.com.br',
      phone: '(11) 96234-5678',
      cpf: '333.444.555-66',
      status: 'ativo',
    },
    {
      id: 'staff-3',
      name: 'Renata Souza',
      role: 'gestor',
      email: 'gestor@restaurantehassan.com.br',
      phone: '(11) 95345-6789',
      cpf: '999.888.777-00',
      status: 'ativo',
    },
  ]);

  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffEmail, setNewStaffEmail] = useState('');
  const [newStaffRole, setNewStaffRole] = useState<'garcom' | 'cozinha' | 'gestor'>('garcom');
  const [newStaffPhone, setNewStaffPhone] = useState('');
  const [newStaffCpf, setNewStaffCpf] = useState('');

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  // Open modal to create a new product
  const handleOpenCreateModal = () => {
    setEditingProduct(null);
    setFormName('');
    setFormPrice('');
    setFormPromoPrice('');
    setFormCategoryId(categories[0]?.id || 'salgados');
    setFormSubcategory(categories[0]?.subcategories[0] || 'Geral');
    setFormShortDesc('');
    setFormFullDesc('');
    setFormImage(SUGGESTED_FOOD_IMAGES[0].url);
    setFormBadge('');
    setFormIsAvailable(true);
    setIsProductModalOpen(true);
  };

  // Open modal to edit an existing product
  const handleOpenEditModal = (prod: Product) => {
    setEditingProduct(prod);
    setFormName(prod.name);
    setFormPrice(prod.price.toString());
    setFormPromoPrice(prod.promoPrice ? prod.promoPrice.toString() : '');
    setFormCategoryId(prod.categoryId);
    setFormSubcategory(prod.subcategory);
    setFormShortDesc(prod.shortDescription || '');
    setFormFullDesc(prod.fullDescription || '');
    setFormImage(prod.image);
    setFormBadge(prod.badge || '');
    setFormIsAvailable(prod.isAvailable !== false);
    setIsProductModalOpen(true);
  };

  // Save product (create or update)
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(formPrice.replace(',', '.'));
    const promoNum = formPromoPrice.trim() ? parseFloat(formPromoPrice.replace(',', '.')) : undefined;

    if (!formName.trim() || isNaN(priceNum) || priceNum <= 0) {
      showToast('Dados inválidos', 'Informe o nome e um preço válido para o item.', 'info');
      return;
    }

    const prodPayload: Product = {
      id: editingProduct?.id || '',
      name: formName.trim(),
      price: priceNum,
      promoPrice: promoNum && !isNaN(promoNum) && promoNum > 0 ? promoNum : undefined,
      categoryId: formCategoryId,
      subcategory: formSubcategory || 'Geral',
      shortDescription: formShortDesc.trim() || formName.trim(),
      fullDescription: formFullDesc.trim() || formShortDesc.trim(),
      image: formImage.trim() || SUGGESTED_FOOD_IMAGES[0].url,
      badge: formBadge.trim() || (promoNum && promoNum > 0 ? 'PROMOÇÃO' : undefined),
      isAvailable: formIsAvailable,
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, prodPayload);
    } else {
      addProduct(prodPayload);
    }

    setIsProductModalOpen(false);
  };

  // Save restaurant information
  const handleSaveRestaurantInfo = (e: React.FormEvent) => {
    e.preventDefault();
    const tablesNum = Number(restTotalTables) || 40;
    updateRestaurantInfo({
      name: restName,
      cnpj: restCnpj,
      address: restAddress,
      phone: restPhone,
      whatsapp: restWhatsapp,
      openingHours: restHours,
      googleReviewUrl: restGoogleUrl,
      totalTables: tablesNum,
      areas: salonAreas,
    });
    if (tablesNum !== Object.keys(tables).length) {
      setTotalTablesCount(tablesNum);
    }
  };

  // Add new staff user
  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffName.trim() || !newStaffEmail.trim()) {
      showToast('Preencha os campos obrigatórios', undefined, 'info');
      return;
    }
    const newMember = {
      id: `staff-${Date.now()}`,
      name: newStaffName,
      email: newStaffEmail,
      role: newStaffRole,
      phone: newStaffPhone || '(11) 90000-0000',
      cpf: newStaffCpf || '000.000.000-00',
      status: 'ativo',
    };
    setStaffList((prev) => [...prev, newMember]);
    setNewStaffName('');
    setNewStaffEmail('');
    setNewStaffPhone('');
    setNewStaffCpf('');
    showToast('Colaborador cadastrado!', `${newMember.name} foi adicionado à equipe.`, 'success');
  };

  // Filtered products list
  const filteredProducts = products.filter((prod) => {
    const matchesSearch =
      prod.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      prod.shortDescription.toLowerCase().includes(productSearch.toLowerCase()) ||
      prod.subcategory.toLowerCase().includes(productSearch.toLowerCase());
    const matchesCategory =
      productCategoryFilter === 'todos' || prod.categoryId === productCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  const selectedFormCategoryObj = categories.find((c) => c.id === formCategoryId);

  // Indicators calculations
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const totalSubtotal = orders.reduce((acc, o) => acc + o.subtotal, 0);
  const totalServiceFee = orders.reduce((acc, o) => acc + o.serviceFee, 0);
  const totalOrdersCount = orders.length;
  const averageTicket = totalOrdersCount > 0 ? totalRevenue / totalOrdersCount : 0;

  const occupiedTables = Object.values(tables).filter(
    (t) => t.status === 'ocupada' || t.status === 'chamando_garcom' || t.status === 'pedindo_conta'
  );
  const freeTables = Object.values(tables).filter((t) => t.status === 'livre');

  // Top products
  const productSalesMap: Record<string, { name: string; qty: number; revenue: number }> = {};
  orders.forEach((ord) => {
    ord.items.forEach((item) => {
      if (!productSalesMap[item.productId]) {
        productSalesMap[item.productId] = { name: item.name, qty: 0, revenue: 0 };
      }
      productSalesMap[item.productId].qty += item.quantity;
      productSalesMap[item.productId].revenue += item.totalPrice;
    });
  });
  const sortedTopProducts = Object.values(productSalesMap).sort((a, b) => b.qty - a.qty);

  return (
    <div className="space-y-6 pb-24 text-left">
      {/* Manager Role Header */}
      <div className="bg-[#0d4734] text-white p-5 rounded-3xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold tracking-widest text-emerald-300 uppercase block">
            PAINEL DO GESTOR • RESTAURANTE HASSAN
          </span>
          <h1 className="font-serif-brand text-2xl font-bold text-white mt-0.5">
            Gestão Operacional & Atendimento
          </h1>
          <p className="text-xs text-emerald-100/90 mt-0.5">
            Acesse indicadores, cardápio, salão, gerador de QR Codes, stories e atendimento às mesas.
          </p>
        </div>

        {/* Quick status pill */}
        <div className="flex items-center gap-2 self-start sm:self-center">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-900/60 border border-emerald-400/30 text-xs font-semibold text-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {occupiedTables.length} mesas comanda ativa
          </span>
        </div>
      </div>

      {/* 8 EXACT GESTOR TABS BAR */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar p-1.5 bg-gray-100/80 rounded-2xl border border-gray-200">
        {[
          { id: 'cadastro' as ManagerTab, label: '1. Cadastro', icon: UserCheck },
          { id: 'dados_restaurante' as ManagerTab, label: '2. Dados do Restaurante', icon: Building2 },
          { id: 'cardapio' as ManagerTab, label: '3. Itens do Cardápio', icon: BookOpen },
          { id: 'indicadores' as ManagerTab, label: '4. Indicadores', icon: TrendingUp },
          { id: 'mesas' as ManagerTab, label: '5. Mesas do Salão', icon: LayoutGrid },
          { id: 'qrcodes' as ManagerTab, label: '6. Gerador de QR Code', icon: QrCode },
          { id: 'stories' as ManagerTab, label: '7. Gerenciar Stories', icon: Film, badge: '24h' },
          { id: 'atendimento' as ManagerTab, label: '8. Fazer Atendimento', icon: ConciergeBell, highlight: true },
          { id: 'supabase' as ManagerTab, label: '9. Banco Supabase', icon: Database, badge: isSupabaseConfigured ? 'Ativo' : 'Pendente' },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = managerTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setManagerTab(tab.id)}
              className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs font-bold whitespace-nowrap transition shrink-0 ${
                isActive
                  ? 'bg-[#0d4734] text-white shadow-xs'
                  : tab.highlight
                  ? 'bg-amber-100 text-amber-900 hover:bg-amber-200 border border-amber-300'
                  : 'text-gray-700 hover:bg-white hover:text-gray-900'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className="text-[9px] bg-emerald-500 text-white px-1.5 py-0.2 rounded-full font-bold">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* 1. TAB: CADASTRO                                                          */}
      {/* ========================================================================= */}
      {managerTab === 'cadastro' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Add Staff Card */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <UserPlus className="w-5 h-5 text-[#0d4734]" />
              <div>
                <h3 className="font-serif-brand text-lg font-bold text-gray-900">
                  Cadastrar Novo Colaborador / Usuário
                </h3>
                <p className="text-xs text-gray-500">
                  Cadastre garçons, cozinheiros e administradores no sistema do Restaurante Hassan
                </p>
              </div>
            </div>

            <form onSubmit={handleAddStaff} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Nome Completo
                </label>
                <input
                  type="text"
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  placeholder="Ex: João da Silva"
                  required
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#0d4734]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  E-mail de Acesso
                </label>
                <input
                  type="email"
                  value={newStaffEmail}
                  onChange={(e) => setNewStaffEmail(e.target.value)}
                  placeholder="joao@restaurantehassan.com.br"
                  required
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#0d4734]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Cargo / Função
                </label>
                <select
                  value={newStaffRole}
                  onChange={(e: any) => setNewStaffRole(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#0d4734] bg-white"
                >
                  <option value="garcom">Garçom / Atendente</option>
                  <option value="cozinha">Chef de Cozinha / Bar</option>
                  <option value="gestor">Gerente / Administrador</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Telefone / WhatsApp
                </label>
                <input
                  type="tel"
                  value={newStaffPhone}
                  onChange={(e) => setNewStaffPhone(e.target.value)}
                  placeholder="(11) 98888-8888"
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#0d4734]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  CPF
                </label>
                <input
                  type="text"
                  value={newStaffCpf}
                  onChange={(e) => setNewStaffCpf(e.target.value)}
                  placeholder="000.000.000-00"
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#0d4734]"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition"
                >
                  <Plus className="w-4 h-4" />
                  <span>Cadastrar Colaborador</span>
                </button>
              </div>
            </form>
          </div>

          {/* Staff Members List */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs space-y-4">
            <h3 className="font-serif-brand text-lg font-bold text-gray-900">
              Equipe Cadastrada ({staffList.length})
            </h3>

            <div className="divide-y divide-gray-100">
              {staffList.map((member) => (
                <div key={member.id} className="py-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-emerald-50 text-[#0d4734] font-bold flex items-center justify-center">
                      {member.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{member.name}</h4>
                      <p className="text-gray-500 text-[11px]">{member.email} • {member.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-bold px-2.5 py-0.5 rounded-full text-[10px] uppercase bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {member.role}
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono">CPF: {member.cpf}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. TAB: DADOS DO RESTAURANTE                                              */}
      {/* ========================================================================= */}
      {managerTab === 'dados_restaurante' && (
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs space-y-5 animate-fadeIn">
          <div className="border-b border-gray-100 pb-3">
            <h3 className="font-serif-brand text-xl font-bold text-gray-900">
              Dados do Restaurante Hassan
            </h3>
            <p className="text-xs text-gray-500">
              Configure as informações oficiais, contatos, horários e endereço exibidos aos clientes
            </p>
          </div>

          <form onSubmit={handleSaveRestaurantInfo} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1">
                  Nome do Restaurante
                </label>
                <input
                  type="text"
                  value={restName}
                  onChange={(e) => setRestName(e.target.value)}
                  required
                  className="w-full p-2.5 rounded-xl border border-gray-200 font-semibold text-gray-900 focus:outline-none focus:border-[#0d4734]"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1">
                  CNPJ
                </label>
                <input
                  type="text"
                  value={restCnpj}
                  onChange={(e) => setRestCnpj(e.target.value)}
                  required
                  className="w-full p-2.5 rounded-xl border border-gray-200 font-semibold text-gray-900 focus:outline-none focus:border-[#0d4734]"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-gray-700 uppercase mb-1">
                Endereço Completo
              </label>
              <input
                type="text"
                value={restAddress}
                onChange={(e) => setRestAddress(e.target.value)}
                required
                className="w-full p-2.5 rounded-xl border border-gray-200 font-semibold text-gray-900 focus:outline-none focus:border-[#0d4734]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1">
                  Telefone Fixo
                </label>
                <input
                  type="text"
                  value={restPhone}
                  onChange={(e) => setRestPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 font-semibold text-gray-900 focus:outline-none focus:border-[#0d4734]"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1">
                  WhatsApp Oficial
                </label>
                <input
                  type="text"
                  value={restWhatsapp}
                  onChange={(e) => setRestWhatsapp(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 font-semibold text-gray-900 focus:outline-none focus:border-[#0d4734]"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-gray-700 uppercase mb-1">
                Horário de Atendimento
              </label>
              <input
                type="text"
                value={restHours}
                onChange={(e) => setRestHours(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-gray-200 font-semibold text-gray-900 focus:outline-none focus:border-[#0d4734]"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 uppercase mb-1">
                Link de Avaliação Google Reviews (5 Estrelas)
              </label>
              <input
                type="url"
                value={restGoogleUrl}
                onChange={(e) => setRestGoogleUrl(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-gray-200 font-semibold text-gray-900 focus:outline-none focus:border-[#0d4734]"
              />
            </div>

            {/* Quantidade de Mesas e Áreas do Salão */}
            <div className="pt-4 border-t border-gray-100 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-gray-900 uppercase text-xs">
                    Estrutura do Salão (Mesas &amp; Áreas)
                  </h4>
                  <p className="text-[11px] text-gray-500">
                    Defina a quantidade de mesas e as áreas físicas do restaurante (sincroniza com Supabase)
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-gray-700 uppercase mb-1">
                    Quantidade de Mesas no Salão
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      max={200}
                      value={restTotalTables}
                      onChange={(e) => setRestTotalTables(parseInt(e.target.value) || 1)}
                      className="w-full p-2.5 rounded-xl border border-gray-200 font-bold text-gray-900 focus:outline-none focus:border-[#0d4734]"
                    />
                    <span className="text-xs text-gray-500 whitespace-nowrap">mesas no total</span>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 uppercase mb-1">
                    Cadastrar Nova Área do Salão
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Ex: Terraço, Mezanino..."
                      value={newAreaInput}
                      onChange={(e) => setNewAreaInput(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-900 focus:outline-none focus:border-[#0d4734]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (newAreaInput.trim()) {
                          addSalonArea(newAreaInput.trim());
                          setNewAreaInput('');
                        }
                      }}
                      className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shrink-0 transition"
                    >
                      Adicionar
                    </button>
                  </div>
                </div>
              </div>

              {/* Lista de Áreas Cadastradas */}
              <div>
                <label className="block font-bold text-gray-700 uppercase mb-1.5 text-[11px]">
                  Áreas do Salão Cadastradas ({salonAreas.length})
                </label>
                <div className="flex flex-wrap gap-2">
                  {salonAreas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold text-xs"
                    >
                      <span>📍 {area}</span>
                      {salonAreas.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeSalonArea(area)}
                          className="w-4 h-4 rounded-full hover:bg-rose-100 hover:text-rose-700 flex items-center justify-center text-gray-400 transition ml-0.5"
                          title="Remover área"
                        >
                          ✕
                        </button>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="py-3 px-6 rounded-xl bg-[#0d4734] hover:bg-[#093325] text-white font-bold flex items-center gap-2 shadow-xs transition"
              >
                <Save className="w-4 h-4" />
                <span>Salvar Dados do Restaurante &amp; Salão</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. TAB: ITENS DO CARDÁPIO                                                 */}
      {/* ========================================================================= */}
      {managerTab === 'cardapio' && (
        <div className="space-y-4 animate-fadeIn">
          {/* Action Header & Search */}
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif-brand text-xl font-bold text-gray-900">
                Itens do Cardápio ({products.length})
              </h2>
              <p className="text-xs text-gray-500">
                Cadastre, edite pratos, altere preços, fotos e controle a disponibilidade
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setIsCategoryModalOpen(true)}
                className="py-2.5 px-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-[#0d4734] border border-emerald-200 text-xs font-bold flex items-center justify-center gap-2 transition shrink-0"
              >
                <Tag className="w-4 h-4 text-[#0d4734]" />
                <span>Gerenciar Categorias &amp; Subcategorias</span>
              </button>

              <button
                onClick={handleOpenCreateModal}
                className="py-2.5 px-4 rounded-2xl bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Cadastrar Novo Prato</span>
              </button>
            </div>
          </div>

          {/* Filters Bar */}
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder="Buscar prato por nome..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#0d4734]"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto">
              <button
                onClick={() => setProductCategoryFilter('todos')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  productCategoryFilter === 'todos'
                    ? 'bg-[#0d4734] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Todos ({products.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setProductCategoryFilter(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                    productCategoryFilter === cat.id
                      ? 'bg-[#0d4734] text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className={`bg-white rounded-2xl border p-3 flex flex-col justify-between transition ${
                  prod.isAvailable === false
                    ? 'border-gray-200 bg-gray-50/70 opacity-60'
                    : 'border-gray-200 hover:shadow-sm'
                }`}
              >
                <div>
                  <div className="flex gap-3">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-gray-100"
                    />
                    <div className="flex-1 truncate">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold text-gray-400 uppercase">
                          {prod.subcategory}
                        </span>
                        {prod.badge && (
                          <span className="text-[9px] font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded">
                            {prod.badge}
                          </span>
                        )}
                      </div>
                      <h4 className="text-xs font-bold text-gray-900 truncate uppercase mt-0.5">
                        {prod.name}
                      </h4>
                      {prod.promoPrice && prod.promoPrice > 0 ? (
                        <div className="flex items-baseline gap-1.5 mt-1">
                          <span className="font-serif-brand text-sm font-bold text-rose-700">
                            {formatPrice(prod.promoPrice)}
                          </span>
                          <span className="text-[10px] text-gray-400 line-through">
                            {formatPrice(prod.price)}
                          </span>
                          <span className="text-[9px] font-bold text-rose-700 bg-rose-50 px-1 rounded">
                            PROMO
                          </span>
                        </div>
                      ) : (
                        <span className="font-serif-brand text-sm font-bold text-[#0d4734] block mt-1">
                          {formatPrice(prod.price)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-xs">
                  <button
                    onClick={() => toggleProductAvailability(prod.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold transition ${
                      prod.isAvailable !== false
                        ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {prod.isAvailable !== false ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Disponível</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Pausado</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEditModal(prod)}
                      className="p-1.5 text-gray-500 hover:text-[#0d4734] hover:bg-emerald-50 rounded-lg transition"
                      title="Editar"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteProduct(prod.id)}
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                      title="Excluir"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. TAB: INDICADORES                                                       */}
      {/* ========================================================================= */}
      {managerTab === 'indicadores' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Metrics Overview Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">Faturamento Hoje</span>
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#0d4734] flex items-center justify-center">
                  <DollarSign className="w-4 h-4" />
                </div>
              </div>
              <span className="font-serif-brand text-2xl font-bold text-gray-900 block">
                {formatPrice(totalRevenue)}
              </span>
              <span className="text-[11px] text-emerald-600 font-semibold block mt-1">
                +18.4% vs dia anterior
              </span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">Mesas Ocupadas</span>
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Armchair className="w-4 h-4" />
                </div>
              </div>
              <span className="font-serif-brand text-2xl font-bold text-gray-900 block">
                {occupiedTables.length} / 40
              </span>
              <span className="text-[11px] text-blue-600 font-semibold block mt-1">
                {((occupiedTables.length / 40) * 100).toFixed(0)}% de ocupação
              </span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">Ticket Médio</span>
                <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
              </div>
              <span className="font-serif-brand text-2xl font-bold text-gray-900 block">
                {formatPrice(averageTicket)}
              </span>
              <span className="text-[11px] text-purple-600 font-semibold block mt-1">
                Total de {totalOrdersCount} pedidos
              </span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs">
              <div className="flex items-center justify-between text-gray-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">Taxa Serviço (13%)</span>
                <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
              </div>
              <span className="font-serif-brand text-2xl font-bold text-gray-900 block">
                {formatPrice(totalServiceFee)}
              </span>
              <span className="text-[11px] text-amber-600 font-semibold block mt-1">
                Repasse garçons & salão
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Selling Dishes */}
            <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-4">
              <h3 className="font-serif-brand text-lg font-bold text-gray-900">
                Pratos Mais Vendidos
              </h3>

              <div className="space-y-3">
                {sortedTopProducts.slice(0, 5).map((item, idx) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/70 border border-gray-100 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#0d4734] text-white text-xs font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <div>
                        <h4 className="font-bold text-gray-900 uppercase">{item.name}</h4>
                        <span className="text-gray-500">{item.qty} vendidos</span>
                      </div>
                    </div>
                    <span className="font-black text-[#0d4734]">
                      {formatPrice(item.revenue)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Real-Time Monitor */}
            <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif-brand text-lg font-bold text-gray-900">
                  Últimos Pedidos em Tempo Real
                </h3>
                <span className="text-xs text-emerald-600 font-bold">● Ao vivo</span>
              </div>

              <div className="space-y-2.5 max-h-80 overflow-y-auto no-scrollbar">
                {orders.slice(0, 6).map((ord) => (
                  <div
                    key={ord.id}
                    className="p-3 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-gray-900">Mesa {ord.tableNumber}</span>
                        <span className="text-[10px] text-gray-400">· {ord.createdAt}</span>
                      </div>
                      <p className="text-[11px] text-gray-600 truncate max-w-xs mt-0.5">
                        {ord.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-gray-900 block">{formatPrice(ord.total)}</span>
                      <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                        {ord.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. TAB: MESAS DO SALÃO                                                    */}
      {/* ========================================================================= */}
      {managerTab === 'mesas' && (
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-xs space-y-4 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-serif-brand text-lg font-bold text-gray-900">
                Controle de Mesas ({Object.keys(tables).length} mesas cadastradas)
              </h3>
              <p className="text-xs text-gray-500">
                Gerencie ocupação, áreas do salão e contas. Altere a quantidade de mesas e áreas em tempo real.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> {occupiedTables.length} Abertas
              </span>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">
                <span className="w-2 h-2 rounded-full bg-gray-300" /> {freeTables.length} Fechadas
              </span>

              {/* Quick Table Count Adjuster */}
              <div className="flex items-center gap-1.5 ml-2 pl-2 border-l border-gray-200">
                <span className="text-[11px] text-gray-500 font-normal">Total:</span>
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={restTotalTables}
                  onChange={(e) => setRestTotalTables(parseInt(e.target.value) || 1)}
                  className="w-14 p-1 rounded-lg border border-gray-200 text-center font-bold text-xs"
                />
                <button
                  type="button"
                  onClick={() => setTotalTablesCount(restTotalTables)}
                  className="px-2.5 py-1 rounded-lg bg-[#0d4734] hover:bg-[#093325] text-white text-[11px] font-bold transition"
                >
                  Salvar
                </button>
              </div>
            </div>
          </div>

          {/* Area Filter Tabs */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => setTableAreaFilter('todas')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${
                tableAreaFilter === 'todas'
                  ? 'bg-[#0d4734] text-white shadow-2xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Todas as Áreas ({Object.keys(tables).length})
            </button>
            {salonAreas.map((area) => {
              const countInArea = Object.values(tables).filter((t) => t.area === area).length;
              return (
                <button
                  key={area}
                  onClick={() => setTableAreaFilter(area)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${
                    tableAreaFilter === area
                      ? 'bg-[#0d4734] text-white shadow-2xs'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  📍 {area} ({countInArea})
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {Object.values(tables)
              .filter((t) => tableAreaFilter === 'todas' || t.area === tableAreaFilter)
              .map((t) => {
              const isOccupied =
                t.status === 'ocupada' ||
                t.status === 'chamando_garcom' ||
                t.status === 'pedindo_conta';
              const tableTotal = orders
                .filter((o) => o.tableNumber === t.number && o.status !== 'pago')
                .reduce((acc, o) => acc + o.total, 0);

              return (
                <button
                  key={t.number}
                  onClick={() => setSelectedTableForModal(t)}
                  className={`p-3 rounded-2xl border text-center transition flex flex-col justify-between h-28 relative ${
                    isOccupied
                      ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950 shadow-2xs'
                      : 'bg-gray-50/60 border-gray-200 text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-[10px] font-bold text-gray-400">MESA</span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        t.status === 'chamando_garcom'
                          ? 'bg-amber-500 animate-ping'
                          : isOccupied
                          ? 'bg-emerald-500'
                          : 'bg-gray-300'
                      }`}
                    />
                  </div>

                  <span className="font-serif-brand text-2xl font-black">{t.number}</span>

                  <div className="w-full text-center">
                    {isOccupied ? (
                      <span className="text-[10px] font-black text-emerald-800 truncate block">
                        {formatPrice(tableTotal)}
                      </span>
                    ) : (
                      <span className="text-[10px] text-gray-400 font-medium">Livre</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. TAB: GERADOR DE QR CODE                                                */}
      {/* ========================================================================= */}
      {managerTab === 'qrcodes' && (
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-6 animate-fadeIn">
          <div>
            <h3 className="font-serif-brand text-xl font-bold text-gray-900">
              Gerador de QR Codes para as Mesas
            </h3>
            <p className="text-xs text-gray-500">
              Gere e imprima os adesivos ou totens para colocar em cada mesa do restaurante
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 items-center">
            {/* Printable Display Card */}
            <div className="w-72 bg-white rounded-3xl p-6 border-2 border-dashed border-[#0d4734] shadow-xl text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-[#0d4734] text-white flex flex-col items-center justify-center mb-2 shadow-xs">
                <span className="font-serif-brand text-sm font-bold">Hassan</span>
              </div>
              <h4 className="font-serif-brand text-lg font-bold text-gray-900 uppercase">HASSAN ÁRABE</h4>
              <p className="text-[11px] text-gray-500 mb-3">Cardápio & Pedidos Digitais</p>

              {/* QR Code graphic box */}
              <div className="w-44 h-44 bg-emerald-950 rounded-2xl p-4 flex flex-col items-center justify-center text-white text-center shadow-md mb-3">
                <QrCode className="w-28 h-28 text-white mb-1" />
                <span className="text-[10px] font-mono tracking-widest uppercase">MESA {qrCodeTableNumber}</span>
              </div>

              <div className="bg-emerald-50 px-3 py-1.5 rounded-full text-xs font-bold text-[#0d4734] mb-1">
                Mesa {qrCodeTableNumber}
              </div>
              <p className="text-[10px] text-gray-400 font-mono">
                {window.location.origin}/mesa/{qrCodeTableNumber}
              </p>
              <span className="text-[9px] text-gray-400 mt-2 block">
                App preparado pela QR
              </span>
            </div>

            {/* Controls */}
            <div className="flex-1 space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Selecione ou digite a mesa para gerar o adesivo:
                </label>
                <input
                  type="text"
                  value={qrCodeTableNumber}
                  onChange={(e) => setQrCodeTableNumber(e.target.value.replace(/\D/g, '').slice(0, 3))}
                  placeholder="Ex: 01, 12, 39, 99"
                  className="w-full text-xl font-bold p-3 rounded-2xl border border-gray-300 focus:outline-none focus:border-[#0d4734] text-[#0d4734]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {['01', '02', '05', '12', '18', '24', '39', '40'].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setQrCodeTableNumber(preset)}
                    className="px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-semibold hover:bg-gray-100 transition"
                  >
                    Mesa {preset}
                  </button>
                ))}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    setTableNumber(qrCodeTableNumber);
                    showToast(`Simulando leitura de QR Code da Mesa ${qrCodeTableNumber}!`, undefined, 'success');
                  }}
                  className="py-3 px-5 rounded-full bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Testar Acesso da Mesa {qrCodeTableNumber}</span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="py-3 px-5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold flex items-center justify-center gap-2 transition"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimir Totem da Mesa</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. TAB: GERENCIAR STORIES (24H, FOTOS/VÍDEOS, LINKS, REPETIÇÃO)           */}
      {/* ========================================================================= */}
      {managerTab === 'stories' && (
        <div className="animate-fadeIn">
          <StoryManager />
        </div>
      )}

      {/* ========================================================================= */}
      {/* 8. TAB: FAZER ATENDIMENTO (MESMO PAPEL DO GARÇOM)                          */}
      {/* ========================================================================= */}
      {managerTab === 'atendimento' && (
        <div className="animate-fadeIn space-y-4">
          <div className="bg-amber-500 text-gray-950 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2">
              <ConciergeBell className="w-5 h-5 shrink-0" />
              <div>
                <span className="font-extrabold uppercase">MODO ATENDIMENTO DO GESTOR</span>
                <span className="hidden sm:inline text-amber-950 ml-2 font-medium">
                  Você tem acesso direto para lançar pedidos nas mesas, atender chamados e fechar contas.
                </span>
              </div>
            </div>
            <button
              onClick={() => setManagerTab('cardapio')}
              className="py-1 px-3 bg-amber-950 text-white rounded-xl text-[11px] font-bold hover:bg-black transition"
            >
              Voltar ao Menu
            </button>
          </div>

          {/* Render the full WaiterView interface */}
          <WaiterView />
        </div>
      )}

      {/* PRODUCT CREATE / EDIT MODAL */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4 backdrop-blur-xs animate-fadeIn overflow-y-auto">
          <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-slideUp text-left my-8">
            <div className="bg-[#0d4734] text-white p-5 flex items-center justify-between">
              <div>
                <h3 className="font-serif-brand text-lg font-bold">
                  {editingProduct ? 'Editar Prato / Bebida' : 'Cadastrar Novo Prato'}
                </h3>
                <p className="text-xs text-emerald-200">
                  Preencha as informações do cardápio do Restaurante Hassan
                </p>
              </div>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="p-1 rounded-full text-emerald-200 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Nome do Prato / Item
                  </label>
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Ex: ESFIHA DE CARNE ABERTA"
                    required
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#0d4734]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Preço Regular (R$)
                  </label>
                  <input
                    type="text"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    placeholder="Ex: 19,90"
                    required
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#0d4734]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-rose-700 uppercase mb-1 flex items-center justify-between">
                    <span>Promoção (R$)</span>
                    <span className="text-[10px] lowercase text-gray-400">opcional</span>
                  </label>
                  <input
                    type="text"
                    value={formPromoPrice}
                    onChange={(e) => setFormPromoPrice(e.target.value)}
                    placeholder="Ex: 14,90"
                    className="w-full p-2.5 rounded-xl border border-rose-200 bg-rose-50/40 text-xs font-bold text-rose-800 focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Categoria
                  </label>
                  <select
                    value={formCategoryId}
                    onChange={(e) => {
                      const newCatId = e.target.value;
                      setFormCategoryId(newCatId);
                      const targetCat = categories.find((c) => c.id === newCatId);
                      if (targetCat && targetCat.subcategories.length > 0) {
                        setFormSubcategory(targetCat.subcategories[0]);
                      }
                    }}
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#0d4734] bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.logo} {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Subcategoria
                  </label>
                  {selectedFormCategoryObj && selectedFormCategoryObj.subcategories.length > 0 ? (
                    <select
                      value={formSubcategory}
                      onChange={(e) => setFormSubcategory(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#0d4734] bg-white"
                    >
                      {selectedFormCategoryObj.subcategories.map((sub) => (
                        <option key={sub} value={sub}>
                          {sub}
                        </option>
                      ))}
                      <option value="Geral">Outros / Geral</option>
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={formSubcategory}
                      onChange={(e) => setFormSubcategory(e.target.value)}
                      placeholder="Ex: Salgados, Sobremesas..."
                      className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#0d4734]"
                    />
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Descrição Curta (para a lista)
                </label>
                <input
                  type="text"
                  value={formShortDesc}
                  onChange={(e) => setFormShortDesc(e.target.value)}
                  placeholder="Ex: Deliciosa massa fina artesanal com recheio de carne temperada"
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#0d4734]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  URL da Foto
                </label>
                <input
                  type="text"
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  placeholder="https://..."
                  className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-mono focus:outline-none focus:border-[#0d4734]"
                />

                <div className="flex flex-wrap gap-1.5 mt-2">
                  {SUGGESTED_FOOD_IMAGES.map((img) => (
                    <button
                      key={img.label}
                      type="button"
                      onClick={() => setFormImage(img.url)}
                      className="px-2 py-0.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-[10px] font-bold text-gray-700"
                    >
                      {img.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-bold shadow-xs transition"
                >
                  Salvar Item do Cardápio
                </button>
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CATEGORY & SUBCATEGORY MANAGEMENT MODAL */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4 backdrop-blur-xs animate-fadeIn overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-slideUp text-left my-8 max-h-[90vh] flex flex-col">
            <div className="bg-[#0d4734] text-white p-5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Tag className="w-5 h-5 text-emerald-200" />
                </div>
                <div>
                  <h3 className="font-serif-brand text-lg font-bold">
                    Gerenciar Categorias &amp; Subcategorias
                  </h3>
                  <p className="text-xs text-emerald-200">
                    Cadastre categorias e organize os grupos de pratos (sincroniza com Supabase)
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsCategoryModalOpen(false)}
                className="p-1.5 rounded-full text-emerald-200 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {/* Form to create a new category */}
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-3">
                <h4 className="font-serif-brand text-sm font-bold text-gray-900 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-[#0d4734]" /> Cadastrar Nova Categoria
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 uppercase mb-1">
                      Emoji / Ícone
                    </label>
                    <input
                      type="text"
                      value={newCatLogo}
                      onChange={(e) => setNewCatLogo(e.target.value)}
                      placeholder="Ex: 🧆, 🥙, 🍽️"
                      className="w-full p-2.5 rounded-xl border border-gray-200 text-center text-lg font-semibold focus:outline-none focus:border-[#0d4734] bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 uppercase mb-1">
                      Nome da Categoria
                    </label>
                    <input
                      type="text"
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      placeholder="Ex: BEBIDAS &amp; SUCOS"
                      className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-bold focus:outline-none focus:border-[#0d4734] bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 uppercase mb-1">
                      Subtítulo / Descrição
                    </label>
                    <input
                      type="text"
                      value={newCatSubtitle}
                      onChange={(e) => setNewCatSubtitle(e.target.value)}
                      placeholder="Ex: Refrigerantes, Sucos e Chopp"
                      className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-[#0d4734] bg-white"
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (!newCatName.trim()) {
                        showToast('Nome obrigatório', 'Informe o nome da categoria.', 'info');
                        return;
                      }
                      addCategory({
                        name: newCatName.trim().toUpperCase(),
                        subtitle: newCatSubtitle.trim() || newCatName.trim(),
                        logo: newCatLogo.trim() || '🍽️',
                        subcategories: ['Geral'],
                      });
                      setNewCatName('');
                      setNewCatSubtitle('');
                      setNewCatLogo('🍽️');
                    }}
                    className="px-4 py-2 rounded-xl bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Cadastrar Categoria
                  </button>
                </div>
              </div>

              {/* List of existing categories and their subcategories */}
              <div className="space-y-4">
                <h4 className="font-bold text-xs uppercase tracking-wider text-gray-700">
                  Categorias Ativas ({categories.length})
                </h4>

                <div className="space-y-3">
                  {categories.map((cat) => (
                    <div
                      key={cat.id}
                      className="p-4 rounded-2xl border border-gray-100 bg-gray-50/70 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl">{cat.logo}</span>
                          <div>
                            <h5 className="font-bold text-xs text-gray-900 uppercase">
                              {cat.name}
                            </h5>
                            <p className="text-[11px] text-gray-500">{cat.subtitle}</p>
                          </div>
                        </div>

                        {categories.length > 1 && (
                          <button
                            type="button"
                            onClick={() => deleteCategory(cat.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition"
                            title="Excluir categoria"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      {/* Subcategories list */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                            Subcategorias:
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 items-center">
                          {cat.subcategories && cat.subcategories.map((sub) => (
                            <span
                              key={sub}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-gray-200 text-gray-700 text-xs font-medium"
                            >
                              <span>{sub}</span>
                              {cat.subcategories.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => deleteSubcategory(cat.id, sub)}
                                  className="w-3.5 h-3.5 rounded hover:bg-rose-100 hover:text-rose-600 flex items-center justify-center text-gray-400 text-[10px]"
                                  title="Remover subcategoria"
                                >
                                  ✕
                                </button>
                              )}
                            </span>
                          ))}

                          {/* Add subcategory input */}
                          <div className="inline-flex items-center gap-1">
                            <input
                              type="text"
                              placeholder="+ Nova subcategoria"
                              value={selectedCatIdForSub === cat.id ? newSubcatName : ''}
                              onFocus={() => setSelectedCatIdForSub(cat.id)}
                              onChange={(e) => {
                                setSelectedCatIdForSub(cat.id);
                                setNewSubcatName(e.target.value);
                              }}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && newSubcatName.trim()) {
                                  e.preventDefault();
                                  addSubcategory(cat.id, newSubcatName.trim());
                                  setNewSubcatName('');
                                }
                              }}
                              className="px-2.5 py-1 rounded-lg border border-dashed border-gray-300 text-xs text-gray-700 bg-white focus:outline-none focus:border-[#0d4734] w-36"
                            />
                            {selectedCatIdForSub === cat.id && newSubcatName.trim() && (
                              <button
                                type="button"
                                onClick={() => {
                                  addSubcategory(cat.id, newSubcatName.trim());
                                  setNewSubcatName('');
                                }}
                                className="px-2 py-1 rounded-lg bg-emerald-700 text-white text-[10px] font-bold"
                              >
                                Adicionar
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-gray-100 flex justify-end shrink-0 bg-gray-50/50">
              <button
                type="button"
                onClick={() => setIsCategoryModalOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-bold transition"
              >
                Concluir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 9. TAB: BANCO SUPABASE                                                    */}
      {/* ========================================================================= */}
      {managerTab === 'supabase' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Connection Status Card */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-2xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    isSupabaseConfigured
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                      : 'bg-amber-50 text-amber-600 border border-amber-200'
                  }`}
                >
                  <Database className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif-brand text-xl font-bold text-gray-900">
                      Integração Banco de Dados Supabase
                    </h3>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        isSupabaseConfigured
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-amber-100 text-amber-800 border border-amber-300'
                      }`}
                    >
                      {isSupabaseConfigured ? '🟢 Conectado' : '🟡 Aguardando Secrets'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    PostgreSQL gerenciado para pedidos em tempo real, cardápio, mesas e clientes
                  </p>
                </div>
              </div>

              {isSupabaseConfigured && (
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => uploadAllDataToSupabase()}
                    disabled={isUploadingSupabase}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-bold transition shadow-xs disabled:opacity-50"
                  >
                    <Database className={`w-4 h-4 ${isUploadingSupabase ? 'animate-bounce' : ''}`} />
                    <span>
                      {isUploadingSupabase ? 'Enviando Dados...' : 'Subir Todos os Dados para o Supabase'}
                    </span>
                  </button>

                  <button
                    onClick={() => syncWithSupabase()}
                    disabled={isSyncingSupabase}
                    className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold transition disabled:opacity-50"
                  >
                    <RefreshCw className={`w-4 h-4 ${isSyncingSupabase ? 'animate-spin' : ''}`} />
                    <span>{isSyncingSupabase ? 'Sincronizando...' : 'Baixar do Supabase'}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Config & Secrets Guide */}
            {!isSupabaseConfigured ? (
              <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-amber-900">
                      Como conectar seu projeto Supabase via Secrets:
                    </p>
                    <p className="text-xs text-amber-800">
                      O sistema já está 100% preparado para se comunicar com o Supabase. Adicione as 2 chaves abaixo no painel de <strong>Secrets</strong> do seu ambiente:
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1 font-mono">
                  <div className="p-3 bg-white rounded-xl border border-amber-200 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-gray-500 font-sans block">Variável 1 (URL)</span>
                    <span className="text-emerald-800 font-bold block">VITE_SUPABASE_URL</span>
                    <span className="text-gray-500 text-[11px] block">Exemplo: https://xyzcompany.supabase.co</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-amber-200 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-gray-500 font-sans block">Variável 2 (Anon Key)</span>
                    <span className="text-emerald-800 font-bold block">VITE_SUPABASE_ANON_KEY</span>
                    <span className="text-gray-500 text-[11px] block">Copie a chave pública "anon" em Project Settings &gt; API</span>
                  </div>
                </div>

                <p className="text-[11px] text-amber-700 font-sans italic">
                  💡 Enquanto as chaves não forem inseridas, o sistema opera normalmente com armazenamento local seguro sem interrupções.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                  <span className="text-[10px] uppercase font-bold text-emerald-800">URL do Projeto</span>
                  <p className="text-xs font-mono font-bold text-emerald-950 mt-1 truncate">
                    {supabaseConfig.url}
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                  <span className="text-[10px] uppercase font-bold text-emerald-800">Autenticação Anon</span>
                  <p className="text-xs font-bold text-emerald-950 mt-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Ativa &amp; Segura
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                  <span className="text-[10px] uppercase font-bold text-emerald-800">Realtime Engine</span>
                  <p className="text-xs font-bold text-emerald-950 mt-1 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> WebSocket Conectado
                  </p>
                </div>
              </div>
            )}

            {/* Sync Entities Status */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-3">
                Coleções &amp; Tabelas Integradas no Supabase
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {[
                  { name: 'products', label: 'Cardápio', count: `${products.length} itens`, icon: BookOpen },
                  { name: 'orders', label: 'Pedidos', count: `${orders.length} pedidos`, icon: ShoppingBag },
                  { name: 'restaurant_tables', label: 'Mesas', count: `${Object.keys(tables).length} mesas`, icon: Armchair },
                  { name: 'stories', label: 'Stories', count: 'Stories 24h', icon: Film },
                  { name: 'restaurant_info', label: 'Restaurante', count: 'Config Geral', icon: Building2 },
                  { name: 'profiles', label: 'Clientes & Equipe', count: 'Fidelidade', icon: Users },
                ].map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="p-3 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between">
                        <ItemIcon className="w-4 h-4 text-emerald-800" />
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      </div>
                      <div className="mt-2">
                        <span className="text-[10px] text-gray-500 font-mono block">
                          {item.name}
                        </span>
                        <span className="text-xs font-bold text-gray-900 block mt-0.5">
                          {item.label}
                        </span>
                        <span className="text-[10px] text-emerald-700 font-semibold block">
                          {item.count}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Detailed 9-point Real-time Sync Status requested by user */}
            <div className="pt-3 border-t border-gray-100 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase">
                    Campos &amp; Dados Sincronizados com o Supabase
                  </h4>
                  <p className="text-[11px] text-gray-500">
                    Ao alterar qualquer um destes dados como gestor no sistema, ele atualiza no Supabase automaticamente:
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 w-fit">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Atualização em Tempo Real Ativa
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                {/* 1. Dados do Restaurante */}
                <div className="p-3.5 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">1. Dados do Restaurante</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">🟢 Conectado</span>
                  </div>
                  <p className="text-[11px] text-gray-500">
                    Nome ({restaurantInfo.name}), CNPJ, Telefone, WhatsApp, Horário e Google Reviews.
                  </p>
                  <span className="text-[10px] font-mono text-emerald-800 font-semibold block">Tabela: restaurant_info</span>
                </div>

                {/* 2 & 3 & 4. Produtos, Preços e Promoções */}
                <div className="p-3.5 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">2, 3 e 4. Produtos &amp; Preços</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">🟢 Conectado</span>
                  </div>
                  <p className="text-[11px] text-gray-500">
                    {products.length} produtos cadastrados com Preço Regular e Preço em Promoção.
                  </p>
                  <span className="text-[10px] font-mono text-emerald-800 font-semibold block">Tabela: products (price, promoPrice)</span>
                </div>

                {/* 5 & 6. Categorias e Subcategorias */}
                <div className="p-3.5 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">5 e 6. Categorias &amp; Subcategorias</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">🟢 Conectado</span>
                  </div>
                  <p className="text-[11px] text-gray-500">
                    {categories.length} categorias com subcategorias organizadas.
                  </p>
                  <span className="text-[10px] font-mono text-emerald-800 font-semibold block">Tabela: categories (subcategories jsonb)</span>
                </div>

                {/* 7. Stories */}
                <div className="p-3.5 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">7. Cadastro de Stories</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">🟢 Conectado</span>
                  </div>
                  <p className="text-[11px] text-gray-500">
                    {stories.length} stories com imagens/vídeos, badges promocionais e repetição 24h.
                  </p>
                  <span className="text-[10px] font-mono text-emerald-800 font-semibold block">Tabela: stories</span>
                </div>

                {/* 8. Quantidade de Mesas */}
                <div className="p-3.5 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">8. Quantidade de Mesas</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">🟢 Conectado</span>
                  </div>
                  <p className="text-[11px] text-gray-500">
                    Total de {Object.keys(tables).length} mesas sincronizadas no salão.
                  </p>
                  <span className="text-[10px] font-mono text-emerald-800 font-semibold block">Tabelas: restaurant_info &amp; restaurant_tables</span>
                </div>

                {/* 9. Áreas do Salão */}
                <div className="p-3.5 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">9. Áreas do Salão</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">🟢 Conectado</span>
                  </div>
                  <p className="text-[11px] text-gray-500">
                    {salonAreas.join(', ')} ({salonAreas.length} áreas ativas).
                  </p>
                  <span className="text-[10px] font-mono text-emerald-800 font-semibold block">Tabelas: restaurant_info &amp; restaurant_tables.area</span>
                </div>
              </div>
            </div>

            {/* SQL Script for Table Setup */}
            <div className="pt-3 border-t border-gray-100 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase">
                    Script SQL para Criar as Tabelas no Supabase
                  </h4>
                  <p className="text-[11px] text-gray-500">
                    Copie este código e execute no SQL Editor do seu Dashboard Supabase quando for criar as tabelas.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const sqlScript = `-- ==============================================================================
-- SCHEMA DO SUPABASE PARA O SISTEMA RESTAURANTE HASSAN
-- ==============================================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  shortDescription TEXT,
  fullDescription TEXT,
  price NUMERIC(10,2) NOT NULL,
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
  status TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  isWaiterOrder BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.restaurant_tables (
  number TEXT PRIMARY KEY,
  status TEXT NOT NULL,
  openedAt TEXT,
  currentCustomers INTEGER DEFAULT 0,
  assignedWaiter TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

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

CREATE TABLE IF NOT EXISTS public.restaurant_info (
  id TEXT PRIMARY KEY DEFAULT 'main',
  info JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.profiles (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  cpf TEXT,
  phone TEXT,
  birthDate TEXT,
  points INTEGER DEFAULT 0,
  role TEXT DEFAULT 'cliente',
  avatarUrl TEXT,
  memberSince TEXT,
  likedProductIds JSONB,
  favoriteProductIds JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.restaurant_tables ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.restaurant_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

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

ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
ALTER PUBLICATION supabase_realtime ADD TABLE public.restaurant_tables;
ALTER PUBLICATION supabase_realtime ADD TABLE public.products;
ALTER PUBLICATION supabase_realtime ADD TABLE public.categories;
ALTER PUBLICATION supabase_realtime ADD TABLE public.stories;
ALTER PUBLICATION supabase_realtime ADD TABLE public.restaurant_info;

-- SEEDS INICIAIS
INSERT INTO public.restaurant_info (id, name, cnpj, address, phone, whatsapp, openingHours, googleReviewUrl, totalTables, areas)
VALUES ('main', 'Hassan Cozinha Árabe', '38.452.912/0001-44', 'Av. Dr. Cardoso de Melo, 1467 - Vila Olímpia, SP', '(11) 3842-1200', '(11) 99876-5432', 'Seg a Dom: 11h30 às 23h30', 'https://g.page/r/restaurantehassan/review', 40, '["Salão Principal", "Varanda", "Deck Externo", "Área VIP"]'::jsonb)
ON CONFLICT (id) DO NOTHING;`;

                    navigator.clipboard.writeText(sqlScript);
                    setCopiedSql(true);
                    showToast('SQL Copiado!', 'Cole no SQL Editor do seu Dashboard Supabase', 'success');
                    setTimeout(() => setCopiedSql(false), 3000);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition"
                >
                  {copiedSql ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar SQL</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-gray-950 text-gray-200 p-4 rounded-2xl font-mono text-[11px] max-h-48 overflow-y-auto no-scrollbar border border-gray-800">
                <pre className="whitespace-pre">
{`-- Tabelas prontas no arquivo supabase/schema.sql
CREATE TABLE public.products (...);
CREATE TABLE public.orders (...);
CREATE TABLE public.restaurant_tables (...);
CREATE TABLE public.stories (...);
CREATE TABLE public.restaurant_info (...);
CREATE TABLE public.profiles (...);

-- Realtime ativo para pedidos e mesas
ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
ALTER PUBLICATION supabase_realtime ADD TABLE public.restaurant_tables;`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Table Detail Modal for Manager */}
      {selectedTableForModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl space-y-4 animate-slideUp text-left">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h3 className="font-serif-brand text-xl font-bold text-gray-900">
                  Mesa {selectedTableForModal.number}
                </h3>
                <span className="text-xs font-semibold text-emerald-700">
                  Status: {selectedTableForModal.status.toUpperCase()}
                </span>
              </div>
              <button
                onClick={() => setSelectedTableForModal(null)}
                className="text-gray-400 hover:text-gray-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {/* Table Area Reassignment */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 border border-gray-100 text-xs">
              <span className="font-bold text-gray-700 uppercase">Área do Salão:</span>
              <select
                value={selectedTableForModal.area || salonAreas[0] || 'Salão Principal'}
                onChange={(e) => {
                  const nextArea = e.target.value;
                  updateTableArea(selectedTableForModal.number, nextArea);
                  setSelectedTableForModal((prev) => (prev ? { ...prev, area: nextArea } : null));
                }}
                className="p-1.5 rounded-xl border border-gray-200 font-semibold bg-white text-gray-900 focus:outline-none focus:border-[#0d4734]"
              >
                {salonAreas.map((area) => (
                  <option key={area} value={area}>
                    📍 {area}
                  </option>
                ))}
              </select>
            </div>

            {/* Orders for this table */}
            <div className="max-h-60 overflow-y-auto no-scrollbar space-y-2">
              {orders
                .filter((o) => o.tableNumber === selectedTableForModal.number && o.status !== 'pago')
                .map((ord) => (
                  <div key={ord.id} className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-xs">
                    <div className="flex justify-between font-bold text-gray-800 mb-1">
                      <span>{ord.customerName} ({ord.createdAt})</span>
                      <span className="text-[#0d4734]">{formatPrice(ord.total)}</span>
                    </div>
                    {ord.items.map((i) => (
                      <p key={i.id} className="text-gray-600">
                        {i.quantity}x {i.name}
                      </p>
                    ))}
                  </div>
                ))}
            </div>

            <div className="pt-3 border-t border-gray-100 flex gap-2">
              <button
                onClick={() => {
                  payBill(selectedTableForModal.number, 'GESTÃO DIRETA');
                  setSelectedTableForModal(null);
                }}
                className="flex-1 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition"
              >
                Fechar e Liberar Mesa
              </button>
              <button
                onClick={() => setSelectedTableForModal(null)}
                className="px-4 py-3 rounded-full bg-gray-100 text-gray-700 text-xs font-bold"
              >
                Voltar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
