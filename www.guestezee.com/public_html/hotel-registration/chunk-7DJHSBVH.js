import {
  OutletCreationService
} from "./chunk-LMJCQYB4.js";
import {
  PermissionService
} from "./chunk-FLXFRSRE.js";
import {
  HotelEnrollmentTabviewService
} from "./chunk-VIKVXB47.js";
import {
  LoaderService
} from "./chunk-6NCVMJYT.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-O7D6NJJE.js";
import {
  AlertsService
} from "./chunk-NI37LURC.js";
import {
  DOMAIN_NAME,
  ENDPOINTS,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  CommonModule,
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
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-RCNFPG3S.js";
import "./chunk-QAWDIRWS.js";

// src/app/Outlet/outlet-list/outlet-list.component.ts
function OutletListComponent_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1, " Please set Hotel Code in Technical Info before adding any Outlet. ");
    \u0275\u0275elementEnd();
  }
}
function OutletListComponent_button_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 14);
    \u0275\u0275listener("click", function OutletListComponent_button_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.canAddOutlets ? ctx_r1.navigateToOutlet() : null);
    });
    \u0275\u0275text(1, " + Add Outlet ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", !ctx_r1.canAddOutlets);
  }
}
function OutletListComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 16)(2, "div", 17)(3, "span", 18);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 19);
    \u0275\u0275text(6, "Loading outlets...");
    \u0275\u0275elementEnd()()();
  }
}
function OutletListComponent_div_15_tr_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 25);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td")(10, "span", 28);
    \u0275\u0275listener("click", function OutletListComponent_div_15_tr_18_Template_span_click_10_listener() {
      const data_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.isRestaurantType(data_r4.outlet_type) && ctx_r1.viewProducts(data_r4.id));
    });
    \u0275\u0275element(11, "i", 29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td")(13, "i", 30);
    \u0275\u0275listener("click", function OutletListComponent_div_15_tr_18_Template_i_click_13_listener() {
      const data_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.canReadOutlets ? ctx_r1.viewOutlet(data_r4.id) : null);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "i", 31);
    \u0275\u0275listener("click", function OutletListComponent_div_15_tr_18_Template_i_click_14_listener() {
      const data_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.canEditOutlets ? ctx_r1.navigateById(data_r4.id) : null);
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const data_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", data_r4.id, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r4.location);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r4.phone);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("color", ctx_r1.isRestaurantType(data_r4.outlet_type) ? "#800020" : "#cccccc")("cursor", ctx_r1.isRestaurantType(data_r4.outlet_type) ? "pointer" : "not-allowed !important");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("opacity", ctx_r1.canReadOutlets ? 1 : 0.4)("cursor", ctx_r1.canReadOutlets ? "pointer" : "not-allowed");
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r1.canEditOutlets ? 1 : 0.4)("cursor", ctx_r1.canEditOutlets ? "pointer" : "not-allowed");
  }
}
function OutletListComponent_div_15_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 32);
    \u0275\u0275text(2, "No outlets found");
    \u0275\u0275elementEnd()();
  }
}
function OutletListComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 21)(2, "table", 22)(3, "thead", 23)(4, "tr", 24)(5, "th", 25);
    \u0275\u0275text(6, "Outlet Id");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Outlet Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Location");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Phone Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Menus");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275template(18, OutletListComponent_div_15_tr_18_Template, 15, 16, "tr", 26)(19, OutletListComponent_div_15_tr_19_Template, 3, 0, "tr", 27);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(18);
    \u0275\u0275property("ngForOf", ctx_r1.allOutletData);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.allOutletData.length === 0);
  }
}
function OutletListComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "button", 34);
    \u0275\u0275listener("click", function OutletListComponent_div_16_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.previousPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 35);
    \u0275\u0275twoWayListener("ngModelChange", function OutletListComponent_div_16_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.currentPage, $event) || (ctx_r1.currentPage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 34);
    \u0275\u0275listener("click", function OutletListComponent_div_16_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextPage());
    });
    \u0275\u0275text(5, " Next ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.currentPage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage === ctx_r1.totalPages);
  }
}
var OutletListComponent = class _OutletListComponent {
  outletCreationService;
  loaderService;
  alertService;
  router;
  localService;
  permissionService;
  hotelenrollmenttabviewService;
  outletdata = [];
  allOutletData = [];
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  member_id;
  currentPage = 1;
  pageSize = 10;
  // Show 10 roles per page
  totalOutlets = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  // Newly added for loader
  isLoading = false;
  customerdata = null;
  constructor(outletCreationService, loaderService, alertService, router, localService, permissionService, hotelenrollmenttabviewService) {
    this.outletCreationService = outletCreationService;
    this.loaderService = loaderService;
    this.alertService = alertService;
    this.router = router;
    this.localService = localService;
    this.permissionService = permissionService;
    this.hotelenrollmenttabviewService = hotelenrollmenttabviewService;
  }
  ngOnInit() {
    this.member_id = this.localService.get("MemberId");
    if (this.member_id) {
      this.outletGetAll();
      this.getCustomerById();
    }
  }
  // get canReadRestaurants(): boolean {
  get canReadOutlets() {
    const permission = this.permissionService.getModulePermission("OUTLETS");
    return permission?.has_read_permission ?? false;
  }
  // get canAddRestaurants(): boolean {
  get canAddOutlets() {
    const permission = this.permissionService.getModulePermission("OUTLETS");
    return permission?.has_add_permission ?? false;
  }
  // get canEditRestaurants(): boolean {
  get canEditOutlets() {
    const permission = this.permissionService.getModulePermission("OUTLETS");
    return permission?.has_edit_permission ?? false;
  }
  outletGetAll() {
    this.isLoading = true;
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": 16,
      "extras": {
        "find": {
          "member_id": this.member_id
        }
      }
    };
    this.outletCreationService.postApiCall(requestBody, ENDPOINTS.GET_ALL_OUTLETS).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp) {
        if (resp.success === 1 && resp.status_code === 200) {
          this.outletdata = resp.result.data || [];
          this.totalOutlets = this.outletdata.length;
          this.totalPages = Math.ceil(this.totalOutlets / this.pageSize);
          this.updatePaginatedOutlets();
        } else if (resp.success === 0) {
          if (resp.message) {
            this.alertService.error(resp.message, this.options);
          }
        } else if (resp.message && resp.status_code !== 200) {
          this.alertService.error(resp.message, this.options);
        } else {
          this.alertService.error("Something bad happened. Please try again!", this.options);
        }
      }
      this.isLoading = false;
    }, (err) => {
      this.loaderService.emitComplete();
      if (err.error.statusCode === 403) {
        this.alertService.error("Session Time Out! Please login Again", this.options);
        this.router.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alertService.error(err.error.message, this.options);
      } else {
        this.alertService.error("Something bad happened. Please try again!", this.options);
      }
      this.isLoading = false;
    });
  }
  updatePaginatedOutlets() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allOutletData = this.outletdata.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedOutlets();
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedOutlets();
    }
  }
  navigateToOutlet() {
    this.router.navigate(["/outlet-creation"]);
  }
  navigateById(id) {
    this.router.navigate(["/outlet-creation", id]);
  }
  viewOutlet(id) {
    this.router.navigate(["/outlet-creation", id], {
      // queryParams: { outlet_type: 'Restaurant' }, 
      state: { mode: "view" }
    });
  }
  viewProducts(outlet_id) {
    this.router.navigate(["/product-list", outlet_id]);
  }
  // Returns true if the outlet_type is a restaurant variant (or legacy empty type)
  isRestaurantType(outlet_type) {
    const type = (outlet_type || "").trim().toLowerCase();
    return ["restaurant", "restaruant", "restaurants", ""].includes(type);
  }
  getCustomerById() {
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.member_id
        }
      }
    };
    this.hotelenrollmenttabviewService.getLoginCustomerById(requestBody).subscribe((resp) => {
      if (resp && resp.success === 1) {
        this.customerdata = resp.result.data[0];
      }
    }, (err) => {
    });
  }
  static \u0275fac = function OutletListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OutletListComponent)(\u0275\u0275directiveInject(OutletCreationService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OutletListComponent, selectors: [["app-outlet-list"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 17, vars: 5, consts: [[1, "main"], [1, "centered-container"], [1, "container"], [1, "section"], [1, "add-btn-section", "d-flex", "justify-content-between", "align-items-center", "mb-3"], [1, "upsell-header-note", 2, "width", "fit-content"], [1, "fas", "fa-info-circle"], [2, "display", "flex", "flex-direction", "column", "gap", "4px"], ["style", "font-weight: 600;", 4, "ngIf"], ["class", "add-btn submit", "style", "font-size:14px; background: #800020; color: white; border-radius: 5px; border: 1px solid white; padding: 5px 20px;", 3, "disabled", "click", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], ["class", "pagination-container", 4, "ngIf"], [2, "font-weight", "600"], [1, "add-btn", "submit", 2, "font-size", "14px", "background", "#800020", "color", "white", "border-radius", "5px", "border", "1px solid white", "padding", "5px 20px", 3, "click", "disabled"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "table-responsive"], [2, "border", "1px solid #dee2e6", "border-radius", "12px", "overflow", "hidden"], [1, "table", "text-center", "align-middle", "mb-0"], [1, "table-light"], [1, "text-nowrap"], [1, "text-start"], [4, "ngFor", "ngForOf"], [4, "ngIf"], [2, "display", "inline-flex", "align-items", "center", "gap", "6px", "font-size", "14px", "font-weight", "500", 3, "click"], [1, "fa-regular", "fa-rectangle-list", 2, "font-size", "14px", "cursor", "inherit !important"], ["title", "View", 1, "fa", "fa-eye", "me-3", "view-icon", 3, "click"], ["title", "Edit", 1, "fas", "fa-edit", "edit-icon", 3, "click"], ["colspan", "6", 1, "text-center"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"]], template: function OutletListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5);
      \u0275\u0275element(6, "i", 6);
      \u0275\u0275elementStart(7, "div", 7)(8, "span");
      \u0275\u0275text(9, " \u2022 Menus can be added only for Restaurants. ");
      \u0275\u0275template(10, OutletListComponent_span_10_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "span");
      \u0275\u0275text(12, " \u2022 Features (Upselling) must be created before creating an outlet. ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(13, OutletListComponent_button_13_Template, 2, 1, "button", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275template(14, OutletListComponent_div_14_Template, 7, 0, "div", 10)(15, OutletListComponent_div_15_Template, 20, 2, "div", 11)(16, OutletListComponent_div_16_Template, 6, 3, "div", 12);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", ctx.customerdata && !ctx.customerdata.Hotel_Code);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ['\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.guest-info[_ngcontent-%COMP%] {\n  font-weight: 500;\n  font-size: 15px;\n}\n.guest-info-details[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #5E6366;\n  font-weight: 500;\n}\n.guest-info-details[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #181818;\n}\n.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #EBEBEE !important;\n  color: #800020 !important;\n  border-bottom: none !important;\n  font-size: 15px;\n  padding: 1%;\n}\n.table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white !important;\n  font-weight: 500;\n  font-size: 14px;\n  padding: 1%;\n  border: none !important;\n}\n.table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #800020;\n  cursor: pointer;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  float: right;\n  margin-top: 2%;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n.add-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.view-icon[_ngcontent-%COMP%], \n.edit-icon[_ngcontent-%COMP%] {\n  cursor: pointer;\n  transition: opacity 0.2s;\n}\n.view-icon[style*="pointer-events: none"][_ngcontent-%COMP%], \n.edit-icon[style*="pointer-events: none"][_ngcontent-%COMP%] {\n  cursor: not-allowed;\n}\n.upsell-header-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 18px;\n  background-color: #fff8e1;\n  border-radius: 12px;\n  border-left: 5px solid #f9a825;\n  border-top: 1px solid #fff3e0;\n  border-right: 1px solid #fff3e0;\n  border-bottom: 1px solid #fff3e0;\n  box-shadow: 0 2px 4px rgba(249, 168, 37, 0.05);\n}\n.upsell-header-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #f9a825;\n  font-size: 16px;\n  flex-shrink: 0;\n}\n.upsell-header-note[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: #5d4037;\n  font-weight: 500;\n  line-height: 1.5;\n}\n/*# sourceMappingURL=outlet-list.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OutletListComponent, { className: "OutletListComponent", filePath: "src\\app\\Outlet\\outlet-list\\outlet-list.component.ts", lineNumber: 23 });
})();

// src/app/Outlet/outlet-list/outlet-list-routing.module.ts
var routes = [
  { path: "outlet-list", component: OutletListComponent }
  // { path: 'payment-details/:id', component: PaymentDetailsComponent }, // Default route for this module
];
var OutletListRoutingModule = class _OutletListRoutingModule {
  static \u0275fac = function OutletListRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OutletListRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _OutletListRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/Outlet/outlet-list/outlet-list.module.ts
var OutletListModule = class _OutletListModule {
  static \u0275fac = function OutletListModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OutletListModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _OutletListModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    OutletListRoutingModule
  ] });
};
export {
  OutletListModule
};
//# sourceMappingURL=chunk-7DJHSBVH.js.map
