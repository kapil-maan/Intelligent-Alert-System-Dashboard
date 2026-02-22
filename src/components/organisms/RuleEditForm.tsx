// import { useForm, Controller } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { z } from 'zod';
// import { EscalationRule, AlertSourceType } from '@/types';
// import { useUpdateRule } from '@/hooks/useRules';
// import { Modal } from '@/components/atoms/Modal';
// import { Button } from '@/components/atoms/Button';
// import { AlertTriangle, ArrowRight } from 'lucide-react';

// // ============================================
// // RULE EDIT FORM
// // Modal form with validation using Zod + React Hook Form
// // 
// // CONCEPT: Zod Schema Validation
// // Zod lets us define validation rules as TypeScript schemas.
// // React Hook Form integrates with Zod via @hookform/resolvers.
// // This gives us:
// // 1. Type-safe form data
// // 2. Declarative validation rules
// // 3. Real-time error messages
// // 4. Prevention of invalid submissions
// // ============================================

// // Validation schema — defines what's valid
// const ruleSchema = z.object({
//   name: z.string().min(3, 'Rule name must be at least 3 characters'),
//   alertType: z.enum(['OVERSPEEDING', 'DOCUMENT_EXPIRY', 'NEGATIVE_FEEDBACK'], {
//     required_error: 'Alert type is required',
//   }),
//   action: z.enum(['ESCALATE', 'AUTO_CLOSE', 'NOTIFY'], {
//     required_error: 'Action is required',
//   }),
//   countThreshold: z
//     .number({ invalid_type_error: 'Must be a number' })
//     .min(1, 'Threshold must be at least 1')
//     .max(100, 'Threshold cannot exceed 100'),
//   timeWindowMinutes: z
//     .number({ invalid_type_error: 'Must be a number' })
//     .min(1, 'Time window must be at least 1 minute')
//     .max(10080, 'Time window cannot exceed 7 days (10080 minutes)'),
// });

// type RuleFormData = z.infer<typeof ruleSchema>;

// interface RuleEditFormProps {
//   rule: EscalationRule;
//   isOpen: boolean;
//   onClose: () => void;
// }

// export function RuleEditForm({ rule, isOpen, onClose }: RuleEditFormProps) {
//   const updateRule = useUpdateRule();

//   // Initialize form with current rule values
//   const {
//     register,
//     handleSubmit,
//     control,
//     watch,
//     formState: { errors, isDirty },
//   } = useForm<RuleFormData>({
//     resolver: zodResolver(ruleSchema),
//     defaultValues: {
//       name: rule.name,
//       alertType: rule.alertType,
//       action: rule.action,
//       countThreshold: rule.condition.countThreshold,
//       timeWindowMinutes: rule.condition.timeWindowMinutes,
//     },
//   });

//   // Watch current values for diff/preview
//   const currentValues = watch();

//   const onSubmit = (data: RuleFormData) => {
//     updateRule.mutate(
//       {
//         id: rule.id,
//         data: {
//           name: data.name,
//           alertType: data.alertType as AlertSourceType,
//           action: data.action as EscalationRule['action'],
//           condition: {
//             countThreshold: data.countThreshold,
//             timeWindowMinutes: data.timeWindowMinutes,
//           },
//         },
//       },
//       {
//         onSuccess: () => {
//           onClose();
//         },
//       }
//     );
//   };

//   // Input styling helper
//   const inputClasses = (hasError: boolean) => `
//     w-full rounded-lg border px-3 py-2.5 text-sm
//     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
//     transition-colors
//     ${hasError ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white'}
//   `;

//   const labelClasses = 'block text-sm font-medium text-gray-700 mb-1';
//   const errorClasses = 'text-xs text-red-600 mt-1';

//   return (
//     <Modal isOpen={isOpen} onClose={onClose} title={`Edit Rule: ${rule.name}`} size="lg">
//       <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
//         {/* Rule Name */}
//         <div>
//           <label htmlFor="name" className={labelClasses}>
//             Rule Name
//           </label>
//           <input
//             id="name"
//             {...register('name')}
//             className={inputClasses(!!errors.name)}
//             placeholder="Enter rule name"
//           />
//           {errors.name && <p className={errorClasses}>{errors.name.message}</p>}
//         </div>

//         {/* Alert Type */}
//         <div>
//           <label htmlFor="alertType" className={labelClasses}>
//             Alert Type
//           </label>
//           <select
//             id="alertType"
//             {...register('alertType')}
//             className={inputClasses(!!errors.alertType)}
//           >
//             <option value="OVERSPEEDING">Overspeeding</option>
//             <option value="DOCUMENT_EXPIRY">Document Expiry</option>
//             <option value="NEGATIVE_FEEDBACK">Negative Feedback</option>
//           </select>
//           {errors.alertType && <p className={errorClasses}>{errors.alertType.message}</p>}
//         </div>

