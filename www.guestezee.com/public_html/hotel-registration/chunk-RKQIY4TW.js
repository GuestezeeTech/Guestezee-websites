import {
  RoleService
} from "./chunk-LPPAY7TE.js";
import {
  UserAccessService
} from "./chunk-HHE75IAW.js";
import "./chunk-FHYLZMO2.js";
import {
  LoaderService
} from "./chunk-6NCVMJYT.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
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
  ENDPOINTS,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  ActivatedRoute,
  CommonModule,
  NgClass,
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
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-RCNFPG3S.js";
import "./chunk-QAWDIRWS.js";

// src/app/user-access/role/role.component.ts
var _c0 = (a0, a1, a2) => ({ cursor: a0, fontSize: "25px", marginLeft: "8px", color: a1, opacity: a2 });
var _c1 = (a0, a1) => ({ cursor: a0, opacity: a1 });
function RoleComponent_div_14_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Please enter role Name.");
    \u0275\u0275elementEnd();
  }
}
function RoleComponent_div_14_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "role Name should not be less than 3 characters.");
    \u0275\u0275elementEnd();
  }
}
function RoleComponent_div_14_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "role Name should not be more than 40 characters.");
    \u0275\u0275elementEnd();
  }
}
function RoleComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275template(1, RoleComponent_div_14_div_1_Template, 2, 0, "div", 45)(2, RoleComponent_div_14_div_2_Template, 2, 0, "div", 45)(3, RoleComponent_div_14_div_3_Template, 2, 0, "div", 45);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["role_name"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["role_name"].errors["minlength"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["role_name"].errors["maxlength"]);
  }
}
function RoleComponent_div_283_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "button", 46);
    \u0275\u0275listener("click", function RoleComponent_div_283_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveForm());
    });
    \u0275\u0275text(2, "Save");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isViewMode)("ngStyle", \u0275\u0275pureFunction2(2, _c1, ctx_r1.isViewMode ? "not-allowed" : "pointer", ctx_r1.isViewMode ? 0.8 : 1));
  }
}
function RoleComponent_div_284_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 47)(1, "button", 46);
    \u0275\u0275listener("click", function RoleComponent_div_284_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveFormChanges());
    });
    \u0275\u0275text(2, "Save Changes");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isViewMode)("ngStyle", \u0275\u0275pureFunction2(2, _c1, ctx_r1.isViewMode ? "not-allowed" : "pointer", ctx_r1.isViewMode ? 0.6 : 1));
  }
}
function RoleComponent_div_285_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48)(1, "div", 49)(2, "h2", 50);
    \u0275\u0275text(3, "Are you sure you want to exit?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 51);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 52)(7, "button", 53);
    \u0275\u0275listener("click", function RoleComponent_div_285_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeExitModal());
    });
    \u0275\u0275text(8, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 54);
    \u0275\u0275listener("click", function RoleComponent_div_285_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelForm());
    });
    \u0275\u0275text(10, " Exit ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.enableEdit ? "Any unsaved changes will be lost." : "Entered details will be lost.");
  }
}
var RoleComponent = class _RoleComponent {
  roleService;
  formBuilder;
  router;
  userAccessService;
  localService;
  authTokenService;
  loaderService;
  alertService;
  routeUrl;
  roles = [];
  isStandardRole = true;
  isActive = true;
  showAddRoleForm = false;
  validateForm = false;
  dashboardForm;
  overviewDashboardForm;
  fbDashboardForm;
  hkDashboardForm;
  foDashboardForm;
  // customersForm !: FormGroup;
  paymentForm;
  systemSettingsForm;
  // marketingForm !: FormGroup;
  hotelsForm;
  taskManagementForm;
  bookingsForm;
  guestsForm;
  // restaurantsForm !: FormGroup;
  outletsForm;
  userAccessForm;
  roleForm;
  editScreen = false;
  eventlistForm;
  authorizationForm;
  storeSetupForm;
  storeFrontForm;
  featuresForm;
  duePaymentsForm;
  enableEdit = false;
  showalertmsg = true;
  isExitModalOpen = false;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  alertOptions = {
    autoClose: true,
    keepAfterRouteChange: true
  };
  roleName = null;
  roleId;
  // Newly added
  memberId;
  // View-only mode (when opened from eye icon)
  isViewMode = false;
  constructor(roleService, formBuilder, router, userAccessService, localService, authTokenService, loaderService, alertService, routeUrl) {
    this.roleService = roleService;
    this.formBuilder = formBuilder;
    this.router = router;
    this.userAccessService = userAccessService;
    this.localService = localService;
    this.authTokenService = authTokenService;
    this.loaderService = loaderService;
    this.alertService = alertService;
    this.routeUrl = routeUrl;
  }
  ngOnInit() {
    const navState = window.history.state;
    this.isViewMode = navState?.mode === "view";
    this.roleName = this.localService.get("roleName");
    this.roleService.clearAdminFormEvent();
    this.roleForm = new FormGroup({
      role_name: this.formBuilder.control("", [Validators.required, Validators.maxLength(40)]),
      is_standard: this.formBuilder.control(true),
      is_active: this.formBuilder.control(false)
    });
    this.dashboardForm = new FormGroup({
      create: this.formBuilder.control(false),
      edit: this.formBuilder.control(false),
      read: this.formBuilder.control(false),
      delete: this.formBuilder.control(false),
      all: this.formBuilder.control(false)
    });
    this.overviewDashboardForm = this.createModulePermissionForm();
    this.fbDashboardForm = this.createModulePermissionForm();
    this.hkDashboardForm = this.createModulePermissionForm();
    this.foDashboardForm = this.createModulePermissionForm();
    this.paymentForm = new FormGroup({
      create: this.formBuilder.control(false),
      edit: this.formBuilder.control(false),
      read: this.formBuilder.control(false),
      delete: this.formBuilder.control(false),
      all: this.formBuilder.control(false)
    });
    this.userAccessForm = new FormGroup({
      create: this.formBuilder.control(false),
      edit: this.formBuilder.control(false),
      read: this.formBuilder.control(false),
      delete: this.formBuilder.control(false),
      all: this.formBuilder.control(false)
    });
    this.systemSettingsForm = new FormGroup({
      create: this.formBuilder.control(false),
      edit: this.formBuilder.control(false),
      read: this.formBuilder.control(false),
      delete: this.formBuilder.control(false),
      all: this.formBuilder.control(false)
    });
    this.hotelsForm = new FormGroup({
      create: this.formBuilder.control(false),
      edit: this.formBuilder.control(false),
      read: this.formBuilder.control(false),
      delete: this.formBuilder.control(false),
      all: this.formBuilder.control(false)
    });
    this.taskManagementForm = new FormGroup({
      create: this.formBuilder.control(false),
      edit: this.formBuilder.control(false),
      read: this.formBuilder.control(false),
      delete: this.formBuilder.control(false),
      all: this.formBuilder.control(false)
    });
    this.bookingsForm = new FormGroup({
      create: this.formBuilder.control(false),
      edit: this.formBuilder.control(false),
      read: this.formBuilder.control(false),
      delete: this.formBuilder.control(false),
      all: this.formBuilder.control(false)
    });
    this.guestsForm = new FormGroup({
      create: this.formBuilder.control(false),
      edit: this.formBuilder.control(false),
      read: this.formBuilder.control(false),
      delete: this.formBuilder.control(false),
      all: this.formBuilder.control(false)
    });
    this.outletsForm = new FormGroup({
      create: this.formBuilder.control(false),
      edit: this.formBuilder.control(false),
      read: this.formBuilder.control(false),
      delete: this.formBuilder.control(false),
      all: this.formBuilder.control(false)
    });
    this.featuresForm = new FormGroup({
      create: this.formBuilder.control(false),
      edit: this.formBuilder.control(false),
      read: this.formBuilder.control(false),
      delete: this.formBuilder.control(false),
      all: this.formBuilder.control(false)
    });
    this.duePaymentsForm = new FormGroup({
      create: this.formBuilder.control({ value: false, disabled: true }),
      edit: this.formBuilder.control({ value: false, disabled: true }),
      read: this.formBuilder.control(false),
      delete: this.formBuilder.control({ value: false, disabled: true }),
      all: this.formBuilder.control({ value: false, disabled: true })
    });
    if (this.router.snapshot.params["id"] !== void 0) {
      this.roleId = this.router.snapshot.params["id"];
      this.setInitialValues(this.roleId);
    } else {
      this.editScreen = false;
    }
    if (this.isViewMode) {
      this.roleForm.disable({ emitEvent: false });
      this.dashboardForm.disable({ emitEvent: false });
      this.overviewDashboardForm.disable({ emitEvent: false });
      this.fbDashboardForm.disable({ emitEvent: false });
      this.hkDashboardForm.disable({ emitEvent: false });
      this.foDashboardForm.disable({ emitEvent: false });
      this.paymentForm.disable({ emitEvent: false });
      this.userAccessForm.disable({ emitEvent: false });
      this.systemSettingsForm.disable({ emitEvent: false });
      this.hotelsForm.disable({ emitEvent: false });
      this.taskManagementForm.disable({ emitEvent: false });
      this.bookingsForm.disable({ emitEvent: false });
      this.guestsForm.disable({ emitEvent: false });
      this.outletsForm.disable({ emitEvent: false });
      this.featuresForm.disable({ emitEvent: false });
      this.duePaymentsForm.disable({ emitEvent: false });
    }
    this.memberId = this.localService.get("MemberId");
  }
  get f() {
    return this.roleForm.controls;
  }
  createModulePermissionForm() {
    return new FormGroup({
      create: this.formBuilder.control(false),
      edit: this.formBuilder.control(false),
      read: this.formBuilder.control(false),
      delete: this.formBuilder.control(false),
      all: this.formBuilder.control(false)
    });
  }
  hasAnyPermissionOnForm(form) {
    const v = form.value;
    return !!(v.create || v.edit || v.read || v.delete);
  }
  modulePermissionEntry(moduleName, form) {
    return {
      module_name: moduleName,
      permission: {
        has_add_permission: form.value.create,
        has_edit_permission: form.value.edit,
        has_read_permission: form.value.read,
        has_delete_permission: form.value.delete
      }
    };
  }
  applyModuleFromRole(form, toggleKey, element) {
    form.controls["create"].setValue(element.permission.has_add_permission);
    form.controls["edit"].setValue(element.permission.has_edit_permission);
    form.controls["read"].setValue(element.permission.has_read_permission);
    form.controls["delete"].setValue(element.permission.has_delete_permission);
    this.allOptionsToggle(toggleKey);
  }
  resetModuleForm(form) {
    form.controls["create"].setValue(false);
    form.controls["edit"].setValue(false);
    form.controls["read"].setValue(false);
    form.controls["delete"].setValue(false);
    form.controls["all"].setValue(false);
  }
  syncModuleAllToggle(form, allOption, specOption, option) {
    if (option === allOption) {
      const isAllChecked = form.controls["all"].value;
      form.controls["create"].setValue(isAllChecked);
      form.controls["edit"].setValue(isAllChecked);
      form.controls["read"].setValue(isAllChecked);
      form.controls["delete"].setValue(isAllChecked);
    } else if (option === specOption) {
      const { create, edit, read, delete: del } = form.value;
      form.controls["all"].setValue(create && edit && read && del);
    }
  }
  // For checking all options in modules (your original logic, kept as‑is)
  allOptions(option) {
    if (option === "dashboard") {
      this.dashboardForm.controls["create"].setValue(true);
      this.dashboardForm.controls["edit"].setValue(true);
      this.dashboardForm.controls["read"].setValue(true);
      this.dashboardForm.controls["delete"].setValue(true);
    } else if (option === "specDashboard") {
      this.dashboardForm.controls["all"].setValue(false);
    } else if (option === "payment") {
      this.paymentForm.controls["create"].setValue(true);
      this.paymentForm.controls["edit"].setValue(true);
      this.paymentForm.controls["read"].setValue(true);
      this.paymentForm.controls["delete"].setValue(true);
    } else if (option === "specPayment") {
      this.paymentForm.controls["all"].setValue(false);
    } else if (option === "systemSettings") {
      this.systemSettingsForm.controls["create"].setValue(true);
      this.systemSettingsForm.controls["edit"].setValue(true);
      this.systemSettingsForm.controls["read"].setValue(true);
      this.systemSettingsForm.controls["delete"].setValue(true);
    } else if (option === "specSystemSettings") {
      this.systemSettingsForm.controls["all"].setValue(false);
    } else if (option === "userAccess") {
      this.userAccessForm.controls["create"].setValue(true);
      this.userAccessForm.controls["edit"].setValue(true);
      this.userAccessForm.controls["read"].setValue(true);
      this.userAccessForm.controls["delete"].setValue(true);
    } else if (option === "specUserAccess") {
      this.userAccessForm.controls["all"].setValue(false);
    } else if (option === "hotel") {
      this.hotelsForm.controls["create"].setValue(true);
      this.hotelsForm.controls["edit"].setValue(true);
      this.hotelsForm.controls["read"].setValue(true);
      this.hotelsForm.controls["delete"].setValue(true);
    } else if (option === "specHotel") {
      this.hotelsForm.controls["all"].setValue(false);
    } else if (option === "taskManagement") {
      this.taskManagementForm.controls["create"].setValue(true);
      this.taskManagementForm.controls["edit"].setValue(true);
      this.taskManagementForm.controls["read"].setValue(true);
      this.taskManagementForm.controls["delete"].setValue(true);
    } else if (option === "specTaskManagement") {
      this.taskManagementForm.controls["all"].setValue(false);
    } else if (option === "bookings") {
      this.bookingsForm.controls["create"].setValue(true);
      this.bookingsForm.controls["edit"].setValue(true);
      this.bookingsForm.controls["read"].setValue(true);
      this.bookingsForm.controls["delete"].setValue(true);
    } else if (option === "bookings") {
      this.bookingsForm.controls["all"].setValue(false);
    } else if (option === "guests") {
      this.guestsForm.controls["create"].setValue(true);
      this.guestsForm.controls["edit"].setValue(true);
      this.guestsForm.controls["read"].setValue(true);
      this.guestsForm.controls["delete"].setValue(true);
    } else if (option === "specGuests") {
      this.guestsForm.controls["all"].setValue(false);
    } else if (option === "outlets") {
      this.outletsForm.controls["create"].setValue(true);
      this.outletsForm.controls["edit"].setValue(true);
      this.outletsForm.controls["read"].setValue(true);
      this.outletsForm.controls["delete"].setValue(true);
    } else if (option === "specOutlets") {
      this.outletsForm.controls["all"].setValue(false);
    } else if (option === "features") {
      this.featuresForm.controls["create"].setValue(true);
      this.featuresForm.controls["edit"].setValue(true);
      this.featuresForm.controls["read"].setValue(true);
      this.featuresForm.controls["delete"].setValue(true);
    } else if (option === "specFeatures") {
      this.featuresForm.controls["all"].setValue(false);
    }
  }
  // New function: full toggle behavior (checks/unchecks all + syncs "All" with row)
  allOptionsToggle(option) {
    if (option === "dashboard") {
      const isAllChecked = this.dashboardForm.controls["all"].value;
      this.dashboardForm.controls["create"].setValue(isAllChecked);
      this.dashboardForm.controls["edit"].setValue(isAllChecked);
      this.dashboardForm.controls["read"].setValue(isAllChecked);
      this.dashboardForm.controls["delete"].setValue(isAllChecked);
    } else if (option === "specdashboard") {
      const { create, edit, read, delete: del } = this.dashboardForm.value;
      const allSelected = create && edit && read && del;
      this.dashboardForm.controls["all"].setValue(allSelected);
    } else if (option === "payment") {
      const isAllChecked = this.paymentForm.controls["all"].value;
      this.paymentForm.controls["create"].setValue(isAllChecked);
      this.paymentForm.controls["edit"].setValue(isAllChecked);
      this.paymentForm.controls["read"].setValue(isAllChecked);
      this.paymentForm.controls["delete"].setValue(isAllChecked);
    } else if (option === "specPayment") {
      const { create, edit, read, delete: del } = this.paymentForm.value;
      const allSelected = create && edit && read && del;
      this.paymentForm.controls["all"].setValue(allSelected);
    } else if (option === "systemSettings") {
      const isAllChecked = this.systemSettingsForm.controls["all"].value;
      this.systemSettingsForm.controls["create"].setValue(isAllChecked);
      this.systemSettingsForm.controls["edit"].setValue(isAllChecked);
      this.systemSettingsForm.controls["read"].setValue(isAllChecked);
      this.systemSettingsForm.controls["delete"].setValue(isAllChecked);
    } else if (option === "specSystemSettings") {
      const { create, edit, read, delete: del } = this.systemSettingsForm.value;
      const allSelected = create && edit && read && del;
      this.systemSettingsForm.controls["all"].setValue(allSelected);
    } else if (option === "userAccess") {
      const isAllChecked = this.userAccessForm.controls["all"].value;
      this.userAccessForm.controls["create"].setValue(isAllChecked);
      this.userAccessForm.controls["edit"].setValue(isAllChecked);
      this.userAccessForm.controls["read"].setValue(isAllChecked);
      this.userAccessForm.controls["delete"].setValue(isAllChecked);
    } else if (option === "specUserAccess") {
      const { create, edit, read, delete: del } = this.userAccessForm.value;
      const allSelected = create && edit && read && del;
      this.userAccessForm.controls["all"].setValue(allSelected);
    } else if (option === "hotel") {
      const isAllChecked = this.hotelsForm.controls["all"].value;
      this.hotelsForm.controls["create"].setValue(isAllChecked);
      this.hotelsForm.controls["edit"].setValue(isAllChecked);
      this.hotelsForm.controls["read"].setValue(isAllChecked);
      this.hotelsForm.controls["delete"].setValue(isAllChecked);
    } else if (option === "specHotel") {
      const { create, edit, read, delete: del } = this.hotelsForm.value;
      const allSelected = create && edit && read && del;
      this.hotelsForm.controls["all"].setValue(allSelected);
    } else if (option === "taskManagement") {
      const isAllChecked = this.taskManagementForm.controls["all"].value;
      this.taskManagementForm.controls["create"].setValue(isAllChecked);
      this.taskManagementForm.controls["edit"].setValue(isAllChecked);
      this.taskManagementForm.controls["read"].setValue(isAllChecked);
      this.taskManagementForm.controls["delete"].setValue(isAllChecked);
    } else if (option === "specTaskManagement") {
      const { create, edit, read, delete: del } = this.taskManagementForm.value;
      const allSelected = create && edit && read && del;
      this.taskManagementForm.controls["all"].setValue(allSelected);
    } else if (option === "bookings") {
      const isAllChecked = this.bookingsForm.controls["all"].value;
      this.bookingsForm.controls["create"].setValue(isAllChecked);
      this.bookingsForm.controls["edit"].setValue(isAllChecked);
      this.bookingsForm.controls["read"].setValue(isAllChecked);
      this.bookingsForm.controls["delete"].setValue(isAllChecked);
    } else if (option === "specBookings") {
      const { create, edit, read, delete: del } = this.bookingsForm.value;
      const allSelected = create && edit && read && del;
      this.bookingsForm.controls["all"].setValue(allSelected);
    } else if (option === "guests") {
      const isAllChecked = this.guestsForm.controls["all"].value;
      this.guestsForm.controls["create"].setValue(isAllChecked);
      this.guestsForm.controls["edit"].setValue(isAllChecked);
      this.guestsForm.controls["read"].setValue(isAllChecked);
      this.guestsForm.controls["delete"].setValue(isAllChecked);
    } else if (option === "specGuests") {
      const { create, edit, read, delete: del } = this.guestsForm.value;
      const allSelected = create && edit && read && del;
      this.guestsForm.controls["all"].setValue(allSelected);
    } else if (option === "outlets") {
      const isAllChecked = this.outletsForm.controls["all"].value;
      this.outletsForm.controls["create"].setValue(isAllChecked);
      this.outletsForm.controls["edit"].setValue(isAllChecked);
      this.outletsForm.controls["read"].setValue(isAllChecked);
      this.outletsForm.controls["delete"].setValue(isAllChecked);
    } else if (option === "specOutlets") {
      const { create, edit, read, delete: del } = this.outletsForm.value;
      const allSelected = create && edit && read && del;
      this.outletsForm.controls["all"].setValue(allSelected);
    } else if (option === "features") {
      const isAllChecked = this.featuresForm.controls["all"].value;
      this.featuresForm.controls["create"].setValue(isAllChecked);
      this.featuresForm.controls["edit"].setValue(isAllChecked);
      this.featuresForm.controls["read"].setValue(isAllChecked);
      this.featuresForm.controls["delete"].setValue(isAllChecked);
    } else if (option === "specFeatures") {
      const { create, edit, read, delete: del } = this.featuresForm.value;
      const allSelected = create && edit && read && del;
      this.featuresForm.controls["all"].setValue(allSelected);
    }
    this.syncModuleAllToggle(this.overviewDashboardForm, "overviewDashboard", "specOverviewDashboard", option);
    this.syncModuleAllToggle(this.fbDashboardForm, "fbDashboard", "specFbDashboard", option);
    this.syncModuleAllToggle(this.hkDashboardForm, "hkDashboard", "specHkDashboard", option);
    this.syncModuleAllToggle(this.foDashboardForm, "foDashboard", "specFoDashboard", option);
  }
  // For setting existing values
  setInitialValues(roleId) {
    this.roleId = roleId;
    let jsonObj = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": {
          "id": Number(roleId)
        }
      }
    };
    this.loaderService.emitLoading();
    this.roleService.postApiCall(jsonObj, ENDPOINTS.GETBYID_ROLES).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp.success === 1 && resp.status_code === 200) {
        let respData = resp.result.data[0];
        this.roleForm.controls["role_name"].setValue(respData.name);
        this.roleForm.controls["is_standard"].setValue(true);
        this.roleForm.controls["is_active"].setValue(respData.is_active);
        respData.modules.forEach((element) => {
          if (element.module_name === "DASHBOARD") {
            this.dashboardForm.controls["create"].setValue(element.permission.has_add_permission);
            this.dashboardForm.controls["edit"].setValue(element.permission.has_edit_permission);
            this.dashboardForm.controls["read"].setValue(element.permission.has_read_permission);
            this.dashboardForm.controls["delete"].setValue(element.permission.has_delete_permission);
            this.allOptionsToggle("specdashboard");
          } else if (element.module_name === "OVERVIEW") {
            this.applyModuleFromRole(this.overviewDashboardForm, "specOverviewDashboard", element);
          } else if (element.module_name === "F&B DASHBOARD") {
            this.applyModuleFromRole(this.fbDashboardForm, "specFbDashboard", element);
          } else if (element.module_name === "HOUSEKEEPING DASHBOARD") {
            this.applyModuleFromRole(this.hkDashboardForm, "specHkDashboard", element);
          } else if (element.module_name === "FO DASHBOARD") {
            this.applyModuleFromRole(this.foDashboardForm, "specFoDashboard", element);
          } else if (element.module_name === "PAYMENT") {
            this.paymentForm.controls["create"].setValue(element.permission.has_add_permission);
            this.paymentForm.controls["edit"].setValue(element.permission.has_edit_permission);
            this.paymentForm.controls["read"].setValue(element.permission.has_read_permission);
            this.paymentForm.controls["delete"].setValue(element.permission.has_delete_permission);
            this.allOptionsToggle("specPayment");
          } else if (element.module_name === "USER ACCESS") {
            this.userAccessForm.controls["create"].setValue(element.permission.has_add_permission);
            this.userAccessForm.controls["edit"].setValue(element.permission.has_edit_permission);
            this.userAccessForm.controls["read"].setValue(element.permission.has_read_permission);
            this.userAccessForm.controls["delete"].setValue(element.permission.has_delete_permission);
            this.allOptionsToggle("specUserAccess");
          } else if (element.module_name === "SYSTEM SETTINGS") {
            this.systemSettingsForm.controls["create"].setValue(element.permission.has_add_permission);
            this.systemSettingsForm.controls["edit"].setValue(element.permission.has_edit_permission);
            this.systemSettingsForm.controls["read"].setValue(element.permission.has_read_permission);
            this.systemSettingsForm.controls["delete"].setValue(element.permission.has_delete_permission);
            this.allOptionsToggle("specSystemSettings");
          } else if (element.module_name === "HOTELS") {
            this.hotelsForm.controls["create"].setValue(element.permission.has_add_permission);
            this.hotelsForm.controls["edit"].setValue(element.permission.has_edit_permission);
            this.hotelsForm.controls["read"].setValue(element.permission.has_read_permission);
            this.hotelsForm.controls["delete"].setValue(element.permission.has_delete_permission);
            this.allOptionsToggle("specHotel");
          } else if (element.module_name === "TASK MANAGEMENT") {
            this.taskManagementForm.controls["create"].setValue(element.permission.has_add_permission);
            this.taskManagementForm.controls["edit"].setValue(element.permission.has_edit_permission);
            this.taskManagementForm.controls["read"].setValue(element.permission.has_read_permission);
            this.taskManagementForm.controls["delete"].setValue(element.permission.has_delete_permission);
            this.allOptionsToggle("specTaskManagement");
          } else if (element.module_name === "BOOKINGS") {
            this.bookingsForm.controls["create"].setValue(element.permission.has_add_permission);
            this.bookingsForm.controls["edit"].setValue(element.permission.has_edit_permission);
            this.bookingsForm.controls["read"].setValue(element.permission.has_read_permission);
            this.bookingsForm.controls["delete"].setValue(element.permission.has_delete_permission);
            this.allOptionsToggle("specBookings");
          } else if (element.module_name === "GUESTS") {
            this.guestsForm.controls["create"].setValue(element.permission.has_add_permission);
            this.guestsForm.controls["edit"].setValue(element.permission.has_edit_permission);
            this.guestsForm.controls["read"].setValue(element.permission.has_read_permission);
            this.guestsForm.controls["delete"].setValue(element.permission.has_delete_permission);
            this.allOptionsToggle("specGuests");
          } else if (element.module_name === "OUTLETS") {
            this.outletsForm.controls["create"].setValue(element.permission.has_add_permission);
            this.outletsForm.controls["edit"].setValue(element.permission.has_edit_permission);
            this.outletsForm.controls["read"].setValue(element.permission.has_read_permission);
            this.outletsForm.controls["delete"].setValue(element.permission.has_delete_permission);
            this.allOptionsToggle("specOutlets");
          } else if (element.module_name === "FEATURES") {
            this.featuresForm.controls["create"].setValue(element.permission.has_add_permission);
            this.featuresForm.controls["edit"].setValue(element.permission.has_edit_permission);
            this.featuresForm.controls["read"].setValue(element.permission.has_read_permission);
            this.featuresForm.controls["delete"].setValue(element.permission.has_delete_permission);
            this.allOptionsToggle("specFeatures");
          } else if (element.module_name === "DUE PAYMENTS") {
            this.duePaymentsForm.controls["read"].setValue(element.permission.has_read_permission);
          }
        }, this.enableEdit = true, this.showAddRoleForm = true);
      }
    });
  }
  // For again navigatinh to listing page
  cancelForm() {
    this.routeUrl.navigate(["/role-list"]);
  }
  // For resetting form values to empty and unchecked
  resetForm() {
    this.validateForm = false;
    this.roleForm.controls["role_name"].setValue("");
    this.roleForm.controls["is_standard"].setValue(true);
    this.roleForm.controls["is_active"].setValue(false);
    this.dashboardForm.controls["create"].setValue(false);
    this.dashboardForm.controls["edit"].setValue(false);
    this.dashboardForm.controls["read"].setValue(false);
    this.dashboardForm.controls["delete"].setValue(false);
    this.dashboardForm.controls["all"].setValue(false);
    this.resetModuleForm(this.overviewDashboardForm);
    this.resetModuleForm(this.fbDashboardForm);
    this.resetModuleForm(this.hkDashboardForm);
    this.resetModuleForm(this.foDashboardForm);
    this.paymentForm.controls["create"].setValue(false);
    this.paymentForm.controls["edit"].setValue(false);
    this.paymentForm.controls["read"].setValue(false);
    this.paymentForm.controls["delete"].setValue(false);
    this.paymentForm.controls["all"].setValue(false);
    this.userAccessForm.controls["create"].setValue(false);
    this.userAccessForm.controls["edit"].setValue(false);
    this.userAccessForm.controls["read"].setValue(false);
    this.userAccessForm.controls["delete"].setValue(false);
    this.userAccessForm.controls["all"].setValue(false);
    this.systemSettingsForm.controls["create"].setValue(false);
    this.systemSettingsForm.controls["edit"].setValue(false);
    this.systemSettingsForm.controls["read"].setValue(false);
    this.systemSettingsForm.controls["delete"].setValue(false);
    this.systemSettingsForm.controls["all"].setValue(false);
    this.hotelsForm.controls["create"].setValue(false);
    this.hotelsForm.controls["edit"].setValue(false);
    this.hotelsForm.controls["read"].setValue(false);
    this.hotelsForm.controls["delete"].setValue(false);
    this.hotelsForm.controls["all"].setValue(false);
    this.taskManagementForm.controls["create"].setValue(false);
    this.taskManagementForm.controls["edit"].setValue(false);
    this.taskManagementForm.controls["read"].setValue(false);
    this.taskManagementForm.controls["delete"].setValue(false);
    this.taskManagementForm.controls["all"].setValue(false);
    this.bookingsForm.controls["create"].setValue(false);
    this.bookingsForm.controls["edit"].setValue(false);
    this.bookingsForm.controls["read"].setValue(false);
    this.bookingsForm.controls["delete"].setValue(false);
    this.bookingsForm.controls["all"].setValue(false);
    this.guestsForm.controls["create"].setValue(false);
    this.guestsForm.controls["edit"].setValue(false);
    this.guestsForm.controls["read"].setValue(false);
    this.guestsForm.controls["delete"].setValue(false);
    this.guestsForm.controls["all"].setValue(false);
    this.outletsForm.controls["create"].setValue(false);
    this.outletsForm.controls["edit"].setValue(false);
    this.outletsForm.controls["read"].setValue(false);
    this.outletsForm.controls["delete"].setValue(false);
    this.outletsForm.controls["all"].setValue(false);
    this.featuresForm.controls["create"].setValue(false);
    this.featuresForm.controls["edit"].setValue(false);
    this.featuresForm.controls["read"].setValue(false);
    this.featuresForm.controls["delete"].setValue(false);
    this.featuresForm.controls["all"].setValue(false);
    this.duePaymentsForm.controls["create"].setValue(false);
    this.duePaymentsForm.controls["edit"].setValue(false);
    this.duePaymentsForm.controls["read"].setValue(false);
    this.duePaymentsForm.controls["delete"].setValue(false);
    this.duePaymentsForm.controls["all"].setValue(false);
  }
  // For add new role - create
  saveForm() {
    this.alertService.clear();
    this.showalertmsg = true;
    if (this.roleForm.valid) {
      if (!this.dashboardForm.value.create && !this.dashboardForm.value.edit && !this.dashboardForm.value.read && !this.dashboardForm.value.delete && !this.hasAnyPermissionOnForm(this.overviewDashboardForm) && !this.hasAnyPermissionOnForm(this.fbDashboardForm) && !this.hasAnyPermissionOnForm(this.hkDashboardForm) && !this.hasAnyPermissionOnForm(this.foDashboardForm) && !this.hotelsForm.value.create && !this.hotelsForm.value.edit && !this.hotelsForm.value.read && !this.hotelsForm.value.delete && !this.taskManagementForm.value.create && !this.taskManagementForm.value.edit && !this.taskManagementForm.value.read && !this.taskManagementForm.value.delete && !this.paymentForm.value.create && !this.paymentForm.value.edit && !this.paymentForm.value.read && !this.paymentForm.value.delete && !this.userAccessForm.value.create && !this.userAccessForm.value.edit && !this.userAccessForm.value.read && !this.userAccessForm.value.delete && !this.systemSettingsForm.value.create && !this.systemSettingsForm.value.edit && !this.systemSettingsForm.value.read && !this.systemSettingsForm.value.delete && !this.bookingsForm.value.create && !this.bookingsForm.value.edit && !this.bookingsForm.value.read && !this.bookingsForm.value.delete && !this.guestsForm.value.create && !this.guestsForm.value.edit && !this.guestsForm.value.read && !this.guestsForm.value.delete && !this.outletsForm.value.create && !this.outletsForm.value.edit && !this.outletsForm.value.read && !this.outletsForm.value.delete && !this.featuresForm.value.create && !this.featuresForm.value.edit && !this.featuresForm.value.read && !this.featuresForm.value.delete && !this.duePaymentsForm.controls["read"].value) {
        this.alertService.error("Please select atleast one permission for the Role given", this.options);
      } else {
        this.validateForm = false;
        this.loaderService.emitLoading();
        let rolePermissions = [
          {
            "module_name": "DASHBOARD",
            "permission": {
              "has_add_permission": this.dashboardForm.value.create,
              "has_edit_permission": this.dashboardForm.value.edit,
              "has_read_permission": this.dashboardForm.value.read,
              "has_delete_permission": this.dashboardForm.value.delete
            }
          },
          this.modulePermissionEntry("OVERVIEW", this.overviewDashboardForm),
          this.modulePermissionEntry("F&B DASHBOARD", this.fbDashboardForm),
          this.modulePermissionEntry("HOUSEKEEPING DASHBOARD", this.hkDashboardForm),
          this.modulePermissionEntry("FO DASHBOARD", this.foDashboardForm),
          /*   {
              "module_name": "CUSTOMERS",
              "permission": {
                "has_add_permission": this.customersForm.value.create,
                "has_edit_permission": this.customersForm.value.edit,
                "has_read_permission": this.customersForm.value.read,
                "has_delete_permission": this.customersForm.value.delete
              }
            }, */
          {
            "module_name": "PAYMENT",
            "permission": {
              "has_add_permission": this.paymentForm.value.create,
              "has_edit_permission": this.paymentForm.value.edit,
              "has_read_permission": this.paymentForm.value.read,
              "has_delete_permission": this.paymentForm.value.delete
            }
          },
          /* {
            "module_name": "MARKETING",
            "permission": {
              "has_add_permission": this.marketingForm.value.create,
              "has_edit_permission": this.marketingForm.value.edit,
              "has_read_permission": this.marketingForm.value.read,
              "has_delete_permission": this.marketingForm.value.delete
            }
          }, */
          {
            "module_name": "SYSTEM SETTINGS",
            "permission": {
              "has_add_permission": this.systemSettingsForm.value.create,
              "has_edit_permission": this.systemSettingsForm.value.edit,
              "has_read_permission": this.systemSettingsForm.value.read,
              "has_delete_permission": this.systemSettingsForm.value.delete
            }
          },
          {
            "module_name": "USER ACCESS",
            "permission": {
              "has_add_permission": this.userAccessForm.value.create,
              "has_edit_permission": this.userAccessForm.value.edit,
              "has_read_permission": this.userAccessForm.value.read,
              "has_delete_permission": this.userAccessForm.value.delete
            }
          },
          {
            "module_name": "HOTELS",
            "permission": {
              "has_add_permission": this.hotelsForm.value.create,
              "has_edit_permission": this.hotelsForm.value.edit,
              "has_read_permission": this.hotelsForm.value.read,
              "has_delete_permission": this.hotelsForm.value.delete
            }
          },
          {
            "module_name": "TASK MANAGEMENT",
            "permission": {
              "has_add_permission": this.taskManagementForm.value.create,
              "has_edit_permission": this.taskManagementForm.value.edit,
              "has_read_permission": this.taskManagementForm.value.read,
              "has_delete_permission": this.taskManagementForm.value.delete
            }
          },
          {
            "module_name": "BOOKINGS",
            "permission": {
              "has_add_permission": this.bookingsForm.value.create,
              "has_edit_permission": this.bookingsForm.value.edit,
              "has_read_permission": this.bookingsForm.value.read,
              "has_delete_permission": this.bookingsForm.value.delete
            }
          },
          {
            "module_name": "GUESTS",
            "permission": {
              "has_add_permission": this.guestsForm.value.create,
              "has_edit_permission": this.guestsForm.value.edit,
              "has_read_permission": this.guestsForm.value.read,
              "has_delete_permission": this.guestsForm.value.delete
            }
          },
          // {
          //   "module_name": "RESTAURANTS",
          //   "permission": {
          //     "has_add_permission": this.restaurantsForm.value.create,
          //     "has_edit_permission": this.restaurantsForm.value.edit,
          //     "has_read_permission": this.restaurantsForm.value.read,
          //     "has_delete_permission": this.restaurantsForm.value.delete
          //   }
          // },
          {
            "module_name": "OUTLETS",
            "permission": {
              "has_add_permission": this.outletsForm.value.create,
              "has_edit_permission": this.outletsForm.value.edit,
              "has_read_permission": this.outletsForm.value.read,
              "has_delete_permission": this.outletsForm.value.delete
            }
          },
          {
            "module_name": "FEATURES",
            "permission": {
              "has_add_permission": this.featuresForm.value.create,
              "has_edit_permission": this.featuresForm.value.edit,
              "has_read_permission": this.featuresForm.value.read,
              "has_delete_permission": this.featuresForm.value.delete
            }
          },
          {
            "module_name": "DUE PAYMENTS",
            "permission": {
              "has_add_permission": false,
              "has_edit_permission": false,
              "has_read_permission": this.duePaymentsForm.controls["read"].value,
              "has_delete_permission": false
            }
          }
        ];
        var payloadData = {
          name: this.roleForm.value.role_name,
          is_standard: this.roleForm.value.is_standard,
          is_active: this.roleForm.value.is_active,
          modules: rolePermissions,
          // Newly added
          member_id: this.memberId
        };
        if (true) {
          let requestData = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: {
              role_creation: payloadData
            }
            // extras: {
            //   find: {
            // id: Number(this.roleId)
            //   }
            // }
          };
          this.roleService.postApiCall(requestData, ENDPOINTS.CREATE_ROLES).subscribe((resp) => {
            this.loaderService.emitComplete();
            if (resp) {
              if (resp.success === 1 && resp.status_code === 200) {
                this.roleService.clearAdminFormEvent();
                this.alertService.success(resp.message, this.options);
                setTimeout(() => this.routeUrl.navigate(["/role-list"], { state: { result: resp.message }, relativeTo: this.router, skipLocationChange: false }), 1e3);
              } else if (resp.success === 0) {
                if (resp.message) {
                  this.alertService.error(resp.message, this.alertOptions);
                }
              } else if (resp.message && resp.status_code !== 200) {
                this.alertService.error(resp.message, this.alertOptions);
              } else {
                this.alertService.error("Something bad happened. Please try again!", this.alertOptions);
              }
            } else {
              this.alertService.error("Something bad happened. Please try again!", this.alertOptions);
            }
          }, (err) => {
            this.loaderService.emitComplete();
            if (err.error.statusCode === 403) {
              this.alertService.error("Session Time Out! Please login Again", this.options);
              this.routeUrl.navigate([`/login`], { skipLocationChange: false });
            } else if (err.error.message) {
              this.alertService.error(err.error.message, this.alertOptions);
            } else {
              this.alertService.error("Something bad happened. Please try again!", this.alertOptions);
            }
          });
        }
      }
    } else {
      this.validateForm = true;
    }
  }
  // For updating role - updates based on id
  saveFormChanges() {
    this.alertService.clear();
    this.showalertmsg = true;
    if (this.roleForm.valid) {
      if (!this.dashboardForm.value.create && !this.dashboardForm.value.edit && !this.dashboardForm.value.read && !this.dashboardForm.value.delete && !this.hasAnyPermissionOnForm(this.overviewDashboardForm) && !this.hasAnyPermissionOnForm(this.fbDashboardForm) && !this.hasAnyPermissionOnForm(this.hkDashboardForm) && !this.hasAnyPermissionOnForm(this.foDashboardForm) && !this.hotelsForm.value.create && !this.hotelsForm.value.edit && !this.hotelsForm.value.read && !this.hotelsForm.value.delete && !this.taskManagementForm.value.create && !this.taskManagementForm.value.edit && !this.taskManagementForm.value.read && !this.taskManagementForm.value.delete && !this.paymentForm.value.create && !this.paymentForm.value.edit && !this.paymentForm.value.read && !this.paymentForm.value.delete && !this.userAccessForm.value.create && !this.userAccessForm.value.edit && !this.userAccessForm.value.read && !this.userAccessForm.value.delete && !this.systemSettingsForm.value.create && !this.systemSettingsForm.value.edit && !this.systemSettingsForm.value.read && !this.systemSettingsForm.value.delete && !this.bookingsForm.value.create && !this.bookingsForm.value.edit && !this.bookingsForm.value.read && !this.bookingsForm.value.delete && !this.guestsForm.value.create && !this.guestsForm.value.edit && !this.guestsForm.value.read && !this.guestsForm.value.delete && !this.outletsForm.value.create && !this.outletsForm.value.edit && !this.outletsForm.value.read && !this.outletsForm.value.delete && !this.featuresForm.value.create && !this.featuresForm.value.edit && !this.featuresForm.value.read && !this.featuresForm.value.delete && !this.duePaymentsForm.controls["read"].value) {
        this.alertService.error("Please select atleast one permission for the Role given", this.options);
      } else {
        this.validateForm = false;
        this.loaderService.emitLoading();
        let rolePermissions = [
          {
            "module_name": "DASHBOARD",
            "permission": {
              "has_add_permission": this.dashboardForm.value.create,
              "has_edit_permission": this.dashboardForm.value.edit,
              "has_read_permission": this.dashboardForm.value.read,
              "has_delete_permission": this.dashboardForm.value.delete
            }
          },
          this.modulePermissionEntry("OVERVIEW", this.overviewDashboardForm),
          this.modulePermissionEntry("F&B DASHBOARD", this.fbDashboardForm),
          this.modulePermissionEntry("HOUSEKEEPING DASHBOARD", this.hkDashboardForm),
          this.modulePermissionEntry("FO DASHBOARD", this.foDashboardForm),
          /* {
            "module_name": "CUSTOMERS",
            "permission": {
              "has_add_permission": this.customersForm.value.create,
              "has_edit_permission": this.customersForm.value.edit,
              "has_read_permission": this.customersForm.value.read,
              "has_delete_permission": this.customersForm.value.delete
            }
          }, */
          {
            "module_name": "PAYMENT",
            "permission": {
              "has_add_permission": this.paymentForm.value.create,
              "has_edit_permission": this.paymentForm.value.edit,
              "has_read_permission": this.paymentForm.value.read,
              "has_delete_permission": this.paymentForm.value.delete
            }
          },
          /*  {
             "module_name": "MARKETING",
             "permission": {
               "has_add_permission": this.marketingForm.value.create,
               "has_edit_permission": this.marketingForm.value.edit,
               "has_read_permission": this.marketingForm.value.read,
               "has_delete_permission": this.marketingForm.value.delete
             }
           }, */
          {
            "module_name": "SYSTEM SETTINGS",
            "permission": {
              "has_add_permission": this.systemSettingsForm.value.create,
              "has_edit_permission": this.systemSettingsForm.value.edit,
              "has_read_permission": this.systemSettingsForm.value.read,
              "has_delete_permission": this.systemSettingsForm.value.delete
            }
          },
          {
            "module_name": "USER ACCESS",
            "permission": {
              "has_add_permission": this.userAccessForm.value.create,
              "has_edit_permission": this.userAccessForm.value.edit,
              "has_read_permission": this.userAccessForm.value.read,
              "has_delete_permission": this.userAccessForm.value.delete
            }
          },
          {
            "module_name": "HOTELS",
            "permission": {
              "has_add_permission": this.hotelsForm.value.create,
              "has_edit_permission": this.hotelsForm.value.edit,
              "has_read_permission": this.hotelsForm.value.read,
              "has_delete_permission": this.hotelsForm.value.delete
            }
          },
          {
            "module_name": "TASK MANAGEMENT",
            "permission": {
              "has_add_permission": this.taskManagementForm.value.create,
              "has_edit_permission": this.taskManagementForm.value.edit,
              "has_read_permission": this.taskManagementForm.value.read,
              "has_delete_permission": this.taskManagementForm.value.delete
            }
          },
          {
            "module_name": "BOOKINGS",
            "permission": {
              "has_add_permission": this.bookingsForm.value.create,
              "has_edit_permission": this.bookingsForm.value.edit,
              "has_read_permission": this.bookingsForm.value.read,
              "has_delete_permission": this.bookingsForm.value.delete
            }
          },
          {
            "module_name": "GUESTS",
            "permission": {
              "has_add_permission": this.guestsForm.value.create,
              "has_edit_permission": this.guestsForm.value.edit,
              "has_read_permission": this.guestsForm.value.read,
              "has_delete_permission": this.guestsForm.value.delete
            }
          },
          {
            "module_name": "OUTLETS",
            "permission": {
              "has_add_permission": this.outletsForm.value.create,
              "has_edit_permission": this.outletsForm.value.edit,
              "has_read_permission": this.outletsForm.value.read,
              "has_delete_permission": this.outletsForm.value.delete
            }
          },
          {
            "module_name": "FEATURES",
            "permission": {
              "has_add_permission": this.featuresForm.value.create,
              "has_edit_permission": this.featuresForm.value.edit,
              "has_read_permission": this.featuresForm.value.read,
              "has_delete_permission": this.featuresForm.value.delete
            }
          },
          {
            "module_name": "DUE PAYMENTS",
            "permission": {
              "has_add_permission": false,
              "has_edit_permission": false,
              "has_read_permission": this.duePaymentsForm.controls["read"].value,
              "has_delete_permission": false
            }
          }
        ];
        var payloadData = {
          name: this.roleForm.value.role_name,
          is_standard: this.roleForm.value.is_standard,
          is_active: this.roleForm.value.is_active,
          modules: rolePermissions
        };
        let requestData = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            role_creation: payloadData
          },
          "extras": {
            "find": {
              "id": Number(this.roleId)
            }
          }
        };
        this.roleService.postApiCall(requestData, ENDPOINTS.UPDATE_ROLES).subscribe((resp) => {
          this.loaderService.emitComplete();
          if (resp) {
            if (resp.success === 1 && resp.status_code === 200) {
              this.roleService.clearAdminFormEvent();
              this.alertService.success(resp.message, this.options);
              setTimeout(() => this.routeUrl.navigate(["/role-list"], { state: { result: resp.message }, relativeTo: this.router, skipLocationChange: false }), 1e3);
            } else if (resp.success === 0 && resp.status_code === 200) {
              this.alertService.error(resp.message, this.alertOptions);
            } else if (resp.message && resp.status_code !== 200) {
              this.alertService.error(resp.message, this.alertOptions);
            } else {
              this.alertService.error("Something bad happened. Please try again!", this.alertOptions);
            }
          } else {
            this.alertService.error("Something bad happened. Please try again!", this.alertOptions);
          }
        }, (err) => {
          this.loaderService.emitComplete();
          if (err.error.statusCode === 403) {
            this.alertService.error("Session Time Out! Please login Again", this.options);
            this.routeUrl.navigate([`/login`], { skipLocationChange: false });
          } else if (err.error.message) {
            this.alertService.error(err.error.message, this.alertOptions);
          } else {
            this.alertService.error("Something bad happened. Please try again!", this.alertOptions);
          }
        });
      }
    } else {
      this.validateForm = true;
    }
  }
  openExitModal() {
    if (this.isViewMode) {
      this.routeUrl.navigate(["/role-list"]);
      return;
    }
    this.isExitModalOpen = true;
  }
  closeExitModal() {
    this.isExitModalOpen = false;
  }
  static \u0275fac = function RoleComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RoleComponent)(\u0275\u0275directiveInject(RoleService), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(UserAccessService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RoleComponent, selectors: [["app-role"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 286, vars: 30, consts: [["isActiveCheckbox", ""], [1, "main"], [1, "centered-container"], [1, "container"], [1, "fw-bolder", 2, "margin-bottom", "0"], [2, "color", "#9E9E9E", "font-size", "14px", "margin-bottom", "1%"], [3, "formGroup"], [1, "mb-3", "mt-3", "row", "d-flex", "align-items-center"], [1, "col-md-6"], [1, "form-label", "fw-semibold"], ["type", "text", "formControlName", "role_name", "value", "Admin", 1, "form-control", "bg-white", 2, "color", "#000"], ["class", "invalid-feedback", 4, "ngIf"], [1, "col-md-2"], [2, "display", "flex", "align-items", "center", "border", "1px solid #ddd", "padding", "2px 4px", "border-radius", "10px", "margin-top", "19%"], [2, "font-weight", "600", "font-size", "15px"], ["type", "checkbox", "formControlName", "is_active", "hidden", ""], [3, "click", "ngClass", "ngStyle"], [1, "table-responsive", "add-role", "mt-5"], [2, "border-top-left-radius", "10px", "border-top-right-radius", "10px", "overflow", "hidden"], [2, "width", "100%", "border-collapse", "separate", "border-spacing", "0"], [2, "border-top-left-radius", "10px", "border-left", "1px solid #6E6E6E"], [2, "border-top-right-radius", "10px", "border-right", "1px solid #6E6E6E"], [1, "fw-semibold", 2, "border-left", "1px solid #6E6E6E"], ["type", "checkbox", "formControlName", "create", 3, "change"], ["type", "checkbox", "formControlName", "edit", 3, "change"], ["type", "checkbox", "formControlName", "read", 3, "change"], ["type", "checkbox", "formControlName", "delete", 3, "change"], [2, "border-right", "1px solid #6E6E6E"], ["type", "checkbox", "formControlName", "all", 3, "change"], [1, "fw-semibold", 2, "border-left", "1px solid #6E6E6E !important"], [2, "border-right", "1px solid #6E6E6E !important"], [2, "border-top", "1px solid #6E6E6E !important"], [2, "border-bottom", "1px solid #6E6E6E !important", "border-top", "1px solid #6E6E6E !important"], ["type", "checkbox", "formControlName", "create"], ["type", "checkbox", "formControlName", "edit"], ["type", "checkbox", "formControlName", "read"], ["type", "checkbox", "formControlName", "delete"], ["type", "checkbox", "formControlName", "all"], [1, "row", "my-4", "me-1"], [1, "col-md-12", "d-flex", "justify-content-end"], [1, "btn", "w-100", "fw-semibold", 2, "color", "#4E4E4E", "background-color", "#C6C6C6", 3, "click"], ["class", "col-md-2", 4, "ngIf"], ["class", "col-md-2", "style", "padding-right: 0;", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center;", 4, "ngIf"], [1, "invalid-feedback"], [4, "ngIf"], [1, "btn", "w-100", "ms-2", "fw-semibold", 2, "color", "white", "background-color", "#800020", 3, "click", "disabled", "ngStyle"], [1, "col-md-2", 2, "padding-right", "0"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center"], [2, "background", "white", "padding", "30px", "border-radius", "15px", "width", "450px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [2, "margin-bottom", "10px", "font-size", "20px", "font-weight", "bold"], [2, "font-size", "16px", "margin-bottom", "20px"], [2, "display", "flex", "justify-content", "space-around"], [2, "padding", "12px", "background", "#E1E2EB", "color", "black", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"], [2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"]], template: function RoleComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "h5", 4);
      \u0275\u0275text(5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 5);
      \u0275\u0275text(7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "form", 6)(9, "div", 7)(10, "div", 8)(11, "label", 9);
      \u0275\u0275text(12, "Role Name*");
      \u0275\u0275elementEnd();
      \u0275\u0275element(13, "input", 10);
      \u0275\u0275template(14, RoleComponent_div_14_Template, 4, 3, "div", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 12)(16, "div", 13)(17, "span", 14);
      \u0275\u0275text(18, "Active");
      \u0275\u0275elementEnd();
      \u0275\u0275element(19, "input", 15, 0);
      \u0275\u0275elementStart(21, "i", 16);
      \u0275\u0275listener("click", function RoleComponent_Template_i_click_21_listener() {
        \u0275\u0275restoreView(_r1);
        const isActiveCheckbox_r3 = \u0275\u0275reference(20);
        return \u0275\u0275resetView(!ctx.isViewMode && isActiveCheckbox_r3.click());
      });
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(22, "div", 17)(23, "form", 6)(24, "div", 18)(25, "table", 19)(26, "thead")(27, "tr")(28, "th", 20);
      \u0275\u0275text(29, "Modules ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "th");
      \u0275\u0275text(31, "Create");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "th");
      \u0275\u0275text(33, "Edit");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "th");
      \u0275\u0275text(35, "Read");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "th");
      \u0275\u0275text(37, "Delete");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "th", 21);
      \u0275\u0275text(39, "All");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(40, "tbody")(41, "tr")(42, "td", 22);
      \u0275\u0275text(43, "Dashboard");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "td")(45, "input", 23);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_45_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specdashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(46, "td")(47, "input", 24);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_47_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specdashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(48, "td")(49, "input", 25);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_49_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specdashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(50, "td")(51, "input", 26);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_51_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specdashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(52, "td", 27)(53, "input", 28);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_53_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("dashboard"));
      });
      \u0275\u0275elementEnd()()()()()()();
      \u0275\u0275elementStart(54, "form", 6)(55, "table")(56, "tbody")(57, "tr")(58, "td", 29);
      \u0275\u0275text(59, "Overview ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(60, "td")(61, "input", 23);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_61_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specOverviewDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(62, "td")(63, "input", 24);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_63_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specOverviewDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(64, "td")(65, "input", 25);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_65_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specOverviewDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(66, "td")(67, "input", 26);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_67_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specOverviewDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(68, "td", 30)(69, "input", 28);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_69_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("overviewDashboard"));
      });
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(70, "form", 6)(71, "table")(72, "tbody")(73, "tr")(74, "td", 29);
      \u0275\u0275text(75, "F&B ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "td")(77, "input", 23);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_77_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specFbDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(78, "td")(79, "input", 24);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_79_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specFbDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(80, "td")(81, "input", 25);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_81_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specFbDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(82, "td")(83, "input", 26);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_83_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specFbDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(84, "td", 30)(85, "input", 28);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_85_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("fbDashboard"));
      });
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(86, "form", 6)(87, "table")(88, "tbody")(89, "tr")(90, "td", 29);
      \u0275\u0275text(91, "Housekeeping ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(92, "td")(93, "input", 23);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_93_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specHkDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(94, "td")(95, "input", 24);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_95_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specHkDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(96, "td")(97, "input", 25);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_97_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specHkDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(98, "td")(99, "input", 26);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_99_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specHkDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(100, "td", 30)(101, "input", 28);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_101_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("hkDashboard"));
      });
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(102, "form", 6)(103, "table")(104, "tbody")(105, "tr")(106, "td", 29);
      \u0275\u0275text(107, "FO Dashboard ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(108, "td")(109, "input", 23);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_109_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specFoDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(110, "td")(111, "input", 24);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_111_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specFoDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(112, "td")(113, "input", 25);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_113_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specFoDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(114, "td")(115, "input", 26);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_115_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specFoDashboard"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(116, "td", 30)(117, "input", 28);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_117_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("foDashboard"));
      });
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(118, "form", 6)(119, "table")(120, "tbody")(121, "tr")(122, "td", 29);
      \u0275\u0275text(123, "Hotel ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(124, "td")(125, "input", 23);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_125_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specHotel"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(126, "td")(127, "input", 24);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_127_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specHotel"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(128, "td")(129, "input", 25);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_129_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specHotel"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(130, "td")(131, "input", 26);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_131_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specHotel"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(132, "td", 30)(133, "input", 28);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_133_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("hotel"));
      });
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(134, "form", 6)(135, "table")(136, "tbody")(137, "tr")(138, "td", 29);
      \u0275\u0275text(139, "Task Management ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(140, "td")(141, "input", 23);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_141_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specTaskManagement"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(142, "td")(143, "input", 24);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_143_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specTaskManagement"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(144, "td")(145, "input", 25);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_145_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specTaskManagement"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(146, "td")(147, "input", 26);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_147_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specTaskManagement"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(148, "td", 30)(149, "input", 28);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_149_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("taskManagement"));
      });
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(150, "form", 6)(151, "table")(152, "tbody")(153, "tr")(154, "td", 29);
      \u0275\u0275text(155, "Payment");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(156, "td")(157, "input", 23);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_157_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specPayment"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(158, "td")(159, "input", 24);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_159_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specPayment"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(160, "td")(161, "input", 25);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_161_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specPayment"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(162, "td")(163, "input", 26);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_163_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specPayment"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(164, "td", 30)(165, "input", 28);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_165_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("payment"));
      });
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(166, "form", 6)(167, "table")(168, "tbody")(169, "tr")(170, "td", 29);
      \u0275\u0275text(171, "User Access ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(172, "td")(173, "input", 23);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_173_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specUserAccess"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(174, "td")(175, "input", 24);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_175_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specUserAccess"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(176, "td")(177, "input", 25);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_177_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specUserAccess"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(178, "td")(179, "input", 26);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_179_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specUserAccess"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(180, "td", 30)(181, "input", 28);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_181_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("userAccess"));
      });
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(182, "form", 6)(183, "table")(184, "tbody")(185, "tr", 31)(186, "td", 29);
      \u0275\u0275text(187, "System Settings");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(188, "td")(189, "input", 23);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_189_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specSystemSettings"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(190, "td")(191, "input", 24);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_191_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specSystemSettings"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(192, "td")(193, "input", 25);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_193_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specSystemSettings"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(194, "td")(195, "input", 26);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_195_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specSystemSettings"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(196, "td", 30)(197, "input", 28);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_197_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("systemSettings"));
      });
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(198, "form", 6)(199, "table")(200, "tbody")(201, "tr")(202, "td", 29);
      \u0275\u0275text(203, "Bookings ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(204, "td")(205, "input", 23);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_205_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specBookings"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(206, "td")(207, "input", 24);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_207_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specBookings"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(208, "td")(209, "input", 25);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_209_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specBookings"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(210, "td")(211, "input", 26);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_211_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specBookings"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(212, "td", 30)(213, "input", 28);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_213_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("bookings"));
      });
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(214, "form", 6)(215, "table")(216, "tbody")(217, "tr")(218, "td", 29);
      \u0275\u0275text(219, "Guests ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(220, "td")(221, "input", 23);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_221_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specGuests"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(222, "td")(223, "input", 24);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_223_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specGuests"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(224, "td")(225, "input", 25);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_225_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specGuests"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(226, "td")(227, "input", 26);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_227_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specGuests"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(228, "td", 30)(229, "input", 28);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_229_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("guests"));
      });
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(230, "form", 6)(231, "table")(232, "tbody")(233, "tr", 31)(234, "td", 29);
      \u0275\u0275text(235, "Features");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(236, "td")(237, "input", 23);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_237_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specFeatures"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(238, "td")(239, "input", 24);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_239_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specFeatures"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(240, "td")(241, "input", 25);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_241_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specFeatures"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(242, "td")(243, "input", 26);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_243_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specFeatures"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(244, "td", 30)(245, "input", 28);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_245_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("features"));
      });
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(246, "form", 6)(247, "table")(248, "tbody")(249, "tr", 31)(250, "td", 29);
      \u0275\u0275text(251, "Outlets");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(252, "td")(253, "input", 23);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_253_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specOutlets"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(254, "td")(255, "input", 24);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_255_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specOutlets"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(256, "td")(257, "input", 25);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_257_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specOutlets"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(258, "td")(259, "input", 26);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_259_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("specOutlets"));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(260, "td", 30)(261, "input", 28);
      \u0275\u0275listener("change", function RoleComponent_Template_input_change_261_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allOptionsToggle("outlets"));
      });
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(262, "form", 6)(263, "table")(264, "tbody")(265, "tr", 32)(266, "td", 29);
      \u0275\u0275text(267, "Due Payments ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(268, "td");
      \u0275\u0275element(269, "input", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(270, "td");
      \u0275\u0275element(271, "input", 34);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(272, "td");
      \u0275\u0275element(273, "input", 35);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(274, "td");
      \u0275\u0275element(275, "input", 36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(276, "td", 30);
      \u0275\u0275element(277, "input", 37);
      \u0275\u0275elementEnd()()()()()()();
      \u0275\u0275elementStart(278, "div", 38)(279, "div", 39)(280, "div", 12)(281, "button", 40);
      \u0275\u0275listener("click", function RoleComponent_Template_button_click_281_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.openExitModal());
      });
      \u0275\u0275text(282, "Cancel");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(283, RoleComponent_div_283_Template, 3, 5, "div", 41)(284, RoleComponent_div_284_Template, 3, 5, "div", 42);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(285, RoleComponent_div_285_Template, 11, 1, "div", 43);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const isActiveCheckbox_r3 = \u0275\u0275reference(20);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", ctx.isViewMode ? "View Role Permission For Module" : ctx.enableEdit ? "Edit Role Permission For Module" : "Add Role Permission For Module", " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.isViewMode ? "View Role Permission For Module" : ctx.enableEdit ? "Update Role Permission For Module" : "Create Role Permission For Module", " ");
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.roleForm);
      \u0275\u0275advance(5);
      \u0275\u0275classProp("is-invalid", ctx.validateForm && ctx.f["role_name"].errors);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.f["role_name"].errors);
      \u0275\u0275advance(7);
      \u0275\u0275property("ngClass", isActiveCheckbox_r3.checked ? "bi bi-toggle-on" : "bi bi-toggle-off")("ngStyle", \u0275\u0275pureFunction3(26, _c0, ctx.isViewMode ? "not-allowed" : "pointer", isActiveCheckbox_r3.checked ? "#1AA080" : "rgb(212, 14, 14)", ctx.isViewMode ? 0.6 : 1));
      \u0275\u0275advance(2);
      \u0275\u0275property("formGroup", ctx.dashboardForm);
      \u0275\u0275advance(31);
      \u0275\u0275property("formGroup", ctx.overviewDashboardForm);
      \u0275\u0275advance(16);
      \u0275\u0275property("formGroup", ctx.fbDashboardForm);
      \u0275\u0275advance(16);
      \u0275\u0275property("formGroup", ctx.hkDashboardForm);
      \u0275\u0275advance(16);
      \u0275\u0275property("formGroup", ctx.foDashboardForm);
      \u0275\u0275advance(16);
      \u0275\u0275property("formGroup", ctx.hotelsForm);
      \u0275\u0275advance(16);
      \u0275\u0275property("formGroup", ctx.taskManagementForm);
      \u0275\u0275advance(16);
      \u0275\u0275property("formGroup", ctx.paymentForm);
      \u0275\u0275advance(16);
      \u0275\u0275property("formGroup", ctx.userAccessForm);
      \u0275\u0275advance(16);
      \u0275\u0275property("formGroup", ctx.systemSettingsForm);
      \u0275\u0275advance(16);
      \u0275\u0275property("formGroup", ctx.bookingsForm);
      \u0275\u0275advance(16);
      \u0275\u0275property("formGroup", ctx.guestsForm);
      \u0275\u0275advance(16);
      \u0275\u0275property("formGroup", ctx.featuresForm);
      \u0275\u0275advance(16);
      \u0275\u0275property("formGroup", ctx.outletsForm);
      \u0275\u0275advance(16);
      \u0275\u0275property("formGroup", ctx.duePaymentsForm);
      \u0275\u0275advance(21);
      \u0275\u0275property("ngIf", !ctx.enableEdit);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.enableEdit);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isExitModalOpen);
    }
  }, dependencies: [CommonModule, NgClass, NgIf, NgStyle, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, AlertsComponent], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\ninput[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.form-control[_ngcontent-%COMP%]:disabled, \ninput[disabled][_ngcontent-%COMP%], \nselect[disabled][_ngcontent-%COMP%], \ntextarea[disabled][_ngcontent-%COMP%] {\n  background-color: #f5f5f5;\n  cursor: not-allowed;\n  opacity: 0.8;\n}\n.btn[_ngcontent-%COMP%]:disabled {\n  background-color: #b35a78 !important;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.add-role[_ngcontent-%COMP%]   table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: center;\n}\n.add-role[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #800020;\n}\n.add-role[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.add-role[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.add-role[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px;\n  width: 16.66%;\n  border-top: 1px solid #6E6E6E !important;\n}\n.add-role[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  accent-color: #800020;\n}\n.add-role[_ngcontent-%COMP%]   form[_ngcontent-%COMP%] {\n  margin: 0;\n}\n/*# sourceMappingURL=role.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RoleComponent, { className: "RoleComponent", filePath: "src\\app\\user-access\\role\\role.component.ts", lineNumber: 24 });
})();

// src/app/user-access/role/role-routing.module.ts
var routes = [
  { path: "role", component: RoleComponent },
  { path: "role/:id", component: RoleComponent }
];
var RoleRoutingModule = class _RoleRoutingModule {
  static \u0275fac = function RoleRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RoleRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _RoleRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/user-access/role/role.module.ts
var RoleModule = class _RoleModule {
  static \u0275fac = function RoleModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RoleModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _RoleModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    RoleRoutingModule
  ] });
};
export {
  RoleModule
};
//# sourceMappingURL=chunk-RKQIY4TW.js.map
