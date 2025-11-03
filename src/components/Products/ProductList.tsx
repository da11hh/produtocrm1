import { useState, useMemo, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { FileSpreadsheet, FileText, Printer, Plus, X, MoreHorizontal, ShoppingCart, Search, Filter, Settings as SettingsIcon, Package, CalendarIcon, Upload, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import type { Product } from "@/pages/Index";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { exportToExcel, importFromExcel } from "@/lib/exportUtils";

interface ProductListProps {
  products: Product[];
  onAddProduct: () => void;
  onImportProducts: (products: Product[]) => void;
}

export const ProductList = ({ products, onAddProduct, onImportProducts }: ProductListProps) => {
  const [showActions, setShowActions] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [filters, setFilters] = useState({
    barcode: "",
    reference: "",
    description: "",
    number: "",
    color: "",
    category: "",
    subcategory: "",
    price: "",
    stock: "",
    startDate: undefined as Date | undefined,
    endDate: undefined as Date | undefined,
  });

  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    if (checked) {
      setSelectedProducts(products.map(p => p.id));
    } else {
      setSelectedProducts([]);
    }
  };

  const handleSelectProduct = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedProducts(prev => [...prev, id]);
    } else {
      setSelectedProducts(prev => prev.filter(pid => pid !== id));
      setSelectAll(false);
    }
  };

  const handleExportExcel = () => {
    const selectedData = selectedProducts.length > 0
      ? products.filter(p => selectedProducts.includes(p.id))
      : filteredProducts;

    if (selectedData.length === 0) {
      toast.error("Nenhum produto para exportar");
      return;
    }

    const dataToExport = selectedData.map(p => ({
      'Código de Barras': p.barcode,
      'Referência': p.reference,
      'Descrição': p.description,
      'Número': p.number,
      'Cor': p.color,
      'Categoria': p.category,
      'Subcategoria': p.subcategory,
      'Preço': p.price,
      'Estoque': p.stock,
      'Data Adição': format(p.createdAt, "dd/MM/yyyy", { locale: ptBR })
    }));

    exportToExcel(dataToExport, 'produtos', 'Produtos');
    toast.success(`${selectedData.length} produtos exportados com sucesso`);
  };

  const handleImportExcel = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const data = await importFromExcel<any>(file);
      
      if (data.length === 0) {
        toast.error("Arquivo vazio");
        return;
      }

      const importedProducts: Product[] = data.map((row: any, index: number) => ({
        id: String(Date.now() + index),
        barcode: row['Código de Barras'] || row.barcode || '',
        reference: row['Referência'] || row.reference || '',
        description: row['Descrição'] || row.description || '',
        number: row['Número'] || row.number || '',
        color: row['Cor'] || row.color || '',
        category: row['Categoria'] || row.category || '',
        subcategory: row['Subcategoria'] || row.subcategory || '',
        price: row['Preço'] || row.price || 'R$ 0,00',
        stock: Number(row['Estoque'] || row.stock || 0),
        image: row.image || "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=100&h=100&fit=crop",
        createdAt: row['Data Adição'] ? new Date(row['Data Adição']) : new Date()
      }));

      onImportProducts(importedProducts);
      toast.success(`${importedProducts.length} produtos importados com sucesso`);
      
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Erro ao importar:', error);
      toast.error("Erro ao importar arquivo. Verifique o formato.");
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchBarcode = product.barcode.toLowerCase().includes(filters.barcode.toLowerCase());
      const matchReference = product.reference.toLowerCase().includes(filters.reference.toLowerCase());
      const matchDescription = product.description.toLowerCase().includes(filters.description.toLowerCase());
      const matchNumber = product.number.toLowerCase().includes(filters.number.toLowerCase());
      const matchColor = product.color.toLowerCase().includes(filters.color.toLowerCase());
      const matchCategory = product.category.toLowerCase().includes(filters.category.toLowerCase());
      const matchSubcategory = product.subcategory.toLowerCase().includes(filters.subcategory.toLowerCase());
      const matchPrice = product.price.toLowerCase().includes(filters.price.toLowerCase());
      const matchStock = product.stock.toString().includes(filters.stock);
      
      // Filtro de data
      let matchDate = true;
      if (filters.startDate || filters.endDate) {
        const productDate = new Date(product.createdAt);
        productDate.setHours(0, 0, 0, 0);
        
        if (filters.startDate && filters.endDate) {
          const start = new Date(filters.startDate);
          start.setHours(0, 0, 0, 0);
          const end = new Date(filters.endDate);
          end.setHours(23, 59, 59, 999);
          matchDate = productDate >= start && productDate <= end;
        } else if (filters.startDate) {
          const start = new Date(filters.startDate);
          start.setHours(0, 0, 0, 0);
          matchDate = productDate >= start;
        } else if (filters.endDate) {
          const end = new Date(filters.endDate);
          end.setHours(23, 59, 59, 999);
          matchDate = productDate <= end;
        }
      }
      
      return matchBarcode && matchReference && matchDescription && matchNumber && 
             matchColor && matchCategory && matchSubcategory && matchPrice && 
             matchStock && matchDate;
    });
  }, [products, filters]);

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Info Banner */}
      <div className="bg-accent border border-border rounded-lg p-4 m-6 mb-0">
        <p className="text-sm text-accent-foreground flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">i</span>
          Você possui <strong>1055 de 5000</strong> produtos permitidos pelo seu plano atual.
        </p>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground">Lista de Produtos</h2>
          
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleImportExcel}
              className="hidden"
            />
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-4 h-4" />
              Importar
            </Button>
            <Button
              variant="outline"
              className="gap-2"
              onClick={handleExportExcel}
            >
              <Download className="w-4 h-4" />
              Exportar
            </Button>
            <Button
              className="gap-2"
              onClick={onAddProduct}
            >
              <Plus className="w-4 h-4" />
              Adicionar
            </Button>
            {showActions && (
              <>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="bg-green-500 text-white hover:bg-green-600 border-green-500"
                  onClick={() => {
                    if (selectedProducts.length === 0) {
                      toast.error("Selecione pelo menos um produto");
                    } else {
                      toast.success("Exportando para Excel...");
                    }
                  }}
                >
                  <FileSpreadsheet className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="bg-green-500 text-white hover:bg-green-600 border-green-500"
                  onClick={() => {
                    if (selectedProducts.length === 0) {
                      toast.error("Selecione pelo menos um produto");
                    } else {
                      toast.success("Exportando para PDF...");
                    }
                  }}
                >
                  <FileText className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="bg-green-500 text-white hover:bg-green-600 border-green-500"
                  onClick={() => {
                    if (selectedProducts.length === 0) {
                      toast.error("Selecione pelo menos um produto");
                    } else {
                      toast.success("Imprimindo...");
                    }
                  }}
                >
                  <Printer className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90 border-destructive"
                  onClick={() => setShowActions(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </>
            )}
            {!showActions && (
              <>
                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={() => {
                    setShowActions(true);
                    toast.info("Filtros habilitados");
                  }}
                >
                  <Filter className="w-4 h-4" />
                  Filtro
                  <Badge variant="secondary" className="bg-primary text-primary-foreground">2</Badge>
                </Button>
                <Button 
                  variant="outline" 
                  className="gap-2"
                  onClick={() => toast.info("Configuração de colunas em desenvolvimento")}
                >
                  <SettingsIcon className="w-4 h-4" />
                  Configurar Colunas
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Date Filters */}
        <div className="flex items-center gap-4 mb-4 p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Data de Adição:</span>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "justify-start text-left font-normal w-[200px]",
                    !filters.startDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.startDate ? format(filters.startDate, "dd/MM/yyyy", { locale: ptBR }) : "Data inicial"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.startDate}
                  onSelect={(date) => setFilters(prev => ({ ...prev, startDate: date }))}
                  initialFocus
                  className="pointer-events-auto"
                  locale={ptBR}
                />
              </PopoverContent>
            </Popover>
            
            <span className="text-sm text-muted-foreground">até</span>
            
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "justify-start text-left font-normal w-[200px]",
                    !filters.endDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.endDate ? format(filters.endDate, "dd/MM/yyyy", { locale: ptBR }) : "Data final"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.endDate}
                  onSelect={(date) => setFilters(prev => ({ ...prev, endDate: date }))}
                  initialFocus
                  className="pointer-events-auto"
                  locale={ptBR}
                />
              </PopoverContent>
            </Popover>
            
            {(filters.startDate || filters.endDate) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setFilters(prev => ({ ...prev, startDate: undefined, endDate: undefined }))}
              >
                <X className="w-4 h-4 mr-1" />
                Limpar datas
              </Button>
            )}
          </div>
        </div>

        {/* Table Controls */}
        <div className="flex items-center gap-2 mb-4">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4" />
          </Button>
          <p className="text-sm text-muted-foreground">
            {selectedProducts.length} itens selecionados | {filteredProducts.length} produtos encontrados
          </p>
        </div>

        {/* Products Table */}
        <div className="border rounded-lg overflow-hidden bg-card">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-12">
                  <Checkbox 
                    checked={selectAll}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>Foto</TableHead>
                <TableHead>Cód. de Barras</TableHead>
                <TableHead>Referência</TableHead>
                <TableHead>Descrição</TableHead>
                <TableHead>Nº</TableHead>
                <TableHead>Cor</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Subcategoria</TableHead>
                <TableHead>Preço</TableHead>
                <TableHead>Estoque</TableHead>
                <TableHead>Data Adição</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
              <TableRow>
                <TableHead></TableHead>
                <TableHead></TableHead>
                <TableHead>
                  <Input 
                    placeholder="Buscar..." 
                    className="h-8 text-xs"
                    value={filters.barcode}
                    onChange={(e) => setFilters(prev => ({ ...prev, barcode: e.target.value }))}
                  />
                </TableHead>
                <TableHead>
                  <Input 
                    placeholder="Buscar..." 
                    className="h-8 text-xs"
                    value={filters.reference}
                    onChange={(e) => setFilters(prev => ({ ...prev, reference: e.target.value }))}
                  />
                </TableHead>
                <TableHead>
                  <Input 
                    placeholder="Buscar..." 
                    className="h-8 text-xs"
                    value={filters.description}
                    onChange={(e) => setFilters(prev => ({ ...prev, description: e.target.value }))}
                  />
                </TableHead>
                <TableHead>
                  <Input 
                    placeholder="Buscar..." 
                    className="h-8 text-xs"
                    value={filters.number}
                    onChange={(e) => setFilters(prev => ({ ...prev, number: e.target.value }))}
                  />
                </TableHead>
                <TableHead>
                  <Input 
                    placeholder="Buscar..." 
                    className="h-8 text-xs"
                    value={filters.color}
                    onChange={(e) => setFilters(prev => ({ ...prev, color: e.target.value }))}
                  />
                </TableHead>
                <TableHead>
                  <Input 
                    placeholder="Buscar..." 
                    className="h-8 text-xs"
                    value={filters.category}
                    onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                  />
                </TableHead>
                <TableHead>
                  <Input 
                    placeholder="Buscar..." 
                    className="h-8 text-xs"
                    value={filters.subcategory}
                    onChange={(e) => setFilters(prev => ({ ...prev, subcategory: e.target.value }))}
                  />
                </TableHead>
                <TableHead>
                  <Input 
                    placeholder="Buscar..." 
                    className="h-8 text-xs"
                    value={filters.price}
                    onChange={(e) => setFilters(prev => ({ ...prev, price: e.target.value }))}
                  />
                </TableHead>
                <TableHead>
                  <Input 
                    placeholder="Buscar..." 
                    className="h-8 text-xs"
                    value={filters.stock}
                    onChange={(e) => setFilters(prev => ({ ...prev, stock: e.target.value }))}
                  />
                </TableHead>
                <TableHead></TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id} className="hover:bg-muted/50">
                  <TableCell>
                    <Checkbox 
                      checked={selectedProducts.includes(product.id)}
                      onCheckedChange={(checked) => handleSelectProduct(product.id, checked as boolean)}
                    />
                  </TableCell>
                  <TableCell>
                    <img
                      src={product.image}
                      alt={product.description}
                      className="w-12 h-12 object-cover rounded"
                    />
                  </TableCell>
                  <TableCell>
                    <button className="text-blue-600 hover:underline font-mono text-sm">
                      {product.barcode}
                    </button>
                  </TableCell>
                  <TableCell>
                    <Search className="w-4 h-4 text-muted-foreground" />
                  </TableCell>
                  <TableCell className="max-w-xs">{product.description}</TableCell>
                  <TableCell>
                    <Search className="w-4 h-4 text-muted-foreground" />
                  </TableCell>
                  <TableCell>
                    <div className="w-6 h-6 rounded-full bg-gray-300" />
                  </TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell></TableCell>
                  <TableCell className="font-medium">{product.price}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="gap-1">
                      <Package className="w-3 h-3" />
                      {product.stock}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {format(product.createdAt, "dd/MM/yyyy", { locale: ptBR })}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8"
                        onClick={() => toast.success("Produto adicionado ao carrinho")}
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 bg-primary text-primary-foreground hover:bg-primary/90"
                        onClick={() => toast.info("Mais opções em desenvolvimento")}
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

