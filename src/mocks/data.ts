import { Alert, AlertMetadata, AlertSeverity, AlertSourceType, AlertStatus, EscalationRule, StateTransition, TopOffender, TrendDataPoint } from '@/types';

// ============================================
// MOCK DATA GENERATORS
// These create realistic-looking data for our dashboard
// ============================================

const DRIVER_NAMES = [
  'Rajesh Kumar', 'Amit Sharma', 'Vikram Singh', 'Suresh Patel', 'Manoj Verma',
  'Anil Gupta', 'Rohit Joshi', 'Deepak Yadav', 'Sandeep Reddy', 'Prakash Nair',
  'Kiran Desai', 'Ramesh Iyer', 'Venkat Rao', 'Harish Menon', 'Ganesh Pillai'
];

const VEHICLES = [
  'KA-01-AB-1234', 'KA-02-CD-5678', 'MH-01-EF-9012', 'DL-03-GH-3456',
  'TN-01-IJ-7890', 'AP-02-KL-2345', 'KA-03-MN-6789', 'MH-02-OP-0123',
  'DL-01-QR-4567', 'TN-02-ST-8901', 'KA-04-UV-3456', 'MH-03-WX-7890',
  'DL-02-YZ-1234', 'AP-01-AB-5678', 'TN-03-CD-9012'
];

const LOCATIONS = [
  'Whitefield Main Road', 'Outer Ring Road, Marathahalli', 'Old Airport Road',
  'Hosur Road near Electronic City', 'Bannerghatta Road', 'Mysore Road',
  'Tumkur Road near Yeshwanthpur', 'Bellary Road', 'Sarjapur Road',
  'Kanakapura Road'
];

const DOCUMENTS = [
  'Driving License', 'Vehicle Registration', 'Insurance Certificate',
  'Pollution Under Control', 'Fitness Certificate', 'Route Permit'
];

// Helper: random item from array
function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Helper: random number in range
function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Helper: random date within last N days
function randomDate(daysBack: number): string {
  const now = new Date();
  const past = new Date(now.getTime() - Math.random() * daysBack * 24 * 60 * 60 * 1000);
  return past.toISOString();
}

// Generate metadata based on alert type
function generateMetadata(sourceType: AlertSourceType): AlertMetadata {
  switch (sourceType) {
    case 'OVERSPEEDING':
      const speedLimit = randomItem([40, 60, 80]);
      return {
        type: 'OVERSPEEDING',
        speed: speedLimit + randomInt(10, 50),
        speedLimit,
        location: randomItem(LOCATIONS),
      };
    case 'DOCUMENT_EXPIRY':
      return {
        type: 'DOCUMENT_EXPIRY',
        documentName: randomItem(DOCUMENTS),
        expiryDate: randomDate(30),
        daysOverdue: randomInt(1, 90),
      };
    case 'NEGATIVE_FEEDBACK':
      return {
        type: 'NEGATIVE_FEEDBACK',
        rating: randomInt(1, 2),
        comment: randomItem([
          'Rude behavior during trip',
          'Rash driving, felt unsafe',
          'Driver was on phone while driving',
          'Took a longer route intentionally',
          'Vehicle was not clean',
          'AC was not working',
        ]),
        tripId: `TRIP-${randomInt(10000, 99999)}`,
      };
  }
}

// Generate state transitions for an alert
function generateTransitions(status: AlertStatus, createdAt: string): StateTransition[] {
  const transitions: StateTransition[] = [
    {
      from: 'CREATED',
      to: 'OPEN',
      timestamp: createdAt,
      reason: 'Alert created by monitoring system',
      isAutomatic: true,
    }
  ];

  const baseTime = new Date(createdAt).getTime();

  if (status === 'ESCALATED' || status === 'RESOLVED') {
    transitions.push({
      from: 'OPEN',
      to: 'ESCALATED',
      timestamp: new Date(baseTime + randomInt(30, 120) * 60000).toISOString(),
      reason: randomItem([
        'Escalated: 3 overspeeding alerts in 60 minutes',
        'Escalated: Critical severity threshold breached',
        'Escalated: No action taken within SLA window',
        'Escalated: Repeated negative feedback pattern',
      ]),
      isAutomatic: true,
    });
  }

  if (status === 'AUTO_CLOSED') {
    transitions.push({
      from: 'OPEN',
      to: 'AUTO_CLOSED',
      timestamp: new Date(baseTime + randomInt(60, 1440) * 60000).toISOString(),
      reason: randomItem([
        'Auto-closed: Document renewed successfully',
        'Auto-closed: Speed normalized for 30 minutes',
        'Auto-closed: Follow-up trip rated positively',
        'Auto-closed: Issue resolved within time window',
      ]),
      isAutomatic: true,
    });
  }

  if (status === 'RESOLVED') {
    transitions.push({
      from: 'ESCALATED',
      to: 'RESOLVED',
      timestamp: new Date(baseTime + randomInt(120, 2880) * 60000).toISOString(),
      reason: randomItem([
        'Resolved manually by operations team',
        'Resolved: Driver counseling completed',
        'Resolved: Vehicle taken off fleet temporarily',
        'Resolved: Corrective action verified',
      ]),
      isAutomatic: false,
    });
  }

  return transitions;
}

