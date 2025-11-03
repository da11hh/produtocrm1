import { useState, useMemo, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronDown, ChevronRight, Plus, Filter, MoreHorizontal, MapPin, TrendingUp, Star, Upload, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { toast } from "sonner";
import type { Reseller } from "@/pages/Index";
import { exportToExcel, importFromExcel } from "@/lib/exportUtils";

interface ResellerListProps {
  resellers: Reseller[];
  onAddReseller: () => void;
  onImportResellers: (resellers: Reseller[]) => void;
}

export const ResellerList = ({ resellers, onAddReseller, onImportResellers }: ResellerListProps) => {
  const [expandedRows, setExpandedRows] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pracasOpen, setPracasOpen] = useState(false);
  const [variacaoOpen, setVariacaoOpen] = useState(false);
  const [niveisOpen, setNiveisOpen] = useState(false);
  const [filters, setFilters] = useState({
    nome: "",
    telefone: "",
    nivel: "",
    status: "",
  });

  const toggleRow = (id: string) => {
    setExpandedRows(prev =>
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  const handleExportExcel = () => {
    if (filteredResellers.length === 0) {
      toast.error("Nenhum revendedor para exportar");
      return;
    }

    const dataToExport = filteredResellers.map(r => ({
      'Nome': r.nome,
      'CPF': r.cpf,
      'Telefone': r.telefone,
      'Email': r.email,
      'Tipo': r.tipo,
      'Nível': r.nivel
    }));

    exportToExcel(dataToExport, 'revendedores', 'Revendedores');
    toast.success(`${filteredResellers.length} revendedores exportados`);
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

      const importedResellers: Reseller[] = data.map((row: any, index: number) => ({
        id: String(Date.now() + index),
        nome: row['Nome'] || row.nome || '',
        cpf: row['CPF'] || row.cpf || '',
        telefone: row['Telefone'] || row.telefone || '',
        email: row['Email'] || row.email || '',
        tipo: row['Tipo'] || row.tipo || '',
        nivel: row['Nível'] || row.nivel || ''
      }));

      onImportResellers(importedResellers);
      toast.success(`${importedResellers.length} revendedores importados`);
      
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Erro ao importar:', error);
      toast.error("Erro ao importar arquivo");
    }
  };

  const filteredResellers = useMemo(() => {
    return resellers.filter((reseller) => {
      const matchNome = reseller.nome.toLowerCase().includes(filters.nome.toLowerCase());
      const matchTelefone = reseller.telefone.toLowerCase().includes(filters.telefone.toLowerCase());
      const matchNivel = reseller.nivel.toLowerCase().includes(filters.nivel.toLowerCase());
      const matchStatus = "ativo".includes(filters.status.toLowerCase());
      
      return matchNome && matchTelefone && matchNivel && matchStatus;
    });
  }, [resellers, filters]);

  return (
    <div className="flex-1 flex flex-col bg-background">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground">Lista de Revendedores</h2>
          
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
              onClick={onAddReseller}
            >
              <Plus className="w-4 h-4 mr-2" />
              Adicionar
            </Button>
          </div>
        </div>

        {/* Collapsible Sections */}
        <div className="space-y-2 mb-6">
          <Collapsible open={pracasOpen} onOpenChange={setPracasOpen}>
            <CollapsibleTrigger className="flex items-center gap-2 p-3 w-full bg-card border rounded-lg hover:bg-muted/50">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="font-medium">Praças de Revendedores</span>
              <ChevronDown className={`w-4 h-4 ml-auto transition-transform ${pracasOpen ? 'rotate-180' : ''}`} />
            </CollapsibleTrigger>
            <CollapsibleContent className="p-4 bg-muted/30 rounded-b-lg">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Total de praças cadastradas: <strong>0</strong></p>
                <p className="text-sm text-muted-foreground">Esta funcionalidade permite gerenciar as praças/regiões onde seus revendedores atuam.</p>
              </div>
            </CollapsibleContent>
          </Collapsible>

          <Collapsible open={variacaoOpen} onOpenChange={setVariacaoOpen}>
            <CollapsibleTrigger className="flex items-center gap-2 p-3 w-full bg-card border rounded-lg hover:bg-muted/50">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span className="font-medium">Variação de Revendedores</span>
              <ChevronDown className={`w-4 h-4 ml-auto transition-transform ${variacaoOpen ? 'rotate-180' : ''}`} />
            </CollapsibleTrigger>
            <CollapsibleContent className="p-4 bg-muted/30 rounded-b-lg">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Acompanhe o crescimento ou redução da base de revendedores.</p>
                <p className="text-sm text-muted-foreground">Relatório de variação: <strong>Em desenvolvimento</strong></p>
              </div>
            </CollapsibleContent>
          </Collapsible>

          <Collapsible open={niveisOpen} onOpenChange={setNiveisOpen}>
            <CollapsibleTrigger className="flex items-center gap-2 p-3 w-full bg-card border rounded-lg hover:bg-muted/50">
              <Star className="w-5 h-5 text-primary" />
              <span className="font-medium">Níveis de Revendedores</span>
              <ChevronDown className={`w-4 h-4 ml-auto transition-transform ${niveisOpen ? 'rotate-180' : ''}`} />
            </CollapsibleTrigger>
            <CollapsibleContent className="p-4 bg-muted/30 rounded-b-lg">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Níveis disponíveis: Gold, Silver, Bronze</p>
                <p className="text-sm text-muted-foreground">Configure os níveis e benefícios de cada categoria de revendedor.</p>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>

        {/* Resellers Table */}
        <div className="border rounded-lg overflow-x-auto bg-card">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-20">Ver Mais</TableHead>
                <TableHead>Nome</TableHead>
                <TableHead>Cidade</TableHead>
                <TableHead>UF</TableHead>
                <TableHead>Telefone 1</TableHead>
                <TableHead>Website</TableHead>
                <TableHead>Meta Mensal</TableHead>
                <TableHead>Data Cadastro</TableHead>
                <TableHead>Nível</TableHead>
                <TableHead>Supervisor</TableHead>
                <TableHead>Pedido</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-24">Ações</TableHead>
              </TableRow>
              <TableRow>
                <TableHead></TableHead>
                <TableHead>
                  <Input 
                    placeholder="Buscar..." 
                    className="h-8 text-xs"
                    value={filters.nome}
                    onChange={(e) => setFilters(prev => ({ ...prev, nome: e.target.value }))}
                  />
                </TableHead>
                <TableHead><Input placeholder="Buscar..." className="h-8 text-xs" /></TableHead>
                <TableHead><Input placeholder="Buscar..." className="h-8 text-xs" /></TableHead>
                <TableHead>
                  <Input 
                    placeholder="Buscar..." 
                    className="h-8 text-xs"
                    value={filters.telefone}
                    onChange={(e) => setFilters(prev => ({ ...prev, telefone: e.target.value }))}
                  />
                </TableHead>
                <TableHead><Input placeholder="Buscar..." className="h-8 text-xs" /></TableHead>
                <TableHead><Input placeholder="Buscar..." className="h-8 text-xs" /></TableHead>
                <TableHead><Input placeholder="Buscar..." className="h-8 text-xs" /></TableHead>
                <TableHead>
                  <Input 
                    placeholder="Buscar..." 
                    className="h-8 text-xs"
                    value={filters.nivel}
                    onChange={(e) => setFilters(prev => ({ ...prev, nivel: e.target.value }))}
                  />
                </TableHead>
                <TableHead><Input placeholder="Buscar..." className="h-8 text-xs" /></TableHead>
                <TableHead><Input placeholder="Buscar..." className="h-8 text-xs" /></TableHead>
                <TableHead>
                  <Input 
                    placeholder="Buscar..." 
                    className="h-8 text-xs"
                    value={filters.status}
                    onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                  />
                </TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredResellers.map((reseller) => (
                <TableRow key={reseller.id} className="hover:bg-muted/50">
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => toggleRow(reseller.id)}
                    >
                      {expandedRows.includes(reseller.id) ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </Button>
                  </TableCell>
                  <TableCell className="font-medium">{reseller.nome}</TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                  <TableCell className="text-blue-600">{reseller.telefone}</TableCell>
                  <TableCell></TableCell>
                  <TableCell>
                    <div className="bg-accent text-accent-foreground px-2 py-1 rounded text-xs text-center">
                      R$ 0,00 / R$ 0,00
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{new Date().toLocaleString('pt-BR')}</TableCell>
                  <TableCell>{reseller.nivel}</TableCell>
                  <TableCell></TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-6 w-6"
                      onClick={() => toast.info("Pedidos do revendedor em desenvolvimento")}
                    >
                      📋
                    </Button>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className="border-green-500 text-green-700 bg-green-50"
                    >
                      ativo
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => toast.info("Opções do revendedor em desenvolvimento")}
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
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
