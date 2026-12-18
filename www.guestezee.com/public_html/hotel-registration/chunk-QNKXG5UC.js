import {
  ServiceTabListService
} from "./chunk-43S2CTOA.js";
import {
  ServiceSettingsService
} from "./chunk-BBBZIEFH.js";
import {
  DepartmentListService
} from "./chunk-V4XB4OBJ.js";
import {
  PermissionService
} from "./chunk-FLXFRSRE.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-O7D6NJJE.js";
import {
  AlertsComponent
} from "./chunk-2HTMAS4Y.js";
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
  CommonModule,
  DatePipe,
  ElementRef,
  NgClass,
  NgForOf,
  NgIf,
  Router,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-RCNFPG3S.js";

// src/app/service-settings/service-settings.component.ts
var _c0 = ["deleteModal"];
var _c1 = ["filterBox"];
var _c2 = ["rightButtons"];
var _c3 = (a0) => ({ "active": a0 });
var _c4 = (a0) => ({ "button-disabled": a0 });
var _c5 = (a0) => ({ "show active": a0 });
function ServiceSettingsComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275element(1, "div", 25);
    \u0275\u0275elementEnd();
  }
}
function ServiceSettingsComponent_ul_10_li_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 29);
    \u0275\u0275listener("click", function ServiceSettingsComponent_ul_10_li_1_Template_li_click_0_listener() {
      const dept_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.selectDepartment(dept_r3));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const dept_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", dept_r3 === ctx_r3.selectedDepartment);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dept_r3, " ");
  }
}
function ServiceSettingsComponent_ul_10_li_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 30);
    \u0275\u0275text(1, " No department found ");
    \u0275\u0275elementEnd();
  }
}
function ServiceSettingsComponent_ul_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 26);
    \u0275\u0275template(1, ServiceSettingsComponent_ul_10_li_1_Template, 2, 3, "li", 27)(2, ServiceSettingsComponent_ul_10_li_2_Template, 2, 0, "li", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r3.filteredDepartments);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.filteredDepartments.length === 0);
  }
}
function ServiceSettingsComponent_div_31_div_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275element(1, "i", 41);
    \u0275\u0275text(2, " Please create a ");
    \u0275\u0275elementStart(3, "b");
    \u0275\u0275text(4, "Service Tab");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " first before adding services. ");
    \u0275\u0275elementEnd();
  }
}
function ServiceSettingsComponent_div_31_div_1_tr_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 42);
    \u0275\u0275text(2, "No Services Available");
    \u0275\u0275elementEnd()();
  }
}
function ServiceSettingsComponent_div_31_div_1_tr_21_input_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 48);
    \u0275\u0275listener("click", function ServiceSettingsComponent_div_31_div_1_tr_21_input_2_Template_input_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const data_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.getIdToDeleteService(data_r7.id));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275property("disabled", !ctx_r3.canDeleteSystemSettings);
  }
}
function ServiceSettingsComponent_div_31_div_1_tr_21_i_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "i", 49);
    \u0275\u0275listener("click", function ServiceSettingsComponent_div_31_div_1_tr_21_i_17_Template_i_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const data_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.canEditSystemSettings ? ctx_r3.editService(data_r7.id) : null);
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275styleProp("opacity", ctx_r3.canEditSystemSettings ? "1" : "0.5")("cursor", ctx_r3.canEditSystemSettings ? "pointer" : "not-allowed");
  }
}
function ServiceSettingsComponent_div_31_div_1_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275template(2, ServiceSettingsComponent_div_31_div_1_tr_21_input_2_Template, 1, 1, "input", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 44);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td")(13, "button", 45);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td")(16, "i", 46);
    \u0275\u0275listener("click", function ServiceSettingsComponent_div_31_div_1_tr_21_Template_i_click_16_listener() {
      const data_r7 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.canReadSystemSettings ? ctx_r3.viewService(data_r7.id) : null);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, ServiceSettingsComponent_div_31_div_1_tr_21_i_17_Template, 1, 4, "i", 47);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const data_r7 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !data_r7.isHelpService && ctx_r3.canDeleteSystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 12, data_r7.created_on, "short"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(data_r7.department);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r7.belongs_to);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", data_r7.is_active ? "bt_active" : "bt_inactive");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", data_r7.is_active == true ? "Active" : "Inactive", " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("opacity", ctx_r3.canReadSystemSettings ? "1" : "0.5")("cursor", ctx_r3.canReadSystemSettings ? "pointer" : "not-allowed");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !data_r7.isHelpService);
  }
}
function ServiceSettingsComponent_div_31_div_1_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 50)(1, "button", 51);
    \u0275\u0275listener("click", function ServiceSettingsComponent_div_31_div_1_div_22_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.prevPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 52);
    \u0275\u0275twoWayListener("ngModelChange", function ServiceSettingsComponent_div_31_div_1_div_22_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r3.currentPage, $event) || (ctx_r3.currentPage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 51);
    \u0275\u0275listener("click", function ServiceSettingsComponent_div_31_div_1_div_22_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.nextPage());
    });
    \u0275\u0275text(5, " Next ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.currentPage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.currentPage === ctx_r3.totalPages || ctx_r3.totalPages === 0);
  }
}
function ServiceSettingsComponent_div_31_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275template(1, ServiceSettingsComponent_div_31_div_1_div_1_Template, 6, 0, "div", 34);
    \u0275\u0275elementStart(2, "table", 35)(3, "thead")(4, "tr")(5, "th");
    \u0275\u0275element(6, "i", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Service Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Created On");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Department");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Belongs To");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "Action");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "tbody");
    \u0275\u0275template(20, ServiceSettingsComponent_div_31_div_1_tr_20_Template, 3, 0, "tr", 37)(21, ServiceSettingsComponent_div_31_div_1_tr_21_Template, 18, 15, "tr", 38);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(22, ServiceSettingsComponent_div_31_div_1_div_22_Template, 6, 3, "div", 39);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(5, _c5, ctx_r3.activeTab === "Services"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r3.serviceTabs || ctx_r3.serviceTabs.length === 0);
    \u0275\u0275advance(19);
    \u0275\u0275property("ngIf", ctx_r3.serviceList.length == 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r3.paginatedServiceList);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.serviceList.length > 0);
  }
}
function ServiceSettingsComponent_div_31_div_2_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 53);
    \u0275\u0275text(2, "No Services Available");
    \u0275\u0275elementEnd()();
  }
}
function ServiceSettingsComponent_div_31_div_2_tr_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 44);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td")(8, "button", 45);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td")(11, "i", 54);
    \u0275\u0275listener("click", function ServiceSettingsComponent_div_31_div_2_tr_16_Template_i_click_11_listener() {
      const data_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.canReadSystemSettings ? ctx_r3.viewService(data_r11.id) : null);
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const data_r11 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r11.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r11.department);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r11.belongs_to);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", data_r11.is_active ? "bt_active" : "bt_inactive");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(data_r11.is_active == true ? "Active" : "Inactive");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("opacity", ctx_r3.canReadSystemSettings ? "1" : "0.5")("cursor", ctx_r3.canReadSystemSettings ? "pointer" : "not-allowed");
  }
}
function ServiceSettingsComponent_div_31_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "table", 35)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Service Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Department");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Belongs To");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Action");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, ServiceSettingsComponent_div_31_div_2_tr_15_Template, 3, 0, "tr", 37)(16, ServiceSettingsComponent_div_31_div_2_tr_16_Template, 12, 9, "tr", 38);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(3, _c5, ctx_r3.activeTab === "Checkout"));
    \u0275\u0275advance(15);
    \u0275\u0275property("ngIf", ctx_r3.serviceList.length == 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r3.serviceList);
  }
}
function ServiceSettingsComponent_div_31_div_3_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 42);
    \u0275\u0275text(2, "No Services Available");
    \u0275\u0275elementEnd()();
  }
}
function ServiceSettingsComponent_div_31_div_3_tr_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 44);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td")(8, "button", 45);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td")(11, "i", 54);
    \u0275\u0275listener("click", function ServiceSettingsComponent_div_31_div_3_tr_16_Template_i_click_11_listener() {
      const data_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.canReadSystemSettings ? ctx_r3.viewService(data_r13.id) : null);
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const data_r13 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r13.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r13.department);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r13.belongs_to);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", data_r13.is_active ? "bt_active" : "bt_inactive");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(data_r13.is_active == true ? "Active" : "Inactive");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("opacity", ctx_r3.canReadSystemSettings ? "1" : "0.5")("cursor", ctx_r3.canReadSystemSettings ? "pointer" : "not-allowed");
  }
}
function ServiceSettingsComponent_div_31_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "table", 35)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Service Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Department");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Belongs To");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Action");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, ServiceSettingsComponent_div_31_div_3_tr_15_Template, 3, 0, "tr", 37)(16, ServiceSettingsComponent_div_31_div_3_tr_16_Template, 12, 9, "tr", 38);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(3, _c5, ctx_r3.activeTab === "Menu Ordering"));
    \u0275\u0275advance(15);
    \u0275\u0275property("ngIf", ctx_r3.serviceList.length == 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r3.serviceList);
  }
}
function ServiceSettingsComponent_div_31_div_4_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 42);
    \u0275\u0275text(2, "No Services Available");
    \u0275\u0275elementEnd()();
  }
}
function ServiceSettingsComponent_div_31_div_4_tr_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 44);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td")(8, "button", 45);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td")(11, "i", 54);
    \u0275\u0275listener("click", function ServiceSettingsComponent_div_31_div_4_tr_16_Template_i_click_11_listener() {
      const data_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.canReadSystemSettings ? ctx_r3.viewService(data_r15.id) : null);
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const data_r15 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r15.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r15.department);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r15.belongs_to);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", data_r15.is_active ? "bt_active" : "bt_inactive");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(data_r15.is_active == true ? "Active" : "Inactive");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("opacity", ctx_r3.canReadSystemSettings ? "1" : "0.5")("cursor", ctx_r3.canReadSystemSettings ? "pointer" : "not-allowed");
  }
}
function ServiceSettingsComponent_div_31_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "table", 35)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Service Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Department");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Belongs To");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Action");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, ServiceSettingsComponent_div_31_div_4_tr_15_Template, 3, 0, "tr", 37)(16, ServiceSettingsComponent_div_31_div_4_tr_16_Template, 12, 9, "tr", 38);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(3, _c5, ctx_r3.activeTab === "Default"));
    \u0275\u0275advance(15);
    \u0275\u0275property("ngIf", ctx_r3.serviceList.length == 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r3.serviceList);
  }
}
function ServiceSettingsComponent_div_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275template(1, ServiceSettingsComponent_div_31_div_1_Template, 23, 7, "div", 32)(2, ServiceSettingsComponent_div_31_div_2_Template, 17, 5, "div", 32)(3, ServiceSettingsComponent_div_31_div_3_Template, 17, 5, "div", 32)(4, ServiceSettingsComponent_div_31_div_4_Template, 17, 5, "div", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.activeTab === "Services");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.activeTab === "Checkout");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.activeTab === "Menu Ordering");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.activeTab === "Default");
  }
}
function ServiceSettingsComponent_div_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 55)(1, "div", 56)(2, "h4");
    \u0275\u0275text(3, "Confirm Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Are you sure you want to delete this item?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 57)(7, "button", 58);
    \u0275\u0275listener("click", function ServiceSettingsComponent_div_32_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeDeleteModal());
    });
    \u0275\u0275text(8, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 59);
    \u0275\u0275listener("click", function ServiceSettingsComponent_div_32_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.confirmDelete());
    });
    \u0275\u0275text(10, "Delete");
    \u0275\u0275elementEnd()()()();
  }
}
var ServiceSettingsComponent = class _ServiceSettingsComponent {
  router;
  servicesetting;
  authTokenService;
  alertService;
  localService;
  departmentService;
  eRef;
  serviceTabListService;
  permissionService;
  deleteModal;
  filterBox;
  idlistToDelete = [];
  service_type = "Services";
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  // Loader flag - used to show loader until data is loaded
  isLoading = false;
  alertOptions = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  isModalHidden = true;
  isDefault = false;
  isServiceTab = true;
  member_id;
  departments = [];
  rightButtons;
  filterWidth = 0;
  showDropdown = false;
  filteredDepartments = [];
  selectedDepartment = "";
  allServicesList = [];
  // store full list
  serviceList = [];
  // visible list
  activeTab = "Services";
  // Pagination (general tab / services list)
  pageSize = 10;
  currentPage = 1;
  showDeleteModal = false;
  serviceTabs = [];
  ngOnInit() {
    this.member_id = this.localService.get("MemberId");
    if (this.member_id) {
      this.getAllService(this.member_id);
      this.getDepartmentsById(this.member_id);
      this.getServiceTabsById(this.member_id);
    }
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.filterWidth = this.rightButtons.nativeElement.offsetWidth;
    }, 100);
  }
  constructor(router, servicesetting, authTokenService, alertService, localService, departmentService, eRef, serviceTabListService, permissionService) {
    this.router = router;
    this.servicesetting = servicesetting;
    this.authTokenService = authTokenService;
    this.alertService = alertService;
    this.localService = localService;
    this.departmentService = departmentService;
    this.eRef = eRef;
    this.serviceTabListService = serviceTabListService;
    this.permissionService = permissionService;
  }
  // -------------
  // Permission helpers for template bindings
  // -------------
  get canReadSystemSettings() {
    const permission = this.permissionService.getModulePermission("SYSTEM SETTINGS");
    return permission?.has_read_permission ?? false;
  }
  get canAddSystemSettings() {
    const permission = this.permissionService.getModulePermission("SYSTEM SETTINGS");
    return permission?.has_add_permission ?? false;
  }
  get canEditSystemSettings() {
    const permission = this.permissionService.getModulePermission("SYSTEM SETTINGS");
    return permission?.has_edit_permission ?? false;
  }
  get canDeleteSystemSettings() {
    const permission = this.permissionService.getModulePermission("SYSTEM SETTINGS");
    return permission?.has_delete_permission ?? false;
  }
  // -------------
  // Pagination helpers
  // -------------
  get totalItems() {
    return this.serviceList.length;
  }
  get totalPages() {
    return this.totalItems ? Math.ceil(this.totalItems / this.pageSize) : 1;
  }
  get endItemIndex() {
    const end = this.currentPage * this.pageSize;
    return end > this.totalItems ? this.totalItems : end;
  }
  get paginatedServiceList() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.serviceList.slice(start, end);
  }
  setPage(page) {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
  }
  prevPage() {
    this.setPage(this.currentPage - 1);
  }
  nextPage() {
    this.setPage(this.currentPage + 1);
  }
  // getAllService(memberId: any) {
  //   console.log("Service Type Selected:", this.service_type);
  //   // Convert service_type to lowercase array
  //   const lowerTypes = (
  //     Array.isArray(this.service_type) ? this.service_type : [this.service_type]
  //   ).map(t => t.toLowerCase());
  //   // Detect whether the selected type is Checkout or Late Checkout
  //   const isCheckoutType =
  //     lowerTypes.includes('checkout') || lowerTypes.includes('late checkout');
  //   // Prepare request body conditionally
  //   let requestBody: any = {
  //     domain_name:DOMAIN_NAME,
  //     user_id: this.authTokenService.getUserId(),
  //     extras: { find: {} }
  //   };
  //   // CASE 1: Checkout / Late Checkout → remove member_id from find
  //   if (!isCheckoutType) {
  //     requestBody.extras.find.member_id = memberId;
  //   }
  //   console.log("Final Request Body:", requestBody);
  //   this.servicesetting.getAllService(requestBody).subscribe(
  //     (resp: any) => {
  //       if (resp) {
  //         this.allServicesList = resp.result.data;
  //         console.log("All services:", this.allServicesList);
  //         this.applyMainFilter();
  //         // CASE 1: Checkout filtering
  //         // if (isCheckoutType) {
  //         //   this.serviceList = allServices.filter((item: any) =>
  //         //     item.customer_id === undefined &&
  //         //     item.department === 'FO' &&
  //         //     (
  //         //       item.belongs_to?.toLowerCase() === 'checkout' ||
  //         //       item.belongs_to?.toLowerCase() === 'late checkout'
  //         //     )
  //         //   );
  //         // }
  //         // CASE 2: Normal department filtering
  //         // else {
  //         //   // this.serviceList = allServices.filter((item: any) => {
  //         //   //   const deptMatch = lowerTypes.includes(item.department?.toLowerCase());
  //         //   //   const name = item.name?.toLowerCase() || '';
  //         //   //   // Exclude checkout types
  //         //   //   const isCheckoutName =
  //         //   //     name === 'checkout' || name === 'late checkout';
  //         //   //   return deptMatch && !isCheckoutName;
  //         //   // });
  //         //   if (this.service_type === 'Menu Ordering') {
  //         //     this.serviceList = allServices.filter((item: any) => {
  //         //       const deptMatch = lowerTypes.includes(item.department?.toLowerCase());
  //         //       const name = item.name?.toLowerCase() || '';
  //         //       // Exclude checkout types
  //         //       const isCheckoutName =
  //         //         name === 'checkout' || name === 'late checkout';
  //         //       return deptMatch && !isCheckoutName;
  //         //     });
  //         //   }
  //         //   else {
  //         //     this.serviceList = allServices.filter((item: any) => {
  //         //       const dept = item.department?.toLowerCase() || '';
  //         //       const name = item.name?.toLowerCase() || '';
  //         //       // Exclude Menu Ordering department
  //         //       const isFnb = dept === 'Menu Ordering';
  //         //       // Exclude checkout types (name-based)
  //         //       const isCheckout = name === 'checkout' || name === 'late checkout';
  //         //       return !isFnb && !isCheckout;
  //         //     });
  //         //   }
  //         // }
  //         // console.log("Filtered services:", this.serviceList);
  //       }
  //     },
  //     (err) => {
  //       if (err.error.statusCode === 403) {
  //         this.alertService.error('Session Time Out! Please login Again', this.options);
  //         this.router.navigate(['/login'], { skipLocationChange: false });
  //       } else if (err.error.message) {
  //         this.alertService.error(err.error.message, this.options);
  //       } else {
  //         this.alertService.error('Something bad happened. Please try again!', this.options);
  //       }
  //     }
  //   );
  // }
  getDepartmentsById(memberId) {
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: memberId
        }
      }
    };
    this.departmentService.getAllDepartments(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        const allDepartments = resp.result.data;
        this.departments = ["Default", ...allDepartments.map((dept) => dept.name)];
        this.filteredDepartments = this.departments;
      } else {
        console.error("Failed to fetch department details:", resp.message);
        this.departments = [];
      }
    }, (error) => {
      console.error("Error fetching department details:", error);
    });
  }
  getServiceTabsById(memberId) {
    this.isLoading = true;
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: { member_id: memberId }
      }
    };
    this.serviceTabListService.getAllServiceTabs(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.serviceTabs = resp.result.data;
        this.isLoading = false;
      } else {
        this.serviceTabs = [];
        this.alertService.error(resp.message, this.alertOptions);
        this.isLoading = false;
      }
    }, (error) => {
      this.serviceTabs = [];
      this.alertService.error(error.message, this.alertOptions);
      console.error("Error fetching service tab details:", error);
      this.isLoading = false;
    });
  }
  // assignService(data: any) {
  //   this.service_type = data;
  //   // SWITCH TAB BASED ON DEPARTMENT
  //   if (this.service_type === 'Services') {
  //     this.activeTab = 'Services';
  //   }
  //   else if (this.service_type === 'Menu Ordering') {
  //     this.activeTab = 'Menu Ordering';
  //   }
  //   else {
  //     this.activeTab = 'Checkout';
  //   }
  //   // Detect if checkout tab was clicked
  //   if (Array.isArray(data)) {
  //     // Checkout tab sends: ['Checkout', 'Late checkout'] - for disabling create & delete
  //     this.isDefault = true;
  //   } else {
  //     this.isDefault = false;
  //   }
  //   this.getAllService(this.member_id);
  // }
  editService(id) {
    this.router.navigate(["/edit-service", id], { state: { mode: "edit" } });
  }
  viewService(id) {
    this.router.navigate(["/view-service", id], { state: { mode: "view" } });
  }
  navigateTNewService() {
    this.router.navigate([`/add-new-service`], { skipLocationChange: false });
  }
  // Functions to handle deletion
  openModal() {
    this.deleteModal.nativeElement.style.display = "block";
  }
  closeModal() {
    var modal = document.getElementById("deleteModal");
    if (modal) {
      modal.style.display = "none";
    }
    const backdrop = document.querySelector(".modal-backdrop");
    if (backdrop) {
      backdrop.remove();
    }
  }
  getIdToDeleteService(id) {
    const index = this.idlistToDelete.indexOf(id);
    if (index === -1) {
      this.idlistToDelete.push(id);
    } else {
      this.idlistToDelete.splice(index, 1);
    }
  }
  confirmDelete() {
    if (!this.idlistToDelete || this.idlistToDelete.length === 0) {
      this.alertService.error("Please select at least one service to delete!", this.alertOptions);
      this.closeDeleteModal();
      return;
    }
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "payload": {
        "delete_data": {},
        "variants": []
      },
      "extras": {
        "find": {
          "id": this.idlistToDelete
        }
      }
    };
    this.servicesetting.deleteService(requestBody).subscribe((resp) => {
      if (resp.status_code === 200 && resp.success === 1) {
        this.alertService.success("Service deleted successfully", this.alertOptions);
        this.getAllService(this.member_id);
        this.closeDeleteModal();
      } else {
        this.alertService.error(resp.message || "Failed to delete service", this.alertOptions);
      }
    }, (err) => {
      if (err.error.statusCode === 403) {
        this.alertService.error("Session Time Out! Please login Again", this.options);
        this.router.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alertService.error(err.error.message, this.alertOptions);
      } else {
        this.alertService.error("Something bad happened. Please try again!", this.alertOptions);
      }
    });
    this.closeDeleteModal();
  }
  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
    if (this.showDropdown) {
      this.filteredDepartments = [...this.departments];
    }
  }
  assignService(data) {
    this.service_type = data;
    if (data === "Menu Ordering") {
      this.activeTab = "Menu Ordering";
      this.isDefault = true;
      this.isServiceTab = false;
    } else if (Array.isArray(data)) {
      this.activeTab = "Checkout";
      this.isDefault = true;
      this.isServiceTab = false;
    } else if (data === "Default") {
      this.activeTab = "Default";
      this.isDefault = true;
      this.isServiceTab = false;
    } else {
      this.activeTab = "Services";
      this.isServiceTab = true;
      this.isDefault = false;
    }
    this.selectedDepartment = "";
    this.filteredDepartments = [...this.departments];
    this.getAllService(this.member_id);
  }
  getAllService(memberId) {
    this.isLoading = true;
    const lowerTypes = (Array.isArray(this.service_type) ? this.service_type : [this.service_type]).map((t) => t.toLowerCase());
    const isCheckoutType = lowerTypes.includes("checkout") || lowerTypes.includes("late checkout") || lowerTypes.includes("menu ordering") || lowerTypes.includes("default");
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: {} }
    };
    this.servicesetting.getAllService(requestBody).subscribe((resp) => {
      if (resp) {
        if (isCheckoutType) {
          this.allServicesList = resp.result.data;
          this.applyMainFilter();
        } else {
          const allData = resp.result.data;
          const memberServices = allData.filter((item) => item.member_id === memberId);
          this.allServicesList = memberServices;
          this.applyMainFilter();
        }
        this.isLoading = false;
      }
    }, (err) => {
      this.isLoading = false;
      if (err.error.statusCode === 403) {
        this.alertService.error("Session Time Out! Please login Again", this.options);
        this.router.navigate(["/login"]);
      } else {
        this.alertService.error(err.error.message || "Something bad happened!", this.options);
      }
    });
  }
  onFilter(event) {
    const value = event.target.value.trim().toLowerCase();
    this.filteredDepartments = this.departments.filter((d) => d.toLowerCase().includes(value));
    this.showDropdown = true;
    if (!value) {
      this.selectedDepartment = "";
      this.getAllService(this.member_id);
    }
  }
  selectDepartment(dept) {
    this.selectedDepartment = dept;
    this.showDropdown = false;
    const d = dept.toLowerCase();
    if (d === "menu ordering") {
      this.activeTab = "Menu Ordering";
      this.service_type = "Menu Ordering";
      this.isDefault = true;
      this.isServiceTab = false;
    } else if (d === "checkout" || d === "late checkout") {
      this.activeTab = "Checkout";
      this.service_type = ["Checkout", "Late checkout"];
      this.isDefault = true;
      this.isServiceTab = false;
    } else if (d === "default") {
      this.activeTab = "Default";
      this.service_type = "Default";
      this.isDefault = true;
      this.isServiceTab = false;
    } else {
      this.activeTab = "Services";
      this.service_type = "Services";
      this.isDefault = false;
      this.isServiceTab = true;
    }
    this.getAllService(this.member_id);
  }
  applyMainFilter() {
    const lowerTypes = (Array.isArray(this.service_type) ? this.service_type : [this.service_type]).map((t) => t.toLowerCase());
    const specialTypes = ["checkout", "late checkout", "menu ordering", "default"];
    const isSpecialTab = lowerTypes.some((t) => specialTypes.includes(t));
    if (isSpecialTab) {
      this.filteredDepartments = [...this.departments];
      this.serviceList = this.allServicesList.filter((item) => {
        const belongsTo = item.belongs_to?.toLowerCase();
        const department = item.department?.toLowerCase();
        const memberId = item.member_id;
        if (memberId !== void 0)
          return false;
        if (lowerTypes.includes("checkout") || lowerTypes.includes("late checkout")) {
          return belongsTo === "checkout" || belongsTo === "late checkout";
        }
        if (lowerTypes.includes("menu ordering")) {
          return belongsTo === "menu ordering";
        }
        if (lowerTypes.includes("default")) {
          return department === "default";
        }
        return false;
      });
      this.currentPage = 1;
      return;
    }
    if (this.selectedDepartment) {
      this.serviceList = this.allServicesList.filter((s) => s.department?.toLowerCase() === this.selectedDepartment.toLowerCase());
      this.currentPage = 1;
      return;
    }
    this.serviceList = this.allServicesList.filter((item) => {
      const belongsTo = item.belongs_to?.toLowerCase();
      const name = item.name?.toLowerCase();
      return belongsTo !== "menu ordering" && !(name === "checkout" || name === "late checkout");
    });
    this.currentPage = 1;
  }
  // Newly added for filtering
  openDropdown() {
    this.showDropdown = true;
  }
  closeDropdownDelayed() {
    setTimeout(() => {
      this.showDropdown = false;
    }, 150);
  }
  // Ended
  clickOutside(event) {
    if (this.showDropdown && this.filterBox && !this.filterBox.nativeElement.contains(event.target)) {
      this.showDropdown = false;
    }
  }
  openDeleteModal() {
    this.showDeleteModal = true;
  }
  closeDeleteModal() {
    this.showDeleteModal = false;
  }
  static \u0275fac = function ServiceSettingsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServiceSettingsComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ServiceSettingsService), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(DepartmentListService), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(ServiceTabListService), \u0275\u0275directiveInject(PermissionService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ServiceSettingsComponent, selectors: [["app-service-settings"]], viewQuery: function ServiceSettingsComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
      \u0275\u0275viewQuery(_c1, 5);
      \u0275\u0275viewQuery(_c2, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.deleteModal = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.filterBox = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.rightButtons = _t.first);
    }
  }, hostBindings: function ServiceSettingsComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("click", function ServiceSettingsComponent_click_HostBindingHandler($event) {
        return ctx.clickOutside($event);
      }, false, \u0275\u0275resolveDocument);
    }
  }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 33, vars: 29, consts: [["filterBox", ""], ["rightButtons", ""], [1, "main"], ["class", "loader-overlay", 4, "ngIf"], [1, "centered-container"], [1, "container", "p-0"], [1, "filter-container"], [1, "filter-box"], ["type", "text", "placeholder", "Filter by Department", 1, "filter-input", 3, "ngModelChange", "input", "focus", "blur", "ngModel"], [1, "fa", "fa-filter", "filter-icon", 3, "click"], ["class", "filter-dropdown", 4, "ngIf"], [2, "display", "flex", "justify-content", "space-between"], ["id", "myTabs", "role", "tablist", 1, "nav", "nav-tabs", "flex-wrap"], ["role", "presentation", 1, "nav-item", "Custom-tab-spacing", 3, "click"], ["id", "home-tab", "data-toggle", "tab", "href", "#general", "role", "tab", "aria-controls", "general", "aria-selected", "true", 1, "nav-link", "active", 3, "ngClass"], ["role", "presentation", 1, "nav-item", 3, "click"], ["id", "checkout-tab", "data-toggle", "tab", "href", "#checkout", "role", "tab", "aria-controls", "other", "aria-selected", "false", 1, "nav-link", "Custom-tab-spacing", 3, "ngClass"], ["id", "food&beverages-tab", "data-toggle", "tab", "href", "#food&beverages", "role", "tab", "aria-controls", "other", "aria-selected", "false", 1, "nav-link", "Custom-tab-spacing", 3, "ngClass"], ["id", "default-tab", "data-toggle", "tab", "href", "#default", "role", "tab", "aria-controls", "other", "aria-selected", "false", 1, "nav-link", "Custom-tab-spacing", 3, "ngClass"], [1, "action-buttons"], [1, "delete-btn-top", 3, "click", "disabled", "ngClass"], [1, "create-btn-top", 3, "click", "disabled", "ngClass"], ["class", "tab-content", "id", "myTabContent", 4, "ngIf"], ["class", "custom-modal-overlay", 4, "ngIf"], [1, "loader-overlay"], [1, "loader-spinner"], [1, "filter-dropdown"], [3, "selected", "click", 4, "ngFor", "ngForOf"], ["class", "no-result", 4, "ngIf"], [3, "click"], [1, "no-result"], ["id", "myTabContent", 1, "tab-content"], ["class", "tab-pane fade show", 3, "ngClass", 4, "ngIf"], [1, "tab-pane", "fade", "show", 3, "ngClass"], ["class", "service-hint mb-3", 4, "ngIf"], [1, "table"], ["aria-hidden", "true", 1, "fa", "fa-trash"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["class", "pagination-container", 4, "ngIf"], [1, "service-hint", "mb-3"], [1, "fa-solid", "fa-circle-info"], ["colspan", "7", 2, "text-align", "center"], ["type", "checkbox", "id", "vehicle1", "name", "vehicle1", "class", "colored-checkbox", 3, "disabled", "click", 4, "ngIf"], [1, "gold"], [3, "ngClass"], ["title", "View", 1, "fa", "fa-eye", "view-icon", 2, "color", "#800020", "cursor", "pointer", "margin-right", "8px", 3, "click"], ["class", "fa fa-pen-to-square edit-icon", "style", "color: #800020; cursor: pointer;", "title", "Edit", 3, "opacity", "cursor", "click", 4, "ngIf"], ["type", "checkbox", "id", "vehicle1", "name", "vehicle1", 1, "colored-checkbox", 3, "click", "disabled"], ["title", "Edit", 1, "fa", "fa-pen-to-square", "edit-icon", 2, "color", "#800020", "cursor", "pointer", 3, "click"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], ["colspan", "6", 2, "text-align", "center"], ["title", "View", 1, "fa", "fa-eye", "view-icon", 2, "color", "#800020", "cursor", "pointer", 3, "click"], [1, "custom-modal-overlay"], [1, "custom-modal"], [1, "modal-buttons"], [1, "cancel-btn", 3, "click"], [1, "delete-btn", 3, "click"]], template: function ServiceSettingsComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 2);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275template(2, ServiceSettingsComponent_div_2_Template, 2, 0, "div", 3);
      \u0275\u0275elementStart(3, "div", 4)(4, "div", 5)(5, "div", 6)(6, "div", 7, 0)(8, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function ServiceSettingsComponent_Template_input_ngModelChange_8_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.selectedDepartment, $event) || (ctx.selectedDepartment = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("input", function ServiceSettingsComponent_Template_input_input_8_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilter($event));
      })("focus", function ServiceSettingsComponent_Template_input_focus_8_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.openDropdown());
      })("blur", function ServiceSettingsComponent_Template_input_blur_8_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.closeDropdownDelayed());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "i", 9);
      \u0275\u0275listener("click", function ServiceSettingsComponent_Template_i_click_9_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.openDropdown());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(10, ServiceSettingsComponent_ul_10_Template, 3, 2, "ul", 10);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "div", 11)(12, "ul", 12)(13, "li", 13);
      \u0275\u0275listener("click", function ServiceSettingsComponent_Template_li_click_13_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.assignService("Services"));
      });
      \u0275\u0275elementStart(14, "a", 14);
      \u0275\u0275text(15, "Services");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "li", 15);
      \u0275\u0275listener("click", function ServiceSettingsComponent_Template_li_click_16_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.assignService(["Checkout", "Late checkout"]));
      });
      \u0275\u0275elementStart(17, "a", 16);
      \u0275\u0275text(18, "Checkout");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "li", 15);
      \u0275\u0275listener("click", function ServiceSettingsComponent_Template_li_click_19_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.assignService("Menu Ordering"));
      });
      \u0275\u0275elementStart(20, "a", 17);
      \u0275\u0275text(21, "Menu Ordering");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "li", 15);
      \u0275\u0275listener("click", function ServiceSettingsComponent_Template_li_click_22_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.assignService("Default"));
      });
      \u0275\u0275elementStart(23, "a", 18);
      \u0275\u0275text(24, "Default");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(25, "div", 19, 1)(27, "button", 20);
      \u0275\u0275listener("click", function ServiceSettingsComponent_Template_button_click_27_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.canDeleteSystemSettings && !ctx.isDefault && ctx.idlistToDelete.length > 0 ? ctx.openDeleteModal() : null);
      });
      \u0275\u0275text(28, " Delete ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "button", 21);
      \u0275\u0275listener("click", function ServiceSettingsComponent_Template_button_click_29_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.canAddSystemSettings && !ctx.isDefault ? ctx.navigateTNewService() : null);
      });
      \u0275\u0275text(30, " Create ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(31, ServiceSettingsComponent_div_31_Template, 5, 4, "div", 22);
      \u0275\u0275elementEnd();
      \u0275\u0275template(32, ServiceSettingsComponent_div_32_Template, 11, 0, "div", 23);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275classProp("loading-content", ctx.isLoading);
      \u0275\u0275advance(3);
      \u0275\u0275styleProp("width", ctx.filterWidth, "px");
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("ngModel", ctx.selectedDepartment);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.showDropdown && (ctx.filteredDepartments == null ? null : ctx.filteredDepartments.length));
      \u0275\u0275advance(4);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(17, _c3, ctx.activeTab === "Services"));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(19, _c3, ctx.activeTab === "Checkout"));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(21, _c3, ctx.activeTab === "Menu Ordering"));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(23, _c3, ctx.activeTab === "Default"));
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.isDefault || !ctx.canDeleteSystemSettings || !ctx.canReadSystemSettings || ctx.idlistToDelete.length === 0)("ngClass", \u0275\u0275pureFunction1(25, _c4, ctx.isDefault && !ctx.isServiceTab || !ctx.canDeleteSystemSettings || !ctx.canReadSystemSettings || ctx.idlistToDelete.length === 0));
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.isDefault || !ctx.canAddSystemSettings || !ctx.canReadSystemSettings)("ngClass", \u0275\u0275pureFunction1(27, _c4, ctx.isDefault && !ctx.isServiceTab || !ctx.canAddSystemSettings || !ctx.canReadSystemSettings));
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.canReadSystemSettings);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showDeleteModal);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, DatePipe, AlertsComponent, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ['\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  min-height: 100vh;\n  width: 95%;\n  margin: 20px auto;\n  padding: 20px;\n  border-radius: 10px;\n  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);\n}\n.nav-tabs[_ngcontent-%COMP%] {\n  background-color: rgba(53, 55, 81, 0.1019607843);\n  border-radius: 10px;\n}\n.nav-link[_ngcontent-%COMP%] {\n  color: rgba(26, 26, 26, 0.6);\n  font-size: 15px;\n  font-weight: 600;\n  font-family: urbanist;\n}\n.nav-link[_ngcontent-%COMP%]:hover {\n  background-color: #8a0a2a;\n  border-radius: 10px;\n  color: white;\n}\n.nav-link.active[_ngcontent-%COMP%] {\n  color: white;\n  background-color: #800020;\n  border-color: #800020;\n  border-radius: 10px;\n  padding: 10px 5px;\n}\n.tab-content[_ngcontent-%COMP%] {\n  border-top: none;\n  margin-top: 2%;\n}\n.Custom-tab-spacing[_ngcontent-%COMP%] {\n  margin-right: 5px;\n}\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 13px;\n  font-weight: 500;\n  font-family: urbanist;\n}\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: #800020;\n  font-size: 15px !important;\n}\n.bt_active[_ngcontent-%COMP%] {\n  color: #30A75F;\n  background-color: #d5efdb;\n  border-radius: 10px;\n  border: none;\n  font-weight: 500;\n  padding-left: 10px;\n  padding-right: 10px;\n  cursor: default !important;\n}\n.bt_inactive[_ngcontent-%COMP%] {\n  color: rgba(229, 25, 25, 0.8941176471);\n  background-color: #f0b7b7;\n  border-radius: 10px;\n  border: none;\n  font-weight: 500;\n  padding-left: 10px;\n  padding-right: 10px;\n  cursor: default !important;\n}\n.table[_ngcontent-%COMP%] {\n  border: 1px solid #dedede;\n}\n.delete-btn[_ngcontent-%COMP%] {\n  color: white;\n  background-color: #800020;\n}\n.cancel-btn[_ngcontent-%COMP%] {\n  background-color: #dedede;\n}\n.colored-checkbox[_ngcontent-%COMP%] {\n  accent-color: #800020 !important;\n  cursor: pointer !important;\n}\n.button-disabled[_ngcontent-%COMP%] {\n  opacity: 0.7;\n  cursor: not-allowed !important;\n}\n.delete-btn-top[_ngcontent-%COMP%]:disabled, \n.create-btn-top[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.view-icon[_ngcontent-%COMP%], \n.edit-icon[_ngcontent-%COMP%] {\n  transition: opacity 0.2s ease;\n}\n.view-icon[style*="opacity: 0.5"][_ngcontent-%COMP%], \n.edit-icon[style*="opacity: 0.5"][_ngcontent-%COMP%] {\n  cursor: not-allowed !important;\n}\n.filter-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-bottom: 15px;\n}\n.filter-box[_ngcontent-%COMP%] {\n  position: relative;\n}\n.filter-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 8px;\n  border: 1px solid #ccc;\n  border-radius: 6px;\n  font-family: urbanist;\n  font-size: 13px;\n}\n.filter-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  top: 12px;\n  color: #800020;\n  cursor: pointer;\n  font-size: 14px;\n}\n.filter-dropdown[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 35px;\n  width: 100%;\n  background: #fff;\n  border: 1px solid #ccc;\n  border-radius: 6px;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  max-height: 180px;\n  overflow-y: auto;\n  z-index: 10;\n}\n.filter-dropdown[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 5px;\n  cursor: pointer;\n  font-size: 13px;\n  border-bottom: 1px solid #d9d8d8;\n}\n.filter-dropdown[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover {\n  background-color: #f2f2f2;\n}\n.no-result[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #666;\n}\n.action-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n}\n.delete-btn-top[_ngcontent-%COMP%] {\n  background-color: #eaebed;\n  font-weight: 500;\n  color: rgba(26, 26, 26, 0.6);\n  padding: 10px 18px;\n  border-radius: 5px;\n  border: none;\n  font-size: 15px;\n}\n.create-btn-top[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: white;\n  padding: 10px 18px;\n  border-radius: 5px;\n  border: none;\n  font-size: 15px;\n}\n.custom-modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 2000;\n}\n.custom-modal[_ngcontent-%COMP%] {\n  background: white;\n  padding: 20px 30px;\n  border-radius: 10px;\n  width: 400px;\n  max-width: 90%;\n  text-align: center;\n  box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);\n}\n.custom-modal[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin-bottom: 2%;\n}\n.custom-modal[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.modal-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-around;\n}\n.modal-buttons[_ngcontent-%COMP%]   .cancel-btn[_ngcontent-%COMP%] {\n  background: #e1e2eb;\n  color: black;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n.modal-buttons[_ngcontent-%COMP%]   .delete-btn[_ngcontent-%COMP%] {\n  background: #800020;\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n.service-hint[_ngcontent-%COMP%] {\n  display: inline-flex;\n  max-width: 500px;\n  width: fit-content;\n  padding: 5px 10px;\n  background: #fff6f8;\n  border: 1px dashed #800020;\n  border-radius: 8px;\n  color: #800020;\n  font-size: 13px;\n  font-weight: 500;\n  align-items: center;\n  gap: 8px;\n  text-align: center;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);\n}\n.service-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n  flex-shrink: 0;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  float: right;\n  margin-top: 2%;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n.service-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n  flex-shrink: 0;\n}\n.loader-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background-color: rgba(0, 0, 0, 0.4);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 1050;\n}\n.loader-spinner[_ngcontent-%COMP%] {\n  border: 5px solid #f3f3f3;\n  border-top: 5px solid #800020;\n  border-radius: 50%;\n  width: 40px;\n  height: 40px;\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.loading-content[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  pointer-events: none;\n}\n/*# sourceMappingURL=service-settings.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ServiceSettingsComponent, { className: "ServiceSettingsComponent", filePath: "src\\app\\service-settings\\service-settings.component.ts", lineNumber: 24 });
})();

export {
  ServiceSettingsComponent
};
//# sourceMappingURL=chunk-QNKXG5UC.js.map
