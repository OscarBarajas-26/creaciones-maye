import { Injectable, inject, signal } from '@angular/core';
import { ProductPreview } from '../../shared/models/product.model';
import { featuredProducts } from '../../features/storefront/home/home.data';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly supabase = inject(SupabaseService);
  readonly products: readonly ProductPreview[] = featuredProducts;
  readonly remoteProducts = signal<readonly ProductPreview[]>(featuredProducts);

  async loadPublishedProducts(): Promise<void> {
    const client = this.supabase.client;
    if (!client) return;
    const { data, error } = await client.from('products').select('slug,name,description,category:categories(name)').eq('status', 'published').order('updated_at', { ascending: false });
    if (error || !data) return;
    const rows = data as Array<{ slug: string; name: string; description: string; category?: { name: string } | Array<{ name: string }> | null }>;
    this.remoteProducts.set(rows.map((product) => ({
      slug: product.slug,
      name: product.name,
      description: product.description,
      category: Array.isArray(product.category) ? product.category[0]?.name ?? 'Creaciones' : product.category?.name ?? 'Creaciones',
      accent: '#e9ddf7',
      decoration: '✦'
    })));
  }

  findBySlug(slug: string): ProductPreview | undefined {
    return this.remoteProducts().find((product) => product.slug === slug) ?? this.products.find((product) => product.slug === slug);
  }
}
