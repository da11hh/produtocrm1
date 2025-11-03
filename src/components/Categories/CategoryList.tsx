import { useState, useMemo, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, MoreHorizontal, Upload, Download } from "lucide-react";
import { toast } from "sonner";
import type { Category } from "@/pages/Index";
import { exportToExcel, importFromExcel } from "@/lib/exportUtils";

interface CategoryListProps {
  categories: Category[];
  onAddCategory: () => void;
  onImportCategories: (categories: Category[]) => void;
}

export const CategoryList = ({ categories, onAddCategory, onImportCategories }: CategoryListProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [filters, setFilters] = useState({
    nome: "",
    etiqueta: "",
    etiquetaCustomizada: "",
  });

  const handleExportExcel = () => {
    if (filteredCategories.length === 0) {
      toast.error("Nenhuma categoria para exportar");
      return;
    }

    const dataToExport = filteredCategories.map(c => ({
      'Categoria': c.nome,
      'Etiqueta': c.etiqueta,
      'Etiqueta Customizada': c.etiquetaCustomizada,
      'Produtos Vinculados': c.produtosVinculados
    }));

    exportToExcel(dataToExport, 'categorias', 'Categorias');
    toast.success(`${filteredCategories.length} categorias exportadas`);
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

      const importedCategories: Category[] = data.map((row: any, index: number) => ({
        id: String(Date.now() + index),
        nome: row['Categoria'] || row.nome || '',
        etiqueta: row['Etiqueta'] || row.etiqueta || '',
        etiquetaCustomizada: row['Etiqueta Customizada'] || row.etiquetaCustomizada || '',
        produtosVinculados: Number(row['Produtos Vinculados'] || row.produtosVinculados || 0)
      }));

      onImportCategories(importedCategories);
      toast.success(`${importedCategories.length} categorias importadas`);
      
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Erro ao importar:', error);
      toast.error("Erro ao importar arquivo");
    }
  };

  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const matchNome = category.nome.toLowerCase().includes(filters.nome.toLowerCase());
      const matchEtiqueta = category.etiqueta.toLowerCase().includes(filters.etiqueta.toLowerCase());
      const matchEtiquetaCustom = category.etiquetaCustomizada.toLowerCase().includes(filters.etiquetaCustomizada.toLowerCase());
      
      return matchNome && matchEtiqueta && matchEtiquetaCustom;
    });
  }, [categories, filters]);

  return (
    <div className="flex-1 flex flex-col bg-background">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground">Lista de Categorias</h2>
          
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
              className="bg-primary hover:bg-primary/90"
              onClick={onAddCategory}
            >
              <Plus className="w-4 h-4 mr-2" />
              Adicionar
            </Button>
          </div>
        </div>

        <div className="border rounded-lg overflow-hidden bg-card">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Categoria</TableHead>
                <TableHead>Etiqueta</TableHead>
                <TableHead>Etiqueta Customizada</TableHead>
                <TableHead>Produtos Vinculados</TableHead>
                <TableHead className="w-24">Ações</TableHead>
              </TableRow>
              <TableRow>
                <TableHead>
                  <div className="relative">
                    <Input 
                      placeholder="Buscar..." 
                      className="h-8 text-xs"
                      value={filters.nome}
                      onChange={(e) => setFilters(prev => ({ ...prev, nome: e.target.value }))}
                    />
                  </div>
                </TableHead>
                <TableHead>
                  <div className="relative">
                    <Input 
                      placeholder="Buscar..." 
                      className="h-8 text-xs"
                      value={filters.etiqueta}
                      onChange={(e) => setFilters(prev => ({ ...prev, etiqueta: e.target.value }))}
                    />
                  </div>
                </TableHead>
                <TableHead>
                  <div className="relative">
                    <Input 
                      placeholder="Buscar..." 
                      className="h-8 text-xs"
                      value={filters.etiquetaCustomizada}
                      onChange={(e) => setFilters(prev => ({ ...prev, etiquetaCustomizada: e.target.value }))}
                    />
                  </div>
                </TableHead>
                <TableHead></TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCategories.map((category) => (
                <TableRow key={category.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{category.nome}</TableCell>
                  <TableCell>{category.etiqueta}</TableCell>
                  <TableCell>{category.etiquetaCustomizada}</TableCell>
                  <TableCell>{category.produtosVinculados}</TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => toast.info("Opções da categoria em desenvolvimento")}
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-end gap-2 mt-4 text-sm text-muted-foreground">
          <span>Linhas por página:</span>
          <select className="border rounded px-2 py-1">
            <option>15</option>
            <option>30</option>
            <option>50</option>
          </select>
          <span>1-8 de 8</span>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" disabled>«</Button>
            <Button variant="outline" size="sm" disabled>‹</Button>
            <Button variant="outline" size="sm">1</Button>
            <Button variant="outline" size="sm" disabled>›</Button>
            <Button variant="outline" size="sm" disabled>»</Button>
          </div>
        </div>
      </div>
    </div>
  );
};
