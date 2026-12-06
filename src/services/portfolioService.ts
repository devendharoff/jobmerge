import { PortfolioTemplate, PORTFOLIO_TEMPLATES } from '../data/portfoliosData';

export async function fetchPortfolioTemplates(category?: string, search?: string): Promise<PortfolioTemplate[]> {
  try {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.append('category', category);
    if (search) params.append('q', search);

    const queryStr = params.toString() ? `?${params.toString()}` : '';
    const res = await fetch(`/api/portfolios${queryStr}`, {
      headers: {
        'Accept': 'application/json',
      },
      cache: 'no-store'
    });

    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data;
      }
    }
  } catch (err) {
    console.warn('[portfolioService] API fetch failed, using fallback templates:', err);
  }

  // Fallback to static seed
  let fallback = [...PORTFOLIO_TEMPLATES];
  if (category && category !== 'All') {
    fallback = fallback.filter(p => p.roleCategory === category);
  }
  if (search) {
    const s = search.toLowerCase();
    fallback = fallback.filter(p => 
      p.name.toLowerCase().includes(s) || 
      p.role.toLowerCase().includes(s) || 
      p.author.toLowerCase().includes(s)
    );
  }
  return fallback;
}

function getAdminAuthHeaders(): Record<string, string> {
  try {
    if (typeof window !== 'undefined') {
      const token = sessionStorage.getItem('jobmerge_admin_token');
      if (token) return { Authorization: `Bearer ${token}` };
    }
  } catch (_) {}
  return {};
}

export async function saveAdminPortfolioTemplate(
  templateData: Partial<PortfolioTemplate> & { id?: string }
): Promise<{ success: boolean; data?: PortfolioTemplate; error?: string }> {
  try {
    const isEdit = Boolean(templateData.id);
    const method = isEdit ? 'PATCH' : 'POST';

    const res = await fetch('/api/admin/portfolios', {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...getAdminAuthHeaders(),
      },
      body: JSON.stringify(templateData),
    });

    const json = await res.json();
    if (res.ok && json.success) {
      return { success: true, data: json.data };
    }
    return { success: false, error: json.error || 'Failed to save template' };
  } catch (err: any) {
    console.error('[portfolioService] Error saving template:', err);
    return { success: false, error: err.message || 'Network error' };
  }
}

export async function deleteAdminPortfolioTemplate(
  id: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const res = await fetch(`/api/admin/portfolios?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: getAdminAuthHeaders(),
    });

    const json = await res.json();
    if (res.ok && json.success) {
      return { success: true };
    }
    return { success: false, error: json.error || 'Failed to delete template' };
  } catch (err: any) {
    console.error('[portfolioService] Error deleting template:', err);
    return { success: false, error: err.message || 'Network error' };
  }
}