//         {/* Escalation Action */}
//         <div>
//           <label htmlFor="action" className={labelClasses}>
//             Action
//           </label>
//           <select
//             id="action"
//             {...register('action')}
//             className={inputClasses(!!errors.action)}
//           >
//             <option value="ESCALATE">Escalate</option>
//             <option value="AUTO_CLOSE">Auto-Close</option>
//             <option value="NOTIFY">Notify</option>
//           </select>
//           {errors.action && <p className={errorClasses}>{errors.action.message}</p>}
//         </div>

//         {/* Count Threshold */}
//         <div>
//           <label htmlFor="countThreshold" className={labelClasses}>
//             Count Threshold
//           </label>
//           <p className="text-xs text-gray-500 mb-1">
//             Number of alerts before this rule triggers
//           </p>
//           <Controller
//             name="countThreshold"
//             control={control}
//             render={({ field }) => (
//               <input
//                 id="countThreshold"
//                 type="number"
//                 min={1}
//                 max={100}
//                 {...field}
//                 onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
//                 className={inputClasses(!!errors.countThreshold)}
//               />
//             )}
//           />
//           {errors.countThreshold && (
//             <p className={errorClasses}>{errors.countThreshold.message}</p>
//           )}
//         </div>

//         {/* Time Window */}
//         <div>
//           <label htmlFor="timeWindowMinutes" className={labelClasses}>
//             Time Window (minutes)
//           </label>
//           <p className="text-xs text-gray-500 mb-1">
//             The period within which the count threshold must be reached
//           </p>
//           <Controller
//             name="timeWindowMinutes"
//             control={control}
//             render={({ field }) => (
//               <input
//                 id="timeWindowMinutes"
//                 type="number"
//                 min={1}
//                 max={10080}
//                 {...field}
//                 onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
//                 className={inputClasses(!!errors.timeWindowMinutes)}
//               />
//             )}
//           />
//           {errors.timeWindowMinutes && (
//             <p className={errorClasses}>{errors.timeWindowMinutes.message}</p>
//           )}
//           {/* Quick-select buttons */}
//           <div className="flex gap-2 mt-2">
//             {[
//               { label: '30 min', value: 30 },
//               { label: '1 hour', value: 60 },
//               { label: '6 hours', value: 360 },
//               { label: '24 hours', value: 1440 },
//             ].map((preset) => (
//               <Controller
//                 key={preset.value}
//                 name="timeWindowMinutes"
//                 control={control}
//                 render={({ field }) => (
//                   <button
//                     type="button"
//                     onClick={() => field.onChange(preset.value)}
//                     className={`
//                       text-xs px-2.5 py-1 rounded-md border transition-colors
//                       ${field.value === preset.value
//                         ? 'bg-blue-50 border-blue-300 text-blue-700'
//                         : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
//                       }
//                     `}
//                   >
//                     {preset.label}
//                   </button>
//                 )}
//               />
//             ))}
//           </div>
//         </div>

//         {/* Change Preview / Diff */}
//         {isDirty && (
//           <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
//             <div className="flex items-center gap-2 mb-2">
//               <AlertTriangle className="w-4 h-4 text-amber-600" />
//               <h4 className="text-sm font-medium text-amber-800">Change Preview</h4>
//             </div>
//             <div className="text-sm space-y-1">
//               {currentValues.name !== rule.name && (
//                 <DiffLine label="Name" from={rule.name} to={currentValues.name} />
//               )}
//               {currentValues.alertType !== rule.alertType && (
//                 <DiffLine label="Alert Type" from={rule.alertType} to={currentValues.alertType} />
//               )}
//               {currentValues.action !== rule.action && (
//                 <DiffLine label="Action" from={rule.action} to={currentValues.action} />
//               )}
//               {currentValues.countThreshold !== rule.condition.countThreshold && (
//                 <DiffLine
//                   label="Threshold"
//                   from={String(rule.condition.countThreshold)}
//                   to={String(currentValues.countThreshold)}
//                 />
//               )}
//               {currentValues.timeWindowMinutes !== rule.condition.timeWindowMinutes && (
//                 <DiffLine
//                   label="Time Window"
//                   from={`${rule.condition.timeWindowMinutes} min`}
//                   to={`${currentValues.timeWindowMinutes} min`}
//                 />
//               )}
//             </div>
//           </div>
//         )}

