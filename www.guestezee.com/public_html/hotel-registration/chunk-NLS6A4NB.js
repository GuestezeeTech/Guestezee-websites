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
  MaxLengthValidator,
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
  DOMAIN_NAME,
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
  ɵɵattribute,
  ɵɵclassProp,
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
import "./chunk-QAWDIRWS.js";

// src/app/service-tab-list/service-tab-list.component.ts
function ServiceTabListComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14)(2, "div", 15)(3, "span", 16);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 17);
    \u0275\u0275text(6, "Loading service tabs...");
    \u0275\u0275elementEnd()()();
  }
}
function ServiceTabListComponent_div_19_div_10_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275listener("click", function ServiceTabListComponent_div_19_div_10_div_1_Template_div_click_0_listener() {
      const serviceTab_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.canReadSystemSettings ? ctx_r2.onSelectServiceTab(serviceTab_r2) : null);
    });
    \u0275\u0275elementStart(1, "div", 28)(2, "span", 29);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 30)(5, "button", 31);
    \u0275\u0275listener("click", function ServiceTabListComponent_div_19_div_10_div_1_Template_button_click_5_listener($event) {
      const serviceTab_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.canReadSystemSettings ? ctx_r2.openViewModal(serviceTab_r2, serviceTab_r2.id) : null);
    });
    \u0275\u0275element(6, "i", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 33);
    \u0275\u0275listener("click", function ServiceTabListComponent_div_19_div_10_div_1_Template_button_click_7_listener($event) {
      const serviceTab_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.canEditSystemSettings ? ctx_r2.openEditModal(serviceTab_r2, serviceTab_r2.id) : null);
    });
    \u0275\u0275text(8, " Edit ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 34);
    \u0275\u0275listener("click", function ServiceTabListComponent_div_19_div_10_div_1_Template_button_click_9_listener($event) {
      const serviceTab_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(3);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.canDeleteSystemSettings ? ctx_r2.openDeleteModal(serviceTab_r2, serviceTab_r2.id) : null);
    });
    \u0275\u0275element(10, "i", 35);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const serviceTab_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("active", (ctx_r2.selectedTab == null ? null : ctx_r2.selectedTab.id) === serviceTab_r2.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(serviceTab_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r2.canReadSystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r2.canEditSystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r2.canDeleteSystemSettings);
  }
}
function ServiceTabListComponent_div_19_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275template(1, ServiceTabListComponent_div_19_div_10_div_1_Template, 11, 6, "div", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.serviceTabs);
  }
}
function ServiceTabListComponent_div_19_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 36);
    \u0275\u0275text(1, "No service tabs added yet.");
    \u0275\u0275elementEnd();
  }
}
function ServiceTabListComponent_div_19_div_13_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 14)(2, "div", 43)(3, "span", 16);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 44);
    \u0275\u0275text(6, "Loading services...");
    \u0275\u0275elementEnd()()();
  }
}
function ServiceTabListComponent_div_19_div_13_div_7_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const service_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(service_r5.name);
  }
}
function ServiceTabListComponent_div_19_div_13_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275template(1, ServiceTabListComponent_div_19_div_13_div_7_div_1_Template, 3, 1, "div", 46);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.services);
  }
}
function ServiceTabListComponent_div_19_div_13_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "p", 36);
    \u0275\u0275text(2, "No services found for this tab.");
    \u0275\u0275elementEnd()();
  }
}
function ServiceTabListComponent_div_19_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "div", 19)(2, "h5", 38);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 9);
    \u0275\u0275listener("click", function ServiceTabListComponent_div_19_div_13_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.canAddSystemSettings ? ctx_r2.navigateToAddService() : null);
    });
    \u0275\u0275text(5, " + Add Service ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, ServiceTabListComponent_div_19_div_13_div_6_Template, 7, 0, "div", 39)(7, ServiceTabListComponent_div_19_div_13_div_7_Template, 2, 1, "div", 40)(8, ServiceTabListComponent_div_19_div_13_div_8_Template, 3, 0, "div", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(' Services under "', ctx_r2.selectedTab.name, '" ');
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r2.canAddSystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.isLoadingServices);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.services && ctx_r2.services.length > 0 && !ctx_r2.isLoadingServices);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (!ctx_r2.services || ctx_r2.services.length === 0) && !ctx_r2.isLoadingServices);
  }
}
function ServiceTabListComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "div", 19)(2, "p", 20);
    \u0275\u0275text(3, "Existing Service Tabs");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 21);
    \u0275\u0275element(5, "i", 22);
    \u0275\u0275text(6, " Click on a ");
    \u0275\u0275elementStart(7, "b");
    \u0275\u0275text(8, "Service Tab");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, " to view the services under it ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, ServiceTabListComponent_div_19_div_10_Template, 2, 1, "div", 23)(11, ServiceTabListComponent_div_19_ng_template_11_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(13, ServiceTabListComponent_div_19_div_13_Template, 9, 5, "div", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const noDept_r6 = \u0275\u0275reference(12);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275property("ngIf", ctx_r2.serviceTabs.length > 0)("ngIfElse", noDept_r6);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r2.selectedTab && ctx_r2.canReadSystemSettings);
  }
}
function ServiceTabListComponent_div_20_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 58);
    \u0275\u0275text(1, "Maximum 50 characters allowed.");
    \u0275\u0275elementEnd();
  }
}
function ServiceTabListComponent_div_20_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 58);
    \u0275\u0275text(1, "Service tab name is required.");
    \u0275\u0275elementEnd();
  }
}
function ServiceTabListComponent_div_20_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275listener("click", function ServiceTabListComponent_div_20_button_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(1, " Cancel ");
    \u0275\u0275elementEnd();
  }
}
function ServiceTabListComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275element(1, "div", 49);
    \u0275\u0275elementStart(2, "div", 50);
    \u0275\u0275listener("click", function ServiceTabListComponent_div_20_Template_div_click_2_listener($event) {
      \u0275\u0275restoreView(_r7);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(3, "h4", 51);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 52);
    \u0275\u0275twoWayListener("ngModelChange", function ServiceTabListComponent_div_20_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.newServiceTabName, $event) || (ctx_r2.newServiceTabName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function ServiceTabListComponent_div_20_Template_input_input_5_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onNameInputChange());
    })("keypress", function ServiceTabListComponent_div_20_Template_input_keypress_5_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.blockNumbersOnly($event));
    })("paste", function ServiceTabListComponent_div_20_Template_input_paste_5_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.handleNamePaste($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, ServiceTabListComponent_div_20_p_6_Template, 2, 0, "p", 53)(7, ServiceTabListComponent_div_20_p_7_Template, 2, 0, "p", 53);
    \u0275\u0275elementStart(8, "textarea", 54);
    \u0275\u0275twoWayListener("ngModelChange", function ServiceTabListComponent_div_20_Template_textarea_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.newServiceTabDescription, $event) || (ctx_r2.newServiceTabDescription = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 55)(10, "button", 56);
    \u0275\u0275listener("click", function ServiceTabListComponent_div_20_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.isViewMode ? ctx_r2.closeModal() : ctx_r2.saveServiceTab());
    });
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, ServiceTabListComponent_div_20_button_12_Template, 2, 0, "button", 57);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.isViewMode ? "View Service Tab" : ctx_r2.isEditMode ? "Edit Service Tab" : "Add Service Tab", " ");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newServiceTabName);
    \u0275\u0275property("readonly", ctx_r2.isViewMode || !ctx_r2.isEditMode && !ctx_r2.canAddSystemSettings || ctx_r2.isEditMode && !ctx_r2.canEditSystemSettings);
    \u0275\u0275attribute("maxlength", ctx_r2.isViewMode || !ctx_r2.isEditMode && !ctx_r2.canAddSystemSettings || ctx_r2.isEditMode && !ctx_r2.canEditSystemSettings ? 50 : null);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.maxlengthError);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.nameError);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.newServiceTabDescription);
    \u0275\u0275property("readonly", ctx_r2.isViewMode || !ctx_r2.isEditMode && !ctx_r2.canAddSystemSettings || ctx_r2.isEditMode && !ctx_r2.canEditSystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r2.isViewMode && (!ctx_r2.isEditMode && !ctx_r2.canAddSystemSettings || ctx_r2.isEditMode && !ctx_r2.canEditSystemSettings));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.isViewMode ? "Close" : ctx_r2.isEditMode ? "Update" : "Add", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isViewMode);
  }
}
function ServiceTabListComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275element(1, "div", 49);
    \u0275\u0275elementStart(2, "div", 50);
    \u0275\u0275listener("click", function ServiceTabListComponent_div_21_Template_div_click_2_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(3, "h4", 51);
    \u0275\u0275text(4, "Confirm Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Are you sure you want to delete ");
    \u0275\u0275elementStart(7, "b");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, "?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 55)(11, "button", 60);
    \u0275\u0275listener("click", function ServiceTabListComponent_div_21_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.confirmDelete());
    });
    \u0275\u0275text(12, "Yes, Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 59);
    \u0275\u0275listener("click", function ServiceTabListComponent_div_21_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDeleteModal());
    });
    \u0275\u0275text(14, "Cancel");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r2.selectedServiceTab == null ? null : ctx_r2.selectedServiceTab.name);
  }
}
var ServiceTabListComponent = class _ServiceTabListComponent {
  localService;
  serviceTabListService;
  alertsService;
  serviceSettingsService;
  permissionService;
  departmentService;
  router;
  alertOptions = {
    autoClose: true,
    keepAfterRouteChange: true
  };
  serviceTabs = [];
  // Add/Edit modal
  isModalOpen = false;
  isEditMode = false;
  newServiceTabName = "";
  newServiceTabDescription = "";
  editingIndex = null;
  nameError = false;
  maxlengthError = false;
  // Delete modal
  isDeleteModalOpen = false;
  selectedServiceTab = null;
  deleteIndex = null;
  member_id;
  hotel_id;
  selectedTab = null;
  services = [];
  // Newly added for loader
  isLoading = false;
  isLoadingServices = false;
  // View-only mode for modal
  isViewMode = false;
  departments = [];
  ngOnInit() {
    this.member_id = this.localService.get("MemberId");
    this.hotel_id = Number(this.localService.get("UserId"));
    if (this.member_id) {
      this.getServiceTabById(this.member_id);
      this.getDepartmentsById(this.member_id);
    }
  }
  constructor(localService, serviceTabListService, alertsService, serviceSettingsService, permissionService, departmentService, router) {
    this.localService = localService;
    this.serviceTabListService = serviceTabListService;
    this.alertsService = alertsService;
    this.serviceSettingsService = serviceSettingsService;
    this.permissionService = permissionService;
    this.departmentService = departmentService;
    this.router = router;
  }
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
        this.departments = allDepartments.map((dept) => dept.name);
      } else {
        this.departments = [];
      }
    }, (error) => {
      this.departments = [];
    });
  }
  navigateToAddService() {
    if (!this.selectedTab)
      return;
    this.router.navigate(["/add-new-service"], {
      state: {
        service_tab: this.selectedTab.name,
        from: "service-tab-list"
      }
    });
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
  getServiceTabById(memberId) {
    this.isLoading = true;
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: memberId
        }
      }
    };
    this.serviceTabListService.getAllServiceTabs(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.serviceTabs = resp.result.data;
        if (this.serviceTabs.length > 0) {
          const stillExists = this.selectedTab ? this.serviceTabs.find((tab) => tab.id === this.selectedTab.id) : null;
          if (stillExists) {
            this.selectedTab = stillExists;
          } else {
            this.selectedTab = this.serviceTabs[0];
          }
          this.getServicesByTab(this.selectedTab.name);
        } else {
          this.selectedTab = null;
          this.services = [];
        }
      } else {
        console.error("Failed to fetch service tab details:", resp.message);
        this.serviceTabs = [];
        this.selectedTab = null;
        this.services = [];
      }
      this.isLoading = false;
    }, (error) => {
      console.error("Error fetching service tab details:", error);
      this.serviceTabs = [];
      this.selectedTab = null;
      this.services = [];
      this.isLoading = false;
    });
  }
  onSelectServiceTab(tab) {
    if (this.selectedTab && this.selectedTab.id === tab.id) {
      this.selectedTab = null;
      this.services = [];
      return;
    }
    this.selectedTab = tab;
    this.getServicesByTab(tab.name);
  }
  getServicesByTab(serviceTabName) {
    this.isLoadingServices = true;
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: this.member_id,
          service_tab: serviceTabName
        }
      }
    };
    this.serviceSettingsService.getServiceByid(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.services = (resp.result.data || []).filter((service) => service.is_active === true);
      } else {
        this.alertsService.error(resp.message, this.alertOptions);
      }
      this.isLoadingServices = false;
    }, (err) => {
      this.services = [];
      this.alertsService.error(err || "Failed to load services", this.alertOptions);
      this.isLoadingServices = false;
    });
  }
  saveServiceTab() {
    if (this.isViewMode) {
      return;
    }
    const name = this.newServiceTabName.trim();
    const description = this.newServiceTabDescription.trim();
    if (!name) {
      this.nameError = true;
      return;
    }
    if (this.isEditMode && this.editingIndex !== null) {
      this.updateServiceTabs(name, description);
    } else {
      this.createServiceTabs(name, description);
    }
  }
  // Creation methods
  openAddModal() {
    this.isModalOpen = true;
    this.isEditMode = false;
    this.isViewMode = false;
    this.newServiceTabName = "";
    this.newServiceTabDescription = "";
    this.nameError = false;
    this.maxlengthError = false;
  }
  createServiceTabs(name, description) {
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        creation: {
          customer_id: this.hotel_id,
          member_id: this.member_id,
          name,
          description
        }
      }
    };
    this.serviceTabListService.createServiceTab(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.alertsService.success("Service tab created successfully!", this.alertOptions);
        this.closeModal();
        this.getServiceTabById(this.member_id);
      } else if (resp.success === 0 && resp.status_code === 200) {
        this.alertsService.error(resp.message, this.alertOptions);
      } else {
        this.alertsService.error(resp.message, this.alertOptions);
      }
    }, (error) => {
      this.alertsService.error("Error creating service tab!", this.alertOptions);
    });
  }
  // Update methods
  openEditModal(serviceTab, index) {
    this.isModalOpen = true;
    this.isEditMode = true;
    this.isViewMode = false;
    this.newServiceTabName = serviceTab.name;
    this.newServiceTabDescription = serviceTab.description || "";
    this.editingIndex = index;
    this.nameError = false;
    this.maxlengthError = false;
  }
  openViewModal(serviceTab, index) {
    this.isModalOpen = true;
    this.isEditMode = false;
    this.isViewMode = true;
    this.newServiceTabName = serviceTab.name;
    this.newServiceTabDescription = serviceTab.description || "";
    this.editingIndex = index;
    this.nameError = false;
    this.maxlengthError = false;
  }
  updateServiceTabs(name, description) {
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          id: this.editingIndex
        }
      },
      payload: {
        updation: {
          name,
          description,
          member_id: this.member_id,
          customer_id: this.hotel_id
        }
      }
    };
    this.serviceTabListService.updateServiceTab(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.alertsService.success("Service tab updated successfully!", this.alertOptions);
        this.closeModal();
        this.getServiceTabById(this.member_id);
      } else if (resp.success === 0 && resp.status_code === 200) {
        this.alertsService.error(resp.message, this.alertOptions);
      } else {
        this.alertsService.error(resp.message, this.alertOptions);
      }
    }, (error) => {
      this.alertsService.error("Error updating service tab!", this.alertOptions);
    });
  }
  closeModal() {
    this.isModalOpen = false;
    this.newServiceTabName = "";
    this.newServiceTabDescription = "";
    this.editingIndex = null;
    this.nameError = false;
    this.maxlengthError = false;
  }
  // Hide error message as soon as user types
  onNameInputChange() {
    if (this.newServiceTabName.trim()) {
      this.nameError = false;
    }
    if (this.newServiceTabName.length >= 50) {
      this.maxlengthError = true;
    } else {
      this.maxlengthError = false;
    }
  }
  // Delete methods
  openDeleteModal(serviceTab, index) {
    this.selectedServiceTab = serviceTab;
    this.deleteIndex = index;
    this.isDeleteModalOpen = true;
  }
  closeDeleteModal() {
    this.isDeleteModalOpen = false;
    this.selectedServiceTab = null;
    this.deleteIndex = null;
  }
  confirmDelete() {
    if (this.deleteIndex !== null) {
      this.deleteServiceTabs(this.deleteIndex);
    }
    this.closeDeleteModal();
  }
  deleteServiceTabs(deleteIndex) {
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          id: deleteIndex
        }
      },
      payload: {}
    };
    this.serviceTabListService.deleteServiceTab(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.alertsService.success("Service tab deleted successfully!", this.alertOptions);
        this.getServiceTabById(this.member_id);
      } else {
        this.alertsService.error("Failed to delete service tab!", this.alertOptions);
      }
    }, (error) => {
      this.alertsService.error("Error deleting service tab!", this.alertOptions);
    });
  }
  //newly added for handle text input only
  restrictSpecialChars(event) {
    const allowedkeys = /^[a-zA-Z]$/;
    const controlKeys = [
      "Backspace",
      "Tab",
      "Enter",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "Delete"
    ];
    if (event.ctrlKey || event.metaKey)
      return;
    if (controlKeys.includes(event.key))
      return;
    if (!allowedkeys.test(event.key)) {
      event.preventDefault();
    }
  }
  // Block only digits 0-9
  blockNumbersOnly(event) {
    const allowed = /^[^0-9]$/;
    const controlKeys = [
      "Backspace",
      "Tab",
      "Enter",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "Delete"
    ];
    if (event.ctrlKey || event.metaKey)
      return;
    if (controlKeys.includes(event.key))
      return;
    if (!allowed.test(event.key)) {
      event.preventDefault();
    }
  }
  // Filter out numeric characters during paste
  handleNamePaste(event) {
    const pastedData = event.clipboardData?.getData("text") || "";
    if (/[0-9]/.test(pastedData)) {
      event.preventDefault();
      return;
    }
    if (this.newServiceTabName.length + pastedData.length > 50) {
      this.maxlengthError = true;
    }
  }
  static \u0275fac = function ServiceTabListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServiceTabListComponent)(\u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(ServiceTabListService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(ServiceSettingsService), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(DepartmentListService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ServiceTabListComponent, selectors: [["app-service-tab-list"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 22, vars: 5, consts: [["noDept", ""], [1, "main"], [1, "centered-container"], [1, "header-section"], [1, "title", "mb-0"], [1, "intro", "mb-1"], [1, "guest-app-hint", "mb-1"], [1, "fa-solid", "fa-circle-info"], [1, "add-department-section"], [1, "add-btn", 3, "click", "disabled"], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "department-list", 4, "ngIf"], ["class", "modal-wrapper", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "department-list"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-4"], [1, "sub-title"], [1, "service-hint"], [1, "fa-solid", "fa-hand-pointer"], ["class", "dept-grid", 4, "ngIf", "ngIfElse"], ["class", "service-list", 4, "ngIf"], [1, "dept-grid"], ["class", "dept-card", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "dept-card", 3, "click"], [1, "dept-info"], [1, "dept-name"], [1, "actions"], ["title", "View", 1, "view-btn", 3, "click", "disabled"], [1, "fa-regular", "fa-eye"], ["title", "Edit", 1, "edit-btn", 3, "click", "disabled"], ["title", "Delete", 1, "delete-btn", 3, "click", "disabled"], [1, "fa-solid", "fa-trash"], [1, "no-dept"], [1, "service-list"], [1, "service-title", "mb-0"], ["class", "d-flex justify-content-center align-items-center py-5", 4, "ngIf"], ["class", "service-grid", 4, "ngIf"], [4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", "py-5"], ["role", "status", 1, "spinner-border", "spinner-border-sm", 2, "color", "#800020"], [1, "mt-2", "text-muted", 2, "font-size", "14px"], [1, "service-grid"], ["class", "service-card", 4, "ngFor", "ngForOf"], [1, "service-card"], [1, "modal-wrapper"], [1, "modal-backdrop"], [1, "modal-content", 3, "click"], [1, "modal-title"], ["type", "text", "placeholder", "Enter service tab name", "maxlength", "50", 1, "dept-input", 3, "ngModelChange", "input", "keypress", "paste", "ngModel", "readonly"], ["class", "error-text", 4, "ngIf"], ["placeholder", "Enter description (optional)", "rows", "3", 1, "dept-input", 3, "ngModelChange", "ngModel", "readonly"], [1, "modal-actions"], [1, "save-btn", 3, "click", "disabled"], ["class", "cancel-btn", 3, "click", 4, "ngIf"], [1, "error-text"], [1, "cancel-btn", 3, "click"], [1, "save-btn", 3, "click"]], template: function ServiceTabListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "div")(5, "h4", 4);
      \u0275\u0275text(6, "Service Tab Management");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8, " Manage your tabs \u2014 add, edit, or remove existing ones easily. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 6);
      \u0275\u0275element(10, "i", 7);
      \u0275\u0275text(11, " Service tabs created here will be displayed in the ");
      \u0275\u0275elementStart(12, "b");
      \u0275\u0275text(13, "Guest App");
      \u0275\u0275elementEnd();
      \u0275\u0275text(14, " for listing services under each tab. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "div", 8)(16, "button", 9);
      \u0275\u0275listener("click", function ServiceTabListComponent_Template_button_click_16_listener() {
        return ctx.canAddSystemSettings ? ctx.openAddModal() : null;
      });
      \u0275\u0275text(17, " + Add Service Tab ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(18, ServiceTabListComponent_div_18_Template, 7, 0, "div", 10)(19, ServiceTabListComponent_div_19_Template, 14, 3, "div", 11);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(20, ServiceTabListComponent_div_20_Template, 13, 11, "div", 12)(21, ServiceTabListComponent_div_21_Template, 15, 1, "div", 12);
    }
    if (rf & 2) {
      \u0275\u0275advance(16);
      \u0275\u0275property("disabled", !ctx.canAddSystemSettings || !ctx.canReadSystemSettings);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.serviceTabs.length > 0 && !ctx.isLoading && ctx.canReadSystemSettings);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isDeleteModalOpen);
    }
  }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, MaxLengthValidator, NgModel, CommonModule, NgForOf, NgIf, AlertsComponent], styles: ['\n\nbody[_ngcontent-%COMP%] {\n  font-family: "Urbanist", sans-serif;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  min-height: 100vh;\n  width: 95%;\n  margin: 20px auto;\n  padding: 30px;\n  border-radius: 10px;\n  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);\n}\n.header-section[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 10px;\n}\n.intro[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #827f7f;\n}\n.add-btn[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: #fff;\n  border: none;\n  padding: 10px 18px;\n  font-size: 14px;\n  border-radius: 8px;\n  cursor: pointer;\n  font-weight: 600;\n  transition: background-color 0.3s ease;\n}\n.add-btn[_ngcontent-%COMP%]:hover {\n  background-color: #a02740;\n}\n.sub-title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  margin-bottom: 0 !important;\n}\n.dept-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n  gap: 15px;\n  margin-top: 10px;\n}\n.dept-card[_ngcontent-%COMP%] {\n  background-color: #f9f4f4;\n  border-left: 4px solid #800020;\n  border-radius: 8px;\n  padding: 6px 12px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n  cursor: pointer;\n}\n.dept-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 3px 8px rgba(128, 0, 32, 0.15);\n}\n.dept-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  margin-right: 10px;\n}\n.dept-name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: #1a1a1a;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  display: block;\n}\n.error-text[_ngcontent-%COMP%] {\n  color: #d00000 !important;\n  font-size: 13px !important;\n  margin-top: -10px !important;\n  margin-bottom: 10px !important;\n  font-weight: 500;\n}\n.dept-desc[_ngcontent-%COMP%] {\n  display: block;\n  color: #555;\n  font-size: 13px;\n  margin-top: 3px;\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.edit-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #800020;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n}\n.delete-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #800020;\n  font-size: 12px;\n  cursor: pointer;\n  transition: color 0.2s ease;\n}\n.delete-btn[_ngcontent-%COMP%]:hover {\n  color: #a02740;\n}\n.view-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #800020;\n  font-size: 13px;\n  cursor: pointer;\n}\n.add-btn[_ngcontent-%COMP%]:disabled, \n.edit-btn[_ngcontent-%COMP%]:disabled, \n.delete-btn[_ngcontent-%COMP%]:disabled, \n.view-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.no-dept[_ngcontent-%COMP%] {\n  color: #666;\n  font-style: italic;\n  margin-top: 5px;\n  font-size: 15px;\n}\n.modal-wrapper[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  z-index: 2000;\n}\n.modal-backdrop[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(26, 26, 26, 0.5);\n}\n.modal-content[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  background: #ffffff;\n  border-radius: 10px;\n  padding: 25px;\n  width: 90%;\n  max-width: 400px;\n  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);\n  animation: _ngcontent-%COMP%_fadeIn 0.25s ease;\n  z-index: 2001;\n}\n.modal-title[_ngcontent-%COMP%] {\n  color: #800020;\n  font-size: 18px;\n  font-weight: 700;\n  margin-bottom: 15px;\n}\n.dept-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid #ccc;\n  border-radius: 8px;\n  margin-bottom: 10px;\n  font-size: 14px;\n  outline: none;\n}\n.dept-input[readonly][_ngcontent-%COMP%] {\n  background-color: #f5f5f5;\n  cursor: not-allowed;\n}\n.modal-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #1a1a1a;\n  margin-bottom: 10px;\n}\n.modal-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n}\n.save-btn[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: #fff;\n  border: none;\n  padding: 8px 16px;\n  font-size: 14px;\n  border-radius: 8px;\n  cursor: pointer;\n  font-weight: 600;\n  transition: background-color 0.3s ease;\n}\n.save-btn[_ngcontent-%COMP%]:hover {\n  background-color: #a02740;\n}\n.cancel-btn[_ngcontent-%COMP%] {\n  background-color: #ddd;\n  color: #1a1a1a;\n  border: none;\n  padding: 8px 16px;\n  font-size: 14px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n.cancel-btn[_ngcontent-%COMP%]:hover {\n  background-color: #ccc;\n}\n.service-hint[_ngcontent-%COMP%] {\n  padding: 5px 10px;\n  background: #fff6f8;\n  border: 1px dashed #800020;\n  border-radius: 10px;\n  color: #800020;\n  font-size: 13px;\n  font-weight: 500;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.service-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.guest-app-hint[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 6px;\n  padding: 6px 12px;\n  color: #6d5000;\n  border-left: 4px solid #f9a825;\n  border-radius: 8px;\n  background-color: #fff8e1;\n  font-size: 13px;\n  font-weight: 500;\n}\n.guest-app-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n  flex-shrink: 0;\n  color: #f9a825;\n}\n.dept-card.active[_ngcontent-%COMP%] {\n  background-color: #f0cbd5;\n  border-left: 4px solid #a02740;\n}\n.service-list[_ngcontent-%COMP%] {\n  margin-top: 25px;\n}\n.service-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  margin-bottom: 10px;\n}\n.service-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n  gap: 14px;\n}\n.service-card[_ngcontent-%COMP%] {\n  background-color: #f9f4f4;\n  border: 2px solid #800020;\n  border-radius: 8px;\n  padding: 6px 12px;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.service-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);\n}\n.service-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 14px;\n  display: block;\n  margin-bottom: 4px;\n}\n.service-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #777;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translate(-50%, -48%);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, -50%);\n  }\n}\n/*# sourceMappingURL=service-tab-list.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ServiceTabListComponent, { className: "ServiceTabListComponent", filePath: "src\\app\\service-tab-list\\service-tab-list.component.ts", lineNumber: 28 });
})();

// src/app/service-tab-list/service-tab-list-routing.module.ts
var routes = [
  { path: "", component: ServiceTabListComponent }
];
var ServiceTabListRoutingModule = class _ServiceTabListRoutingModule {
  static \u0275fac = function ServiceTabListRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServiceTabListRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ServiceTabListRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/service-tab-list/service-tab-list.module.ts
var ServiceTabListModule = class _ServiceTabListModule {
  static \u0275fac = function ServiceTabListModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServiceTabListModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ServiceTabListModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    ServiceTabListComponent,
    ServiceTabListRoutingModule
  ] });
};
export {
  ServiceTabListModule
};
//# sourceMappingURL=chunk-NLS6A4NB.js.map
