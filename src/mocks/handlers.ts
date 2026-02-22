import { http, HttpResponse, delay } from 'msw';
import { generateAlerts, generateRules, generateTrendData, computeTopOffenders } from './data';
import { Alert, AlertFilters, EscalationRule } from '@/types';

// ============================================
// MSW HANDLERS
// These intercept HTTP requests and return mock data
// Think of these as your "mock backend endpoints"
// ============================================

// Persistent data store (survives across requests within a session)
let alerts: Alert[] = generateAlerts(200);
let rules: EscalationRule[] = generateRules();

export const handlers = [
  // GET /api/alerts — with filtering, sorting, pagination
  http.get('/api/alerts', async ({ request }) => {
    await delay(300); // Simulate network latency

    const url = new URL(request.url);
    const params: AlertFilters = {
      severity: url.searchParams.get('severity') as AlertFilters['severity'] || undefined,
      status: url.searchParams.get('status') as AlertFilters['status'] || undefined,
      sourceType: url.searchParams.get('sourceType') as AlertFilters['sourceType'] || undefined,
      search: url.searchParams.get('search') || undefined,
      dateFrom: url.searchParams.get('dateFrom') || undefined,
      dateTo: url.searchParams.get('dateTo') || undefined,
      sortBy: (url.searchParams.get('sortBy') as keyof Alert) || 'createdAt',
      sortOrder: (url.searchParams.get('sortOrder') as 'asc' | 'desc') || 'desc',
      page: parseInt(url.searchParams.get('page') || '1'),
      pageSize: parseInt(url.searchParams.get('pageSize') || '10'),
    };

    let filtered = [...alerts];

    // Apply filters
    if (params.severity) {
      filtered = filtered.filter(a => a.severity === params.severity);
    }
    if (params.status) {
      filtered = filtered.filter(a => a.status === params.status);
    }
    if (params.sourceType) {
      filtered = filtered.filter(a => a.sourceType === params.sourceType);
    }
    if (params.search) {
      const search = params.search.toLowerCase();
      filtered = filtered.filter(a =>
        a.driverName.toLowerCase().includes(search) ||
        a.id.toLowerCase().includes(search)
      );
    }
    if (params.dateFrom) {
      filtered = filtered.filter(a => new Date(a.createdAt) >= new Date(params.dateFrom!));
    }
    if (params.dateTo) {
      filtered = filtered.filter(a => new Date(a.createdAt) <= new Date(params.dateTo!));
    }

    // Apply sorting
    const sortBy = params.sortBy || 'createdAt';
    const sortOrder = params.sortOrder || 'desc';
    filtered.sort((a, b) => {
      const aVal = a[sortBy];
      const bVal = b[sortBy];
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return 0;
    });

    // Apply pagination
    const page = params.page || 1;
    const pageSize = params.pageSize || 10;
    const start = (page - 1) * pageSize;
    const paginatedData = filtered.slice(start, start + pageSize);

    return HttpResponse.json({
      data: paginatedData,
      total: filtered.length,
      page,
      pageSize,
      totalPages: Math.ceil(filtered.length / pageSize),
    });
  }),

  // GET /api/alerts/:id — single alert detail
  http.get('/api/alerts/:id', async ({ params }) => {
    await delay(200);
    const alert = alerts.find(a => a.id === params.id);

    if (!alert) {
      return new HttpResponse(null, { status: 404 });
    }

    return HttpResponse.json(alert);
  }),

  // PATCH /api/alerts/:id/resolve — manually resolve an alert
  http.patch('/api/alerts/:id/resolve', async ({ params }) => {
    await delay(500);
    const alertIndex = alerts.findIndex(a => a.id === params.id);

    if (alertIndex === -1) {
      return new HttpResponse(null, { status: 404 });
    }

    const now = new Date().toISOString();
    alerts[alertIndex] = {
      ...alerts[alertIndex],
      status: 'RESOLVED',
      updatedAt: now,
      transitions: [
        ...alerts[alertIndex].transitions,
        {
          from: alerts[alertIndex].status,
          to: 'RESOLVED',
          timestamp: now,
          reason: 'Manually resolved by operations team',
          isAutomatic: false,
        }
      ]
    };

    return HttpResponse.json(alerts[alertIndex]);
  }),

  // GET /api/dashboard/summary
  http.get('/api/dashboard/summary', async () => {
    await delay(200);

    const today = new Date().toISOString().split('T')[0];

    const summary = {
      totalOpen: alerts.filter(a => a.status === 'OPEN').length,
      escalatedCritical: alerts.filter(a => a.status === 'ESCALATED').length,
      autoClosedToday: alerts.filter(a =>
        a.status === 'AUTO_CLOSED' &&
        a.updatedAt.split('T')[0] === today
      ).length,
      pendingResolution: alerts.filter(a =>
        a.status === 'OPEN' || a.status === 'ESCALATED'
      ).length,
      severityBreakdown: {
        critical: alerts.filter(a => a.severity === 'CRITICAL').length,
        warning: alerts.filter(a => a.severity === 'WARNING').length,
        info: alerts.filter(a => a.severity === 'INFO').length,
      },
    };

    return HttpResponse.json(summary);
  }),

  // GET /api/dashboard/top-offenders
  http.get('/api/dashboard/top-offenders', async () => {
    await delay(200);
    return HttpResponse.json(computeTopOffenders(alerts));
  }),

  // GET /api/dashboard/trends
  http.get('/api/dashboard/trends', async () => {
    await delay(300);
    return HttpResponse.json(generateTrendData(30));
  }),

  // GET /api/alerts/auto-closed — for transparency panel
  http.get('/api/alerts/auto-closed', async ({ request }) => {
    await delay(200);
    const url = new URL(request.url);
    const period = url.searchParams.get('period') || '24h';

    const now = new Date();
    const cutoff = period === '24h'
      ? new Date(now.getTime() - 24 * 60 * 60 * 1000)
      : new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const autoClosed = alerts
      .filter(a => a.status === 'AUTO_CLOSED' && new Date(a.updatedAt) >= cutoff)
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

    return HttpResponse.json(autoClosed);
  }),

  // ============ RULES ENDPOINTS ============

  // GET /api/rules
  http.get('/api/rules', async () => {
    await delay(200);
    return HttpResponse.json(rules);
  }),

  // PUT /api/rules/:id
  http.put('/api/rules/:id', async ({ params, request }) => {
    await delay(500);
    const body = await request.json() as Partial<EscalationRule>;
    const ruleIndex = rules.findIndex(r => r.id === params.id);

    if (ruleIndex === -1) {
      return new HttpResponse(null, { status: 404 });
    }

    rules[ruleIndex] = {
      ...rules[ruleIndex],
      ...body,
      updatedAt: new Date().toISOString(),
    };

    return HttpResponse.json(rules[ruleIndex]);
  }),

  // PATCH /api/rules/:id/toggle
  http.patch('/api/rules/:id/toggle', async ({ params }) => {
    await delay(300);
    const ruleIndex = rules.findIndex(r => r.id === params.id);

    if (ruleIndex === -1) {
      return new HttpResponse(null, { status: 404 });
    }

    rules[ruleIndex] = {
      ...rules[ruleIndex],
      isActive: !rules[ruleIndex].isActive,
      updatedAt: new Date().toISOString(),
    };

    return HttpResponse.json(rules[ruleIndex]);
  }),
];