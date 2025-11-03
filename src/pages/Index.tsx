import { useState } from "react";
import { Sidebar } from "@/components/Layout/Sidebar";
import { Header } from "@/components/Layout/Header";
import { ProductList } from "@/components/Products/ProductList";
import { ProductForm } from "@/components/Products/ProductForm";
import { SupplierList } from "@/components/Suppliers/SupplierList";
import { SupplierForm } from "@/components/Suppliers/SupplierForm";
import { ResellerList } from "@/components/Resellers/ResellerList";
import { ResellerForm } from "@/components/Resellers/ResellerForm";
import { CategoryList } from "@/components/Categories/CategoryList";
import { CategoryForm } from "@/components/Categories/CategoryForm";
import { PrintQueueList } from "@/components/PrintQueue/PrintQueueList";

export interface Product {
  id: string;
  image: string;
  barcode: string;
  reference: string;
  description: string;
  number: string;
  color: string;
  category: string;
  subcategory: string;
  price: string;
  stock: number;
  createdAt: Date;
}

export interface Supplier {
  id: string;
  nome: string;
  cpfCnpj: string;
  razaoSocial?: string;
  inscricaoEstadual?: string;
  referencia?: string;
  endereco?: string;
  numero?: string;
  bairro?: string;
  cidade: string;
  uf: string;
  cep?: string;
  pais?: string;
  nomeContato?: string;
  email: string;
  telefone: string;
  telefone2?: string;
  whatsapp?: string;
  observacoes?: string;
}

export interface Reseller {
  id: string;
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
  tipo: string;
  nivel: string;
}

export interface Category {
  id: string;
  nome: string;
  etiqueta: string;
  etiquetaCustomizada: string;
  produtosVinculados: number;
}

