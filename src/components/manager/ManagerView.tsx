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
  } = useRestaurant();

  const [selectedTableForModal, setSelectedTableForModal] = useState<TableState | null>(null);
  const [qrCodeTableNumber, setQrCodeTableNumber] = useState('12');

  // Menu management state
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('todos');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Product Form state
  const [formName, setFormName] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formCategoryId, setFormCategoryId] = useState(CATEGORIES[0]?.id || 'salgados');
  const [formSubcategory, setFormSubcategory] = useState('');
  const [formShortDesc, setFormShortDesc] = useState('');
  const [formFullDesc, setFormFullDesc] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formBadge, setFormBadge] = useState('');
  const [formIsAvailable, setFormIsAvailable] = useState(true);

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
    setFormCategoryId('salgados');
    setFormSubcategory('Esfihas Abertas');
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
    if (!formName.trim() || isNaN(priceNum) || priceNum <= 0) {
      showToast('Dados inválidos', 'Informe o nome e um preço válido para o item.', 'info');
      return;
    }

    const prodPayload = {
      name: formName.trim(),
      price: priceNum,
      categoryId: formCategoryId,
      subcategory: formSubcategory || 'Geral',
      shortDescription: formShortDesc.trim() || formName.trim(),
      fullDescription: formFullDesc.trim() || formShortDesc.trim(),
      image: formImage.trim() || SUGGESTED_FOOD_IMAGES[0].url,
      badge: formBadge.trim() || undefined,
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
    updateRestaurantInfo({
      name: restName,
      cnpj: restCnpj,
      address: restAddress,
      phone: restPhone,
      whatsapp: restWhatsapp,
      openingHours: restHours,
      googleReviewUrl: restGoogleUrl,
    });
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

  const selectedFormCategoryObj = CATEGORIES.find((c) => c.id === formCategoryId);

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

            <div className="pt-2">
              <button
                type="submit"
                className="py-3 px-6 rounded-xl bg-[#0d4734] hover:bg-[#093325] text-white font-bold flex items-center gap-2 shadow-xs transition"
              >
                <Save className="w-4 h-4" />
                <span>Salvar Dados do Restaurante</span>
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

            <button
              onClick={handleOpenCreateModal}
              className="py-2.5 px-4 rounded-2xl bg-[#0d4734] hover:bg-[#093325] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Cadastrar Novo Prato</span>
            </button>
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
                      <span className="font-serif-brand text-sm font-bold text-[#0d4734] block mt-1">
                        {formatPrice(prod.price)}
                      </span>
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-serif-brand text-lg font-bold text-gray-900">
                Controle de Mesas (Abertas e Fechadas)
              </h3>
              <p className="text-xs text-gray-500">
                Clique sobre qualquer mesa para ver a conta detalhada ou encerrar atendimento
              </p>
            </div>

            <div className="flex gap-2 text-xs font-semibold">
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> {occupiedTables.length} Abertas
              </span>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">
                <span className="w-2 h-2 rounded-full bg-gray-300" /> {freeTables.length} Fechadas
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {Object.values(tables).map((t) => {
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
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
                    Preço (R$)
                  </label>
                  <input
                    type="text"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    placeholder="Ex: 9,50"
                    required
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#0d4734]"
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
                    onChange={(e) => setFormCategoryId(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-[#0d4734] bg-white"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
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
