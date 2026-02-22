// import { useState } from 'react';
// import { format } from 'date-fns';
// import { useAlertDetail, useResolveAlert } from '@/hooks/useAlerts';
// import { Modal } from '@/components/atoms/Modal';
// import { StatusBadge } from '@/components/atoms/StatusBadge';
// import { SeverityBadge } from '@/components/atoms/SeverityBadge';
// import { SourceTypeBadge } from '@/components/atoms/SourceTypeBadge';
// import { Button } from '@/components/atoms/Button';
// import { ConfirmDialog } from '@/components/atoms/ConfirmDialog';
// import { Skeleton } from '@/components/atoms/Skeleton';
// import { StateTimeline } from './StateTimeline';
// import { CheckCircle, MapPin, FileText, MessageCircle, Gauge } from 'lucide-react';

// // ============================================
// // ALERT DETAIL VIEW
// // Full drill-down modal for a single alert
// // Shows metadata, lifecycle timeline, and action buttons
// // ============================================

// interface AlertDetailProps {
//   alertId: string | null;
//   isOpen: boolean;
//   onClose: () => void;
// }

// export function AlertDetail({ alertId, isOpen, onClose }: AlertDetailProps) {
//   const { data: alert, isLoading } = useAlertDetail(alertId);
//   const resolveAlert = useResolveAlert();
//   const [showConfirm, setShowConfirm] = useState(false);

//   const handleResolve = () => {
//     if (!alertId) return;
//     resolveAlert.mutate(alertId, {
//       onSuccess: () => {
//         setShowConfirm(false);
//       },
//     });
//   };

//   // Render metadata section based on alert type
//   const renderMetadata = () => {
//     if (!alert) return null;

//     switch (alert.metadata.type) {
//       case 'OVERSPEEDING':
//         return (
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-red-50 rounded-lg border border-red-100">
//             <div className="flex items-center gap-2">
//               <Gauge className="w-5 h-5 text-red-500" />
//               <div>
//                 <p className="text-xs text-gray-500">Speed Recorded</p>
//                 <p className="text-lg font-bold text-red-600">{alert.metadata.speed} km/h</p>
//               </div>
//             </div>
//             <div>
//               <p className="text-xs text-gray-500">Speed Limit</p>
//               <p className="text-lg font-bold text-gray-900">{alert.metadata.speedLimit} km/h</p>
//             </div>
//             <div className="flex items-center gap-2">
//               <MapPin className="w-5 h-5 text-gray-400" />
//               <div>
//                 <p className="text-xs text-gray-500">Location</p>
//                 <p className="text-sm font-medium text-gray-900">{alert.metadata.location}</p>
//               </div>
//             </div>
//           </div>
//         );

//       case 'DOCUMENT_EXPIRY':
//         return (
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-amber-50 rounded-lg border border-amber-100">
//             <div className="flex items-center gap-2">
//               <FileText className="w-5 h-5 text-amber-500" />
//               <div>
//                 <p className="text-xs text-gray-500">Document</p>
//                 <p className="text-sm font-bold text-gray-900">{alert.metadata.documentName}</p>
//               </div>
//             </div>
//             <div>
//               <p className="text-xs text-gray-500">Expiry Date</p>
//               <p className="text-sm font-medium text-gray-900">
//                 {format(new Date(alert.metadata.expiryDate), 'MMM dd, yyyy')}
//               </p>
//             </div>
//             <div>
//               <p className="text-xs text-gray-500">Days Overdue</p>
//               <p className="text-lg font-bold text-red-600">{alert.metadata.daysOverdue} days</p>
//             </div>
//           </div>
//         );

