import { format } from 'date-fns';
import { StateTransition } from '@/types';
import { Bot, User, ArrowRight } from 'lucide-react';

// ============================================
// STATE TRANSITION TIMELINE
// Vertical stepper showing the lifecycle of an alert
// CONCEPT: Visual distinction between auto vs manual transitions
// helps ops teams understand what the system did vs what humans did
// ============================================

interface StateTimelineProps {
  transitions: StateTransition[];
}

export function StateTimeline({ transitions }: StateTimelineProps) {
  return (
    <div className="relative">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">State Transition History</h3>

      <div className="space-y-0">
        {transitions.map((transition, index) => {
          const isLast = index === transitions.length - 1;

          return (
            <div key={index} className="relative flex gap-4">
              {/* Vertical line */}
              {!isLast && (
                <div className="absolute left-4 top-8 w-0.5 h-full bg-gray-200" />
              )}

              {/* Icon */}
              <div
                className={`
                  relative z-10 flex items-center justify-center w-8 h-8 rounded-full shrink-0
                  ${transition.isAutomatic
                    ? 'bg-purple-100 text-purple-600'
                    : 'bg-green-100 text-green-600'
                  }
                `}
                title={transition.isAutomatic ? 'Automatic transition' : 'Manual transition'}
              >
                {transition.isAutomatic ? (
                  <Bot className="w-4 h-4" />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-6">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-gray-400 uppercase">
                    {transition.from}
                  </span>
                  <ArrowRight className="w-3 h-3 text-gray-400" />
                  <span className={`text-xs font-bold uppercase ${
                    transition.to === 'ESCALATED' ? 'text-red-600' :
                    transition.to === 'RESOLVED' ? 'text-green-600' :
                    transition.to === 'AUTO_CLOSED' ? 'text-gray-600' :
                    'text-blue-600'
                  }`}>
                    {transition.to}
                  </span>

                  {/* Badge: Auto vs Manual */}
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded ${
                      transition.isAutomatic
                        ? 'bg-purple-50 text-purple-600'
                        : 'bg-green-50 text-green-600'
                    }`}
                  >
                    {transition.isAutomatic ? 'Auto' : 'Manual'}
                  </span>
                </div>

                <p className="text-sm text-gray-700 mb-1">{transition.reason}</p>

                <p className="text-xs text-gray-400">
                  {format(new Date(transition.timestamp), 'MMM dd, yyyy HH:mm:ss')}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}