//         {/* Buttons */}
//         <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
//           <Button variant="secondary" type="button" onClick={onClose}>
//             Cancel
//           </Button>
//           <Button
//             variant="primary"
//             type="submit"
//             isLoading={updateRule.isPending}
//             disabled={!isDirty}
//           >
//             Save Changes
//           </Button>
//         </div>
//       </form>
//     </Modal>
//   );
// }

// // Helper component for showing diffs
// function DiffLine({ label, from, to }: { label: string; from: string; to: string }) {
//   return (
//     <div className="flex items-center gap-2 text-xs">
//       <span className="font-medium text-gray-600 w-20">{label}:</span>
//       <span className="text-red-600 line-through">{from}</span>
//       <ArrowRight className="w-3 h-3 text-gray-400" />
//       <span className="text-green-600 font-medium">{to}</span>
//     </div>
//   );
// }


import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { EscalationRule, AlertSourceType } from '@/types';
import { useUpdateRule } from '@/hooks/useRules';
import { Modal } from '@/components/atoms/Modal';
import { Button } from '@/components/atoms/Button';
import { AlertTriangle, ArrowRight } from 'lucide-react';

// ============================================
// RULE EDIT FORM
// Modal form with validation using Zod + React Hook Form
// 
// CONCEPT: Zod Schema Validation
// Zod lets us define validation rules as TypeScript schemas.
// React Hook Form integrates with Zod via @hookform/resolvers.
// This gives us:
// 1. Type-safe form data
// 2. Declarative validation rules
// 3. Real-time error messages
// 4. Prevention of invalid submissions
// ============================================

// Validation schema — defines what's valid
const ruleSchema = z.object({
  name: z.string().min(3, 'Rule name must be at least 3 characters'),
  alertType: z.enum(['OVERSPEEDING', 'DOCUMENT_EXPIRY', 'NEGATIVE_FEEDBACK'] as const, {
    message: 'Alert type is required',
  }),
  action: z.enum(['ESCALATE', 'AUTO_CLOSE', 'NOTIFY'] as const, {
    message: 'Action is required',
  }),
  countThreshold: z
    .number()
    .min(1, 'Threshold must be at least 1')
    .max(100, 'Threshold cannot exceed 100'),
  timeWindowMinutes: z
    .number()
    .min(1, 'Time window must be at least 1 minute')
    .max(10080, 'Time window cannot exceed 7 days (10080 minutes)'),
});

type RuleFormData = z.infer<typeof ruleSchema>;

interface RuleEditFormProps {
  rule: EscalationRule;
  isOpen: boolean;
  onClose: () => void;
}

