import {
  AlertCircle,
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Circle,
  Flag,
  GripVertical,
  ListTodo,
  Loader,
  Moon,
  Pencil,
  Plus,
  Search,
  Sun,
  Tag,
  Trash2,
  X,
} from 'lucide-react';

const icons = {
  alertCircle: AlertCircle,
  alertTriangle: AlertTriangle,
  calendar: Calendar,
  checkCircle: CheckCircle2,
  circle: Circle,
  flag: Flag,
  grip: GripVertical,
  listTodo: ListTodo,
  loader: Loader,
  moon: Moon,
  pencil: Pencil,
  plus: Plus,
  search: Search,
  sun: Sun,
  tag: Tag,
  trash: Trash2,
  close: X,
};

export default function Icon({ name, size = 17, strokeWidth = 2, ...props }) {
  const LucideIcon = icons[name];
  if (!LucideIcon) return null;

  return <LucideIcon aria-hidden="true" size={size} strokeWidth={strokeWidth} color="currentColor" {...props} />;
}
