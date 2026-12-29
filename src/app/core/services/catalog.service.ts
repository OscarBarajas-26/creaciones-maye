import { Injectable, inject, signal } from '@angular/core';
import { ProductPreview } from '../../shared/models/product.model';
import { featuredProducts } from '../../features/storefront/home/home.data';
import { SupabaseService } from '../supabase/supabase.service';

interface ProductRow {
  slug: string;
  name: string;
  description: string;
  category?: { name: string } | Array<{ name: string }> | null;
}

function toProductPreview(product: ProductRow): ProductPreview {
  return {
    slug: product.slug,
    name: product.name,
    description: product.description,
    category: Array.isArray(product.category) ? product.category[0]?.name ?? 'Creaciones' : product.category?.name ?? 'Creaciones',
    accent: '#e9ddf7',
    decoration: '✦',
  };
}

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly productPageSize = 24;
  private readonly supabase = inject(SupabaseService);
  readonly products: readonly ProductPreview[] = featuredProducts;
  readonly remoteProducts = signal<readonly ProductPreview[]>(featuredProducts);
  readonly hasMorePublishedProducts = signal(false);

  async loadPublishedProducts(offset = 0): Promise<void> {
    const client = this.supabase.client;
    if (!client) return;
    const { data, error } = await client.from('products')
      .select('slug,name,description,category:categories(name)')
      .eq('status', 'published')
      .order('updated_at', { ascending: false })
      .range(offset, offset + this.productPageSize - 1);
    if (error || !data) return;
    const products = (data as ProductRow[]).map(toProductPreview);
    this.remoteProducts.set(offset ? [...this.remoteProducts(), ...products] : products);
    this.hasMorePublishedProducts.set(products.length === this.productPageSize);
  }

  async loadPublishedProductBySlug(slug: string): Promise<ProductPreview | undefined> {
    const client = this.supabase.client;
    if (!client) return this.findBySlug(slug);
    const { data, error } = await client.from('products')
      .select('slug,name,description,category:categories(name)')
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle();
    if (error) throw new Error('No se pudo cargar esta creación. Inténtalo de nuevo.');
    return data ? toProductPreview(data as ProductRow) : undefined;
  }

  async searchPublishedProducts(searchTerm: string): Promise<readonly ProductPreview[]> {
    const term = searchTerm.trim().replace(/[\\%_]/g, '').slice(0, 80);
    if (term.length < 3) return [];

    const client = this.supabase.client;
    if (!client) {
      const normalized = term.toLocaleLowerCase();
      return this.remoteProducts().filter((product) =>
        `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase().includes(normalized),
      );
    }

    const { data, error } = await client.rpc('search_published_products', { search_term: term });
    if (error) throw new Error('No se pudo buscar el catálogo. Inténtalo de nuevo.');
    const rows = data as Array<{ slug: string; name: string; description: string; category_name: string | null }> | null;
    return (rows ?? []).map((product) => ({
      slug: product.slug,
      name: product.name,
      description: product.description,
      category: product.category_name ?? 'Creaciones',
      accent: '#e9ddf7',
      decoration: '✦',
    }));
  }

  findBySlug(slug: string): ProductPreview | undefined {
    return this.remoteProducts().find((product) => product.slug === slug) ?? this.products.find((product) => product.slug === slug);
  }
}
