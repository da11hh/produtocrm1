import { Home, Package, Settings, LogOut, ChevronRight, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Sidebar = ({ currentPage, onNavigate }: SidebarProps) => {
  const [productOpen, setProductOpen] = useState(true);
  const [cadastroOpen, setCadastroOpen] = useState(false);

  const menuItems = [
    { icon: Home, label: "Painel de Controle", id: "dashboard" },
    {
      icon: Users,
      label: "Cadastro",
      id: "cadastro",
      submenu: [
        { label: "Fornecedor", id: "cadastro-fornecedor" },
        { label: "Revendedor", id: "cadastro-revendedor" },
      ],
    },
    {
      icon: Package,
      label: "Produto",
      id: "produto",
      submenu: [
        { label: "Listar", id: "produto-list" },
        { label: "Categoria", id: "produto-category" },
        { label: "Fila de impressão", id: "produto-print-queue" },
      ],
    },
    { icon: Settings, label: "Configuração", id: "settings" },
  ];

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border h-screen flex flex-col relative z-10">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Package className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-bold text-lg text-sidebar-foreground">Gleice</h2>
            <p className="text-xs text-muted-foreground">emericksemijoias</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => (
          <div key={item.id}>
            {item.submenu ? (
              <>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    (currentPage.startsWith(item.id)) && "bg-sidebar-accent text-sidebar-accent-foreground"
                  )}
                  onClick={() => {
                    if (item.id === "produto") {
                      setProductOpen(!productOpen);
                    } else if (item.id === "cadastro") {
                      setCadastroOpen(!cadastroOpen);
                    }
                  }}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="flex-1 text-left">{item.label}</span>
                  <ChevronRight
                    className={cn(
                      "w-4 h-4 transition-transform",
                      ((item.id === "produto" && productOpen) || (item.id === "cadastro" && cadastroOpen)) && "rotate-90"
                    )}
                  />
                </Button>
                {((item.id === "produto" && productOpen) || (item.id === "cadastro" && cadastroOpen)) && (
                  <div className="ml-8 mt-1 space-y-1">
                    {item.submenu.map((subitem) => (
                      <Button
                        key={subitem.id}
                        variant="ghost"
                        className={cn(
                          "w-full justify-start text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                          currentPage === subitem.id &&
                            "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                        )}
                        onClick={() => onNavigate(subitem.id)}
                      >
                        {subitem.label}
                      </Button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  currentPage === item.id && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                )}
                onClick={() => onNavigate(item.id)}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Button>
            )}
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <Button variant="ghost" className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
          <LogOut className="w-5 h-5" />
          Desconectar
        </Button>
      </div>
    </aside>
  );
};
