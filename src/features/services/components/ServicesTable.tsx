import DeleteForeverOutlinedIcon from "@mui/icons-material/DeleteForeverOutlined";
import BlockOutlinedIcon from "@mui/icons-material/BlockOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import {
  Box,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { useBusinessLabels } from "../../business/useBusinessLabels";
import type { Service } from "../types/service.types";
import { formatServiceDuration, formatServicePrice } from "../utils/formatters";

interface ServicesTableProps {
  services: Service[];
  onEdit: (service: Service) => void;
  onDeactivate: (service: Service) => void;
  onActivate: (service: Service) => void;
  onPermanentDelete?: (service: Service) => void;
}

export function ServicesTable({ services, onEdit, onDeactivate, onActivate, onPermanentDelete }: ServicesTableProps) {
  const labels = useBusinessLabels();
  return (
    <TableContainer sx={{ display: { xs: "none", md: "block" } }}>
      <Table aria-label={labels.service.Many}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ width: 48 }}>Color</TableCell>
            <TableCell>Nombre</TableCell>
            <TableCell>Descripción</TableCell>
            <TableCell>{labels.duration}</TableCell>
            <TableCell>{labels.price}</TableCell>
            <TableCell>Estado</TableCell>
            <TableCell align="right">Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {services.map((service) => (
            <TableRow key={service.id} hover>
              <TableCell>
                <Box
                  aria-hidden="true"
                  sx={{
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    backgroundColor: service.color,
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                />
              </TableCell>
              <TableCell>{service.name}</TableCell>
              <TableCell sx={{ maxWidth: 260 }}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  noWrap
                  title={service.description ?? undefined}
                >
                  {service.description || "—"}
                </Typography>
              </TableCell>
              <TableCell>{formatServiceDuration(service.durationMinutes)}</TableCell>
              <TableCell>{formatServicePrice(service.price)}</TableCell>
              <TableCell>
                <Chip
                  label={service.active ? "Activo" : "Inactivo"}
                  color={service.active ? "success" : "default"}
                  size="small"
                  variant="outlined"
                />
              </TableCell>
              <TableCell align="right">
                {service.active ? (
                    <>
                      <Tooltip title={`Editar ${labels.service.one}`}>
                        <IconButton
                          aria-label={`Editar ${service.name}`}
                          onClick={() => onEdit(service)}
                          size="small"
                        >
                          <EditOutlinedIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={`Desactivar ${labels.service.one}`}>
                        <IconButton
                          aria-label={`Desactivar ${service.name}`}
                          onClick={() => onDeactivate(service)}
                          size="small"
                        >
                          <BlockOutlinedIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </>
                  ) : (
                    <Tooltip title={`Activar ${labels.service.one}`}>
                      <IconButton
                        aria-label={`Activar ${service.name}`}
                        onClick={() => onActivate(service)}
                        size="small"
                        color="success"
                      >
                        <CheckCircleOutlineIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                  {onPermanentDelete && !service.active && (
                    <Tooltip title="Eliminar definitivamente">
                      <IconButton
                        aria-label={`Eliminar definitivamente ${service.name}`}
                        onClick={() => onPermanentDelete(service)}
                        size="small"
                        color="error"
                      >
                        <DeleteForeverOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
