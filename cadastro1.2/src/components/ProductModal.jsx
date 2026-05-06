import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Switch,
  FormControlLabel,
  Button,
  Alert,
  InputAdornment,
  IconButton,
  Box,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const INITIAL_STATE = {
  name: "",
  price: "",
  category: "",
  description: "",
  isActive: true,
};

const CATEGORIES = ["Eletrônicos", "Roupas", "Alimentos"];

export default function ProductModal({ open, onClose, onSave }) {
  const [form, setForm] = useState(INITIAL_STATE);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setError("");
    setSuccess(false);
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = () => {
    if (!form.name.trim()) return setError("Nome é obrigatório");
    if (!form.price) return setError("Preço é obrigatório");
    if (!form.category) return setError("Categoria é obrigatória");

    onSave({ ...form, price: parseFloat(form.price) });
    setSuccess(true);

    setTimeout(() => {
      setForm(INITIAL_STATE);
      setSuccess(false);
      setError("");
      onClose();
    }, 800);
  };

  const handleClose = () => {
    setForm(INITIAL_STATE);
    setError("");
    setSuccess(false);
    onClose();
  };

  const isValid = form.name.trim() !== "" && form.price !== "" && form.category !== "";

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "12px",
          fontFamily: '"DM Sans", sans-serif',
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pb: 1,
          fontFamily: '"DM Sans", sans-serif',
          fontWeight: 500,
          fontSize: "16px",
        }}
      >
        Novo Produto
        <IconButton size="small" onClick={handleClose} sx={{ color: "text.secondary" }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: "8px" }}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert severity="success" sx={{ mb: 2, borderRadius: "8px" }}>
            Produto salvo com sucesso
          </Alert>
        )}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 2,
            mt: 1,
          }}
        >
          <TextField
            label="Nome do Produto"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
            size="small"
            placeholder="Ex: Pão Francês"
          />

          <TextField
            label="Preço"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            fullWidth
            size="small"
            placeholder="0,00"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">R$</InputAdornment>
                ),
              },
            }}
          />

          <TextField
            select
            label="Categoria"
            name="category"
            value={form.category}
            onChange={handleChange}
            fullWidth
            size="small"
          >
            {CATEGORIES.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </TextField>

          <Box sx={{ display: "flex", alignItems: "center" }}>
            <FormControlLabel
              control={
                <Switch
                  name="isActive"
                  checked={form.isActive}
                  onChange={handleChange}
                  sx={{
                    "& .MuiSwitch-switchBase.Mui-checked": {
                      color: "#3c3489",
                    },
                    "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                      backgroundColor: "#7f77dd",
                    },
                  }}
                />
              }
              label={
                <Typography sx={{ fontFamily: '"DM Sans", sans-serif', fontSize: "14px" }}>
                  {form.isActive ? "Produto Ativo" : "Produto Inativo"}
                </Typography>
              }
            />
          </Box>

          <TextField
            label="Descrição"
            name="description"
            value={form.description}
            onChange={handleChange}
            multiline
            rows={3}
            fullWidth
            placeholder="Descreva o produto"
            sx={{ gridColumn: "1 / -1" }}
          />
        </Box>
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          pb: 2.5,
          pt: 1,
          borderTop: "0.5px solid rgba(0,0,0,0.08)",
          gap: 1,
        }}
      >
        <Button
          variant="outlined"
          onClick={handleClose}
          sx={{
            borderRadius: "8px",
            textTransform: "none",
            fontFamily: '"DM Sans", sans-serif',
            fontWeight: 400,
            borderColor: "rgba(0,0,0,0.18)",
            color: "text.secondary",
            "&:hover": { borderColor: "rgba(0,0,0,0.3)" },
          }}
        >
          Cancelar
        </Button>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={!isValid}
          sx={{
            borderRadius: "8px",
            textTransform: "none",
            fontFamily: '"DM Sans", sans-serif',
            fontWeight: 500,
            backgroundColor: "#3c3489",
            "&:hover": { backgroundColor: "#26215c" },
            "&:disabled": { backgroundColor: "#ddd" },
          }}
        >
          Salvar Produto
        </Button>
      </DialogActions>
    </Dialog>
  );
}