const Index = () => {
  const [currentPage, setCurrentPage] = useState("produto-list");
  const [showProductForm, setShowProductForm] = useState(false);
  const [showSupplierForm, setShowSupplierForm] = useState(false);
  const [showResellerForm, setShowResellerForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);

  // Estados para armazenar os dados
  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=100&h=100&fit=crop",
      barcode: "2989424411280",
      reference: "",
      description: "BRINCO CLICK COM CORAÇÃO EM ZIRCÔNIA",
      number: "",
      color: "",
      category: "BRINCO",
      subcategory: "",
      price: "R$ 120,00",
      stock: 1,
      createdAt: new Date(2025, 10, 4), // 4 de novembro
    },
    {
      id: "2",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=100&h=100&fit=crop",
      barcode: "6643648147078",
      reference: "",
      description: "BRINCO BORBOLETA EM NAVETES",
      number: "",
      color: "",
      category: "BRINCO",
      subcategory: "",
      price: "R$ 154,00",
      stock: 1,
      createdAt: new Date(2025, 10, 5), // 5 de novembro
    },
    {
      id: "3",
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=100&h=100&fit=crop",
      barcode: "6096209713319",
      reference: "",
      description: "BRINCO ESTRELA RADIANTE",
      number: "",
      color: "",
      category: "BRINCO",
      subcategory: "",
      price: "R$ 150,00",
      stock: 1,
      createdAt: new Date(2025, 10, 6), // 6 de novembro
    },
  ]);

  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: "1",
      nome: "Fornecedor Exemplo LTDA",
      cpfCnpj: "12.345.678/0001-90",
      telefone: "(11) 98765-4321",
      email: "contato@fornecedor.com",
      cidade: "São Paulo",
      uf: "SP",
    },
  ]);

  const [resellers, setResellers] = useState<Reseller[]>([
    {
      id: "1",
      nome: "João Silva",
      cpf: "123.456.789-00",
      telefone: "(11) 91234-5678",
      email: "joao@example.com",
      tipo: "Gold",
      nivel: "Nível 1",
    },
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: "1",
      nome: "ANEL",
      etiqueta: "02 - Modelo fino (90MMx12MM)",
      etiquetaCustomizada: "100x12",
      produtosVinculados: 225,
    },
    {
      id: "2",
      nome: "BRACELETE",
      etiqueta: "01 - Modelo fino (92MMx10MM)",
      etiquetaCustomizada: "100x12",
      produtosVinculados: 3,
    },
    {
      id: "3",
      nome: "BRINCO",
      etiqueta: "04 - Modelo retangular (25MMx13MM)",
      etiquetaCustomizada: "25x15",
      produtosVinculados: 523,
    },
    {
      id: "4",
      nome: "COLAR",
      etiqueta: "02 - Modelo fino (90MMx12MM)",
      etiquetaCustomizada: "100x12",
      produtosVinculados: 131,
    },
    {
      id: "5",
      nome: "PIERCING",
      etiqueta: "01 - Modelo fino (92MMx10MM)",
      etiquetaCustomizada: "100x12",
      produtosVinculados: 3,
    },
    {
      id: "6",
      nome: "PINGENTE",
      etiqueta: "01 - Modelo fino (92MMx10MM)",
      etiquetaCustomizada: "100x12",
      produtosVinculados: 81,
    },
    {
      id: "7",
      nome: "PULSEIRA",
      etiqueta: "01 - Modelo fino (92MMx10MM)",
      etiquetaCustomizada: "100x12",
      produtosVinculados: 83,
    },
    {
      id: "8",
      nome: "TORNOZELEIRA",
      etiqueta: "01 - Modelo fino (92MMx10MM)",
      etiquetaCustomizada: "100x12",
      produtosVinculados: 6,
    },
  ]);

  // Funções para adicionar novos itens
  const handleAddProduct = (product: Omit<Product, "id" | "createdAt">) => {
    const newProduct = {
      ...product,
      id: String(Date.now()),
      createdAt: new Date(),
    };
    setProducts((prev) => [newProduct, ...prev]);
    setShowProductForm(false);
  };

  const handleImportProducts = (importedProducts: Product[]) => {
    setProducts((prev) => [...importedProducts, ...prev]);
  };

  const handleAddSupplier = (supplier: Omit<Supplier, "id">) => {
    const newSupplier = {
      ...supplier,
      id: String(Date.now()),
    };
    setSuppliers((prev) => [newSupplier, ...prev]);
    setShowSupplierForm(false);
  };

  const handleImportSuppliers = (importedSuppliers: Supplier[]) => {
    setSuppliers((prev) => [...importedSuppliers, ...prev]);
  };

  const handleAddReseller = (reseller: Omit<Reseller, "id">) => {
    const newReseller = {
      ...reseller,
      id: String(Date.now()),
    };
    setResellers((prev) => [newReseller, ...prev]);
    setShowResellerForm(false);
  };

  const handleImportResellers = (importedResellers: Reseller[]) => {
    setResellers((prev) => [...importedResellers, ...prev]);
  };

  const handleAddCategory = (category: Omit<Category, "id">) => {
    const newCategory = {
      ...category,
      id: String(Date.now()),
    };
    setCategories((prev) => [newCategory, ...prev]);
    setShowCategoryForm(false);
  };

  const handleImportCategories = (importedCategories: Category[]) => {
    setCategories((prev) => [...importedCategories, ...prev]);
  };

  const getPageTitle = () => {
    if (showProductForm) return "Produto Cód.:";
    if (showSupplierForm) return "Cadastro de Fornecedor";
    if (showResellerForm) return "Cadastro de Revendedor";
    if (showCategoryForm) return "Categoria";
    
    switch (currentPage) {
      case "produto-list":
        return "Listar Produto";
      case "cadastro-fornecedor":
        return "Listar Fornecedores";
      case "cadastro-revendedor":
        return "Listar Revendedores";
      case "produto-category":
        return "Listar Categorias";
      case "produto-print-queue":
        return "Fila de Impressão";
      case "dashboard":
        return "Painel de Controle";
      default:
        return "Sistema de Gestão";
    }
  };

  const renderContent = () => {
    if (showProductForm) {
      return (
        <ProductForm
          onBack={() => setShowProductForm(false)}
          onSave={handleAddProduct}
        />
      );
    }
    if (showSupplierForm) {
      return (
        <SupplierForm
          onBack={() => setShowSupplierForm(false)}
          onSave={handleAddSupplier}
        />
      );
    }
    if (showResellerForm) {
      return (
        <ResellerForm
          onBack={() => setShowResellerForm(false)}
          onSave={handleAddReseller}
        />
      );
    }
    if (showCategoryForm) {
      return (
        <CategoryForm
          onBack={() => setShowCategoryForm(false)}
          onSave={handleAddCategory}
        />
      );
    }

    switch (currentPage) {
      case "produto-list":
        return (
          <ProductList
            products={products}
            onAddProduct={() => setShowProductForm(true)}
            onImportProducts={handleImportProducts}
          />
        );
      case "cadastro-fornecedor":
        return (
          <SupplierList
            suppliers={suppliers}
            onAddSupplier={() => setShowSupplierForm(true)}
            onImportSuppliers={handleImportSuppliers}
          />
        );
      case "cadastro-revendedor":
        return (
          <ResellerList
            resellers={resellers}
            onAddReseller={() => setShowResellerForm(true)}
            onImportResellers={handleImportResellers}
          />
        );
      case "produto-category":
        return (
          <CategoryList
            categories={categories}
            onAddCategory={() => setShowCategoryForm(true)}
            onImportCategories={handleImportCategories}
          />
        );
      case "produto-print-queue":
        return <PrintQueueList />;
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground">Selecione uma opção no menu</p>
          </div>
        );
    }
  };

  const handleNavigate = (page: string) => {
    // Reset all form states when navigating
    setShowProductForm(false);
    setShowSupplierForm(false);
    setShowResellerForm(false);
    setShowCategoryForm(false);
    setCurrentPage(page);
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={getPageTitle()} />
        <div className="flex-1 overflow-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Index;
