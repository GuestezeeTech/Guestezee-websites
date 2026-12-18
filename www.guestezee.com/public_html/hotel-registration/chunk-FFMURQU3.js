import {
  AlertsComponent
} from "./chunk-2HTMAS4Y.js";
import {
  AlertsService
} from "./chunk-NI37LURC.js";
import {
  TaskManagementService
} from "./chunk-FHF2VVDQ.js";
import {
  DOMAIN_NAME,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  CommonModule,
  DatePipe,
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
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵreference,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-RCNFPG3S.js";
import "./chunk-QAWDIRWS.js";

// src/app/guest-reviews/guest-reviews.component.ts
function GuestReviewsComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 12)(2, "span", 13);
    \u0275\u0275text(3, "Loading...");
    \u0275\u0275elementEnd()()();
  }
}
function GuestReviewsComponent_table_11_tr_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 17);
    \u0275\u0275text(2, " No reviews available ");
    \u0275\u0275elementEnd()();
  }
}
function GuestReviewsComponent_table_11_tr_17_ng_container_6_ng_container_1_i_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 22);
  }
}
function GuestReviewsComponent_table_11_tr_17_ng_container_6_ng_container_1_i_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 23);
  }
}
function GuestReviewsComponent_table_11_tr_17_ng_container_6_ng_container_1_i_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 24);
  }
}
function GuestReviewsComponent_table_11_tr_17_ng_container_6_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, GuestReviewsComponent_table_11_tr_17_ng_container_6_ng_container_1_i_1_Template, 1, 0, "i", 19)(2, GuestReviewsComponent_table_11_tr_17_ng_container_6_ng_container_1_i_2_Template, 1, 0, "i", 20)(3, GuestReviewsComponent_table_11_tr_17_ng_container_6_ng_container_1_i_3_Template, 1, 0, "i", 21);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const star_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", star_r1 === "full");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", star_r1 === "half");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", star_r1 === "empty");
  }
}
function GuestReviewsComponent_table_11_tr_17_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, GuestReviewsComponent_table_11_tr_17_ng_container_6_ng_container_1_Template, 4, 3, "ng-container", 16);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const reviewItem_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.getStarArray(reviewItem_r2.rating));
  }
}
function GuestReviewsComponent_table_11_tr_17_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, "-");
  }
}
function GuestReviewsComponent_table_11_tr_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275template(6, GuestReviewsComponent_table_11_tr_17_ng_container_6_Template, 2, 1, "ng-container", 18)(7, GuestReviewsComponent_table_11_tr_17_ng_template_7_Template, 1, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const reviewItem_r2 = ctx.$implicit;
    const noRating_r4 = \u0275\u0275reference(8);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(reviewItem_r2.reserve_no || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(reviewItem_r2.room_no || "-");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", reviewItem_r2.rating != null)("ngIfElse", noRating_r4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(reviewItem_r2.service_name || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(reviewItem_r2.feedback_text || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(reviewItem_r2.created_on ? \u0275\u0275pipeBind2(15, 7, reviewItem_r2.created_on, "dd MMM yyyy, hh:mm a") : "-");
  }
}
function GuestReviewsComponent_table_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 14)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Res.No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Room no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Rating");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Service Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Feedback");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "tbody");
    \u0275\u0275template(16, GuestReviewsComponent_table_11_tr_16_Template, 3, 0, "tr", 15)(17, GuestReviewsComponent_table_11_tr_17_Template, 16, 10, "tr", 16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(16);
    \u0275\u0275property("ngIf", ctx_r2.guestReviews.length == 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.guestReviews);
  }
}
var GuestReviewsComponent = class _GuestReviewsComponent {
  localStorageService;
  taskManagementService;
  router;
  alerts;
  guestReviews = [];
  loading = true;
  memberId;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  constructor(localStorageService, taskManagementService, router, alerts) {
    this.localStorageService = localStorageService;
    this.taskManagementService = taskManagementService;
    this.router = router;
    this.alerts = alerts;
  }
  ngOnInit() {
    this.memberId = this.localStorageService.get("MemberId");
    this.getAllGuestReviews();
  }
  goBack() {
    this.router.navigate(["/dashboard"]);
  }
  getStarArray(rating) {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) {
        stars.push("full");
      } else if (rating >= i - 0.5) {
        stars.push("half");
      } else {
        stars.push("empty");
      }
    }
    return stars;
  }
  getAllGuestReviews() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: this.memberId
        },
        pagination: false,
        sorting: true,
        sortingDetails: { id: -1 }
      }
    };
    this.taskManagementService.getAllRatings(requestBody).subscribe({
      next: (response) => {
        this.guestReviews = response?.success ? response.result?.data || [] : [];
        this.loading = false;
      },
      error: (err) => {
        this.guestReviews = [];
        this.loading = false;
        if (err.error?.statusCode === 403) {
          this.alerts.error("Session Time Out! Please login Again", this.options);
          this.router.navigate(["/login"], { skipLocationChange: false });
        } else if (err.error?.message) {
          this.alerts.error(err.error.message, this.options);
        } else {
          this.alerts.error("Something bad happened. Please try again!", this.options);
        }
      }
    });
  }
  static \u0275fac = function GuestReviewsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GuestReviewsComponent)(\u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AlertsService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GuestReviewsComponent, selectors: [["app-guest-reviews"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 12, vars: 2, consts: [["noRating", ""], [1, "main"], [1, "centered-container"], [1, "container"], [1, "d-flex", "align-items-center", "justify-content-between", "mb-3"], [1, "d-flex", "align-items-center", "gap-2"], [1, "btn", "btn-light", "rounded-circle", "px-2", "py-1", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "mb-0", "fw-bold"], ["class", "d-flex justify-content-center align-items-center", "style", "height: 50vh;", 4, "ngIf"], ["class", "table guest-reviews", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "height", "50vh"], ["role", "status", 1, "spinner-border", 2, "width", "3rem", "height", "3rem", "color", "#800020"], [1, "visually-hidden"], [1, "table", "guest-reviews"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["colspan", "5", 2, "text-align", "center", "color", "#888"], [4, "ngIf", "ngIfElse"], ["class", "bi bi-star-fill", "style", "color: #FFC300; font-size: 14px;", 4, "ngIf"], ["class", "bi bi-star-half", "style", "color: #FFC300; font-size: 14px;", 4, "ngIf"], ["class", "bi bi-star", "style", "color: #E0E0E0; font-size: 14px;", 4, "ngIf"], [1, "bi", "bi-star-fill", 2, "color", "#FFC300", "font-size", "14px"], [1, "bi", "bi-star-half", 2, "color", "#FFC300", "font-size", "14px"], [1, "bi", "bi-star", 2, "color", "#E0E0E0", "font-size", "14px"]], template: function GuestReviewsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "button", 6);
      \u0275\u0275listener("click", function GuestReviewsComponent_Template_button_click_6_listener() {
        return ctx.goBack();
      });
      \u0275\u0275element(7, "i", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "h5", 8);
      \u0275\u0275text(9, "Guest Reviews");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(10, GuestReviewsComponent_div_10_Template, 4, 0, "div", 9)(11, GuestReviewsComponent_table_11_Template, 18, 2, "table", 10);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.loading);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, DatePipe, AlertsComponent], styles: ["\n\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.guest-reviews[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6;\n  border-right: 1px solid #dee2e6;\n  border-collapse: collapse;\n  width: 100%;\n  margin-top: 1.5%;\n}\n.guest-reviews[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 13px;\n  font-weight: 500;\n  color: #181818;\n  padding: 1.2% 1% !important;\n}\n.guest-reviews[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: #800020;\n  font-size: 14px;\n  border-bottom: none !important;\n  padding: 1.2% 1% !important;\n}\n/*# sourceMappingURL=guest-reviews.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GuestReviewsComponent, { className: "GuestReviewsComponent", filePath: "src\\app\\guest-reviews\\guest-reviews.component.ts", lineNumber: 17 });
})();

// src/app/guest-reviews/guest-reviews-routing.module.ts
var routes = [
  { path: "guest-reviews", component: GuestReviewsComponent }
];
var GuestReviewsRoutingModule = class _GuestReviewsRoutingModule {
  static \u0275fac = function GuestReviewsRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GuestReviewsRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _GuestReviewsRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/guest-reviews/guest-reviews.module.ts
var GuestReviewsModule = class _GuestReviewsModule {
  static \u0275fac = function GuestReviewsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GuestReviewsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _GuestReviewsModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    GuestReviewsRoutingModule
  ] });
};
export {
  GuestReviewsModule
};
//# sourceMappingURL=chunk-FFMURQU3.js.map
