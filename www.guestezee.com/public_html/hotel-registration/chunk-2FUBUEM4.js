import {
  CommonModule,
  NgClass,
  NgForOf,
  NgIf,
  Router,
  RouterModule,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-RCNFPG3S.js";
import "./chunk-QAWDIRWS.js";

// src/app/payment-subscription-management/payment-subscription-management.component.ts
function PaymentSubscriptionManagementComponent_div_7_small_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const plan_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" $", plan_r1.discounted, " ");
  }
}
function PaymentSubscriptionManagementComponent_div_7_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "i", 35);
    \u0275\u0275text(2, " Current Plan ");
    \u0275\u0275elementContainerEnd();
  }
}
function PaymentSubscriptionManagementComponent_div_7_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Choose Plan ");
    \u0275\u0275elementContainerEnd();
  }
}
function PaymentSubscriptionManagementComponent_div_7_li_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275element(1, "i", 36);
    \u0275\u0275elementStart(2, "span", 37);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const feature_r2 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(feature_r2);
  }
}
function PaymentSubscriptionManagementComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 28)(2, "div", 29);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 30)(5, "h4", 14);
    \u0275\u0275text(6);
    \u0275\u0275template(7, PaymentSubscriptionManagementComponent_div_7_small_7_Template, 2, 1, "small", 31);
    \u0275\u0275elementStart(8, "small");
    \u0275\u0275text(9, " / Month ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "button", 32);
    \u0275\u0275template(11, PaymentSubscriptionManagementComponent_div_7_ng_container_11_Template, 3, 0, "ng-container", 31)(12, PaymentSubscriptionManagementComponent_div_7_ng_container_12_Template, 2, 0, "ng-container", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "ul", 33);
    \u0275\u0275template(14, PaymentSubscriptionManagementComponent_div_7_li_14_Template, 4, 1, "li", 34);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const plan_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", plan_r1.isCurrent ? "isCurrent" : "isNotCurrent");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(plan_r1.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" $", plan_r1.price, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", plan_r1.discounted);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", plan_r1.isCurrent ? "isBtnCurrent" : "isBtnNotCurrent");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", plan_r1.isCurrent);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !plan_r1.isCurrent);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", plan_r1.isCurrent ? "isListCurrent" : "isListNotCurrent");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", plan_r1.features);
  }
}
var PaymentSubscriptionManagementComponent = class _PaymentSubscriptionManagementComponent {
  routerUrl;
  constructor(routerUrl) {
    this.routerUrl = routerUrl;
  }
  plans = [
    {
      name: "Bronze",
      price: 50,
      isCurrent: false,
      theme: "success",
      discounted: null,
      features: [
        "Basic analytics dashboard",
        "100 product listings",
        "Email support",
        "1 user access",
        "No custom branding"
      ]
    },
    {
      name: "Silver",
      price: 65,
      isCurrent: false,
      theme: "success",
      discounted: null,
      features: [
        "Advanced analytics dashboard",
        "500 product listings",
        "Priority email support",
        "5 user access",
        "Basic custom branding"
      ]
    },
    {
      name: "Gold",
      price: 80,
      isCurrent: false,
      theme: "success",
      discounted: null,
      features: [
        "Full analytics with reports",
        "Unlimited product listings",
        "24/7 live chat support",
        "Unlimited user access",
        "Advanced custom branding"
      ]
    },
    {
      name: "Platinum",
      price: 98,
      discounted: 56,
      isCurrent: true,
      theme: "danger",
      features: [
        "All Gold features plus",
        "Dedicated account manager",
        "Early access to new features",
        "Custom integrations",
        "Premium white-label support"
      ]
    }
  ];
  billingDetails = {
    nextPaymentDate: "28 March 2025",
    nextPaymentAmount: 56,
    lastPayment: {
      status: "Payment Successful",
      cardNumber: "**** **** **** 5714",
      cardType: "VISA",
      amount: 56
    },
    lastBilling: {
      name: "Aswin Kumar R",
      date: "28 Feb, 2025",
      address: "#46 Ambattur, Chennai, Tamil Nadu 600058"
    }
  };
  goBack() {
    this.routerUrl.navigate(["/settings"]);
  }
  static \u0275fac = function PaymentSubscriptionManagementComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PaymentSubscriptionManagementComponent)(\u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaymentSubscriptionManagementComponent, selectors: [["app-payment-subscription-management"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 56, vars: 10, consts: [[1, "main"], [1, "centered-container"], [1, "container", "mt-1"], [1, "fw-medium", 2, "font-size", "18px", "color", "#1A1A1A", "cursor", "pointer", 3, "click"], [1, "fas", "fa-angle-left", 2, "font-size", "13px"], [1, "row", "row-cols-1", "row-cols-md-4", "g-3", "mb-5"], ["class", "col", 4, "ngFor", "ngForOf"], [1, "fw-bold", "mb-3"], [1, "d-flex", "justify-content-center", "billing-card"], [1, "card", "p-4", "shadow-sm"], [1, "row", "mb-2"], [1, "col-md-12"], [1, "d-flex", "justify-content-between", "align-items-center"], [1, "fw-medium"], [1, "fw-bold"], [2, "color", "#878E96"], [1, "row", "mb-2", "align-items-center"], [1, "fw-medium", 2, "color", "#90909c"], [1, "card", "border", "p-2", "mt-2", "w-75", "d-flex", "flex-row", "align-items-center", "justify-content-between"], [2, "color", "#0C0E10"], [1, "badge", "fw-bold", 2, "color", "#1A1F71", "font-size", "16px"], [1, "d-flex", "justify-content-between", "mb-2"], ["href", "#", 1, "fw-medium", 2, "color", "#2196F3"], [1, "mt-0", 2, "color", "#878E96"], [1, "row", "mt-2"], [1, "col-md-4", "fw-medium", 2, "color", "#0C0E10"], [1, "mb-0", "fw-medium", 2, "color", "#878E96"], [1, "col"], [1, "card", "h-100", "text-center", 3, "ngClass"], [1, "card-header", "fw-bold", 2, "font-size", "17px"], [1, "card-body", "text-center"], [4, "ngIf"], [1, "btn", "w-100", "py-2", "my-2", "fw-bold", 3, "ngClass"], [1, "list-unstyled", "text-start", "mt-3", 3, "ngClass"], [4, "ngFor", "ngForOf"], [1, "fas", "fa-crown"], [1, "fa-solid", "fa-check", "me-2", "p-1", 2, "color", "white", "font-size", "10px"], [1, "fw-medium", 2, "color", "#0C0E10"]], template: function PaymentSubscriptionManagementComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "p", 3);
      \u0275\u0275listener("click", function PaymentSubscriptionManagementComponent_Template_p_click_3_listener() {
        return ctx.goBack();
      });
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275text(5, " Back");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 5);
      \u0275\u0275template(7, PaymentSubscriptionManagementComponent_div_7_Template, 15, 9, "div", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "h5", 7);
      \u0275\u0275text(9, "Billing Details");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 8)(11, "div", 9)(12, "div", 10)(13, "div", 11)(14, "strong");
      \u0275\u0275text(15, "Next Payment");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 12)(17, "div", 13);
      \u0275\u0275text(18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "h5", 14);
      \u0275\u0275text(20);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275element(21, "hr", 15);
      \u0275\u0275elementStart(22, "div", 16)(23, "div", 11)(24, "strong");
      \u0275\u0275text(25, "Last Payment");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "div", 17);
      \u0275\u0275text(27);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 12)(29, "div", 18)(30, "span", 19);
      \u0275\u0275text(31);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "span", 20);
      \u0275\u0275text(33);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "h5", 14);
      \u0275\u0275text(35);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275element(36, "hr", 15);
      \u0275\u0275elementStart(37, "div", 21)(38, "strong");
      \u0275\u0275text(39, "Last Billing");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "a", 22);
      \u0275\u0275text(41, "Download Invoice");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(42, "hr", 23);
      \u0275\u0275elementStart(43, "div", 24)(44, "div", 25)(45, "p", 26);
      \u0275\u0275text(46, "Name");
      \u0275\u0275elementEnd();
      \u0275\u0275text(47);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "div", 25)(49, "p", 26);
      \u0275\u0275text(50, "Date");
      \u0275\u0275elementEnd();
      \u0275\u0275text(51);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "div", 25)(53, "p", 26);
      \u0275\u0275text(54, "Address");
      \u0275\u0275elementEnd();
      \u0275\u0275text(55);
      \u0275\u0275elementEnd()()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275property("ngForOf", ctx.plans);
      \u0275\u0275advance(11);
      \u0275\u0275textInterpolate(ctx.billingDetails.nextPaymentDate);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("$", ctx.billingDetails.nextPaymentAmount, " ");
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.billingDetails.lastPayment.status);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.billingDetails.lastPayment.cardNumber);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.billingDetails.lastPayment.cardType);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("$", ctx.billingDetails.lastPayment.amount, "");
      \u0275\u0275advance(12);
      \u0275\u0275textInterpolate(ctx.billingDetails.lastBilling.name);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.billingDetails.lastBilling.date);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("", ctx.billingDetails.lastBilling.address, " ");
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.isCurrent[_ngcontent-%COMP%] {\n  border: 1px solid #EAEAEF;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(249, 49, 121, 0.1) -2.75%,\n      rgba(193, 0, 224, 0.1) 99.79%);\n}\n.isNotCurrent[_ngcontent-%COMP%] {\n  border: 1px solid rgba(221, 225, 230, 0.6);\n  background-color: white;\n}\n.isNotCurrent[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      94.24deg,\n      rgba(1, 116, 250, 0.1) -9.75%,\n      rgba(1, 146, 250, 0.1) -9.74%,\n      rgba(139, 0, 224, 0.1) 107.06%);\n}\n.isBtnNotCurrent[_ngcontent-%COMP%] {\n  color: white;\n  background-color: #800020;\n}\n.isBtnCurrent[_ngcontent-%COMP%] {\n  color: #0C0E10;\n  background-color: #FFC300;\n}\n.card-header[_ngcontent-%COMP%] {\n  font-weight: bold;\n  font-size: 1.1rem;\n  border: none;\n}\n.card-body[_ngcontent-%COMP%] {\n  padding-top: 3%;\n  padding-bottom: 3%;\n}\n.card-body[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 16px;\n  color: #90909c;\n  font-weight: 500;\n}\nul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 5px 0;\n  font-size: 0.9rem;\n}\n.isListCurrent[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #F93179 -2.75%,\n      #C100E0 99.79%);\n  border-radius: 50%;\n}\n.isListNotCurrent[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  background-color: #38B882;\n  border-radius: 50%;\n}\n.billing-card[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  background-color: white;\n  width: 55%;\n}\n.billing-card[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]   .col-md-12[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.billing-card[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]   .col-md-12[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  color: #90909c;\n}\n.billing-card[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]   .col-md-12[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  font-size: 22px;\n}\n/*# sourceMappingURL=payment-subscription-management.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaymentSubscriptionManagementComponent, { className: "PaymentSubscriptionManagementComponent", filePath: "src\\app\\payment-subscription-management\\payment-subscription-management.component.ts", lineNumber: 12 });
})();

// src/app/payment-subscription-management/payment-subscription-management-routing.module.ts
var routes = [
  { path: "payment-subscription", component: PaymentSubscriptionManagementComponent }
];
var PaymentSubscriptionManagementRoutingModule = class _PaymentSubscriptionManagementRoutingModule {
  static \u0275fac = function PaymentSubscriptionManagementRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PaymentSubscriptionManagementRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _PaymentSubscriptionManagementRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/payment-subscription-management/payment-subscription-management.module.ts
var PaymentSubscriptionManagementModule = class _PaymentSubscriptionManagementModule {
  static \u0275fac = function PaymentSubscriptionManagementModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PaymentSubscriptionManagementModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _PaymentSubscriptionManagementModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    PaymentSubscriptionManagementRoutingModule
  ] });
};
export {
  PaymentSubscriptionManagementModule
};
//# sourceMappingURL=chunk-2FUBUEM4.js.map
