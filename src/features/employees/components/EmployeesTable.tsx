import DeleteForeverOutlinedIcon from "@mui/icons-material/DeleteForeverOutlined";
import BlockOutlinedIcon from "@mui/icons-material/BlockOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import {
  Avatar,
  Chip,
  IconButton,
  Stack,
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
import { formatPersonName } from "../../business/formatPersonName";
import { getInitials } from "../../../utils/getInitials";
import type { Employee } from "../types/employee.types";
import { EmployeeServicesChips } from "./EmployeeServicesChips";

interface EmployeesTableProps {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDeactivate: (employee: Employee) => void;
  onActivate: (employee: Employee) => void;
  onPermanentDelete?: (employee: Employee) => void;
}

export function EmployeesTable({ employees, onEdit, onDeactivate, onActivate, onPermanentDelete }: EmployeesTableProps) {
  const labels = useBusinessLabels();
  return (
    <TableContainer sx={{ display: { xs: "none", md: "block" } }}>
      <Table aria-label={labels.employee.Many}>
        <TableHead>
          <TableRow>
            <TableCell>{labels.employee.One}</TableCell>
            <TableCell>Teléfono</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>{labels.service.Many}</TableCell>
            <TableCell>Estado</TableCell>
            <TableCell align="right">Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {employees.map((employee) => {
            const fullName = formatPersonName(employee.firstName, employee.lastName);
            return (
              <TableRow key={employee.id} hover>
                <TableCell>
                  <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                    <Avatar
                      sx={{ bgcolor: employee.color, width: 32, height: 32, fontSize: 13 }}
                    >
                      {getInitials(employee.firstName, employee.lastName)}
                    </Avatar>
                    <Typography variant="body2">{fullName}</Typography>
                  </Stack>
                </TableCell>
                <TableCell>
                  {employee.phone || (
                    <Typography variant="body2" color="text.secondary" component="span">
                      Sin teléfono
                    </Typography>
                  )}
                </TableCell>
                <TableCell>
                  {employee.email || (
                    <Typography variant="body2" color="text.secondary" component="span">
                      Sin correo
                    </Typography>
                  )}
                </TableCell>
                <TableCell sx={{ maxWidth: 260 }}>
                  <EmployeeServicesChips services={employee.services} />
                </TableCell>
                <TableCell>
                  <Chip
                    label={employee.active ? "Activo" : "Inactivo"}
                    color={employee.active ? "success" : "default"}
                    size="small"
                    variant="outlined"
                  />
                </TableCell>
                <TableCell align="right">
                  {employee.active ? (
                      <>
                        <Tooltip title={`Editar ${labels.employee.one}`}>
                          <IconButton
                            aria-label={`Editar ${fullName}`}
                            onClick={() => onEdit(employee)}
                            size="small"
                          >
                            <EditOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={`Desactivar ${labels.employee.one}`}>
                          <IconButton
                            aria-label={`Desactivar ${fullName}`}
                            onClick={() => onDeactivate(employee)}
                            size="small"
                          >
                            <BlockOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </>
                    ) : (
                      <Tooltip title={`Activar ${labels.employee.one}`}>
                        <IconButton
                          aria-label={`Activar ${fullName}`}
                          onClick={() => onActivate(employee)}
                          size="small"
                          color="success"
                        >
                          <CheckCircleOutlineIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}
                  {onPermanentDelete && !employee.active && (
                    <Tooltip title="Eliminar definitivamente">
                      <IconButton
                        aria-label={`Eliminar definitivamente ${fullName}`}
                        onClick={() => onPermanentDelete(employee)}
                        size="small"
                        color="error"
                      >
                        <DeleteForeverOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
