import {
  PaymentDetailsService
} from "./chunk-ZFCR5HGX.js";
import {
  SharedDataService
} from "./chunk-JZMI5X6J.js";
import {
  PaymentHelperService
} from "./chunk-SOZZN2I5.js";
import "./chunk-VIKVXB47.js";
import "./chunk-6NCVMJYT.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-O7D6NJJE.js";
import {
  AlertsService
} from "./chunk-NI37LURC.js";
import {
  AuthTokenService,
  DOMAIN_NAME,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  ActivatedRoute,
  CommonModule,
  CurrencyPipe,
  DatePipe,
  NgForOf,
  NgIf,
  NgStyle,
  Router,
  RouterModule,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-RCNFPG3S.js";
import {
  __async
} from "./chunk-QAWDIRWS.js";

// src/app/payment-details/payment-details.component.ts
var _c0 = () => ({ "color": "#30A75F", "background-color": "#d5efdb", "border-radius": "20px", "padding": "4px 12px", "font-weight": "600", "font-size": "13px" });
function PaymentDetailsComponent_div_3_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Valid until: ", ctx_r0.currentCoverageEnd, "");
  }
}
function PaymentDetailsComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, PaymentDetailsComponent_div_3_span_9_Template, 2, 1, "span", 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Paid ", ctx_r0.paidCount, " time", ctx_r0.paidCount === 1 ? "" : "s", "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Total paid: ", \u0275\u0275pipeBind2(5, 5, ctx_r0.totalPaidAmount, "INR"), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Remaining: ", \u0275\u0275pipeBind2(8, 8, ctx_r0.remainingAmount, "INR"), "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.currentCoverageEnd);
  }
}
function PaymentDetailsComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1, " Subscription ended. Pay Now for the remaining amount: ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(4, 1, ctx_r0.remainingAmount, "INR"));
  }
}
function PaymentDetailsComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Subscription ended. ", ctx_r0.installmentText, " due: ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(4, 2, ctx_r0.nextInstallmentAmount, "INR"));
  }
}
function PaymentDetailsComponent_tr_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 13);
    \u0275\u0275text(2, "No confirmed payments available");
    \u0275\u0275elementEnd()();
  }
}
function PaymentDetailsComponent_tr_29_i_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "i", 16);
    \u0275\u0275listener("click", function PaymentDetailsComponent_tr_29_i_21_Template_i_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const row_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.downloadInvoice(row_r3.orderId));
    });
    \u0275\u0275elementEnd();
  }
}
function PaymentDetailsComponent_tr_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "span", 14);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td");
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "td");
    \u0275\u0275template(21, PaymentDetailsComponent_tr_29_i_21_Template, 1, 0, "i", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "td");
    \u0275\u0275text(23, "-");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r3.paymentNo);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction0(21, _c0));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r3.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(8, 9, row_r3.sub_total, "INR"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(11, 12, row_r3.tax, "INR"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 15, row_r3.order_total_amount, "INR"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(row_r3.subscription_end_date || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r3.paid_date_time ? \u0275\u0275pipeBind2(19, 18, row_r3.paid_date_time, "dd-MM-yyyy") : "-");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", row_r3.orderId);
  }
}
function PaymentDetailsComponent_div_33_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1, " Next due: ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(4, 1, ctx_r0.nextInstallmentAmount, "INR"));
  }
}
function PaymentDetailsComponent_div_33_tr_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "currency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const split_r5 = ctx.$implicit;
    \u0275\u0275classProp("split-next", split_r5.isNext);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(split_r5.installmentNo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(split_r5.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 6, split_r5.order_total_amount, "INR"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(split_r5.subscription_end_date);
  }
}
function PaymentDetailsComponent_div_33_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 35);
    \u0275\u0275text(2, "No remaining installments");
    \u0275\u0275elementEnd()();
  }
}
function PaymentDetailsComponent_div_33_span_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(\u2248 ", \u0275\u0275pipeBind2(2, 1, ctx_r0.perDayCost, "INR"), "/day)");
  }
}
function PaymentDetailsComponent_div_33_p_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.customAmountError);
  }
}
function PaymentDetailsComponent_div_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18)(2, "div", 19)(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "i", 20);
    \u0275\u0275listener("click", function PaymentDetailsComponent_div_33_Template_i_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeSplitModal());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 21);
    \u0275\u0275template(7, PaymentDetailsComponent_div_33_p_7_Template, 5, 4, "p", 22);
    \u0275\u0275elementStart(8, "table", 23)(9, "thead")(10, "tr")(11, "th");
    \u0275\u0275text(12, "#");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "End Date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "tbody");
    \u0275\u0275template(20, PaymentDetailsComponent_div_33_tr_20_Template, 10, 9, "tr", 24)(21, PaymentDetailsComponent_div_33_tr_21_Template, 3, 0, "tr", 6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 25)(23, "h3", 26);
    \u0275\u0275text(24, "Custom payment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 27);
    \u0275\u0275text(26, " Enter any amount you want to pay. Coverage extends from the current end date using RoomPricing per-day rate ");
    \u0275\u0275template(27, PaymentDetailsComponent_div_33_span_27_Template, 3, 4, "span", 6);
    \u0275\u0275text(28, ". ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "label", 28);
    \u0275\u0275text(30, "Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "input", 29);
    \u0275\u0275listener("ngModelChange", function PaymentDetailsComponent_div_33_Template_input_ngModelChange_31_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onCustomAmountChange($event));
    })("keydown", function PaymentDetailsComponent_div_33_Template_input_keydown_31_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.blockInvalidAmountKeys($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(32, PaymentDetailsComponent_div_33_p_32_Template, 2, 1, "p", 30);
    \u0275\u0275elementStart(33, "button", 31);
    \u0275\u0275listener("click", function PaymentDetailsComponent_div_33_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.payCustomAmount());
    });
    \u0275\u0275text(34);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div", 32)(36, "button", 33);
    \u0275\u0275listener("click", function PaymentDetailsComponent_div_33_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeSplitModal());
    });
    \u0275\u0275text(37, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "button", 34);
    \u0275\u0275listener("click", function PaymentDetailsComponent_div_33_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.payNextInstallment());
    });
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.paymentTypeName || "Payment Type");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r0.nextInstallmentAmount > 0);
    \u0275\u0275advance(13);
    \u0275\u0275property("ngForOf", ctx_r0.remainingSplits);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.remainingSplits.length === 0);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r0.perDayCost > 0);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r0.customAmount);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.customAmountError);
    \u0275\u0275advance();
    \u0275\u0275classProp("pay-button-overdue", ctx_r0.isSubscriptionExpired);
    \u0275\u0275property("disabled", ctx_r0.paying || !ctx_r0.canPayCustomAmount);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.paying ? "Processing..." : "Pay Custom Amount", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.paying);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("pay-button-overdue", ctx_r0.isSubscriptionExpired);
    \u0275\u0275property("disabled", ctx_r0.paying || ctx_r0.nextInstallmentAmount <= 0 || ctx_r0.hasCustomAmountInput);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.paying ? "Processing..." : "Pay Now", " ");
  }
}
function PaymentDetailsComponent_div_34_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 27);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Remaining amount: ", \u0275\u0275pipeBind2(2, 1, ctx_r0.remainingAmount, "INR"), " ");
  }
}
function PaymentDetailsComponent_div_34_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(\u2248 ", \u0275\u0275pipeBind2(2, 1, ctx_r0.perDayCost, "INR"), "/day)");
  }
}
function PaymentDetailsComponent_div_34_p_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.customAmountError);
  }
}
function PaymentDetailsComponent_div_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 37)(2, "div", 19)(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "i", 20);
    \u0275\u0275listener("click", function PaymentDetailsComponent_div_34_Template_i_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeCustomModal());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 21);
    \u0275\u0275template(7, PaymentDetailsComponent_div_34_p_7_Template, 3, 4, "p", 22);
    \u0275\u0275elementStart(8, "p", 27);
    \u0275\u0275text(9, " Enter any amount you want to pay. Coverage extends from the current end date using RoomPricing per-day rate ");
    \u0275\u0275template(10, PaymentDetailsComponent_div_34_span_10_Template, 3, 4, "span", 6);
    \u0275\u0275text(11, ". ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "label", 38);
    \u0275\u0275text(13, "Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "input", 39);
    \u0275\u0275listener("ngModelChange", function PaymentDetailsComponent_div_34_Template_input_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onCustomAmountChange($event));
    })("keydown", function PaymentDetailsComponent_div_34_Template_input_keydown_14_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.blockInvalidAmountKeys($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, PaymentDetailsComponent_div_34_p_15_Template, 2, 1, "p", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 32)(17, "button", 33);
    \u0275\u0275listener("click", function PaymentDetailsComponent_div_34_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeCustomModal());
    });
    \u0275\u0275text(18, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 34);
    \u0275\u0275listener("click", function PaymentDetailsComponent_div_34_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.payCustomAmount());
    });
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.modalTitle);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r0.remainingAmount > 0);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r0.perDayCost > 0);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", ctx_r0.customAmount);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.customAmountError);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.paying);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("pay-button-overdue", ctx_r0.isSubscriptionExpired);
    \u0275\u0275property("disabled", ctx_r0.paying || !ctx_r0.canPayCustomAmount);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.paying ? "Processing..." : "Pay Now", " ");
  }
}
var PaymentDetailsComponent = class _PaymentDetailsComponent {
  route;
  router;
  authTokenService;
  alertService;
  paymentDetailsService;
  sharedService;
  localStorageService;
  paymentHelperService;
  /** One row per Order Confirmed payment */
  paymentRows = [];
  orderId = null;
  memberId = null;
  paying = false;
  isCustomModalOpen = false;
  isSplitModalOpen = false;
  modalTitle = "Custom";
  customAmount = null;
  customAmountError = "";
  paidCount = 0;
  totalPaidAmount = 0;
  totalScheduleAmount = 0;
  remainingAmount = 0;
  currentCoverageEnd = null;
  isSubscriptionExpired = false;
  nextSubscriptionAmount = 0;
  perDayCost = 0;
  /** Active quarterly / half-yearly schedule (old installment flow) */
  isInstallmentPlan = false;
  paymentTypeName = "";
  installmentText = "";
  nextInstallmentAmount = 0;
  remainingSplits = [];
  constructor(route, router, authTokenService, alertService, paymentDetailsService, sharedService, localStorageService, paymentHelperService) {
    this.route = route;
    this.router = router;
    this.authTokenService = authTokenService;
    this.alertService = alertService;
    this.paymentDetailsService = paymentDetailsService;
    this.sharedService = sharedService;
    this.localStorageService = localStorageService;
    this.paymentHelperService = paymentHelperService;
  }
  ngOnInit() {
    this.memberId = this.localStorageService.get("MemberId");
    if (this.memberId && this.memberId !== "undefined" && this.memberId !== "null") {
      this.getOrderDetails();
    }
  }
  toCents(value) {
    const amount = Number(value);
    if (!Number.isFinite(amount)) {
      return 0;
    }
    return Math.round((amount + Number.EPSILON) * 100);
  }
  fromCents(cents) {
    return Number((Math.max(0, cents) / 100).toFixed(2));
  }
  isConfirmedOrder(order) {
    const status = String(order?.status || "");
    return status === "Order Confirmed" || status === "Confirmed";
  }
  getOrderSummary(order) {
    const summary = order?.order_review?.order_summary || {};
    return {
      sub_total: Number(summary.sub_total || 0),
      tax: Number(summary.tax || 0),
      order_total_amount: Number(summary.order_total_amount || 0)
    };
  }
  getPaidDate(order) {
    return order?.payment?.payment_date || order?.orderConfirmDate || order?.modified_on || order?.created_on || null;
  }
  capitalizeFirstLetter(value) {
    if (!value) {
      return "";
    }
    return value.charAt(0).toUpperCase() + value.slice(1);
  }
  normalizePlanName(name) {
    return String(name || "").toLowerCase().replace(/\s+/g, "-");
  }
  isSplitPlan(name) {
    const n = this.normalizePlanName(name);
    return n === "quarterly" || n === "half-yearly" || n === "halfyearly";
  }
  /**
   * From the latest order with payment_split, detect unpaid quarterly/half-yearly installments
   * and build header-style installment label + remaining split rows.
   */
  applyInstallmentPlan(confirmedOrders) {
    this.isInstallmentPlan = false;
    this.paymentTypeName = "";
    this.installmentText = "";
    this.nextInstallmentAmount = 0;
    this.remainingSplits = [];
    const withSplit = [...confirmedOrders].reverse().find((order) => Array.isArray(order?.payment_split) && order.payment_split.length);
    if (!withSplit) {
      return;
    }
    const cycles = withSplit.payment_split || [];
    const nextCycleIndex = cycles.findIndex((cycle2) => (cycle2?.installments || []).some((inst) => inst.status === "Not Paid"));
    if (nextCycleIndex === -1) {
      return;
    }
    const cycle = cycles[nextCycleIndex];
    if (!this.isSplitPlan(cycle?.name)) {
      return;
    }
    const installments = cycle.installments || [];
    const nextUnpaidIndex = installments.findIndex((inst) => inst.status === "Not Paid");
    if (nextUnpaidIndex === -1) {
      return;
    }
    const nextUnpaid = installments[nextUnpaidIndex];
    this.isInstallmentPlan = true;
    this.paymentTypeName = this.capitalizeFirstLetter(String(cycle.name || "Installment"));
    this.installmentText = `${this.paymentTypeName} - Installment ${nextUnpaidIndex + 1} of ${installments.length}`;
    this.nextInstallmentAmount = Number(nextUnpaid?.order_total_amount || 0);
    this.remainingSplits = installments.map((inst, index) => ({
      installmentNo: index + 1,
      status: inst.status || "Not Paid",
      isPaid: String(inst.status || "") === "Paid",
      isNext: index === nextUnpaidIndex,
      sub_total: Number(inst.sub_total || 0),
      tax: Number(inst.tax || 0),
      order_total_amount: Number(inst.order_total_amount || 0),
      subscription_end_date: inst.subscription_end_date || "-",
      paid_date_time: inst.paid_date_time || null
    })).filter((row) => !row.isPaid);
  }
  /** Original equal installment schedule used to compute remaining balance. */
  getScheduleTotal(confirmedOrders) {
    const withSplit = confirmedOrders.filter((order) => order?.payment_split?.length);
    if (!withSplit.length) {
      return 0;
    }
    const scored = withSplit.map((order) => {
      const installments = (order.payment_split || []).flatMap((cycle) => cycle?.installments || []);
      const totals = installments.map((inst) => this.toCents(inst.order_total_amount));
      const first = totals[0] || 0;
      const allEqual = totals.length > 0 && totals.every((total) => total === first);
      const sum = totals.reduce((acc, value) => acc + value, 0);
      return { allEqual, sum, count: installments.length };
    });
    const original = scored.find((item) => item.allEqual) || scored[0];
    return this.fromCents(original?.sum || 0);
  }
  /** Show each confirmed order's stored subscription_end_date (do not recalculate in the list). */
  buildPaymentRows(confirmedOrders, customerData, roomPricing) {
    this.perDayCost = this.paymentHelperService.getPerDayCost(customerData, roomPricing);
    return confirmedOrders.map((order, index) => {
      const summary = this.getOrderSummary(order);
      return {
        paymentNo: index + 1,
        orderId: order.id,
        status: "Paid",
        isPaid: true,
        isFirstPayment: index === 0,
        sub_total: summary.sub_total,
        tax: summary.tax,
        order_total_amount: summary.order_total_amount,
        subscription_end_date: order.subscription_end_date || "",
        paid_date_time: this.getPaidDate(order),
        invoice_no: order.invoice_no || null
      };
    });
  }
  finalizeOrderState(confirmedOrders, customerData, roomPricing) {
    this.orderId = confirmedOrders[confirmedOrders.length - 1]?.id ?? null;
    this.totalScheduleAmount = this.getScheduleTotal(confirmedOrders);
    if (customerData && roomPricing) {
      this.nextSubscriptionAmount = this.paymentHelperService.getNextSubscriptionAmount(customerData, roomPricing, 4);
      this.paymentRows = this.buildPaymentRows(confirmedOrders, customerData, roomPricing);
    } else {
      this.paymentRows = confirmedOrders.map((order, index) => {
        const summary = this.getOrderSummary(order);
        return {
          paymentNo: index + 1,
          orderId: order.id,
          status: "Paid",
          isPaid: true,
          isFirstPayment: index === 0,
          sub_total: summary.sub_total,
          tax: summary.tax,
          order_total_amount: summary.order_total_amount,
          subscription_end_date: order.subscription_end_date || "",
          paid_date_time: this.getPaidDate(order)
        };
      });
    }
    this.paidCount = this.paymentRows.length;
    this.totalPaidAmount = this.fromCents(this.paymentRows.reduce((sum, row) => sum + this.toCents(row.order_total_amount), 0));
    this.remainingAmount = this.fromCents(this.toCents(this.totalScheduleAmount) - this.toCents(this.totalPaidAmount));
    this.currentCoverageEnd = this.paymentRows.length ? this.paymentRows[this.paymentRows.length - 1].subscription_end_date : null;
    const endDate = this.paymentHelperService.parseSubscriptionDate(this.currentCoverageEnd);
    const today = /* @__PURE__ */ new Date();
    today.setHours(0, 0, 0, 0);
    if (endDate) {
      endDate.setHours(0, 0, 0, 0);
    }
    this.isSubscriptionExpired = !!(endDate && today > endDate);
    this.applyInstallmentPlan(confirmedOrders);
  }
  getOrderDetails() {
    return __async(this, null, function* () {
      const requestData = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            customer_member_id: this.memberId
          },
          pagination: false,
          paginationDetails: {
            limit: 0,
            pageSize: 10
          },
          sorting: true,
          sortingDetails: { email: -1 }
        }
      };
      try {
        const [customerData, roomPricing] = yield Promise.all([
          this.paymentHelperService.getCustomerByMemberId(this.memberId),
          this.paymentHelperService.getRoomPricing()
        ]);
        this.paymentDetailsService.orderDetailsGetById(requestData).subscribe((resp) => {
          const confirmedOrders = (resp?.result?.data || []).filter((order) => this.isConfirmedOrder(order)).sort((a, b) => Number(a.id) - Number(b.id));
          this.finalizeOrderState(confirmedOrders, customerData, roomPricing);
        }, (err) => {
          console.error("Error fetching order details", err);
          this.paymentRows = [];
          this.paidCount = 0;
          this.totalPaidAmount = 0;
          this.remainingAmount = 0;
          this.isSubscriptionExpired = false;
          this.isInstallmentPlan = false;
        });
      } catch (err) {
        console.error("Error loading RoomPricing / customer for payment details", err);
        this.paymentDetailsService.orderDetailsGetById(requestData).subscribe((resp) => {
          const confirmedOrders = (resp?.result?.data || []).filter((order) => this.isConfirmedOrder(order)).sort((a, b) => Number(a.id) - Number(b.id));
          this.finalizeOrderState(confirmedOrders);
        });
      }
    });
  }
  get payableAmount() {
    if (this.isInstallmentPlan) {
      return this.nextInstallmentAmount > 0 ? this.nextInstallmentAmount : 0;
    }
    return this.remainingAmount > 0 ? this.remainingAmount : 0;
  }
  get payButtonLabel() {
    if (!this.isSubscriptionExpired) {
      return "Pay in Advance";
    }
    if (this.isInstallmentPlan && this.installmentText) {
      return `${this.installmentText} - Pay`;
    }
    return "Pay Now";
  }
  get canPayCustomAmount() {
    if (this.customAmount === null || this.customAmount === void 0 || String(this.customAmount) === "") {
      return false;
    }
    const amount = Number(this.customAmount);
    return !Number.isNaN(amount) && amount > 0 && !this.customAmountError;
  }
  /** True when user typed in the custom amount field (disable installment Pay Now). */
  get hasCustomAmountInput() {
    return this.customAmount !== null && this.customAmount !== void 0 && String(this.customAmount).trim() !== "";
  }
  openPayModal() {
    if (this.isInstallmentPlan) {
      this.customAmount = null;
      this.customAmountError = "";
      this.isSplitModalOpen = true;
      return;
    }
    this.modalTitle = this.isSubscriptionExpired ? "Pay Now" : "Pay in Advance";
    this.customAmount = this.payableAmount > 0 ? Number(this.payableAmount.toFixed(2)) : null;
    this.customAmountError = "";
    this.isCustomModalOpen = true;
  }
  closeSplitModal() {
    this.isSplitModalOpen = false;
    this.customAmount = null;
    this.customAmountError = "";
  }
  openCustomModal() {
    this.modalTitle = "Custom Payment";
    this.customAmount = null;
    this.customAmountError = "";
    this.isCustomModalOpen = true;
  }
  /** Opens free-amount payment so user can pay any amount they enter. */
  openCustomPayment() {
    if (this.paying) {
      return;
    }
    this.isSplitModalOpen = false;
    this.openCustomModal();
  }
  closeCustomModal() {
    this.isCustomModalOpen = false;
    this.customAmountError = "";
  }
  validateCustomAmount() {
    if (this.customAmount === null || this.customAmount === void 0 || String(this.customAmount) === "") {
      this.customAmountError = "";
      return;
    }
    const amount = Number(this.customAmount);
    if (Number.isNaN(amount)) {
      this.customAmountError = "Enter a valid amount";
      return;
    }
    if (amount < 0) {
      this.customAmount = 0;
      this.customAmountError = "Amount cannot be negative";
      return;
    }
    this.customAmountError = "";
  }
  onCustomAmountChange(value) {
    this.customAmount = value;
    this.validateCustomAmount();
  }
  blockInvalidAmountKeys(event) {
    if (event.key === "-" || event.key === "+" || event.key === "e" || event.key === "E") {
      event.preventDefault();
    }
  }
  /** Old flow: pay next unpaid installment amount from payment_split (no custom amount). */
  payNextInstallment() {
    return __async(this, null, function* () {
      if (this.paying || !this.memberId || !this.isInstallmentPlan) {
        return;
      }
      this.paying = true;
      try {
        const started = yield this.paymentHelperService.startPayment(this.memberId);
        if (!started) {
          this.alertService.error("Unable to open the payment page. Please try again.");
        } else {
          this.closeSplitModal();
        }
      } catch (err) {
        console.error("Installment payment failed", err);
        this.alertService.error("Unable to start payment. Please try again.");
      } finally {
        this.paying = false;
      }
    });
  }
  payCustomAmount() {
    return __async(this, null, function* () {
      this.validateCustomAmount();
      const amount = Number(this.customAmount);
      if (this.paying || !this.memberId || this.customAmount === null || this.customAmount === void 0 || String(this.customAmount) === "" || Number.isNaN(amount) || amount <= 0 || !!this.customAmountError) {
        if (!this.customAmountError && (this.customAmount === null || String(this.customAmount) === "")) {
          this.customAmountError = "Enter a valid amount";
        }
        return;
      }
      this.paying = true;
      try {
        const started = yield this.paymentHelperService.startPayment(this.memberId, amount);
        if (!started) {
          this.alertService.error("Unable to open the payment page. Please try again.");
        } else {
          this.closeCustomModal();
          this.closeSplitModal();
        }
      } catch (err) {
        console.error("Custom payment failed", err);
        this.alertService.error("Unable to start payment. Please try again.");
      } finally {
        this.paying = false;
      }
    });
  }
  downloadInvoice(id) {
    window.open(`https://www.guestezee.com:8010/attachments/invoice?domain_name=https://www.guestezee.com&order_id=${id}`, "_blank");
  }
  static \u0275fac = function PaymentDetailsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PaymentDetailsComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(PaymentDetailsService), \u0275\u0275directiveInject(SharedDataService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(PaymentHelperService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaymentDetailsComponent, selectors: [["app-payment-details"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 35, vars: 11, consts: [[1, "main"], [1, "centered-container"], ["id", "general", "role", "tabpanel", "aria-labelledby", "home-tab", 1, "tab-pane", "fade", "show", "active"], ["class", "payment-summary", 4, "ngIf"], ["class", "overdue-banner", 4, "ngIf"], [1, "table"], [4, "ngIf"], [4, "ngFor", "ngForOf"], [1, "custom-action"], ["type", "button", 1, "pay-button", 3, "click", "disabled"], ["class", "custom-modal-backdrop", 4, "ngIf"], [1, "payment-summary"], [1, "overdue-banner"], ["colspan", "9", 1, "text-center", "text-muted"], [3, "ngStyle"], ["class", "fa-regular fa-file-lines", "style", "color: #800020; cursor: pointer;", 3, "click", 4, "ngIf"], [1, "fa-regular", "fa-file-lines", 2, "color", "#800020", "cursor", "pointer", 3, "click"], [1, "custom-modal-backdrop"], [1, "custom-modal", "split-modal"], [1, "custom-modal-header"], [1, "bi", "bi-x-lg", 3, "click"], [1, "custom-modal-body"], ["class", "payable-text", 4, "ngIf"], [1, "table", "split-table"], [3, "split-next", 4, "ngFor", "ngForOf"], [1, "split-custom-section"], [1, "split-custom-title"], [1, "payable-text"], ["for", "splitCustomAmount"], ["id", "splitCustomAmount", "type", "number", "min", "0", "step", "0.01", "name", "splitCustomAmount", "placeholder", "Enter amount", 3, "ngModelChange", "keydown", "ngModel"], ["class", "amount-error", 4, "ngIf"], ["type", "button", 1, "pay-button", "split-custom-pay-btn", 3, "click", "disabled"], [1, "custom-modal-footer"], ["type", "button", 1, "custom-cancel-btn", 3, "click", "disabled"], ["type", "button", 1, "pay-button", "custom-pay-now-btn", 3, "click", "disabled"], ["colspan", "4", 1, "text-center", "text-muted"], [1, "amount-error"], [1, "custom-modal"], ["for", "customAmount"], ["id", "customAmount", "type", "number", "min", "0", "step", "0.01", "name", "customAmount", "placeholder", "Enter amount", 3, "ngModelChange", "keydown", "ngModel"]], template: function PaymentDetailsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
      \u0275\u0275template(3, PaymentDetailsComponent_div_3_Template, 10, 11, "div", 3)(4, PaymentDetailsComponent_div_4_Template, 5, 4, "div", 4)(5, PaymentDetailsComponent_div_5_Template, 5, 5, "div", 4);
      \u0275\u0275elementStart(6, "table", 5)(7, "thead")(8, "tr")(9, "th");
      \u0275\u0275text(10, "Payment");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "th");
      \u0275\u0275text(12, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "th");
      \u0275\u0275text(14, "Sub Total");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "th");
      \u0275\u0275text(16, "Tax");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "th");
      \u0275\u0275text(18, "Amount");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "th");
      \u0275\u0275text(20, "Subscription End");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "th");
      \u0275\u0275text(22, "Paid Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "th");
      \u0275\u0275text(24, "Invoice");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "th");
      \u0275\u0275text(26, "Action");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(27, "tbody");
      \u0275\u0275template(28, PaymentDetailsComponent_tr_28_Template, 3, 0, "tr", 6)(29, PaymentDetailsComponent_tr_29_Template, 24, 22, "tr", 7);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "div", 8)(31, "button", 9);
      \u0275\u0275listener("click", function PaymentDetailsComponent_Template_button_click_31_listener() {
        return ctx.openPayModal();
      });
      \u0275\u0275text(32);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(33, PaymentDetailsComponent_div_33_Template, 40, 16, "div", 10)(34, PaymentDetailsComponent_div_34_Template, 21, 10, "div", 10);
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.paidCount > 0 || ctx.remainingAmount > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isSubscriptionExpired && ctx.remainingAmount > 0 && !ctx.isInstallmentPlan);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isSubscriptionExpired && ctx.isInstallmentPlan);
      \u0275\u0275advance(23);
      \u0275\u0275property("ngIf", ctx.paymentRows.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.paymentRows);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("pay-button-overdue", ctx.isSubscriptionExpired);
      \u0275\u0275property("disabled", ctx.payableAmount <= 0 || ctx.paying);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.payButtonLabel, " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isSplitModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isCustomModalOpen);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, NgStyle, CurrencyPipe, DatePipe, FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, MinValidator, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.nav-tabs[_ngcontent-%COMP%] {\n  background-color: rgba(53, 55, 81, 0.1019607843);\n  border-radius: 10px;\n}\n.nav-link[_ngcontent-%COMP%] {\n  color: rgba(26, 26, 26, 0.6);\n  font-size: 16px;\n  font-weight: 600;\n  font-family: urbanist;\n}\n.nav-link[_ngcontent-%COMP%]:hover {\n  background-color: #800020;\n  border-radius: 10px;\n  padding: 10px 10px;\n  color: white;\n}\n.nav-link.active[_ngcontent-%COMP%] {\n  color: white;\n  background-color: #800020;\n  border-color: #800020;\n  border-radius: 10px;\n  padding: 10px 10px;\n}\n.tab-content[_ngcontent-%COMP%] {\n  padding: 15px;\n  border-top: none;\n  margin-top: 3%;\n  border-top: 1px solid #ddd;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.Custom-tab-spacing[_ngcontent-%COMP%] {\n  margin-right: 15px;\n}\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 14px;\n  font-weight: 500;\n  font-family: urbanist;\n}\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: #800020;\n}\n.bt_active[_ngcontent-%COMP%] {\n  color: #30A75F;\n  background-color: #d5efdb;\n  border-radius: 10px;\n  border: none;\n  font-weight: 500;\n  padding-left: 10px;\n  padding-right: 10px;\n}\n.table[_ngcontent-%COMP%] {\n  border: 1px solid #dedede;\n}\n.pay-button[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  padding: 4px 14px;\n  color: white;\n  background-color: #800020;\n  border: none;\n  border-radius: 10px;\n  cursor: pointer;\n}\n.pay-button[_ngcontent-%COMP%]:disabled {\n  background-color: #cccccc;\n  color: #666666;\n  cursor: not-allowed;\n}\n.custom-action[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 16px;\n}\n.payment-summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 18px;\n  margin-bottom: 14px;\n  font-size: 14px;\n  font-weight: 600;\n  color: #464646;\n}\n.overdue-banner[_ngcontent-%COMP%] {\n  margin-bottom: 14px;\n  padding: 10px 14px;\n  border-radius: 8px;\n  background: #ffecec;\n  color: #ff0000;\n  font-size: 14px;\n  font-weight: 600;\n}\n.pay-button-overdue[_ngcontent-%COMP%] {\n  background-color: #ff0000 !important;\n  font-weight: 700;\n}\n.custom-modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 1050;\n}\n.custom-modal[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 15px;\n  width: 360px;\n  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);\n}\n.custom-modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 20px;\n  background-color: #fff6f8;\n  border-radius: 15px 15px 0 0;\n}\n.custom-modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n}\n.custom-modal-header[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.custom-modal-body[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n.custom-modal-body[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 6px;\n  font-weight: 600;\n}\n.custom-modal-body[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid #e1e2eb;\n  border-radius: 8px;\n  font-size: 14px;\n  outline: none;\n}\n.payable-text[_ngcontent-%COMP%] {\n  margin-bottom: 14px;\n  color: #464646;\n}\n.amount-error[_ngcontent-%COMP%] {\n  margin: 8px 0 0;\n  color: #ff0000;\n  font-size: 13px;\n}\n.custom-modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  padding: 0 20px 20px;\n}\n.custom-cancel-btn[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  padding: 8px 16px;\n  color: rgba(0, 0, 0, 0.6980392157);\n  background-color: rgba(149, 159, 163, 0.3019607843);\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n}\n.custom-pay-now-btn[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  min-width: 100px;\n}\n.split-modal[_ngcontent-%COMP%] {\n  width: 520px;\n  max-width: 95vw;\n}\n.split-table[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n  font-size: 13px;\n}\n.split-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.split-next[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: #fff6f8 !important;\n  font-weight: 600;\n}\n.split-custom-section[_ngcontent-%COMP%] {\n  margin-top: 18px;\n  padding-top: 16px;\n  border-top: 1px solid #eee;\n}\n.split-custom-title[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  font-size: 15px;\n  font-weight: 700;\n}\n.split-custom-section[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  margin: 10px 0 6px;\n  font-weight: 600;\n}\n.split-custom-section[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid #e1e2eb;\n  border-radius: 8px;\n  font-size: 14px;\n  outline: none;\n}\n.split-custom-pay-btn[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  width: 100%;\n}\n/*# sourceMappingURL=payment-details.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaymentDetailsComponent, { className: "PaymentDetailsComponent", filePath: "src\\app\\payment-details\\payment-details.component.ts", lineNumber: 21 });
})();

// src/app/payment-details/payment-details-routing.module.ts
var routes = [
  { path: "payment-details", component: PaymentDetailsComponent },
  { path: "payment-details/:id", component: PaymentDetailsComponent }
  // Default route for this module
];
var PaymentDetailsRoutingModule = class _PaymentDetailsRoutingModule {
  static \u0275fac = function PaymentDetailsRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PaymentDetailsRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _PaymentDetailsRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/payment-details/payment-details.module.ts
var PaymentDetailsModule = class _PaymentDetailsModule {
  static \u0275fac = function PaymentDetailsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PaymentDetailsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _PaymentDetailsModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    PaymentDetailsRoutingModule
  ] });
};
export {
  PaymentDetailsModule
};
//# sourceMappingURL=chunk-JFT76GZM.js.map