export function RuleEditForm({ rule, isOpen, onClose }: RuleEditFormProps) {
  const updateRule = useUpdateRule();

  // Initialize form with current rule values
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isDirty },
  } = useForm<RuleFormData>({
    resolver: zodResolver(ruleSchema),
    defaultValues: {
      name: rule.name,
      alertType: rule.alertType,
      action: rule.action,
      countThreshold: rule.condition.countThreshold,
      timeWindowMinutes: rule.condition.timeWindowMinutes,
    },
  });

  // Watch current values for diff/preview
  const currentValues = watch();

  const onSubmit = (data: RuleFormData) => {
    updateRule.mutate(
      {
        id: rule.id,
        data: {
          name: data.name,
          alertType: data.alertType as AlertSourceType,
          action: data.action as EscalationRule['action'],
          condition: {
            countThreshold: data.countThreshold,
            timeWindowMinutes: data.timeWindowMinutes,
          },
        },
      },
      {
        onSuccess: () => {
          onClose();
        },
      }
    );
  };

  // Input styling helper
  const inputClasses = (hasError: boolean) => `
    w-full rounded-lg border px-3 py-2.5 text-sm
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
    transition-colors
    ${hasError ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white'}
  `;

  const labelClasses = 'block text-sm font-medium text-gray-700 mb-1';
  const errorClasses = 'text-xs text-red-600 mt-1';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Edit Rule: ${rule.name}`} size="lg">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Rule Name */}
        <div>
          <label htmlFor="name" className={labelClasses}>
            Rule Name
          </label>
          <input
            id="name"
            {...register('name')}
            className={inputClasses(!!errors.name)}
            placeholder="Enter rule name"
          />
          {errors.name && <p className={errorClasses}>{errors.name.message}</p>}
        </div>

        {/* Alert Type */}
        <div>
          <label htmlFor="alertType" className={labelClasses}>
            Alert Type
          </label>
          <select
            id="alertType"
            {...register('alertType')}
            className={inputClasses(!!errors.alertType)}
          >
            <option value="OVERSPEEDING">Overspeeding</option>
            <option value="DOCUMENT_EXPIRY">Document Expiry</option>
            <option value="NEGATIVE_FEEDBACK">Negative Feedback</option>
          </select>
          {errors.alertType && <p className={errorClasses}>{errors.alertType.message}</p>}
        </div>

        {/* Escalation Action */}
        <div>
          <label htmlFor="action" className={labelClasses}>
            Action
          </label>
          <select
            id="action"
            {...register('action')}
            className={inputClasses(!!errors.action)}
          >
            <option value="ESCALATE">Escalate</option>
            <option value="AUTO_CLOSE">Auto-Close</option>
            <option value="NOTIFY">Notify</option>
          </select>
          {errors.action && <p className={errorClasses}>{errors.action.message}</p>}
        </div>

        {/* Count Threshold */}
        <div>
          <label htmlFor="countThreshold" className={labelClasses}>
            Count Threshold
          </label>
          <p className="text-xs text-gray-500 mb-1">
            Number of alerts before this rule triggers
          </p>
          <Controller
            name="countThreshold"
            control={control}
            render={({ field }) => (
              <input
                id="countThreshold"
                type="number"
                min={1}
                max={100}
                {...field}
                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                className={inputClasses(!!errors.countThreshold)}
              />
            )}
          />
          {errors.countThreshold && (
            <p className={errorClasses}>{errors.countThreshold.message}</p>
          )}
        </div>

        {/* Time Window */}
        <div>
          <label htmlFor="timeWindowMinutes" className={labelClasses}>
            Time Window (minutes)
          </label>
          <p className="text-xs text-gray-500 mb-1">
            The period within which the count threshold must be reached
          </p>
          <Controller
            name="timeWindowMinutes"
            control={control}
            render={({ field }) => (
              <input
                id="timeWindowMinutes"
                type="number"
                min={1}
                max={10080}
                {...field}
                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                className={inputClasses(!!errors.timeWindowMinutes)}
              />
            )}
          />
          {errors.timeWindowMinutes && (
            <p className={errorClasses}>{errors.timeWindowMinutes.message}</p>
          )}
          {/* Quick-select buttons */}
          <div className="flex gap-2 mt-2">
            {[
              { label: '30 min', value: 30 },
              { label: '1 hour', value: 60 },
              { label: '6 hours', value: 360 },
              { label: '24 hours', value: 1440 },
            ].map((preset) => (
              <Controller
                key={preset.value}
                name="timeWindowMinutes"
                control={control}
                render={({ field }) => (
                  <button
                    type="button"
                    onClick={() => field.onChange(preset.value)}
                    className={`
                      text-xs px-2.5 py-1 rounded-md border transition-colors
                      ${field.value === preset.value
                        ? 'bg-blue-50 border-blue-300 text-blue-700'
                        : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                      }
                    `}
                  >
                    {preset.label}
                  </button>
                )}
              />
            ))}
          </div>
        </div>

        {/* Change Preview / Diff */}
        {isDirty && (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <h4 className="text-sm font-medium text-amber-800">Change Preview</h4>
            </div>
            <div className="text-sm space-y-1">
              {currentValues.name !== rule.name && (
                <DiffLine label="Name" from={rule.name} to={currentValues.name} />
              )}
              {currentValues.alertType !== rule.alertType && (
                <DiffLine label="Alert Type" from={rule.alertType} to={currentValues.alertType} />
              )}
              {currentValues.action !== rule.action && (
                <DiffLine label="Action" from={rule.action} to={currentValues.action} />
              )}
              {currentValues.countThreshold !== rule.condition.countThreshold && (
                <DiffLine
                  label="Threshold"
                  from={String(rule.condition.countThreshold)}
                  to={String(currentValues.countThreshold)}
                />
              )}
              {currentValues.timeWindowMinutes !== rule.condition.timeWindowMinutes && (
                <DiffLine
                  label="Time Window"
                  from={`${rule.condition.timeWindowMinutes} min`}
                  to={`${currentValues.timeWindowMinutes} min`}
                />
              )}
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            type="submit"
            isLoading={updateRule.isPending}
            disabled={!isDirty}
          >
            Save Changes
          </Button>
        </div>
      </form>
    </Modal>
  );
}

// Helper component for showing diffs
function DiffLine({ label, from, to }: { label: string; from: string; to: string }) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="font-medium text-gray-600 w-20">{label}:</span>
      <span className="text-red-600 line-through">{from}</span>
      <ArrowRight className="w-3 h-3 text-gray-400" />
      <span className="text-green-600 font-medium">{to}</span>
    </div>
  );
}