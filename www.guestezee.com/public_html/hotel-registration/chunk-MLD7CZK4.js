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
  HotelEnrollmentTabviewService
} from "./chunk-VIKVXB47.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-O7D6NJJE.js";
import {
  AlertsComponent
} from "./chunk-2HTMAS4Y.js";
import {
  AlertsService
} from "./chunk-NI37LURC.js";
import {
  DOMAIN_NAME,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  CommonModule,
  NgForOf,
  NgIf,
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
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-RCNFPG3S.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/department-list/department-list.component.ts
function DepartmentListComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13)(2, "div", 14)(3, "span", 15);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 16);
    \u0275\u0275text(6, "Loading departments...");
    \u0275\u0275elementEnd()()();
  }
}
function DepartmentListComponent_div_13_div_3_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23)(2, "span", 24);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 25)(5, "button", 26);
    \u0275\u0275listener("click", function DepartmentListComponent_div_13_div_3_div_1_Template_button_click_5_listener() {
      const dept_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.canReadSystemSettings ? ctx_r2.openViewModal(dept_r2, dept_r2.id) : null);
    });
    \u0275\u0275element(6, "i", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 28);
    \u0275\u0275listener("click", function DepartmentListComponent_div_13_div_3_div_1_Template_button_click_7_listener() {
      const dept_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.canEditSystemSettings ? ctx_r2.openEditModal(dept_r2, dept_r2.id) : null);
    });
    \u0275\u0275text(8, " Edit ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 29);
    \u0275\u0275listener("click", function DepartmentListComponent_div_13_div_3_div_1_Template_button_click_9_listener() {
      const dept_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.canDeleteSystemSettings ? ctx_r2.openDeleteModal(dept_r2, dept_r2.id) : null);
    });
    \u0275\u0275element(10, "i", 30);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const dept_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(dept_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r2.canReadSystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r2.canEditSystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r2.canDeleteSystemSettings);
  }
}
function DepartmentListComponent_div_13_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275template(1, DepartmentListComponent_div_13_div_3_div_1_Template, 11, 4, "div", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.departments);
  }
}
function DepartmentListComponent_div_13_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 31);
    \u0275\u0275text(1, "No departments added yet.");
    \u0275\u0275elementEnd();
  }
}
function DepartmentListComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "p", 18);
    \u0275\u0275text(2, "Existing Departments");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, DepartmentListComponent_div_13_div_3_Template, 2, 1, "div", 19)(4, DepartmentListComponent_div_13_ng_template_4_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const noDept_r4 = \u0275\u0275reference(5);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r2.departments.length > 0)("ngIfElse", noDept_r4);
  }
}
function DepartmentListComponent_div_14_p_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 36);
    \u0275\u0275element(1, "i", 37);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Please assign a department to: ", ctx_r2.unassignedServiceNames.join(", "), ". Without this, guest requests for these services won't reach the right staff. ");
  }
}
function DepartmentListComponent_div_14_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38)(1, "div", 13)(2, "div", 39)(3, "span", 15);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 40);
    \u0275\u0275text(6, "Loading services...");
    \u0275\u0275elementEnd()()();
  }
}
function DepartmentListComponent_div_14_div_3_tr_15_option_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 49);
    \u0275\u0275text(1, "No departments created");
    \u0275\u0275elementEnd();
  }
}
function DepartmentListComponent_div_14_div_3_tr_15_option_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 49);
    \u0275\u0275text(1, "Choose department");
    \u0275\u0275elementEnd();
  }
}
function DepartmentListComponent_div_14_div_3_tr_15_option_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 50);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r7 = ctx.$implicit;
    \u0275\u0275property("value", d_r7.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", d_r7.name, " ");
  }
}
function DepartmentListComponent_div_14_div_3_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td")(8, "select", 44);
    \u0275\u0275twoWayListener("ngModelChange", function DepartmentListComponent_div_14_div_3_tr_15_Template_select_ngModelChange_8_listener($event) {
      const svc_r6 = \u0275\u0275restoreView(_r5).$implicit;
      \u0275\u0275twoWayBindingSet(svc_r6.assignedDept, $event) || (svc_r6.assignedDept = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275template(9, DepartmentListComponent_div_14_div_3_tr_15_option_9_Template, 2, 0, "option", 45)(10, DepartmentListComponent_div_14_div_3_tr_15_option_10_Template, 2, 0, "option", 45)(11, DepartmentListComponent_div_14_div_3_tr_15_option_11_Template, 2, 2, "option", 46);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td", 47)(13, "i", 48);
    \u0275\u0275listener("click", function DepartmentListComponent_div_14_div_3_tr_15_Template_i_click_13_listener() {
      const svc_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.canAddSystemSettings ? ctx_r2.assignDepartmentToService(svc_r6) : null);
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const svc_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(svc_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(svc_r6.belongs_to);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.getCurrentDepartmentName(svc_r6));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", svc_r6.assignedDept);
    \u0275\u0275property("disabled", !ctx_r2.canAddSystemSettings);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.departments.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.departments.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.departments);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("disabled", !svc_r6.assignedDept || !ctx_r2.canAddSystemSettings);
  }
}
function DepartmentListComponent_div_14_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "table", 42)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Service Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Belongs To");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Assigned Department");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Change / Assign Department");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Action");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, DepartmentListComponent_div_14_div_3_tr_15_Template, 14, 10, "tr", 43);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(15);
    \u0275\u0275property("ngForOf", ctx_r2.assignableServices);
  }
}
function DepartmentListComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275template(1, DepartmentListComponent_div_14_p_1_Template, 3, 1, "p", 33)(2, DepartmentListComponent_div_14_div_2_Template, 7, 0, "div", 34)(3, DepartmentListComponent_div_14_div_3_Template, 16, 1, "div", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.unassignedServiceNames.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isLoadingServices);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.assignableServices.length && !ctx_r2.isLoadingServices);
  }
}
function DepartmentListComponent_div_15_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 61);
    \u0275\u0275text(1, "Department name is required.");
    \u0275\u0275elementEnd();
  }
}
function DepartmentListComponent_div_15_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 62);
    \u0275\u0275listener("click", function DepartmentListComponent_div_15_button_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(1, " Cancel ");
    \u0275\u0275elementEnd();
  }
}
function DepartmentListComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 51);
    \u0275\u0275element(1, "div", 52);
    \u0275\u0275elementStart(2, "div", 53);
    \u0275\u0275listener("click", function DepartmentListComponent_div_15_Template_div_click_2_listener($event) {
      \u0275\u0275restoreView(_r8);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(3, "h4", 54);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 55);
    \u0275\u0275twoWayListener("ngModelChange", function DepartmentListComponent_div_15_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.newDepartmentName, $event) || (ctx_r2.newDepartmentName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function DepartmentListComponent_div_15_Template_input_input_5_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onNameInputChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, DepartmentListComponent_div_15_p_6_Template, 2, 0, "p", 56);
    \u0275\u0275elementStart(7, "textarea", 57);
    \u0275\u0275twoWayListener("ngModelChange", function DepartmentListComponent_div_15_Template_textarea_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.newDepartmentDescription, $event) || (ctx_r2.newDepartmentDescription = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 58)(9, "button", 59);
    \u0275\u0275listener("click", function DepartmentListComponent_div_15_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.isViewMode ? ctx_r2.closeModal() : ctx_r2.saveDepartment());
    });
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, DepartmentListComponent_div_15_button_11_Template, 2, 0, "button", 60);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.isViewMode ? "View Department" : ctx_r2.isEditMode ? "Edit Department" : "Add Department", " ");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newDepartmentName);
    \u0275\u0275property("readonly", ctx_r2.isViewMode || !ctx_r2.isEditMode && !ctx_r2.canAddSystemSettings || ctx_r2.isEditMode && !ctx_r2.canEditSystemSettings);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.nameError);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newDepartmentDescription);
    \u0275\u0275property("readonly", ctx_r2.isViewMode || !ctx_r2.isEditMode && !ctx_r2.canAddSystemSettings || ctx_r2.isEditMode && !ctx_r2.canEditSystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r2.isViewMode && (!ctx_r2.isEditMode && !ctx_r2.canAddSystemSettings || ctx_r2.isEditMode && !ctx_r2.canEditSystemSettings));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.isViewMode ? "Close" : ctx_r2.isEditMode ? "Update" : "Add", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isViewMode);
  }
}
function DepartmentListComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 51);
    \u0275\u0275element(1, "div", 52);
    \u0275\u0275elementStart(2, "div", 53);
    \u0275\u0275listener("click", function DepartmentListComponent_div_16_Template_div_click_2_listener($event) {
      \u0275\u0275restoreView(_r10);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(3, "h4", 54);
    \u0275\u0275text(4, "Confirm Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Are you sure you want to delete ");
    \u0275\u0275elementStart(7, "b");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, "?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 58)(11, "button", 63);
    \u0275\u0275listener("click", function DepartmentListComponent_div_16_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.confirmDelete());
    });
    \u0275\u0275text(12, "Yes, Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 62);
    \u0275\u0275listener("click", function DepartmentListComponent_div_16_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDeleteModal());
    });
    \u0275\u0275text(14, "Cancel");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r2.selectedDepartment == null ? null : ctx_r2.selectedDepartment.name);
  }
}
var DepartmentListComponent = class _DepartmentListComponent {
  localService;
  departmentService;
  alertsService;
  serviceSettingsService;
  permissionService;
  hotelEnrollmentTabviewService;
  alertOptions = {
    autoClose: true,
    keepAfterRouteChange: true
  };
  departments = [];
  // Add/Edit modal
  isModalOpen = false;
  isEditMode = false;
  newDepartmentName = "";
  newDepartmentDescription = "";
  editingIndex = null;
  nameError = false;
  // Delete modal
  isDeleteModalOpen = false;
  selectedDepartment = null;
  deleteIndex = null;
  member_id;
  hotel_id;
  assignableServices = [];
  // Newly added for loader
  isLoading = false;
  isLoadingServices = false;
  // View-only mode for modal
  isViewMode = false;
  /**
   * Enable/disable background page scrolling when any department modal is open.
   */
  updateBodyScrollLock() {
    const anyModalOpen = this.isModalOpen || this.isDeleteModalOpen;
    if (anyModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }
  // Missing services hint
  get unassignedServiceNames() {
    if (!this.assignableServices?.length)
      return [];
    return this.assignableServices.filter((svc) => !this.isServiceAssigned(svc)).map((svc) => svc.name);
  }
  // Show current saved department for a service in the table
  getCurrentDepartmentName(service) {
    const dept = this.departments.find((d) => d.default_services?.includes(service.name));
    return dept ? dept.name : "Not Assigned";
  }
  ngOnInit() {
    this.member_id = this.localService.get("MemberId");
    this.hotel_id = Number(this.localService.get("UserId"));
    this.getAssignableServices();
    if (this.member_id) {
      this.getDepartmentById(this.member_id);
    }
  }
  constructor(localService, departmentService, alertsService, serviceSettingsService, permissionService, hotelEnrollmentTabviewService) {
    this.localService = localService;
    this.departmentService = departmentService;
    this.alertsService = alertsService;
    this.serviceSettingsService = serviceSettingsService;
    this.permissionService = permissionService;
    this.hotelEnrollmentTabviewService = hotelEnrollmentTabviewService;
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
  // View / Add / Edit helpers
  // -------------
  openAddModal() {
    this.isModalOpen = true;
    this.isEditMode = false;
    this.isViewMode = false;
    this.newDepartmentName = "";
    this.newDepartmentDescription = "";
    this.editingIndex = null;
    this.nameError = false;
    this.updateBodyScrollLock();
  }
  openEditModal(dept, index) {
    this.isModalOpen = true;
    this.isEditMode = true;
    this.isViewMode = false;
    this.newDepartmentName = dept.name;
    this.newDepartmentDescription = dept.description || "";
    this.editingIndex = index;
    this.nameError = false;
    this.updateBodyScrollLock();
  }
  openViewModal(dept, index) {
    this.isModalOpen = true;
    this.isEditMode = false;
    this.isViewMode = true;
    this.newDepartmentName = dept.name;
    this.newDepartmentDescription = dept.description || "";
    this.editingIndex = index;
    this.nameError = false;
    this.updateBodyScrollLock();
  }
  // ------------------------
  // Fetch departments
  // ------------------------
  getDepartmentById(memberId) {
    this.isLoading = true;
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: { member_id: memberId }
      }
    };
    this.departmentService.getAllDepartments(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.departments = resp.result.data.map((d) => __spreadProps(__spreadValues({}, d), {
          default_services: Array.isArray(d.default_services) ? d.default_services : []
        }));
        this.mapAssignedDepartments();
      } else {
        this.departments = [];
      }
      this.isLoading = false;
    }, () => {
      this.departments = [];
      this.isLoading = false;
    });
  }
  // Newly added & commented (without late checkout setting check)
  // getAssignableServicesOld(): void {
  //   this.isLoadingServices = true;
  //   const allowedAssignable = [
  //     'Checkout', 'Late checkout', 'Menu Ordering', 'Help Service'
  //   ];
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: { find: { belongs_to: allowedAssignable } }
  //   };
  //   this.serviceSettingsService.getServiceByid(requestBody).subscribe(
  //     (resp: any) => {
  //       if (resp?.success === 1 && resp?.status_code === 200) {
  //         const services = resp.result.data || [];
  //         this.assignableServices = services.filter((service: any) =>
  //           allowedAssignable.includes(service.belongs_to)
  //         );
  //         this.mapAssignedDepartments(); // Map assignedDept after services are fetched
  //       } else {
  //         this.assignableServices = [];
  //         this.alertsService.error(resp.message, this.alertOptions);
  //       }
  //       this.isLoadingServices = false;
  //     },
  //     err => {
  //       this.assignableServices = [];
  //       this.alertsService.error(err || 'Failed to load services', this.alertOptions);
  //       this.isLoadingServices = false;
  //     }
  //   );
  // }
  getAssignableServices() {
    this.isLoadingServices = true;
    const allowedAssignable = [
      "Checkout",
      "Late checkout",
      "Menu Ordering",
      "Help Service"
    ];
    const customerRequestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: { customer_member_id: this.member_id }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(customerRequestBody).subscribe((customerResp) => {
      let lateCheckoutEnabled = false;
      if (customerResp?.success === 1 && customerResp?.status_code === 200 && customerResp?.result?.data?.length > 0) {
        const settings = customerResp.result.data[0]?.settings;
        lateCheckoutEnabled = settings?.late_checkout_required === true;
      }
      const effectiveAllowed = lateCheckoutEnabled ? allowedAssignable : allowedAssignable.filter((s) => s !== "Late checkout");
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: { find: { belongs_to: effectiveAllowed } }
      };
      this.serviceSettingsService.getServiceByid(requestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp?.status_code === 200) {
          const services = resp.result.data || [];
          this.assignableServices = services.filter((service) => effectiveAllowed.includes(service.belongs_to));
          this.mapAssignedDepartments();
        } else {
          this.assignableServices = [];
          this.alertsService.error(resp.message, this.alertOptions);
        }
        this.isLoadingServices = false;
      }, (err) => {
        this.assignableServices = [];
        this.alertsService.error(err || "Failed to load services", this.alertOptions);
        this.isLoadingServices = false;
      });
    }, () => {
      const effectiveAllowed = allowedAssignable.filter((s) => s !== "Late checkout");
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: { find: { belongs_to: effectiveAllowed } }
      };
      this.serviceSettingsService.getServiceByid(requestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp?.status_code === 200) {
          const services = resp.result.data || [];
          this.assignableServices = services.filter((service) => effectiveAllowed.includes(service.belongs_to));
          this.mapAssignedDepartments();
        } else {
          this.assignableServices = [];
          this.alertsService.error(resp.message, this.alertOptions);
        }
        this.isLoadingServices = false;
      }, (err) => {
        this.assignableServices = [];
        this.alertsService.error(err || "Failed to load services", this.alertOptions);
        this.isLoadingServices = false;
      });
    });
  }
  // End of newly added & commented code
  // ------------------------
  // Map services to assigned departments for UI
  // ------------------------
  mapAssignedDepartments() {
    if (!this.assignableServices.length)
      return;
    this.assignableServices.forEach((service) => {
      const dept = this.departments.find((d) => d.default_services?.includes(service.name));
      service.assignedDept = dept ? dept.name : "";
    });
  }
  // ------------------------
  // Create / Update Department
  // ------------------------
  saveDepartment() {
    if (this.isViewMode) {
      return;
    }
    const name = this.newDepartmentName.trim();
    const description = this.newDepartmentDescription.trim();
    if (!name) {
      this.nameError = true;
      return;
    }
    if (this.isEditMode && this.editingIndex !== null) {
      this.updateDepartment(name, description);
    } else {
      this.createDepartment(name, description);
    }
  }
  createDepartment(name, description) {
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        department_creation: {
          customer_id: this.hotel_id,
          member_id: this.member_id,
          name,
          description
        }
      }
    };
    this.departmentService.createDepartment(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.alertsService.success("Department created successfully!", this.alertOptions);
        this.closeModal();
        this.getDepartmentById(this.member_id);
      } else if (resp.success === 0 && resp.status_code === 200) {
        this.alertsService.error(resp.message, this.alertOptions);
      } else {
        this.alertsService.error(resp.message, this.alertOptions);
      }
    }, () => this.alertsService.error("Error creating department!", this.alertOptions));
  }
  updateDepartment(name, description) {
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: { id: this.editingIndex } },
      payload: {
        department_updation: {
          name,
          description,
          member_id: this.member_id,
          customer_id: this.hotel_id
        }
      }
    };
    this.departmentService.updateDepartment(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        if (this.editingIndex !== null) {
          const dept = this.departments.find((d) => d.id === this.editingIndex);
          if (dept) {
            dept.name = name;
            dept.description = description;
          }
          this.mapAssignedDepartments();
        }
        this.alertsService.success("Department updated successfully!", this.alertOptions);
        this.closeModal();
      } else if (resp.success === 0 && resp.status_code === 200) {
        this.alertsService.error(resp.message, this.alertOptions);
      } else {
        this.alertsService.error(resp.message, this.alertOptions);
      }
    }, () => this.alertsService.error("Error updating department!", this.alertOptions));
  }
  closeModal() {
    this.isModalOpen = false;
    this.newDepartmentName = "";
    this.newDepartmentDescription = "";
    this.editingIndex = null;
    this.nameError = false;
    this.updateBodyScrollLock();
  }
  onNameInputChange() {
    if (this.newDepartmentName.trim())
      this.nameError = false;
  }
  // ------------------------
  // Delete Department
  // ------------------------
  openDeleteModal(dept, index) {
    this.selectedDepartment = dept;
    this.deleteIndex = index;
    this.isDeleteModalOpen = true;
    this.updateBodyScrollLock();
  }
  closeDeleteModal() {
    this.isDeleteModalOpen = false;
    this.selectedDepartment = null;
    this.deleteIndex = null;
    this.updateBodyScrollLock();
  }
  confirmDelete() {
    if (this.deleteIndex !== null)
      this.deleteDepartment(this.deleteIndex);
    this.closeDeleteModal();
  }
  deleteDepartment(deleteIndex) {
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: { id: deleteIndex } },
      payload: {}
    };
    this.departmentService.deleteDepartment(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        if (resp.message && resp.message.includes("Record successfully deleted")) {
          this.alertsService.success("Department deleted successfully!", this.alertOptions);
        } else {
          this.alertsService.error(resp.message, this.alertOptions);
        }
        this.getDepartmentById(this.member_id);
      } else {
        this.alertsService.error(resp.message, this.alertOptions);
      }
    }, () => this.alertsService.error("Error deleting department!", this.alertOptions));
  }
  isServiceAssigned(service) {
    return this.departments.some((d) => d.default_services?.includes(service.name));
  }
  // ------------------------
  // Assign / Remove service to department
  // ------------------------
  assignDepartmentToService(service) {
    if (!service.assignedDept) {
      this.alertsService.error("Please choose a department to assign!", this.alertOptions);
      return;
    }
    const dept = this.departments.find((d) => d.name === service.assignedDept);
    if (!dept) {
      this.alertsService.error("Selected department not found!", this.alertOptions);
      return;
    }
    const oldDept = this.departments.find((d) => d.default_services?.includes(service.name));
    this.departments.forEach((d) => {
      if (d.name !== dept.name && d.default_services) {
        d.default_services = d.default_services.filter((s) => s !== service.name);
      }
    });
    dept.default_services = dept.default_services || [];
    if (!dept.default_services.includes(service.name)) {
      dept.default_services.push(service.name);
    }
    service.assignedDept = dept.name;
    this.mapAssignedDepartments();
    const payloadObj = __spreadProps(__spreadValues({}, dept), { default_services: dept.default_services });
    if (oldDept && oldDept.id !== dept.id) {
      payloadObj.old_id = oldDept.id;
      payloadObj.old_service = service.name;
    }
    const _a = payloadObj, { _id } = _a, payloadData = __objRest(_a, ["_id"]);
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: { id: dept.id } },
      payload: { department_updation: payloadData }
    };
    this.departmentService.updateDepartment(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.alertsService.success(`"${service.name}" service is assigned to "${dept.name}" department!`, this.alertOptions);
        this.mapAssignedDepartments();
      } else {
        this.alertsService.error(resp.message || "Failed to assign service!", this.alertOptions);
        this.getDepartmentById(this.member_id);
      }
    }, () => {
      this.alertsService.error("Error assigning service!", this.alertOptions);
      this.getDepartmentById(this.member_id);
    });
  }
  removeDepartmentFromService(service) {
    const dept = this.departments.find((d) => d.default_services?.includes(service.name));
    if (!dept)
      return;
    dept.default_services = dept.default_services || [];
    dept.default_services = dept.default_services.filter((s) => s !== service.name);
    service.assignedDept = "";
    this.mapAssignedDepartments();
    const _a = __spreadProps(__spreadValues({}, dept), { default_services: dept.default_services }), { _id } = _a, payloadData = __objRest(_a, ["_id"]);
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: { id: dept.id } },
      payload: { department_updation: payloadData }
    };
    this.departmentService.updateDepartment(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.alertsService.success(`"${service.name}" service is removed from "${dept.name}" department!`, this.alertOptions);
        this.mapAssignedDepartments();
        this.getDepartmentById(this.member_id);
      } else {
        this.alertsService.error(resp.message || "Failed to remove service!", this.alertOptions);
        this.getDepartmentById(this.member_id);
      }
    }, () => {
      this.alertsService.error("Error removing service!", this.alertOptions);
      this.getDepartmentById(this.member_id);
    });
  }
  allServicesAssigned() {
    if (!this.assignableServices.length)
      return false;
    return this.assignableServices.every((svc) => this.isServiceAssigned(svc));
  }
  static \u0275fac = function DepartmentListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DepartmentListComponent)(\u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(DepartmentListService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(ServiceSettingsService), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DepartmentListComponent, selectors: [["app-department-list"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 17, vars: 6, consts: [["noDept", ""], [1, "main"], [1, "centered-container"], [1, "header-section"], [1, "title", "mb-0"], [1, "intro"], [1, "add-department-section"], [1, "add-btn", 3, "click", "disabled"], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "department-list", 4, "ngIf"], ["class", "mt-3", 4, "ngIf"], ["class", "modal-wrapper", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "department-list"], [1, "sub-title"], ["class", "dept-grid", 4, "ngIf", "ngIfElse"], [1, "dept-grid"], ["class", "dept-card", 4, "ngFor", "ngForOf"], [1, "dept-card"], [1, "dept-info"], [1, "dept-name"], [1, "actions"], ["title", "View", 1, "view-btn", 3, "click", "disabled"], [1, "fa-regular", "fa-eye"], ["title", "Edit", 1, "edit-btn", 3, "click", "disabled"], ["title", "Delete", 1, "delete-btn", 3, "click", "disabled"], [1, "fa-solid", "fa-trash"], [1, "no-dept"], [1, "mt-3"], ["class", "dept-assign-note", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center py-5", 4, "ngIf"], ["class", "table-container", 4, "ngIf"], [1, "dept-assign-note"], [1, "fa", "fa-exclamation-triangle"], [1, "d-flex", "justify-content-center", "align-items-center", "py-5"], ["role", "status", 1, "spinner-border", "spinner-border-sm", 2, "color", "#800020"], [1, "mt-2", "text-muted", 2, "font-size", "14px"], [1, "table-container"], [1, "table"], [4, "ngFor", "ngForOf"], [1, "dept-select", 3, "ngModelChange", "ngModel", "disabled"], ["value", "", 4, "ngIf"], [3, "value", 4, "ngFor", "ngForOf"], [1, "action-icons"], ["title", "Assign", 1, "fa-regular", "fa-circle-check", "confirm-icon", 3, "click"], ["value", ""], [3, "value"], [1, "modal-wrapper"], [1, "modal-backdrop"], [1, "modal-content", 3, "click"], [1, "modal-title"], ["type", "text", "placeholder", "Enter department name", 1, "dept-input", 3, "ngModelChange", "input", "ngModel", "readonly"], ["class", "error-text", 4, "ngIf"], ["placeholder", "Enter description (optional)", "rows", "3", 1, "dept-input", 3, "ngModelChange", "ngModel", "readonly"], [1, "modal-actions"], [1, "save-btn", 3, "click", "disabled"], ["class", "cancel-btn", 3, "click", 4, "ngIf"], [1, "error-text"], [1, "cancel-btn", 3, "click"], [1, "save-btn", 3, "click"]], template: function DepartmentListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "div")(5, "h4", 4);
      \u0275\u0275text(6, "Department Management");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8, " Manage your departments \u2014 add, edit, or remove existing ones easily. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 6)(10, "button", 7);
      \u0275\u0275listener("click", function DepartmentListComponent_Template_button_click_10_listener() {
        return ctx.canAddSystemSettings ? ctx.openAddModal() : null;
      });
      \u0275\u0275text(11, " + Add Department ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(12, DepartmentListComponent_div_12_Template, 7, 0, "div", 8)(13, DepartmentListComponent_div_13_Template, 6, 2, "div", 9)(14, DepartmentListComponent_div_14_Template, 4, 3, "div", 10);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(15, DepartmentListComponent_div_15_Template, 12, 9, "div", 11)(16, DepartmentListComponent_div_16_Template, 15, 1, "div", 11);
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275property("disabled", !ctx.canAddSystemSettings || !ctx.canReadSystemSettings);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.departments.length > 0 && !ctx.isLoading && ctx.canReadSystemSettings);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.assignableServices.length && !ctx.isLoadingServices && ctx.canReadSystemSettings);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isDeleteModalOpen);
    }
  }, dependencies: [FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, CommonModule, NgForOf, NgIf, AlertsComponent], styles: ['\n\nbody[_ngcontent-%COMP%] {\n  font-family: "Urbanist", sans-serif;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  min-height: 100vh;\n  width: 95%;\n  margin: 20px auto;\n  padding: 30px;\n  border-radius: 10px;\n  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);\n}\n.header-section[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 10px;\n}\n.intro[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #827f7f;\n}\n.add-btn[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: #fff;\n  border: none;\n  padding: 10px 18px;\n  font-size: 14px;\n  border-radius: 8px;\n  cursor: pointer;\n  font-weight: 600;\n  transition: background-color 0.3s ease;\n}\n.add-btn[_ngcontent-%COMP%]:hover {\n  background-color: #a02740;\n}\n.sub-title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  margin-bottom: 0 !important;\n}\n.dept-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n  gap: 15px;\n  margin-top: 10px;\n}\n.dept-card[_ngcontent-%COMP%] {\n  background-color: #f9f4f4;\n  border-left: 4px solid #800020;\n  border-radius: 8px;\n  padding: 6px 12px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.dept-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 3px 8px rgba(128, 0, 32, 0.15);\n}\n.dept-name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: #1a1a1a;\n}\n.error-text[_ngcontent-%COMP%] {\n  color: #d00000 !important;\n  font-size: 13px !important;\n  margin-top: -10px !important;\n  margin-bottom: 10px !important;\n  font-weight: 500;\n}\n.dept-desc[_ngcontent-%COMP%] {\n  display: block;\n  color: #555;\n  font-size: 13px;\n  margin-top: 3px;\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.edit-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #800020;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.delete-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #800020;\n  font-size: 12px;\n  cursor: pointer;\n  transition: color 0.2s ease;\n}\n.view-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #800020;\n  font-size: 13px;\n  cursor: pointer;\n}\n.add-btn[_ngcontent-%COMP%]:disabled, \n.edit-btn[_ngcontent-%COMP%]:disabled, \n.delete-btn[_ngcontent-%COMP%]:disabled, \n.view-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.delete-btn[_ngcontent-%COMP%]:hover {\n  color: #a02740;\n}\n.no-dept[_ngcontent-%COMP%] {\n  color: #666;\n  font-style: italic;\n  margin-top: 5px;\n  font-size: 15px;\n}\n.modal-wrapper[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  z-index: 2000;\n}\n.modal-backdrop[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(26, 26, 26, 0.5);\n}\n.modal-content[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  background: #ffffff;\n  border-radius: 10px;\n  padding: 25px;\n  width: 90%;\n  max-width: 400px;\n  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);\n  animation: _ngcontent-%COMP%_fadeIn 0.25s ease;\n  z-index: 2001;\n}\n.modal-title[_ngcontent-%COMP%] {\n  color: #800020;\n  font-size: 18px;\n  font-weight: 700;\n  margin-bottom: 15px;\n}\n.dept-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid #ccc;\n  border-radius: 8px;\n  margin-bottom: 10px;\n  font-size: 14px;\n  outline: none;\n}\n.dept-input[readonly][_ngcontent-%COMP%] {\n  background-color: #f5f5f5;\n  cursor: not-allowed;\n}\n.modal-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #1a1a1a;\n  margin-bottom: 10px;\n}\n.modal-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n}\n.save-btn[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: #fff;\n  border: none;\n  padding: 8px 16px;\n  font-size: 14px;\n  border-radius: 8px;\n  cursor: pointer;\n  font-weight: 600;\n  transition: background-color 0.3s ease;\n}\n.save-btn[_ngcontent-%COMP%]:hover {\n  background-color: #a02740;\n}\n.cancel-btn[_ngcontent-%COMP%] {\n  background-color: #ddd;\n  color: #1a1a1a;\n  border: none;\n  padding: 8px 16px;\n  font-size: 14px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n.cancel-btn[_ngcontent-%COMP%]:hover {\n  background-color: #ccc;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translate(-50%, -48%);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, -50%);\n  }\n}\n.service-hint[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 12px;\n  background: #fff6f8;\n  border: 1px dashed #800020;\n  border-radius: 8px;\n  color: #800020;\n  font-size: 13px;\n  font-weight: 500;\n}\n.dept-assign-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 10px 16px;\n  background: #fff8e1;\n  border-left: 4px solid #f59e0b;\n  border-radius: 6px;\n  font-size: 13px;\n  color: #7c5c00;\n  font-weight: 500;\n  line-height: 1.6;\n  margin-bottom: 8px;\n  margin-top: 4px;\n  box-sizing: border-box;\n}\n.dept-assign-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #f59e0b;\n  font-size: 15px;\n  flex-shrink: 0;\n}\n.dept-assign-note[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  color: #5a3e00;\n  font-weight: 700;\n}\n.dept-select[_ngcontent-%COMP%] {\n  padding: 6px 8px;\n  border-radius: 6px;\n  font-size: 13px;\n}\ntable.table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: separate;\n  border-spacing: 0;\n  margin-top: 15px;\n  font-size: 14px;\n  border-radius: 10px;\n  overflow: hidden;\n  box-shadow: 0 3px 8px rgba(128, 0, 32, 0.1);\n  background-color: white !important;\n}\ntable.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%], \ntable.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%], \ntable.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%], \ntable.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white !important;\n}\ntable.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \ntable.table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  text-align: left;\n  padding: 8px 16px;\n}\ntable.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #800020;\n  font-size: 14px;\n  border-bottom: 1px solid #e0dcdc;\n}\ntable.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  transition: background-color 0.2s ease, transform 0.2s ease;\n}\ntable.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   select.dept-select[_ngcontent-%COMP%] {\n  padding: 6px 10px;\n  border-radius: 6px;\n  border: 1px solid #ccc;\n  font-size: 13px;\n  min-width: 150px;\n}\ntable.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   select.dept-select[_ngcontent-%COMP%]:focus {\n  border-color: #800020;\n  box-shadow: 0 0 4px rgba(128, 0, 32, 0.3);\n  outline: none;\n}\n.action-icons[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  cursor: pointer;\n  margin-left: 10px;\n}\n.confirm-icon[_ngcontent-%COMP%], \n.remove-icon[_ngcontent-%COMP%] {\n  color: #800020;\n}\n.confirm-icon.disabled[_ngcontent-%COMP%], \n.remove-icon.disabled[_ngcontent-%COMP%] {\n  opacity: 0.4;\n  cursor: not-allowed !important;\n}\n@media (max-width: 768px) {\n  table.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n   table.table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    padding: 10px 8px;\n    font-size: 13px;\n  }\n  table.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   select.dept-select[_ngcontent-%COMP%] {\n    min-width: 120px;\n  }\n}\n/*# sourceMappingURL=department-list.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DepartmentListComponent, { className: "DepartmentListComponent", filePath: "src\\app\\department-list\\department-list.component.ts", lineNumber: 35 });
})();

export {
  DepartmentListComponent
};
//# sourceMappingURL=chunk-MLD7CZK4.js.map
