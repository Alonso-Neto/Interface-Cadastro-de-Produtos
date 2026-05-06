import { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import "./ProductGrid.css";

const StatusCell = ({ value }) => (
  <span className={`chip ${value ? "chip-active" : "chip-inactive"}`}>
    {value ? "Ativo" : "Inativo"}
  </span>
);

const CategoryCell = ({ value }) =>
  value ? <span className="chip chip-cat">{value}</span> : <span className="cell-empty">—</span>;

const PriceCell = ({ value }) => (
  <span className="price-cell">R$ {Number(value).toFixed(2)}</span>
);

const DescriptionCell = ({ value }) =>
  value ? (
    <span className="desc-cell">{value}</span>
  ) : (
    <span className="cell-empty">—</span>
  );

export default function ProductGrid({ products }) {
  const colDefs = useMemo(
    () => [
      {
        field: "name",
        headerName: "Nome",
        flex: 2,
        minWidth: 150,
      },
      {
        field: "price",
        headerName: "Preço",
        flex: 1,
        minWidth: 110,
        cellRenderer: PriceCell,
      },
      {
        field: "category",
        headerName: "Categoria",
        flex: 1,
        minWidth: 130,
        cellRenderer: CategoryCell,
      },
      {
        field: "description",
        headerName: "Descrição",
        flex: 2,
        minWidth: 160,
        cellRenderer: DescriptionCell,
        sortable: false,
      },
      {
        field: "isActive",
        headerName: "Status",
        flex: 1,
        minWidth: 100,
        cellRenderer: StatusCell,
      },
    ],
    []
  );

  const defaultColDef = useMemo(
    () => ({
      resizable: true,
      sortable: true,
    }),
    []
  );

  return (
    <div className="grid-wrapper ag-theme-alpine">
      <AgGridReact
        rowData={products}
        columnDefs={colDefs}
        defaultColDef={defaultColDef}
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
  );
}