// ============================================
// GENERATE 200 ALERTS
// ============================================
export function generateAlerts(count: number = 200): Alert[] {
  const alerts: Alert[] = [];
  const severities: AlertSeverity[] = ['CRITICAL', 'WARNING', 'INFO'];
  const statuses: AlertStatus[] = ['OPEN', 'ESCALATED', 'AUTO_CLOSED', 'RESOLVED'];
  const sourceTypes: AlertSourceType[] = ['OVERSPEEDING', 'DOCUMENT_EXPIRY', 'NEGATIVE_FEEDBACK'];

  for (let i = 0; i < count; i++) {
    const sourceType = randomItem(sourceTypes);
    const severity = randomItem(severities);
    const status = randomItem(statuses);
    const createdAt = randomDate(30);
    const driverIndex = randomInt(0, DRIVER_NAMES.length - 1);

    alerts.push({
      id: `ALT-${String(i + 1).padStart(5, '0')}`,
      sourceType,
      severity,
      status,
      createdAt,
      updatedAt: new Date(new Date(createdAt).getTime() + randomInt(0, 48) * 3600000).toISOString(),
      driverName: DRIVER_NAMES[driverIndex],
      driverId: `DRV-${String(driverIndex + 1).padStart(3, '0')}`,
      vehicleId: VEHICLES[driverIndex],
      ruleTriggered: `Rule ${randomInt(1, 10)}`,
      metadata: generateMetadata(sourceType),
      transitions: generateTransitions(status, createdAt),
    });
  }

  // Sort by created date, newest first
  return alerts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

// ============================================
// GENERATE ESCALATION RULES
// ============================================
export function generateRules(): EscalationRule[] {
  return [
    {
      id: 'RULE-001',
      name: 'Repeated Overspeeding Escalation',
      alertType: 'OVERSPEEDING',
      condition: { countThreshold: 3, timeWindowMinutes: 60 },
      action: 'ESCALATE',
      isActive: true,
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z',
    },
    {
      id: 'RULE-002',
      name: 'Document Expiry Auto-Close on Renewal',
      alertType: 'DOCUMENT_EXPIRY',
      condition: { countThreshold: 1, timeWindowMinutes: 1440 },
      action: 'AUTO_CLOSE',
      isActive: true,
      createdAt: '2024-01-20T10:00:00Z',
      updatedAt: '2024-02-01T14:30:00Z',
    },
    {
      id: 'RULE-003',
      name: 'Negative Feedback Pattern Alert',
      alertType: 'NEGATIVE_FEEDBACK',
      condition: { countThreshold: 2, timeWindowMinutes: 1440 },
      action: 'ESCALATE',
      isActive: true,
      createdAt: '2024-02-01T10:00:00Z',
      updatedAt: '2024-02-01T10:00:00Z',
    },
    {
      id: 'RULE-004',
      name: 'Critical Speed Violation Notification',
      alertType: 'OVERSPEEDING',
      condition: { countThreshold: 1, timeWindowMinutes: 30 },
      action: 'NOTIFY',
      isActive: false,
      createdAt: '2024-02-10T10:00:00Z',
      updatedAt: '2024-03-01T09:00:00Z',
    },
    {
      id: 'RULE-005',
      name: 'Insurance Expiry Escalation',
      alertType: 'DOCUMENT_EXPIRY',
      condition: { countThreshold: 1, timeWindowMinutes: 4320 },
      action: 'ESCALATE',
      isActive: true,
      createdAt: '2024-03-01T10:00:00Z',
      updatedAt: '2024-03-01T10:00:00Z',
    },
  ];
}

// ============================================
// GENERATE TREND DATA
// ============================================
export function generateTrendData(days: number = 30): TrendDataPoint[] {
  const data: TrendDataPoint[] = [];
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    data.push({
      date: date.toISOString().split('T')[0],
      totalAlerts: randomInt(15, 60),
      escalations: randomInt(2, 15),
      autoClosures: randomInt(5, 20),
      resolutions: randomInt(3, 18),
    });
  }

  return data;
}

// ============================================
// COMPUTE TOP OFFENDERS FROM ALERTS
// ============================================
export function computeTopOffenders(alerts: Alert[]): TopOffender[] {
  const driverMap = new Map<string, {
    driverName: string;
    vehicleId: string;
    count: number;
    latestType: AlertSourceType;
    latestTime: string;
  }>();

  alerts
    .filter(a => a.status === 'OPEN' || a.status === 'ESCALATED')
    .forEach(alert => {
      const existing = driverMap.get(alert.driverId);
      if (existing) {
        existing.count++;
        if (new Date(alert.createdAt) > new Date(existing.latestTime)) {
          existing.latestType = alert.sourceType;
          existing.latestTime = alert.createdAt;
        }
      } else {
        driverMap.set(alert.driverId, {
          driverName: alert.driverName,
          vehicleId: alert.vehicleId,
          count: 1,
          latestType: alert.sourceType,
          latestTime: alert.createdAt,
        });
      }
    });

  return Array.from(driverMap.entries())
    .map(([driverId, data]) => ({
      driverId,
      driverName: data.driverName,
      vehicleId: data.vehicleId,
      alertCount: data.count,
      mostRecentAlertType: data.latestType,
    }))
    .sort((a, b) => b.alertCount - a.alertCount)
    .slice(0, 5);
}