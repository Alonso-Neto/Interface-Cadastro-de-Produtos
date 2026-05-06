import { useState, useMemo, useCallback } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, MenuItem, Switch, FormControlLabel,
  Button, Alert, InputAdornment, IconButton, Box, Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const GLOBAL_CSS = `
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@500&display=swap");
  body { font-family: "DM Sans", sans-serif; background: #f5f4f2; margin: 0; }
  .chip { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 500; }
  .chip-active   { background: #eaf3de; color: #3b6d11; }
  .chip-inactive { background: #f1efe8; color: #888780; }
  .chip-cat      { background: #eeedfe; color: #3c3489; }
  .ag-theme-alpine {
    --ag-font-family: "DM Sans", sans-serif; --ag-font-size: 14px;
    --ag-background-color: #fff; --ag-header-background-color: #f9f8f6;
    --ag-row-hover-color: #faf9f7; --ag-border-color: rgba(0,0,0,0.08);
    --ag-header-foreground-color: #6b6b6b; --ag-cell-horizontal-padding: 16px;
  }
  .ag-theme-alpine .ag-header-cell-text { font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em; }
  .ag-theme-alpine .ag-cell { display: flex; align-items: center; }
  .ag-theme-alpine .ag-row { border-bottom: 0.5px solid rgba(0,0,0,0.06) !important; }
  .ag-theme-alpine .ag-header { border-bottom: 0.5px solid rgba(0,0,0,0.1) !important; }
  .ag-theme-alpine .ag-root-wrapper { border: none !important; }
  .empty-state { display: flex; flex-direction: column; align-items: center; gap: 8px; color: #bbb; font-family: "DM Sans", sans-serif; font-size: 14px; }
  .empty-state small { font-size: 12px; color: #ccc; }
`;