//       case 'NEGATIVE_FEEDBACK':
//         return (
//           <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
//               <div className="flex items-center gap-2">
//                 <MessageCircle className="w-5 h-5 text-blue-500" />
//                 <div>
//                   <p className="text-xs text-gray-500">Rating</p>
//                   <div className="flex gap-0.5">
//                     {[1, 2, 3, 4, 5].map((star) => (
//                       <span
//                         key={star}
//                         className={star <= alert.metadata.rating ? 'text-yellow-400' : 'text-gray-300'}
//                       >
//                         ★
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500">Trip ID</p>
//                 <p className="text-sm font-mono text-gray-900">{alert.metadata.tripId}</p>
//               </div>
//             </div>
//             <div>
//               <p className="text-xs text-gray-500 mb-1">Feedback Comment</p>
//               <p className="text-sm text-gray-700 italic">"{alert.metadata.comment}"</p>
//             </div>
//           </div>
//         );
//     }
//   };

//   return (
//     <>
//       <Modal isOpen={isOpen} onClose={onClose} title={`Alert Details — ${alertId}`} size="xl">
//         {isLoading ? (
//           <div className="space-y-4">
//             <Skeleton className="h-20 w-full" />
//             <Skeleton className="h-32 w-full" />
//             <Skeleton className="h-48 w-full" />
//           </div>
//         ) : alert ? (
//           <div className="space-y-6">
//             {/* Header Section */}
//             <div className="flex flex-wrap items-center gap-3">
//               <StatusBadge status={alert.status} />
//               <SeverityBadge severity={alert.severity} />
//               <SourceTypeBadge sourceType={alert.sourceType} />
//             </div>

//             {/* Alert Metadata Grid */}
//             <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-gray-100">
//               <div>
//                 <p className="text-xs text-gray-500">Alert ID</p>
//                 <p className="text-sm font-mono font-medium">{alert.id}</p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500">Driver</p>
//                 <p className="text-sm font-medium">{alert.driverName}</p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500">Vehicle</p>
//                 <p className="text-sm font-mono">{alert.vehicleId}</p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500">Created At</p>
//                 <p className="text-sm">
//                   {format(new Date(alert.createdAt), 'MMM dd, yyyy HH:mm')}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500">Rule Triggered</p>
//                 <p className="text-sm font-medium">{alert.ruleTriggered}</p>
//               </div>
//             </div>

//             {/* Type-specific metadata */}
//             {renderMetadata()}

//             {/* State Transition Timeline */}
//             <StateTimeline transitions={alert.transitions} />

//             {/* Action Buttons */}
//             {(alert.status === 'OPEN' || alert.status === 'ESCALATED') && (
//               <div className="flex justify-end pt-4 border-t border-gray-100">
//                 <Button
//                   variant="primary"
//                   leftIcon={<CheckCircle className="w-4 h-4" />}
//                   onClick={() => setShowConfirm(true)}
//                 >
//                   Resolve Alert
//                 </Button>
//               </div>
//             )}
//           </div>
//         ) : (
//           <div className="text-center py-8 text-gray-500">Alert not found</div>
//         )}
//       </Modal>

//       {/* Confirmation Dialog */}
//       <ConfirmDialog
//         isOpen={showConfirm}
//         onClose={() => setShowConfirm(false)}
//         onConfirm={handleResolve}
//         title="Resolve Alert"
//         message={`Are you sure you want to resolve alert ${alertId}? This action will mark it as resolved and update the dashboard.`}
//         confirmLabel="Yes, Resolve"
//         variant="primary"
//         isLoading={resolveAlert.isPending}
//       />
//     </>
//   );
// }


import { useState } from 'react';
import { format } from 'date-fns';
import { useAlertDetail, useResolveAlert } from '@/hooks/useAlerts';
import { Modal } from '@/components/atoms/Modal';
import { StatusBadge } from '@/components/atoms/StatusBadge';
import { SeverityBadge } from '@/components/atoms/SeverityBadge';
import { SourceTypeBadge } from '@/components/atoms/SourceTypeBadge';
import { Button } from '@/components/atoms/Button';
import { ConfirmDialog } from '@/components/atoms/ConfirmDialog';
import { Skeleton } from '@/components/atoms/Skeleton';
import { StateTimeline } from './StateTimeline';
import { AlertMetadata } from '@/types';
import { CheckCircle, MapPin, FileText, MessageCircle, Gauge } from 'lucide-react';

