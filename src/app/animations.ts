import { trigger, transition, style, animate } from '@angular/animations';

export const fade = trigger('fade', [
  transition(':enter', [
    style({ opacity: 0 }),
    animate('500ms ease-out', style({ opacity: 1 })) // مدة أطول → أبطأ وأوضح
  ]),
  transition(':leave', [
    animate('400ms ease-in', style({ opacity: 0 }))
  ])
]);

export const slide = trigger('slide', [
  transition(':enter', [
    style({ transform: 'translateX(15px)', opacity: 0 }), // مسافة أقل → حركة سلسة
    animate('500ms cubic-bezier(0.25, 0.8, 0.25, 1)', style({ transform: 'translateX(0)', opacity: 1 }))
  ]),
  transition(':leave', [
    animate('400ms cubic-bezier(0.25, 0.8, 0.25, 1)', style({ transform: 'translateX(-15px)', opacity: 0 }))
  ])
]);