const StatusCell   = ({ value }) => <span className={`chip ${value ? "chip-active" : "chip-inactive"}`}>{value ? "Ativo" : "Inativo"}</span>;
const CategoryCell = ({ value }) => value ? <span className="chip chip-cat">{value}</span> : <span style={{ color: "#bbb" }}>—</span>;
const PriceCell    = ({ value }) => <span style={{ fontFamily: "DM Mono, monospace", fontSize: 13 }}>R$ {Number(value).toFixed(2)}</span>;
const DescCell     = ({ value }) => value
  ? <span style={{ fontSize: 13, color: "#6b6b6b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{value}</span>
  : <span style={{ color: "#bbb" }}>—</span>;

const CATEGORIES = ["Eletrônicos", "Roupas", "Alimentos"];
const EMPTY_FORM  = { name: "", price: "", category: "", description: "", isActive: true };
const BTN_PRIMARY   = { borderRadius: "8px", textTransform: "none", fontFamily: '"DM Sans", sans-serif', fontWeight: 500, backgroundColor: "#3c3489", "&:hover": { backgroundColor: "#26215c" } };
const BTN_SECONDARY = { borderRadius: "8px", textTransform: "none", fontFamily: '"DM Sans", sans-serif', fontWeight: 400, borderColor: "rgba(0,0,0,0.18)", color: "text.secondary", "&:hover": { borderColor: "rgba(0,0,0,0.3)" } };

function ProductModal({ open, onClose, onSave }) {
  const [form, setForm]       = useState(EMPTY_FORM);
  const [error, setError]     = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setError(""); setSuccess(false);
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSave = () => {
    if (!form.name.trim()) return setError("Nome é obrigatório");
    if (!form.price)       return setError("Preço é obrigatório");
    if (!form.category)    return setError("Categoria é obrigatória");
    onSave({ ...form, price: parseFloat(form.price) });
    setSuccess(true);
    setTimeout(() => { setForm(EMPTY_FORM); setSuccess(false); onClose(); }, 800);
  };

  const handleClose = () => { setForm(EMPTY_FORM); setError(""); setSuccess(false); onClose(); };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth
      PaperProps={{ sx: { borderRadius: "12px", fontFamily: '"DM Sans", sans-serif' } }}>

      <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pb: 1, fontFamily: '"DM Sans", sans-serif', fontWeight: 500, fontSize: "16px" }}>
        Novo Produto
        <IconButton size="small" onClick={handleClose} sx={{ color: "text.secondary" }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        {error   && <Alert severity="error"   sx={{ mb: 2, borderRadius: "8px" }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2, borderRadius: "8px" }}>Produto salvo</Alert>}

        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, mt: 1 }}>
          <TextField label="Nome do Produto" name="name" value={form.name} onChange={handleChange} fullWidth size="small" placeholder="Ex: Pão Francês" />

          <TextField label="Preço" name="price" type="number" value={form.price} onChange={handleChange} fullWidth size="small" placeholder="0,00"
            slotProps={{ input: { startAdornment: <InputAdornment position="start">R$</InputAdornment> } }} />

          <TextField select label="Categoria" name="category" value={form.category} onChange={handleChange} fullWidth size="small">
            {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </TextField>

          <Box sx={{ display: "flex", alignItems: "center" }}>
            <FormControlLabel
              control={
                <Switch name="isActive" checked={form.isActive} onChange={handleChange}
                  sx={{ "& .MuiSwitch-switchBase.Mui-checked": { color: "#3c3489" },
                        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { backgroundColor: "#7f77dd" } }} />
              }
              label={<Typography sx={{ fontFamily: '"DM Sans", sans-serif', fontSize: "14px" }}>{form.isActive ? "Produto Ativo" : "Produto Inativo"}</Typography>}
            />
          </Box>

          <TextField label="Descrição" name="description" value={form.description} onChange={handleChange}
            multiline rows={3} fullWidth placeholder="Descreva o produto" sx={{ gridColumn: "1 / -1" }} />
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, pt: 1, borderTop: "0.5px solid rgba(0,0,0,0.08)", gap: 1 }}>
        <Button variant="outlined"  onClick={handleClose} sx={BTN_SECONDARY}>Cancelar</Button>
        <Button variant="contained" onClick={handleSave} sx={BTN_PRIMARY}>Salvar Produto</Button>
      </DialogActions>
    </Dialog>
  );
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSave = useCallback((product) => {
    setProducts((prev) => [...prev, { ...product, id: Date.now() }]);
  }, []);

  const colDefs = useMemo(() => [
    { field: "name",        headerName: "Nome",      flex: 2, minWidth: 150 },
    { field: "price",       headerName: "Preço",     flex: 1, minWidth: 110, cellRenderer: PriceCell },
    { field: "category",    headerName: "Categoria", flex: 1, minWidth: 130, cellRenderer: CategoryCell },
    { field: "description", headerName: "Descrição", flex: 2, minWidth: 160, cellRenderer: DescCell, sortable: false },
    { field: "isActive",    headerName: "Status",    flex: 1, minWidth: 100, cellRenderer: StatusCell },
  ], []);

  useMemo(() => {
    if (document.getElementById("app-styles")) return;
    const el = document.createElement("style");
    el.id = "app-styles";
    el.textContent = GLOBAL_CSS;
    document.head.appendChild(el);
  }, []);

  return (
    <div style={{ padding: "2rem", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
        <h2 style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 500, fontSize: 20, display: "flex", alignItems: "center", gap: 8 }}>
          Produtos
          {products.length > 0 && (
            <span style={{ fontSize: 12, fontWeight: 500, background: "#eeedfe", color: "#3c3489", padding: "2px 8px", borderRadius: 999 }}>
              {products.length}
            </span>
          )}
        </h2>
        <button
          onClick={() => setModalOpen(true)}
          onMouseEnter={e => e.currentTarget.style.background = "#26215c"}
          onMouseLeave={e => e.currentTarget.style.background = "#3c3489"}
          style={{ display: "flex", alignItems: "center", gap: 6, background: "#3c3489", color: "#eeedfe", border: "none", borderRadius: 8, padding: "9px 16px", fontSize: 14, fontWeight: 500, fontFamily: '"DM Sans", sans-serif', cursor: "pointer" }}>
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="8" y1="2" x2="8" y2="14" /><line x1="2" y1="8" x2="14" y2="8" />
          </svg>
          Novo Produto
        </button>
      </div>

      <div style={{ background: "#fff", border: "0.5px solid rgba(0,0,0,0.1)", borderRadius: 12, overflow: "hidden", height: 420 }}>
        <AgGridReact
          className="ag-theme-alpine"
          style={{ width: "100%", height: "100%" }}
          rowData={products}
          columnDefs={colDefs}
          defaultColDef={{ resizable: true, sortable: true }}
          rowHeight={48}
          headerHeight={42}
          suppressCellFocus
          animateRows
          overlayNoRowsTemplate={`
            <div class="empty-state">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.5">
                <rect x="3" y="3" width="18" height="18" rx="3"/>
                <line x1="3" y1="9" x2="21" y2="9"/>
                <line x1="9" y1="21" x2="9" y2="9"/>
              </svg>
              <span>Nenhum produto cadastrado</span>
              <small>Clique em "Novo Produto" para começar</small>
            </div>
          `}
        />
      </div>

      <ProductModal open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} />
    </div>
  );
}