interface AlertDetailProps {
  alertId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export function AlertDetail({ alertId, isOpen, onClose }: AlertDetailProps) {
  const { data: alert, isLoading } = useAlertDetail(alertId);
  const resolveAlert = useResolveAlert();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleResolve = () => {
    if (!alertId) return;
    resolveAlert.mutate(alertId, {
      onSuccess: () => {
        setShowConfirm(false);
      },
    });
  };

  // Accepts metadata as an explicit typed parameter so TypeScript can correctly
  // narrow the discriminated union — closures over `alert` lose narrowing across
  // the function boundary, causing "Property X does not exist on type AlertMetadata".
  const renderMetadata = (metadata: AlertMetadata) => {
    switch (metadata.type) {
      case 'OVERSPEEDING':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-red-50 rounded-lg border border-red-100">
            <div className="flex items-center gap-2">
              <Gauge className="w-5 h-5 text-red-500" />
              <div>
                <p className="text-xs text-gray-500">Speed Recorded</p>
                <p className="text-lg font-bold text-red-600">{metadata.speed} km/h</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500">Speed Limit</p>
              <p className="text-lg font-bold text-gray-900">{metadata.speedLimit} km/h</p>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Location</p>
                <p className="text-sm font-medium text-gray-900">{metadata.location}</p>
              </div>
            </div>
          </div>
        );

      case 'DOCUMENT_EXPIRY':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-amber-50 rounded-lg border border-amber-100">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-500" />
              <div>
                <p className="text-xs text-gray-500">Document</p>
                <p className="text-sm font-bold text-gray-900">{metadata.documentName}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500">Expiry Date</p>
              <p className="text-sm font-medium text-gray-900">
                {format(new Date(metadata.expiryDate), 'MMM dd, yyyy')}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Days Overdue</p>
              <p className="text-lg font-bold text-red-600">{metadata.daysOverdue} days</p>
            </div>
          </div>
        );

      case 'NEGATIVE_FEEDBACK':
        return (
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-3">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-xs text-gray-500">Rating</p>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className={star <= metadata.rating ? 'text-yellow-400' : 'text-gray-300'}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500">Trip ID</p>
                <p className="text-sm font-mono text-gray-900">{metadata.tripId}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Feedback Comment</p>
              <p className="text-sm text-gray-700 italic">"{metadata.comment}"</p>
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title={`Alert Details — ${alertId}`} size="xl">
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
        ) : alert ? (
          <div className="space-y-6">
            {/* Header Section */}
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={alert.status} />
              <SeverityBadge severity={alert.severity} />
              <SourceTypeBadge sourceType={alert.sourceType} />
            </div>

            {/* Alert Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-gray-100">
              <div>
                <p className="text-xs text-gray-500">Alert ID</p>
                <p className="text-sm font-mono font-medium">{alert.id}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Driver</p>
                <p className="text-sm font-medium">{alert.driverName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Vehicle</p>
                <p className="text-sm font-mono">{alert.vehicleId}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Created At</p>
                <p className="text-sm">
                  {format(new Date(alert.createdAt), 'MMM dd, yyyy HH:mm')}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Rule Triggered</p>
                <p className="text-sm font-medium">{alert.ruleTriggered}</p>
              </div>
            </div>

            {/* Type-specific metadata — pass metadata explicitly for correct TS narrowing */}
            {renderMetadata(alert.metadata)}

            {/* State Transition Timeline */}
            <StateTimeline transitions={alert.transitions} />

            {/* Action Buttons */}
            {(alert.status === 'OPEN' || alert.status === 'ESCALATED') && (
              <div className="flex justify-end pt-4 border-t border-gray-100">
                <Button
                  variant="primary"
                  leftIcon={<CheckCircle className="w-4 h-4" />}
                  onClick={() => setShowConfirm(true)}
                >
                  Resolve Alert
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">Alert not found</div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleResolve}
        title="Resolve Alert"
        message={`Are you sure you want to resolve alert ${alertId}? This action will mark it as resolved and update the dashboard.`}
        confirmLabel="Yes, Resolve"
        variant="primary"
        isLoading={resolveAlert.isPending}
      />
    </>
  );
}