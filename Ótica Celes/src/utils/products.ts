import type { DepartmentId, Product } from '@/types/content';

export type DepartmentFilter = DepartmentId | 'todos';

export interface ProductFilter {
  department: DepartmentFilter;
  category?: string | null;
}

/** Produtos visíveis para um filtro, preservando a ordem da vitrine. */
export function filterProducts<T extends Pick<Product, 'department' | 'category'>>(items: readonly T[], filter: ProductFilter): T[] {
  return items.filter(
    (p) =>
      (filter.department === 'todos' || p.department === filter.department) &&
      (!filter.category || p.category === filter.category),
  );
}

/** Subcategorias presentes em um departamento, na ordem em que aparecem. */
export function categoriesOf<T extends Pick<Product, 'department' | 'category'>>(items: readonly T[], department: DepartmentId): string[] {
  return [...new Set(items.filter((p) => p.department === department).map((p) => p.category))];
}

/** Quantidade de peças por departamento (para os rótulos dos filtros). */
export function countByDepartment<T extends Pick<Product, 'department'>>(items: readonly T[]): Record<DepartmentFilter, number> {
  const counts: Record<DepartmentFilter, number> = { todos: items.length, otica: 0, joias: 0, relogios: 0, perfumes: 0 };
  for (const p of items) counts[p.department] += 1;
  return counts;
}
