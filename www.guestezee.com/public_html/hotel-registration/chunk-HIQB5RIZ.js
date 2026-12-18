import {
  DepartmentListService
} from "./chunk-V4XB4OBJ.js";
import {
  HierarchyDetailsComponent
} from "./chunk-DGUAM56Z.js";
import {
  PermissionService
} from "./chunk-FLXFRSRE.js";
import "./chunk-HAZ6CRN2.js";
import {
  HierarchyService
} from "./chunk-FHYLZMO2.js";
import {
  HotelEnrollmentTabviewService
} from "./chunk-VIKVXB47.js";
import "./chunk-6NCVMJYT.js";
import {
  DefaultValueAccessor,
  FormArrayName,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
  FormsModule,
  MaxLengthValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  RadioControlValueAccessor,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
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
  NgForOf,
  NgIf,
  NgTemplateOutlet,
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
  ɵɵelementContainer,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-RCNFPG3S.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/hierarchy/hierarchy-form/hierarchy-form.component.ts
function HierarchyFormComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "div", 7);
    \u0275\u0275elementEnd();
  }
}
function HierarchyFormComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "button", 9);
    \u0275\u0275listener("click", function HierarchyFormComponent_div_5_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.navigateToBack());
    });
    \u0275\u0275text(2, "BACK");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 10);
    \u0275\u0275listener("click", function HierarchyFormComponent_div_5_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.canAddSystemSettings ? ctx_r1.showOneLevelForm() : null);
    });
    \u0275\u0275text(4, " ADD ONE LEVEL ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 10);
    \u0275\u0275listener("click", function HierarchyFormComponent_div_5_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.canAddSystemSettings ? ctx_r1.showTreeForm() : null);
    });
    \u0275\u0275text(6, " ADD TREE ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r1.canAddSystemSettings || !ctx_r1.canReadSystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.canAddSystemSettings || !ctx_r1.canReadSystemSettings);
  }
}
function HierarchyFormComponent_form_6_div_2_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function HierarchyFormComponent_form_6_div_2_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const i_r5 = \u0275\u0275nextContext().index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeItem(i_r5));
    });
    \u0275\u0275text(1, " \xD7 ");
    \u0275\u0275elementEnd();
  }
}
function HierarchyFormComponent_form_6_div_2_option_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const dept_r6 = ctx.$implicit;
    \u0275\u0275property("value", dept_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dept_r6, " ");
  }
}
function HierarchyFormComponent_form_6_div_2_div_13_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275text(1, " Time must be at least 1 minute. ");
    \u0275\u0275elementEnd();
  }
}
function HierarchyFormComponent_form_6_div_2_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "label");
    \u0275\u0275text(2, "Escalation Time (in minutes):");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 29);
    \u0275\u0275listener("keydown", function HierarchyFormComponent_form_6_div_2_div_13_Template_input_keydown_3_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.blockInvalidKeys($event));
    })("paste", function HierarchyFormComponent_form_6_div_2_div_13_Template_input_paste_3_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.handleEscalationPaste($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, HierarchyFormComponent_form_6_div_2_div_13_div_4_Template, 2, 0, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_6_0;
    const item_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !ctx_r1.canEditForm);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_6_0 = item_r8.get("escalationTime")) == null ? null : tmp_6_0.errors == null ? null : tmp_6_0.errors["min"]) && (((tmp_6_0 = item_r8.get("escalationTime")) == null ? null : tmp_6_0.dirty) || ((tmp_6_0 = item_r8.get("escalationTime")) == null ? null : tmp_6_0.touched)));
  }
}
function HierarchyFormComponent_form_6_div_2_div_14_label_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 33)(1, "input", 37);
    \u0275\u0275listener("change", function HierarchyFormComponent_form_6_div_2_div_14_label_4_Template_input_change_1_listener() {
      \u0275\u0275restoreView(_r10);
      const i_r5 = \u0275\u0275nextContext(2).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onLevelTypeChange(i_r5));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2, " Intermediate Level ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.canEditForm);
  }
}
function HierarchyFormComponent_form_6_div_2_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "label", 33)(2, "input", 34);
    \u0275\u0275listener("change", function HierarchyFormComponent_form_6_div_2_div_14_Template_input_change_2_listener() {
      \u0275\u0275restoreView(_r9);
      const i_r5 = \u0275\u0275nextContext().index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onLevelTypeChange(i_r5));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Child ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, HierarchyFormComponent_form_6_div_2_div_14_label_4_Template, 3, 1, "label", 35);
    \u0275\u0275elementStart(5, "label", 33)(6, "input", 36);
    \u0275\u0275listener("change", function HierarchyFormComponent_form_6_div_2_div_14_Template_input_change_6_listener() {
      \u0275\u0275restoreView(_r9);
      const i_r5 = \u0275\u0275nextContext().index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onLevelTypeChange(i_r5));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Upper Level ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.canEditForm);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.showIntermediateOption);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.canEditForm);
  }
}
function HierarchyFormComponent_form_6_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275template(1, HierarchyFormComponent_form_6_div_2_button_1_Template, 2, 0, "button", 19);
    \u0275\u0275elementStart(2, "div", 20)(3, "label");
    \u0275\u0275text(4, "Designation: ");
    \u0275\u0275elementStart(5, "span", 21);
    \u0275\u0275text(6, "(Max 50 characters)");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(7, "input", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 20)(9, "label");
    \u0275\u0275text(10, "Department:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "select", 23);
    \u0275\u0275template(12, HierarchyFormComponent_form_6_div_2_option_12_Template, 2, 2, "option", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(13, HierarchyFormComponent_form_6_div_2_div_13_Template, 5, 2, "div", 25)(14, HierarchyFormComponent_form_6_div_2_div_14_Template, 8, 3, "div", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    const i_r5 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroupName", i_r5);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isTreeForm && ctx_r1.items.length > 1);
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", !ctx_r1.canEditForm)("maxlength", 50);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", !ctx_r1.canEditForm);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.departments);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isRowTopLevel(item_r8));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showTopLevelOption);
  }
}
function HierarchyFormComponent_form_6_button_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function HierarchyFormComponent_form_6_button_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.canEditForm ? ctx_r1.addItem() : null);
    });
    \u0275\u0275text(1, " Add More ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", !ctx_r1.canEditForm);
  }
}
function HierarchyFormComponent_form_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 11);
    \u0275\u0275listener("ngSubmit", function HierarchyFormComponent_form_6_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSubmit());
    });
    \u0275\u0275elementStart(1, "div", 12);
    \u0275\u0275template(2, HierarchyFormComponent_form_6_div_2_Template, 15, 8, "div", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 14)(4, "button", 15);
    \u0275\u0275listener("click", function HierarchyFormComponent_form_6_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onFormBack());
    });
    \u0275\u0275text(5, "Back");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, HierarchyFormComponent_form_6_button_6_Template, 2, 1, "button", 16);
    \u0275\u0275elementStart(7, "button", 17);
    \u0275\u0275text(8, " Submit ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.hierarchyForm);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.items.controls);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.isTreeForm);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.hierarchyForm.valid || ctx_r1.isSubmitting);
  }
}
var HierarchyFormComponent = class _HierarchyFormComponent {
  formBuilder;
  hierarchyService;
  router;
  activatedRoute;
  alertService;
  authTokenService;
  localService;
  departmentService;
  permissionService;
  editId;
  isEditMode = false;
  parentDepartment = "";
  hierarchyForm;
  showTopLevelOption = false;
  hierarchyData;
  getdataforupdate;
  isTopLevel = false;
  showForm = false;
  isTreeForm = false;
  parentId;
  hierarchyId;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  updatedData;
  // Newly added
  hotel_id;
  member_id;
  departments;
  isSubmitting = false;
  // Newly added for hierarchy change
  hasChildren = false;
  showIntermediateOption = false;
  isLoading = false;
  activeRequests = 0;
  showLoader() {
    this.activeRequests++;
    this.isLoading = true;
  }
  hideLoader() {
    this.activeRequests--;
    if (this.activeRequests <= 0) {
      this.activeRequests = 0;
      this.isLoading = false;
    }
  }
  constructor(formBuilder, hierarchyService, router, activatedRoute, alertService, authTokenService, localService, departmentService, permissionService) {
    this.formBuilder = formBuilder;
    this.hierarchyService = hierarchyService;
    this.router = router;
    this.activatedRoute = activatedRoute;
    this.alertService = alertService;
    this.authTokenService = authTokenService;
    this.localService = localService;
    this.departmentService = departmentService;
    this.permissionService = permissionService;
    this.hierarchyForm = this.formBuilder.group({
      items: this.formBuilder.array([])
    });
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      if (navigation.extras.state["parentId"] !== void 0) {
        this.parentId = navigation.extras.state["parentId"];
      } else {
        this.parentId = void 0;
      }
      if (navigation.extras.state["department"] !== void 0) {
        this.parentDepartment = navigation.extras.state["department"];
      } else {
        this.parentDepartment = "";
      }
      if (navigation.extras.state["editId"] !== void 0) {
        this.editId = navigation.extras.state["editId"];
        this.isEditMode = true;
      }
      if (navigation.extras.state["hasChildren"] !== void 0) {
        this.hasChildren = navigation.extras.state["hasChildren"];
        this.showIntermediateOption = navigation.extras.state["hasChildren"];
      }
    }
  }
  ngOnInit() {
    const id = this.activatedRoute.snapshot.paramMap.get("id");
    if (id != null && id != void 0 && id != "") {
      this.hierarchyId = Number(id);
      this.getHierarchyById(this.hierarchyId);
    }
    if (this.parentDepartment != "") {
      this.hierarchyForm.get("parentDepartment")?.setValue(this.parentDepartment);
    }
    if (this.isEditMode && this.editId !== void 0) {
      const item = this.hierarchyService.getHierarchyData().find((i) => i.id === this.editId);
      if (item) {
        this.items.clear();
        const isTop = !item.parentId || item.parentId === 0;
        const itemForm = this.formBuilder.group({
          id: [item.id],
          designation: [item.designation, [Validators.required, Validators.maxLength(50)]],
          escalationTime: isTop ? [0] : [item.escalationTime, [Validators.required, Validators.min(1), Validators.pattern("^[0-9]*$")]],
          // escalationTime: [item.escalationTime, [Validators.required, Validators.min(1)]],
          department: [item.department, Validators.required],
          isTopLevel: [item.isTopLevel],
          isTreeItem: [item.isTreeItem]
        });
        itemForm.get("department")?.disable();
        if (item.parentId && item.parentId !== 0) {
          itemForm.addControl("parentId", this.formBuilder.control(item.parentId));
        }
        this.items.push(itemForm);
      }
      this.showForm = true;
    }
    this.hotel_id = Number(this.localService.get("UserId"));
    this.member_id = this.localService.get("MemberId");
    if (this.member_id) {
      this.getDepartmentsById(this.member_id);
    }
  }
  get items() {
    return this.hierarchyForm.get("items");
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
  get canEditForm() {
    return this.isEditMode ? this.canEditSystemSettings : this.canAddSystemSettings;
  }
  getHierarchyById(hierarchyId) {
    this.showLoader();
    return new Promise((resolve, reject) => {
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            id: hierarchyId
          }
        }
      };
      this.hierarchyService.apiCall(requestBody, ENDPOINTS.GETBYID_HIERARCHY).subscribe((resp) => {
        this.hideLoader();
        if (resp) {
          this.hierarchyData = resp.result.data[0].hierarchy;
          this.getdataforupdate = resp.result.data;
          const hierarchyItems = this.hierarchyData.map((item) => ({
            id: item.id,
            designation: item.designation,
            escalationTime: item.escalationTime,
            department: item.department,
            isTopLevel: item.isTopLevel,
            organization_id: item.organization_id,
            store_id: item.store_id,
            created_on: item.created_on,
            modified_on: item.modified_on,
            is_deleted: item.is_deleted,
            is_active: item.is_active
          }));
          if (Array.isArray(this.hierarchyData) && this.hierarchyData.length === 0) {
            this.hierarchyService.clearHierarchyData();
          }
          resolve();
        } else {
          resolve();
        }
      }, (err) => {
        this.hideLoader();
        if (err.error.statusCode === 403) {
          this.alertService.error("Session Time Out! Please login Again", this.options);
          this.router.navigate([`/login`], { skipLocationChange: false });
        } else if (err.error.message) {
          this.alertService.error(err.error.message, this.options);
        } else {
          this.alertService.error("Something bad happened. Please try again!", this.options);
        }
        reject(err);
      });
    });
  }
  // addItem() {
  //   console.log('Adding item...');
  //   console.log('Next id:', this.hierarchyService.getNextId());
  //   // const newId = this.hierarchyService.getNextId();
  //   const itemForm = this.formBuilder.group({
  //     // id: [newId],
  //     designation: ['', Validators.required],
  //     escalationTime: ['', [Validators.required, Validators.min(1)]],
  //     department: ['', Validators.required],
  //     isTopLevel: [false]
  //   });
  //   this.items.push(itemForm);
  //   // console.log('Items:', this.items);
  //   const firstItemValue = this.items.at(0).value;
  //   let length = this.hierarchyData?.length - 1;
  //   // itemForm.patchValue({
  //   //   department: this.hierarchyData[length].department,
  //   // });
  // }
  showOneLevelForm() {
    this.showForm = true;
    this.isTreeForm = false;
    this.addItem();
    if (this.parentId !== void 0) {
      this.showTopLevelOption = true;
      if (this.items.length > 0) {
        this.items.at(0).get("levelType")?.setValue("child");
        this.items.at(0).get("isTopLevel")?.setValue(false);
        this.items.at(0).get("isUpperLevel")?.setValue(false);
      }
    } else {
      this.showTopLevelOption = false;
      if (this.items.length > 0) {
        this.items.at(0).get("levelType")?.setValue("child");
        this.items.at(0).get("isTopLevel")?.setValue(false);
        this.items.at(0).get("isUpperLevel")?.setValue(false);
      }
    }
  }
  // Newly added: keep the persisted flags + escalation-time rule in sync with the
  // selected level radio (Child / Intermediate / Upper Level).
  /*  onLevelTypeChange(index: number) {
     const itemForm = this.items.at(index) as FormGroup;
     const levelType = itemForm.get('levelType')?.value || 'child';
     // Keep the two persisted flags aligned with the selected radio
     itemForm.get('isTopLevel')?.setValue(levelType === 'intermediate');
     itemForm.get('isUpperLevel')?.setValue(levelType === 'upper');
     // Work out the effective parent of the new node so the escalation-time field
     // shows/validates correctly (root nodes use 0 and hide the field).
     let effectiveParentId: any = this.parentId ?? 0;
     if (levelType === 'upper') {
       // Upper Level: the new node takes the clicked node's current parent.
       const clickedNode = this.hierarchyService.getHierarchyData().find(i => i.id === this.parentId);
       effectiveParentId = (clickedNode && clickedNode.parentId) ? clickedNode.parentId : 0;
     }
     itemForm.get('parentId')?.setValue(effectiveParentId);
     // Mirror addItem()'s escalation-time rule for the new effective parent
     const escCtrl = itemForm.get('escalationTime');
     const isTop = !effectiveParentId || effectiveParentId === 0;
     if (isTop) {
       escCtrl?.clearValidators();
       escCtrl?.setValue(0);
     } else {
       escCtrl?.setValidators([Validators.required, Validators.min(1)]);
     }
     escCtrl?.updateValueAndValidity();
   }
  */
  onLevelTypeChange(index) {
    const itemForm = this.items.at(index);
    const levelType = itemForm.get("levelType")?.value || "child";
    itemForm.get("isTopLevel")?.setValue(levelType === "intermediate");
    itemForm.get("isUpperLevel")?.setValue(levelType === "upper");
    const clickedNode = this.hierarchyService.getHierarchyData().find((i) => i.id === this.parentId);
    const parentDept = clickedNode?.department || "";
    const deptCtrl = itemForm.get("department");
    const shouldFreezeDepartment = parentDept !== "" && parentDept !== "Default";
    if (levelType === "upper" || levelType === "intermediate") {
      deptCtrl?.setValue(parentDept);
      deptCtrl?.disable();
    } else {
      if (shouldFreezeDepartment) {
        deptCtrl?.setValue(parentDept);
        deptCtrl?.disable();
      } else {
        deptCtrl?.enable();
        deptCtrl?.setValue("");
      }
    }
    let effectiveParentId = this.parentId ?? 0;
    if (levelType === "upper") {
      effectiveParentId = clickedNode && clickedNode.parentId ? clickedNode.parentId : 0;
    }
    itemForm.get("parentId")?.setValue(effectiveParentId);
    const escCtrl = itemForm.get("escalationTime");
    const isTop = !effectiveParentId || effectiveParentId === 0;
    if (isTop) {
      escCtrl?.clearValidators();
      escCtrl?.setValidators([]);
      escCtrl?.setValue(0);
    } else {
      escCtrl?.setValidators([
        Validators.required,
        Validators.min(1)
      ]);
    }
    escCtrl?.updateValueAndValidity();
  }
  showTreeForm() {
    this.showForm = true;
    this.isTreeForm = true;
    this.addItem();
  }
  // onSubmit() {
  //   console.log('Parent department:', this.parentDepartment);
  //   console.log('Form data:', this.hierarchyForm.value);
  //   if (!this.hierarchyForm.valid) return;
  //   const formData: HierarchyItem[] = this.items.value;
  //   console.log('Form Data of hierarchy:', formData);
  //   if (this.parentDepartment) {
  //     formData[0].department = this.parentDepartment;
  //   }
  //   const isTopLevelChecked = this.items.at(0).value.isTopLevel;
  //   const allData = this.hierarchyService.getHierarchyData();
  //   if (this.isEditMode && this.editId !== undefined) {
  //     // console.log('Top');
  //     // console.log("Edit existing Hierarchy");
  //     // Edit mode: update existing item without creating new ID
  //     const idx = allData.findIndex(i => i.id === this.editId);
  //     if (idx !== -1) {
  //       allData[idx] = {
  //         ...allData[idx],
  //         ...formData[0]
  //       };
  //       this.hierarchyService['hierarchyData'].next([...allData]);
  //       this.updateHierarchyData([...allData]);
  //     }
  //   } else {
  //     // console.log('Top1');
  //     // console.log('Is Top Level Checked:', isTopLevelChecked);
  //     // console.log('Parent Id:', this.parentId);
  //     // console.log('Is Show Top Level Option:', this.showTopLevelOption);
  //     // Create mode
  //     let newData: HierarchyItem[] = [];
  //     if (this.showTopLevelOption && isTopLevelChecked && this.parentId !== undefined) {
  //       // console.log('Sibling hierarchy creation');
  //       // console.log('Top2');
  //       const parentIdx = allData.findIndex(item => item.id === this.parentId);
  //       if (parentIdx !== -1) {
  //         const newId = this.hierarchyService.getNextId();
  //         const newItem: HierarchyItem = {
  //           ...formData[0],
  //           id: newId,
  //           parentId: this.parentId,
  //           isTopLevel: true
  //         };
  //         // Re-parent current children of parent
  //         for (let i = 0; i < allData.length; i++) {
  //           if (allData[i].parentId === this.parentId) {
  //             allData[i].parentId = newId;
  //           }
  //         }
  //         allData.splice(parentIdx + 1, 0, newItem);
  //         this.hierarchyService['hierarchyData'].next([...allData]);
  //         newData = [...allData];
  //       }
  //     } else {
  //       // console.log('Top3');
  //       // Regular insertion: assign IDs only if not already present
  //       formData.forEach(item => {
  //         if (!item.id || allData.findIndex(d => d.id === item.id) !== -1) {
  //           item.id = this.hierarchyService.getNextId();
  //         }
  //       });
  //       this.hierarchyService.setHierarchyData(formData, this.isTreeForm, this.parentId);
  //       newData = this.hierarchyService.getHierarchyData();
  //       // console.log('New Data:', newData);
  //     }
  //     this.createHierarchy(newData);
  //   }
  // }
  // Newly added & commented for disabling department field
  addItem() {
    const hasParent = this.parentId != null && this.parentId !== 0;
    let parentDept = this.parentDepartment && this.parentDepartment !== "" ? this.parentDepartment : "";
    if (hasParent && !parentDept) {
      const parentNode = this.hierarchyService.getHierarchyData().find((i) => i.id === this.parentId);
      parentDept = parentNode?.department || "";
    }
    const retainParentDept = hasParent && this.hasChildren && parentDept !== "" && parentDept !== "Default";
    const isTop = !this.parentId || this.parentId === 0;
    const itemForm = this.formBuilder.group({
      id: [null],
      designation: ["", Validators.required],
      escalationTime: isTop ? [0] : ["", [Validators.required, Validators.min(1)]],
      department: [
        retainParentDept ? parentDept : "",
        Validators.required
      ],
      isTopLevel: [false],
      // Newly added for Upper Level radio option (Child / Intermediate / Upper Level)
      isUpperLevel: [false],
      levelType: ["child"],
      parentId: [this.parentId ?? 0]
    });
    if (retainParentDept) {
      itemForm.get("department")?.disable();
    }
    this.items.push(itemForm);
    const index = this.items.length - 1;
    this.onLevelTypeChange(index);
  }
  /* addItem() {
    // console.log('Adding item...');
    // Create form row and store parentId in the row so it doesn't depend on this.parentId later
    const itemForm = this.formBuilder.group({
      // id will be assigned later in onSubmit()
      id: [null],
      designation: ['', Validators.required],
      escalationTime: ['', [Validators.required, Validators.min(1)]],
      department: ['', Validators.required],
      isTopLevel: [false],
      parentId: [this.parentId ?? 0]   // store the shared parentId for all new rows
    });
    this.items.push(itemForm);
    // console.log('Form row added (no id yet), parentId stored:', itemForm.get('parentId')?.value);
  } */
  // End of newly added & commented for disabling department field
  removeItem(index) {
    if (this.items.length > 1) {
      this.items.removeAt(index);
    } else {
      const isTop = !this.parentId || this.parentId === 0;
      this.items.at(0).reset({
        id: null,
        designation: "",
        escalationTime: isTop ? 0 : "",
        department: "",
        isTopLevel: false,
        parentId: this.parentId ?? 0
      });
    }
  }
  onSubmit() {
    if (this.isSubmitting) {
      return;
    }
    if (!this.hierarchyForm.valid)
      return;
    this.isSubmitting = true;
    const formRows = this.items.getRawValue().map((r, idx) => {
      const itemGroup = this.items.at(idx);
      const isTop = this.isRowTopLevel(itemGroup);
      return {
        id: r.id,
        // may be null for new rows
        parentId: r.parentId,
        designation: r.designation,
        department: r.department,
        escalationTime: isTop ? 0 : Number(r.escalationTime) || 0,
        isTopLevel: !!r.isTopLevel,
        // Newly added for Upper Level option
        isUpperLevel: !!r.isUpperLevel
      };
    });
    const isTopLevelChecked = this.items.at(0).value.isTopLevel;
    const isUpperLevelChecked = this.items.at(0).value.isUpperLevel;
    const existing = this.hierarchyService.getHierarchyData() || [];
    if (this.isEditMode && this.editId !== void 0) {
      const idx = existing.findIndex((i) => i.id === this.editId);
      if (idx !== -1) {
        existing[idx] = __spreadValues(__spreadValues({}, existing[idx]), formRows[0]);
        this.hierarchyService["hierarchyData"].next([...existing]);
        this.updateHierarchyData([...existing]);
      } else {
        this.isSubmitting = false;
      }
      return;
    }
    let mergedResult = [...existing];
    if (this.showTopLevelOption && isTopLevelChecked && this.parentId !== void 0) {
      const parentIdx = mergedResult.findIndex((item) => item.id === this.parentId);
      if (parentIdx !== -1) {
        let nextId2 = this.hierarchyService.getNextId();
        if (!formRows[0].id)
          formRows[0].id = nextId2++;
        const newItem = __spreadProps(__spreadValues({}, formRows[0]), {
          parentId: this.parentId,
          isTopLevel: true,
          isTreeItem: this.isTreeForm
        });
        for (let i = 0; i < mergedResult.length; i++) {
          if (mergedResult[i].parentId === this.parentId) {
            mergedResult[i].parentId = newItem.id;
          }
        }
        mergedResult.splice(parentIdx + 1, 0, newItem);
        this.hierarchyService["hierarchyData"].next([...mergedResult]);
        this.createHierarchy(mergedResult);
        return;
      }
    }
    if (this.showTopLevelOption && isUpperLevelChecked && this.parentId !== void 0) {
      const clickedIdx = mergedResult.findIndex((item) => item.id === this.parentId);
      if (clickedIdx !== -1) {
        const clickedNode = mergedResult[clickedIdx];
        const oldParentId = clickedNode.parentId;
        let nextId2 = this.hierarchyService.getNextId();
        if (!formRows[0].id)
          formRows[0].id = nextId2++;
        const newItem = {
          id: formRows[0].id,
          designation: formRows[0].designation,
          department: formRows[0].department,
          escalationTime: formRows[0].escalationTime,
          isTopLevel: false,
          isUpperLevel: true,
          isTreeItem: this.isTreeForm
        };
        if (oldParentId && oldParentId !== 0) {
          newItem.parentId = oldParentId;
        }
        mergedResult[clickedIdx] = __spreadProps(__spreadValues({}, clickedNode), { parentId: newItem.id });
        mergedResult.splice(clickedIdx, 0, newItem);
        this.hierarchyService["hierarchyData"].next([...mergedResult]);
        this.createHierarchy(mergedResult);
        return;
      }
    }
    let nextId = (existing.length ? Math.max(...existing.map((x) => x.id || 0)) : 0) + 1;
    for (const row of formRows) {
      if (!row.id) {
        row.id = nextId++;
      }
      row.parentId = Number(row.parentId) || 0;
      const newItem = {
        id: row.id,
        designation: row.designation,
        department: row.department,
        escalationTime: row.escalationTime,
        isTopLevel: row.isTopLevel,
        // Newly added for Upper Level option
        isUpperLevel: row.isUpperLevel,
        isTreeItem: this.isTreeForm
      };
      if (row.parentId !== 0) {
        newItem.parentId = row.parentId;
      }
      mergedResult.push(newItem);
    }
    this.hierarchyService.setHierarchyData(mergedResult, this.isTreeForm, void 0);
    this.createHierarchy(mergedResult);
  }
  createHierarchy(obj) {
    return __async(this, null, function* () {
      if (this.hierarchyId == void 0 || this.hierarchyId == 0 || this.hierarchyId == null) {
        this.showLoader();
        let requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            hierarchy_creation: {
              customer_id: this.hotel_id,
              member_id: this.member_id,
              hierarchy: obj
            }
          }
        };
        this.hierarchyService.apiCall(requestBody, ENDPOINTS.CREATE_HIERARCHY).subscribe((resp) => {
          this.hideLoader();
          if (resp) {
            if (resp.success === 1 && resp.status_code === 200) {
              this.hierarchyId = resp.result.data[0].id;
              this.hierarchyData = resp.result.data[0].hierarchy;
              const hierarchyItems = this.hierarchyData.map((item) => ({
                id: item.id,
                designation: item.designation,
                escalationTime: item.escalationTime,
                department: item.department,
                isTopLevel: item.isTopLevel,
                organization_id: item.organization_id,
                store_id: item.store_id,
                created_on: item.created_on,
                modified_on: item.modified_on,
                is_deleted: item.is_deleted,
                is_active: item.is_active
              }));
              this.hierarchyForm.reset();
              this.items.clear();
              this.addItem();
              this.hierarchyService.clearHierarchyData();
              this.router.navigate(["/view-customer-hierarchy", this.hierarchyId]).then(() => {
                setTimeout(() => {
                  this.alertService.success("Hierarchy created successfully", this.options);
                }, 100);
              });
              this.isSubmitting = false;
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
          this.isSubmitting = false;
        }, (err) => {
          this.hideLoader();
          if (err.error.statusCode === 403) {
            this.alertService.error("Session Time Out! Please login Again", this.options);
            this.router.navigate([`/login`], { skipLocationChange: false });
          } else if (err.error.message) {
            this.alertService.error(err.error.message, this.options);
          } else {
            this.alertService.error("Something bad happened. Please try again!", this.options);
          }
          this.isSubmitting = false;
        });
      } else {
        this.updateHierarchyData(obj);
      }
    });
  }
  getDepartmentsById(member_id) {
    this.showLoader();
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id
        }
      }
    };
    this.departmentService.getAllDepartments(jsonObj).subscribe((resp) => {
      this.hideLoader();
      if (resp.success === 1 && resp.status_code === 200) {
        this.departments = ["Default", ...resp.result.data.map((item) => item.name)];
      } else {
        console.error("Failed to fetch department details:", resp.message);
        this.departments = [];
      }
    }, (error) => {
      this.hideLoader();
      console.error("Error fetching department details:", error);
    });
  }
  // Back button INSIDE the form: when opened via edit icon, go to view-customer-hierarchy
  onFormBack() {
    if (this.isEditMode && this.hierarchyId != null && this.hierarchyId !== void 0) {
      this.navigateToViewCustomerHierarchy();
    } else {
      this.backToContainer();
    }
  }
  /** Navigate to view-customer-hierarchy (used when leaving edit form via Back). */
  navigateToViewCustomerHierarchy() {
    this.router.navigate(["/view-customer-hierarchy", this.hierarchyId]);
  }
  // Back button on button-container view: don't navigate away,
  // just go back to the button-container view
  backToContainer() {
    this.showForm = false;
    this.isEditMode = false;
    this.editId = void 0;
    this.hierarchyForm.reset();
    this.items.clear();
  }
  navigateToBack() {
    const noHierarchyId = this.hierarchyId === 0 || this.hierarchyId === void 0 || this.hierarchyId === null;
    const existingButEmptyHierarchy = !noHierarchyId && Array.isArray(this.hierarchyData) && this.hierarchyData.length === 0;
    if (noHierarchyId || existingButEmptyHierarchy) {
      this.router.navigate(["/member-hierarchy"]);
    } else {
      this.router.navigate(["/view-customer-hierarchy", this.hierarchyId]);
    }
  }
  updateHierarchyData(obj) {
    this.showLoader();
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        hierarchy_updation: {
          "hierarchy": obj
        }
      },
      extras: {
        find: {
          id: this.hierarchyId
        }
      }
    };
    this.hierarchyService.apiCall(requestBody, ENDPOINTS.UPDATE_HIERARCHY).subscribe((resp) => {
      this.hideLoader();
      if (resp) {
        if (resp.success === 1 && resp.status_code === 200) {
          this.hierarchyService.clearHierarchyData();
          this.router.navigate(["/view-customer-hierarchy", this.hierarchyId]).then(() => {
            setTimeout(() => {
              this.alertService.success("Hierarchy updated successfully", this.options);
            }, 100);
          });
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
    }, (err) => {
      this.hideLoader();
      if (err.error.statusCode === 403) {
        this.alertService.error("Session Time Out! Please login Again", this.options);
        this.router.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alertService.error(err.error.message, this.options);
      } else {
        this.alertService.error("Something bad happened. Please try again!", this.options);
      }
    });
  }
  blockInvalidKeys(event) {
    const input = event.target;
    if ([".", "-", "e", "E"].includes(event.key) || event.key === "0" && input.value === "") {
      event.preventDefault();
    }
  }
  handleEscalationPaste(event) {
    const pastedData = event.clipboardData?.getData("text") || "";
    if (/[eE.-]/.test(pastedData) || /^0/.test(pastedData) || !/^\d+$/.test(pastedData)) {
      event.preventDefault();
    }
  }
  isRowTopLevel(itemForm) {
    const parentIdCtrl = itemForm.get("parentId");
    if (!parentIdCtrl) {
      return true;
    }
    const val = parentIdCtrl.value;
    return val === 0 || val === null || val === void 0;
  }
  static \u0275fac = function HierarchyFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HierarchyFormComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(HierarchyService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(DepartmentListService), \u0275\u0275directiveInject(PermissionService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HierarchyFormComponent, selectors: [["app-hierarchy-form"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 7, vars: 5, consts: [[1, "main"], ["class", "loader-overlay", 4, "ngIf"], [1, "centered-container"], [1, "container"], ["class", "button-container", 4, "ngIf"], ["class", "form-container", 3, "formGroup", "ngSubmit", 4, "ngIf"], [1, "loader-overlay"], [1, "loader-spinner"], [1, "button-container"], [1, "btn", "primary", 3, "click"], [1, "btn", "primary", 3, "click", "disabled"], [1, "form-container", 3, "ngSubmit", "formGroup"], ["formArrayName", "items"], ["class", "form-group", "style", "position: relative;", 3, "formGroupName", 4, "ngFor", "ngForOf"], [1, "button-group"], ["type", "button", 1, "btn", "primary", "save-btn", 3, "click"], ["type", "button", "class", "btn secondary add-btn", 3, "disabled", "click", 4, "ngIf"], ["type", "submit", 1, "btn", "primary", "cancel-btn", 3, "disabled"], [1, "form-group", 2, "position", "relative", 3, "formGroupName"], ["type", "button", "aria-label", "Remove", "style", "\n                position: absolute;\n                top: 8px;\n                right: 8px;\n                width: 24px;\n                height: 24px;\n                border-radius: 50%;\n                border: none;\n                background: #f8d7da;\n                color: #721c24;\n                font-weight: bold;\n                line-height: 1;\n                display: flex;\n                align-items: center;\n                justify-content: center;\n                cursor: pointer;\n              ", 3, "click", 4, "ngIf"], [1, "form-field"], [1, "hint"], ["type", "text", "formControlName", "designation", "placeholder", "Enter designation", 3, "disabled", "maxlength"], ["formControlName", "department", "placeholder", "select department", 2, "width", "100%", "padding", "1%", "border", "2px solid #e9ecef", "border-radius", "6px", "font-size", "14px", "transition", "border-color 0.2s", 3, "disabled"], [3, "value", 4, "ngFor", "ngForOf"], ["class", "form-field", 4, "ngIf"], ["class", "form-field", "style", "margin-top: 0.5rem; display: flex; align-items: center; gap: 16px; flex-wrap: wrap;", 4, "ngIf"], ["type", "button", "aria-label", "Remove", 2, "position", "absolute", "top", "8px", "right", "8px", "width", "24px", "height", "24px", "border-radius", "50%", "border", "none", "background", "#f8d7da", "color", "#721c24", "font-weight", "bold", "line-height", "1", "display", "flex", "align-items", "center", "justify-content", "center", "cursor", "pointer", 3, "click"], [3, "value"], ["type", "number", "formControlName", "escalationTime", "placeholder", "Enter time in minutes", "step", "1", "min", "1", 3, "keydown", "paste", "disabled"], ["class", "error-message", 4, "ngIf"], [1, "error-message"], [1, "form-field", 2, "margin-top", "0.5rem", "display", "flex", "align-items", "center", "gap", "16px", "flex-wrap", "wrap"], [2, "display", "flex", "align-items", "center", "gap", "6px", "white-space", "nowrap"], ["type", "radio", "formControlName", "levelType", "value", "child", 3, "change", "disabled"], ["style", "display: flex; align-items: center; gap: 6px; white-space: nowrap;", 4, "ngIf"], ["type", "radio", "formControlName", "levelType", "value", "upper", 3, "change", "disabled"], ["type", "radio", "formControlName", "levelType", "value", "intermediate", 3, "change", "disabled"], ["type", "button", 1, "btn", "secondary", "add-btn", 3, "click", "disabled"]], template: function HierarchyFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275template(2, HierarchyFormComponent_div_2_Template, 2, 0, "div", 1);
      \u0275\u0275elementStart(3, "div", 2)(4, "div", 3);
      \u0275\u0275template(5, HierarchyFormComponent_div_5_Template, 7, 2, "div", 4)(6, HierarchyFormComponent_form_6_Template, 9, 4, "form", 5);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275classProp("loading-content", ctx.isLoading);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", !ctx.showForm);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showForm);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, MinValidator, FormGroupDirective, FormControlName, FormGroupName, FormArrayName, AlertsComponent], styles: ['\n\n.container[_ngcontent-%COMP%] {\n  max-width: 800px;\n  margin: 0 auto;\n  padding: 2rem;\n}\n.button-container[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1.5rem;\n  justify-content: center;\n  margin-bottom: 3rem;\n}\n.form-container[_ngcontent-%COMP%] {\n  background: white;\n  padding: 20px;\n  border-radius: 12px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n  padding: 1.5rem;\n  background: #f8f9fa;\n  border-radius: 8px;\n  border: 1px solid #e9ecef;\n  position: relative;\n}\n.form-group[_ngcontent-%COMP%]::before {\n  content: "Level " attr(data-level);\n  position: absolute;\n  top: -10px;\n  left: 20px;\n  background: white;\n  padding: 0 10px;\n  color: #800020;\n  font-weight: bold;\n}\n.form-field[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n  position: relative;\n}\n.form-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 0.75rem;\n  color: #333;\n  font-weight: 500;\n}\n.form-field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%] {\n  font-weight: 500;\n  font-size: 12px;\n  color: #6c757d;\n}\n.form-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 1%;\n  border: 2px solid #e9ecef;\n  border-radius: 6px;\n  font-size: 14px;\n  transition: border-color 0.2s;\n}\n.form-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #800020;\n}\n.button-group[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  justify-content: flex-end;\n  margin-top: 2rem;\n  padding-top: 1rem;\n  border-top: 1px solid #e9ecef;\n}\n.btn[_ngcontent-%COMP%] {\n  padding: 0.75rem 1.5rem;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  font-weight: 600;\n  transition: all 0.2s;\n  font-size: 1rem;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.btn.primary[_ngcontent-%COMP%] {\n  background: #800020;\n  color: white;\n  box-shadow: 0 4px 6px rgba(0, 123, 255, 0.2);\n}\n.btn.primary[_ngcontent-%COMP%]:hover {\n  background: #800020;\n  transform: translateY(-2px);\n  box-shadow: 0 6px 8px rgba(0, 123, 255, 0.3);\n}\n.btn.primary[_ngcontent-%COMP%]:disabled {\n  background: #ccc;\n  cursor: not-allowed;\n  transform: none;\n  box-shadow: none;\n}\n.btn.secondary[_ngcontent-%COMP%] {\n  background: #6c757d;\n  color: white;\n  box-shadow: 0 4px 6px rgba(108, 117, 125, 0.2);\n}\n.btn.secondary[_ngcontent-%COMP%]:hover {\n  background: #5a6268;\n  transform: translateY(-2px);\n  box-shadow: 0 6px 8px rgba(108, 117, 125, 0.3);\n}\n.save-btn[_ngcontent-%COMP%], \n.cancel-btn[_ngcontent-%COMP%], \n.add-btn[_ngcontent-%COMP%] {\n  padding: 5px 15px;\n}\n.error-message[_ngcontent-%COMP%] {\n  color: #dc3545;\n  font-size: 12px;\n  position: absolute;\n  bottom: -20px;\n  left: 0;\n  font-weight: 500;\n}\n.loader-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background-color: rgba(0, 0, 0, 0.4);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 1050;\n}\n.loader-spinner[_ngcontent-%COMP%] {\n  border: 5px solid #f3f3f3;\n  border-top: 5px solid #800020;\n  border-radius: 50%;\n  width: 50px;\n  height: 50px;\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.loading-content[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  pointer-events: none;\n}\n/*# sourceMappingURL=hierarchy-form.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HierarchyFormComponent, { className: "HierarchyFormComponent", filePath: "src\\app\\hierarchy\\hierarchy-form\\hierarchy-form.component.ts", lineNumber: 23 });
})();

// src/app/hierarchy/hierarchy-view/hierarchy-view.component.ts
var _c0 = (a0, a1) => ({ $implicit: a0, level: a1 });
var _c1 = (a0) => ({ $implicit: a0, level: 0 });
function HierarchyViewComponent_div_0_ng_template_4_span_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275listener("click", function HierarchyViewComponent_div_0_ng_template_4_span_3_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const item_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleExpand(item_r4.id));
    });
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("title", ctx_r1.isExpanded(item_r4.id) ? "Collapse" : "Expand");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.isExpanded(item_r4.id) ? "fa-chevron-down" : "fa-chevron-right");
  }
}
function HierarchyViewComponent_div_0_ng_template_4_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275element(1, "i", 18);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r4.escalationTime, "");
  }
}
function HierarchyViewComponent_div_0_ng_template_4_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 19);
  }
}
function HierarchyViewComponent_div_0_ng_template_4_div_8_ng_container_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function HierarchyViewComponent_div_0_ng_template_4_div_8_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, HierarchyViewComponent_div_0_ng_template_4_div_8_ng_container_2_ng_container_1_Template, 1, 0, "ng-container", 22);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const child_r5 = ctx.$implicit;
    const level_r6 = \u0275\u0275nextContext(2).level;
    \u0275\u0275nextContext();
    const recursiveCard_r7 = \u0275\u0275reference(5);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", recursiveCard_r7)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c0, child_r5, level_r6 + 1));
  }
}
function HierarchyViewComponent_div_0_ng_template_4_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 21);
    \u0275\u0275template(2, HierarchyViewComponent_div_0_ng_template_4_div_8_ng_container_2_Template, 2, 5, "ng-container", 6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.getChildren(item_r4.id));
  }
}
function HierarchyViewComponent_div_0_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 8)(2, "div", 9);
    \u0275\u0275template(3, HierarchyViewComponent_div_0_ng_template_4_span_3_Template, 2, 2, "span", 10);
    \u0275\u0275elementStart(4, "span", 11);
    \u0275\u0275text(5);
    \u0275\u0275template(6, HierarchyViewComponent_div_0_ng_template_4_span_6_Template, 3, 1, "span", 12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(7, HierarchyViewComponent_div_0_ng_template_4_div_7_Template, 1, 0, "div", 13)(8, HierarchyViewComponent_div_0_ng_template_4_div_8_Template, 3, 1, "div", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.getChildren(item_r4.id).length > 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", item_r4.designation, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.parentId);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getChildren(item_r4.id).length > 0 && ctx_r1.isExpanded(item_r4.id));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getChildren(item_r4.id).length > 0 && ctx_r1.isExpanded(item_r4.id));
  }
}
function HierarchyViewComponent_div_0_ng_container_7_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function HierarchyViewComponent_div_0_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, HierarchyViewComponent_div_0_ng_container_7_ng_container_1_Template, 1, 0, "ng-container", 22);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const root_r8 = ctx.$implicit;
    \u0275\u0275nextContext();
    const recursiveCard_r7 = \u0275\u0275reference(5);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", recursiveCard_r7)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c1, root_r8));
  }
}
function HierarchyViewComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "button", 3);
    \u0275\u0275listener("click", function HierarchyViewComponent_div_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.back());
    });
    \u0275\u0275text(2, "Back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 4);
    \u0275\u0275template(4, HierarchyViewComponent_div_0_ng_template_4_Template, 9, 5, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(6, "div", 5);
    \u0275\u0275template(7, HierarchyViewComponent_div_0_ng_container_7_Template, 2, 4, "ng-container", 6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("ngForOf", ctx_r1.getChildren(void 0));
  }
}
var HierarchyViewComponent = class _HierarchyViewComponent {
  hierarchyService;
  router;
  authTokenService;
  alertService;
  activatedRoute;
  localStorageService;
  permissionService;
  expandedMap = {};
  hierarchyData;
  isTreeForm = false;
  parentId;
  hierarchyId;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  hotelId;
  getLevelBadge(level) {
    if (level === 0)
      return "ROOT";
    return `Level ${level}`;
  }
  hasTreeItems = false;
  constructor(hierarchyService, router, authTokenService, alertService, activatedRoute, localStorageService, permissionService) {
    this.hierarchyService = hierarchyService;
    this.router = router;
    this.authTokenService = authTokenService;
    this.alertService = alertService;
    this.activatedRoute = activatedRoute;
    this.localStorageService = localStorageService;
    this.permissionService = permissionService;
  }
  ngOnInit() {
    const id = this.activatedRoute.snapshot.paramMap.get("id");
    this.hierarchyId = Number(id);
    if (this.hierarchyId != 0) {
      this.updateHierarchyById(this.hierarchyId);
    }
    this.hotelId = Number(this.localStorageService.get("UserId"));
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
  getHierarchyData() {
    return this.hierarchyService.getHierarchyData();
  }
  getChildren(parentId) {
    return this.getHierarchyData().filter((item) => item.parentId === parentId);
  }
  isExpanded(id) {
    return this.expandedMap[id] !== false;
  }
  toggleExpand(id) {
    this.expandedMap[id] = !this.isExpanded(id);
  }
  onAdd(parentId, department) {
    if (!this.canAddSystemSettings) {
      return;
    }
    this.router.navigate(["/edit-hierarchy", this.hierarchyId], {
      state: { parentId, department }
    });
  }
  onAddRoot() {
    if (!this.canAddSystemSettings) {
      return;
    }
    this.router.navigate(["/edit-hierarchy", this.hierarchyId]);
  }
  onEdit(id) {
    if (!this.canEditSystemSettings) {
      return;
    }
    this.router.navigate(["/edit-hierarchy", this.hierarchyId], {
      state: { editId: id }
    });
  }
  isLastItem(items, index) {
    return index === items.length - 1;
  }
  onDelete(id) {
    if (!this.canDeleteSystemSettings) {
      return;
    }
    const all = this.hierarchyService.getHierarchyData();
    const children = all.filter((item) => item.parentId === id);
    if (children.length > 1) {
      this.alertService.error("Before deleting this specific hierarchy delete the child hierarchies", this.options);
      return;
    }
    if (confirm("Are you sure you want to delete this item? Only this item will be deleted; its children will be moved up one level.")) {
      const itemToDelete = all.find((item) => item.id === id);
      if (!itemToDelete)
        return;
      const updated = all.map((item) => item.parentId === id ? __spreadProps(__spreadValues({}, item), { parentId: itemToDelete.parentId }) : item).filter((item) => item.id !== id);
      this.hierarchyService["hierarchyData"].next(updated);
      let tempdata;
      tempdata = updated;
      this.updateHierarchyData(tempdata);
    }
  }
  hasTreeChildren(parentId) {
    return this.getChildren(parentId).some((child) => child.isTreeItem);
  }
  getHierarchyById(hierarchyId) {
    return __async(this, null, function* () {
      return new Promise((resolve, reject) => {
        let requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: 16,
          extras: {
            find: {
              id: hierarchyId
            }
          }
        };
        this.hierarchyService.apiCall(requestBody, ENDPOINTS.GETBYID_HIERARCHY).subscribe((resp) => {
          if (resp) {
            this.hierarchyData = resp.result.data[0].hierarchy;
            const hierarchyItems = this.hierarchyData.map((item) => ({
              id: item.id,
              designation: item.designation,
              escalationTime: item.escalationTime,
              department: item.department,
              isTopLevel: item.isTopLevel,
              organization_id: item.organization_id,
              store_id: item.store_id,
              created_on: item.created_on,
              modified_on: item.modified_on,
              is_deleted: item.is_deleted,
              is_active: item.is_active,
              parentId: item.parentId != null ? item.parentId : 0
              // `isTreeItem` and `parentId` are set by the method
            }));
            this.hierarchyService.clearHierarchyData();
            resolve();
          }
        }, (err) => {
          if (err.error.statusCode === 403) {
            this.alertService.error("Session Time Out! Please login Again", this.options);
            this.router.navigate([`/login`], { skipLocationChange: false });
          } else if (err.error.message) {
            this.alertService.error(err.error.message, this.options);
          } else {
            this.alertService.error("Something bad happened. Please try again!", this.options);
          }
          reject(err);
        });
      });
    });
  }
  updateHierarchyById(hierarchyId) {
    return __async(this, null, function* () {
      return new Promise((resolve, reject) => {
        let requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: 16,
          extras: {
            find: {
              id: hierarchyId
            }
          }
        };
        this.hierarchyService.apiCall(requestBody, ENDPOINTS.GETBYID_HIERARCHY).subscribe((resp) => {
          if (resp) {
            this.hierarchyData = resp.result.data[0].hierarchy;
            const hierarchyItems1 = this.hierarchyData.map((item) => ({
              id: item.id,
              designation: item.designation,
              escalationTime: item.escalationTime,
              department: item.department,
              isTopLevel: item.isTopLevel,
              isTreeItem: true,
              // Set this explicitly
              parentId: item.parentId
              //  Make sure parentId is assigned
            }));
            const hierarchyItems = hierarchyItems1.map((item) => Object.fromEntries(Object.entries(item).filter(([_, v]) => v !== void 0)));
            this.hierarchyService.clearHierarchyData();
            this.hierarchyService.setHierarchyData(hierarchyItems);
            resolve();
          }
        }, (err) => {
          if (err.error.statusCode === 403) {
            this.alertService.error("Session Time Out! Please login Again", this.options);
            this.router.navigate([`/login`], { skipLocationChange: false });
          } else if (err.error.message) {
            this.alertService.error(err.error.message, this.options);
          } else {
            this.alertService.error("Something bad happened. Please try again!", this.options);
          }
          reject(err);
        });
      });
    });
  }
  updateHierarchyData(obj) {
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        hierarchy_creation: {
          "hierarchy": obj
        }
      },
      extras: {
        find: {
          id: this.hierarchyId
        }
      }
    };
    this.hierarchyService.apiCall(requestBody, ENDPOINTS.UPDATE_HIERARCHY).subscribe((resp) => {
      if (resp) {
        if (resp.success === 1 && resp.status_code === 200) {
          this.hierarchyService.clearHierarchyData();
          this.router.navigateByUrl("/", { skipLocationChange: true }).then(() => {
            this.router.navigate(["/view-hierarchy", this.hierarchyId]);
          });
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
    }, (err) => {
      if (err.error.statusCode === 403) {
        this.alertService.error("Session Time Out! Please login Again", this.options);
        this.router.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alertService.error(err.error.message, this.options);
      } else {
        this.alertService.error("Something bad happened. Please try again!", this.options);
      }
    });
  }
  back() {
    this.router.navigate(["/edit-new-hotel", this.hotelId], {
      queryParams: { tab: 3 }
    });
  }
  static \u0275fac = function HierarchyViewComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HierarchyViewComponent)(\u0275\u0275directiveInject(HierarchyService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(PermissionService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HierarchyViewComponent, selectors: [["app-hierarchy-view"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 1, vars: 1, consts: [["recursiveCard", ""], ["class", "container", 4, "ngIf"], [1, "container"], [1, "back-btn", "mt-2", 3, "click"], [1, "hierarchy-container"], [1, "root-list"], [4, "ngFor", "ngForOf"], [1, "hierarchy-card"], [1, "card-header"], [1, "card-title-row"], ["class", "chevron", 3, "click", 4, "ngIf"], [1, "card-title", "highlight-designation"], ["class", "escalation-time", 4, "ngIf"], ["class", "vertical-connector", 4, "ngIf"], ["class", "children-container", 4, "ngIf"], [1, "chevron", 3, "click"], [1, "fas", 3, "ngClass"], [1, "escalation-time"], [1, "fas", "fa-clock"], [1, "vertical-connector"], [1, "children-container"], [1, "tree-row"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"]], template: function HierarchyViewComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, HierarchyViewComponent_div_0_Template, 8, 1, "div", 1);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.canReadSystemSettings);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, NgTemplateOutlet], styles: ["\n\n.view-container[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 0 auto;\n  padding: 2rem;\n  box-sizing: border-box;\n  background: #f5f7fa;\n  min-height: 100vh;\n  overflow-x: hidden;\n}\n.add-root-btn[_ngcontent-%COMP%], \n.back-btn[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n  padding: 0.6rem 1.2rem;\n  font-size: 1rem;\n  background: #800020;\n  color: #fff;\n  border: none;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.add-root-btn[_ngcontent-%COMP%]:hover {\n  background: #800020;\n}\n.hierarchy-container[_ngcontent-%COMP%] {\n  padding: 2rem;\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n  background: #f9f9f9;\n  border-radius: 16px;\n  min-height: 300px;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);\n}\n.hierarchy-level[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n}\n.hierarchy-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 2rem;\n  padding: 1rem 0;\n  overflow-x: auto;\n  min-width: min-content;\n  width: 100%;\n}\n.hierarchy-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);\n  margin-bottom: 1.5rem;\n  padding: 1.2rem 1.5rem 1.2rem 1.5rem;\n  position: relative;\n  margin-left: 0;\n  transition: margin-left 0.2s, box-shadow 0.15s;\n  border: 2px solid #dbeafe;\n}\n.root-list[_ngcontent-%COMP%]    > .hierarchy-card[_ngcontent-%COMP%] {\n  border: 2.5px solid #800020;\n}\n.children-container[_ngcontent-%COMP%]   .hierarchy-card[_ngcontent-%COMP%] {\n  margin-left: 2.5rem;\n}\n.children-container[_ngcontent-%COMP%] {\n  margin-top: 1.2rem;\n  margin-bottom: 0.5rem;\n  padding-left: 0.5rem;\n}\n.tree-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  gap: 1.2rem;\n  margin-bottom: 1.2rem;\n  padding: 1rem 0.5rem;\n  border-radius: 8px;\n  overflow-x: auto;\n  width: 100%;\n}\n.hierarchy-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 16px rgba(220, 38, 38, 0.12);\n  border-color: #800020;\n}\n.connector[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  color: #800020;\n  font-size: 1.5rem;\n}\n.level-connector[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #800020;\n  font-size: 1.5rem;\n  padding: 0.5rem;\n}\n.tree-item[_ngcontent-%COMP%] {\n  background-color: rgba(220, 38, 38, 0.05);\n  border: 2px solid rgba(220, 38, 38, 0.2);\n}\n.item-header[_ngcontent-%COMP%] {\n  padding: 1rem;\n  background: #f8f9fa;\n  border-bottom: 1px solid #eee;\n  border-radius: 8px 8px 0 0;\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 0.8rem;\n}\n.card-header[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n}\n.card-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.7rem;\n  justify-content: flex-start;\n}\n.card-title[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  font-weight: 700;\n  font-size: 1.18rem;\n  color: #800020;\n  letter-spacing: 0.01em;\n  padding: 0.08em 0.18em;\n  background:\n    linear-gradient(\n      90deg,\n      #fee2e2 60%,\n      #fecaca 100%);\n  border-radius: 6px;\n  box-shadow: 0 1px 4px rgba(220, 38, 38, 0.05);\n  margin-right: 0;\n}\n.highlight-designation[_ngcontent-%COMP%] {\n  background: none;\n  box-shadow: none;\n}\n.escalation-time[_ngcontent-%COMP%] {\n  color: #800020;\n  font-weight: 600;\n  font-size: 1.02rem;\n  display: inline-flex;\n  align-items: center;\n  margin-left: 0.7em;\n  gap: 0.25em;\n}\n.escalation-time[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 0.15em;\n  font-size: 1em;\n  vertical-align: middle;\n}\n.chevron[_ngcontent-%COMP%] {\n  cursor: pointer;\n  color: #800020;\n  font-size: 1.15rem;\n  display: flex;\n  align-items: center;\n  margin-right: 0.3rem;\n  transition: color 0.15s;\n}\n.chevron[_ngcontent-%COMP%]:hover {\n  color: #800020;\n}\n.level-badge[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #800020 60%,\n      #f87171 100%);\n  color: #fff;\n  font-size: 0.85rem;\n  font-weight: 600;\n  border-radius: 8px;\n  padding: 0.18rem 0.7rem;\n  margin-right: 0.6rem;\n  box-shadow: 0 1px 4px rgba(220, 38, 38, 0.1);\n  letter-spacing: 0.01em;\n}\n.level-0[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #f59e42 60%,\n      #fbbf24 100%);\n  color: #fff;\n}\n.level-1[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #dc2626 60%,\n      #f87171 100%);\n  color: #fff;\n}\n.level-2[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #059669 60%,\n      #34d399 100%);\n  color: #fff;\n}\n.level-3[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #b91c1c 60%,\n      #f87171 100%);\n  color: #fff;\n}\n.vertical-connector[_ngcontent-%COMP%] {\n  position: relative;\n  left: 1.2rem;\n  height: 20px;\n  width: 3px;\n  background:\n    linear-gradient(\n      to bottom,\n      #800020 60%,\n      #fecaca 100%);\n  margin-bottom: 0.2rem;\n  border-radius: 2px;\n}\n.item-content[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.item-content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 1rem 0;\n  color: #333;\n}\n.item-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #666;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.icons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.icon-button[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  margin-left: 0.1rem;\n  border-radius: 50%;\n  padding: 0.38rem 0.38rem;\n  transition: background 0.15s;\n  color: #800020;\n}\n.icon-button[_ngcontent-%COMP%]:hover {\n  background: #fee2e2;\n  color: #800020;\n}\n.icon-button[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n}\n.icon-button[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 0.5rem;\n  color: #6c757d;\n  transition: all 0.2s;\n  border-radius: 4px;\n}\n.icon-button[_ngcontent-%COMP%]:hover {\n  color: #800020;\n  background: rgba(220, 38, 38, 0.1);\n}\n.hierarchy-item[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 8px;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n  width: 100%;\n  overflow: hidden;\n}\n.item-header[_ngcontent-%COMP%] {\n  padding: 1rem;\n  background: #f8f9fa;\n  border-bottom: 1px solid #eee;\n}\n.icons[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.5rem;\n}\n.icon-button[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 0.5rem;\n  color: #6c757d;\n  transition: color 0.2s;\n}\n.icon-button[_ngcontent-%COMP%]:hover {\n  color: #007bff;\n}\n.item-content[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.item-content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 1rem 0;\n  color: #333;\n}\n.item-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #666;\n}\n/*# sourceMappingURL=hierarchy-view.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HierarchyViewComponent, { className: "HierarchyViewComponent", filePath: "src\\app\\hierarchy\\hierarchy-view\\hierarchy-view.component.ts", lineNumber: 23 });
})();

// src/app/hierarchy/hierarchy-customer-view/hierarchy-customer-view.component.ts
var _c02 = (a0, a1) => ({ $implicit: a0, level: a1 });
var _c12 = (a0) => ({ $implicit: a0, level: 0 });
function HierarchyCustomerViewComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "div", 10);
    \u0275\u0275elementEnd();
  }
}
function HierarchyCustomerViewComponent_ng_template_7_span_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275listener("click", function HierarchyCustomerViewComponent_ng_template_7_span_3_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const item_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.toggleExpand(item_r4.id));
    });
    \u0275\u0275element(1, "i", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275attribute("title", ctx_r4.isExpanded(item_r4.id) ? "Collapse" : "Expand");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r4.isExpanded(item_r4.id) ? "fa-chevron-down" : "fa-chevron-right");
  }
}
function HierarchyCustomerViewComponent_ng_template_7_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275element(1, "i", 29);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r4.escalationTime, "");
  }
}
function HierarchyCustomerViewComponent_ng_template_7_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 30);
  }
}
function HierarchyCustomerViewComponent_ng_template_7_div_15_ng_container_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function HierarchyCustomerViewComponent_ng_template_7_div_15_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, HierarchyCustomerViewComponent_ng_template_7_div_15_ng_container_2_ng_container_1_Template, 1, 0, "ng-container", 33);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const child_r6 = ctx.$implicit;
    const level_r7 = \u0275\u0275nextContext(2).level;
    \u0275\u0275nextContext();
    const recursiveCard_r8 = \u0275\u0275reference(8);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", recursiveCard_r8)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c02, child_r6, level_r7 + 1));
  }
}
function HierarchyCustomerViewComponent_ng_template_7_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 32);
    \u0275\u0275template(2, HierarchyCustomerViewComponent_ng_template_7_div_15_ng_container_2_Template, 2, 5, "ng-container", 7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r4.getChildren(item_r4.id));
  }
}
function HierarchyCustomerViewComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 12)(2, "div", 13);
    \u0275\u0275template(3, HierarchyCustomerViewComponent_ng_template_7_span_3_Template, 2, 2, "span", 14);
    \u0275\u0275elementStart(4, "span", 15);
    \u0275\u0275text(5);
    \u0275\u0275template(6, HierarchyCustomerViewComponent_ng_template_7_span_6_Template, 3, 1, "span", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 17)(8, "button", 18);
    \u0275\u0275listener("click", function HierarchyCustomerViewComponent_ng_template_7_Template_button_click_8_listener() {
      const item_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onEdit(item_r4.id));
    });
    \u0275\u0275element(9, "i", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 20);
    \u0275\u0275listener("click", function HierarchyCustomerViewComponent_ng_template_7_Template_button_click_10_listener() {
      const item_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onDeleteClick(item_r4.id));
    });
    \u0275\u0275element(11, "i", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 22);
    \u0275\u0275listener("click", function HierarchyCustomerViewComponent_ng_template_7_Template_button_click_12_listener() {
      const item_r4 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onAdd(item_r4.id, item_r4.department));
    });
    \u0275\u0275element(13, "i", 23);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(14, HierarchyCustomerViewComponent_ng_template_7_div_14_Template, 1, 0, "div", 24)(15, HierarchyCustomerViewComponent_ng_template_7_div_15_Template, 3, 1, "div", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r4.getChildren(item_r4.id).length > 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", item_r4.designation, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.parentId);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r4.canEditSystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r4.canDeleteSystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r4.canAddSystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r4.getChildren(item_r4.id).length > 0 && ctx_r4.isExpanded(item_r4.id));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.getChildren(item_r4.id).length > 0 && ctx_r4.isExpanded(item_r4.id));
  }
}
function HierarchyCustomerViewComponent_ng_container_10_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function HierarchyCustomerViewComponent_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, HierarchyCustomerViewComponent_ng_container_10_ng_container_1_Template, 1, 0, "ng-container", 33);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const root_r9 = ctx.$implicit;
    \u0275\u0275nextContext();
    const recursiveCard_r8 = \u0275\u0275reference(8);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", recursiveCard_r8)("ngTemplateOutletContext", \u0275\u0275pureFunction1(2, _c12, root_r9));
  }
}
function HierarchyCustomerViewComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "div", 35)(2, "h3");
    \u0275\u0275text(3, "Delete Item");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Are you sure you want to delete this item?");
    \u0275\u0275element(6, "br");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 36)(8, "button", 37);
    \u0275\u0275listener("click", function HierarchyCustomerViewComponent_div_11_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closeDeleteModal());
    });
    \u0275\u0275text(9, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 38);
    \u0275\u0275listener("click", function HierarchyCustomerViewComponent_div_11_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.deleteHierarchy(ctx_r4.deleteId));
    });
    \u0275\u0275text(11, "Delete");
    \u0275\u0275elementEnd()()()();
  }
}
var HierarchyCustomerViewComponent = class _HierarchyCustomerViewComponent {
  hierarchyService;
  router;
  authTokenService;
  alertService;
  activatedRoute;
  localStorageService;
  hotelenrollmentservice;
  permissionService;
  expandedMap = {};
  hierarchyData;
  isTreeForm = false;
  parentId;
  hierarchyId;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  hasTreeItems = false;
  hotelId;
  paymentDone;
  // Newly added for disabling 
  customerStatus;
  showDeleteModal = false;
  deleteId = null;
  memberId;
  isLoading = false;
  activeRequests = 0;
  showLoader() {
    this.activeRequests++;
    this.isLoading = true;
  }
  hideLoader() {
    this.activeRequests--;
    if (this.activeRequests <= 0) {
      this.activeRequests = 0;
      this.isLoading = false;
    }
  }
  constructor(hierarchyService, router, authTokenService, alertService, activatedRoute, localStorageService, hotelenrollmentservice, permissionService) {
    this.hierarchyService = hierarchyService;
    this.router = router;
    this.authTokenService = authTokenService;
    this.alertService = alertService;
    this.activatedRoute = activatedRoute;
    this.localStorageService = localStorageService;
    this.hotelenrollmentservice = hotelenrollmentservice;
    this.permissionService = permissionService;
  }
  ngOnInit() {
    const id = this.activatedRoute.snapshot.paramMap.get("id");
    this.hierarchyId = Number(id);
    this.hotelId = Number(this.localStorageService.get("UserId"));
    this.memberId = this.localStorageService.get("MemberId");
    if (this.hierarchyId != 0) {
      this.updateHierarchyById(this.hierarchyId);
    }
    if (this.hotelId && this.memberId) {
      this.getCustomerById();
    }
  }
  getLevelBadge(level) {
    if (level === 0)
      return "ROOT";
    return `Level ${level}`;
  }
  getHierarchyData() {
    return this.hierarchyService.getHierarchyData();
  }
  getChildren(parentId) {
    return this.getHierarchyData().filter((item) => item.parentId === parentId);
  }
  isExpanded(id) {
    return this.expandedMap[id] !== false;
  }
  toggleExpand(id) {
    this.expandedMap[id] = !this.isExpanded(id);
  }
  onAddRoot() {
    if (!this.canAddSystemSettings) {
      return;
    }
    this.router.navigate(["/edit-hierarchy", this.hierarchyId]);
  }
  onEdit(id) {
    if (!this.canEditSystemSettings) {
      return;
    }
    this.router.navigate(["/edit-hierarchy", this.hierarchyId], {
      state: { editId: id }
    });
  }
  isLastItem(items, index) {
    return index === items.length - 1;
  }
  deleteHierarchy(id) {
    const all = this.hierarchyService.getHierarchyData();
    const itemToDelete = all.find((item) => item.id === id);
    if (!itemToDelete)
      return;
    const children = all.filter((item) => item.parentId === id);
    if (children.length > 1) {
      this.alertService.error("Before deleting this specific hierarchy delete the child hierarchies", this.options);
      this.showDeleteModal = false;
      this.deleteId = null;
      return;
    }
    this.showDeleteModal = false;
    const updated = all.map((item) => item.parentId === id ? __spreadProps(__spreadValues({}, item), { parentId: itemToDelete.parentId }) : item).filter((item) => item.id !== id);
    let tempdata;
    tempdata = updated;
    this.updateHierarchyData(tempdata);
  }
  onDeleteClick(id) {
    if (!this.canDeleteSystemSettings) {
      return;
    }
    const all = this.hierarchyService.getHierarchyData();
    const children = all.filter((item) => item.parentId === id);
    if (children.length > 1) {
      this.alertService.error("Before deleting this specific hierarchy delete the child hierarchies", this.options);
      return;
    }
    this.deleteId = id;
    this.showDeleteModal = true;
  }
  hasTreeChildren(parentId) {
    return this.getChildren(parentId).some((child) => child.isTreeItem);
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
  getHierarchyById(hierarchyId) {
    return __async(this, null, function* () {
      this.showLoader();
      return new Promise((resolve, reject) => {
        let requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: 16,
          extras: {
            find: {
              id: hierarchyId
            }
          }
        };
        this.hierarchyService.apiCall(requestBody, ENDPOINTS.GETBYID_HIERARCHY).subscribe((resp) => {
          if (resp) {
            this.hierarchyData = resp.result.data[0].hierarchy;
            const hierarchyItems = this.hierarchyData.map((item) => ({
              id: item.id,
              designation: item.designation,
              escalationTime: item.escalationTime,
              department: item.department,
              isTopLevel: item.isTopLevel,
              organization_id: item.organization_id,
              store_id: item.store_id,
              created_on: item.created_on,
              modified_on: item.modified_on,
              is_deleted: item.is_deleted,
              is_active: item.is_active,
              parentId: item.parentId != null ? item.parentId : 0
              // `isTreeItem` and `parentId` are set by the method
            }));
            this.hierarchyService.clearHierarchyData();
            this.hideLoader();
            resolve();
          } else {
            this.hideLoader();
            resolve();
          }
        }, (err) => {
          this.hideLoader();
          if (err.error.statusCode === 403) {
            this.alertService.error("Session Time Out! Please login Again", this.options);
            this.router.navigate([`/login`], { skipLocationChange: false });
          } else if (err.error.message) {
            this.alertService.error(err.error.message, this.options);
          } else {
            this.alertService.error("Something bad happened. Please try again!", this.options);
          }
          reject(err);
        });
      });
    });
  }
  updateHierarchyById(hierarchyId) {
    return __async(this, null, function* () {
      this.showLoader();
      return new Promise((resolve, reject) => {
        let requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: 16,
          extras: {
            find: {
              // Newly added for getting member id for customer type
              // customer_id: this.hotelId
              member_id: this.memberId
            }
          }
        };
        this.hierarchyService.apiCall(requestBody, ENDPOINTS.GETBYID_HIERARCHY).subscribe((resp) => {
          if (resp && resp.result && resp.result.data && resp.result.data.length > 0) {
            const fullHierarchyData = resp.result.data[0];
            this.hierarchyData = resp.result.data[0].hierarchy || [];
            if (fullHierarchyData && fullHierarchyData.hasOwnProperty("hierarchy") && Array.isArray(this.hierarchyData) && this.hierarchyData.length === 0) {
              this.router.navigate(["/edit-hierarchy", this.hierarchyId]);
              this.hideLoader();
              resolve();
              return;
            }
            if (this.hierarchyData && this.hierarchyData.length > 0) {
              const hierarchyItems1 = this.hierarchyData.map((item) => ({
                id: item.id,
                designation: item.designation,
                escalationTime: item.escalationTime,
                department: item.department,
                isTopLevel: item.isTopLevel,
                isTreeItem: true,
                parentId: item.parentId
              }));
              const hierarchyItems = hierarchyItems1.map((item) => Object.fromEntries(Object.entries(item).filter(([_, v]) => v !== void 0)));
              this.hierarchyService.clearHierarchyData();
              this.hierarchyService.setHierarchyData(hierarchyItems);
            } else {
              this.hierarchyService.clearHierarchyData();
            }
            this.hideLoader();
            resolve();
          } else {
            this.hideLoader();
            resolve();
          }
        }, (err) => {
          this.hideLoader();
          if (err.error.statusCode === 403) {
            this.alertService.error("Session Time Out! Please login Again", this.options);
            this.router.navigate([`/login`], { skipLocationChange: false });
          } else if (err.error.message) {
            this.alertService.error(err.error.message, this.options);
          } else {
            this.alertService.error("Something bad happened. Please try again!", this.options);
          }
          reject(err);
        });
      });
    });
  }
  updateHierarchyData(obj) {
    this.showLoader();
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        hierarchy_creation: {
          "hierarchy": obj
        }
      },
      extras: {
        find: {
          id: this.hierarchyId
        }
      }
    };
    this.hierarchyService.apiCall(requestBody, ENDPOINTS.UPDATE_HIERARCHY).subscribe((resp) => {
      this.hideLoader();
      if (resp) {
        if (resp.success === 1 && resp.status_code === 200) {
          this.hierarchyService.clearHierarchyData();
          this.deleteId = null;
          this.showDeleteModal = false;
          this.router.navigateByUrl("/", { skipLocationChange: true }).then(() => {
            this.router.navigate(["/view-customer-hierarchy", this.hierarchyId]).then(() => {
              setTimeout(() => {
                if (resp.message.includes("Record successfully updated")) {
                  this.alertService.success("Hierarchy item deleted successfully", this.options);
                } else {
                  this.alertService.success(resp.message, this.options);
                }
              }, 100);
            });
          });
        } else if (resp.success === 0) {
          this.showDeleteModal = false;
          if (resp.message) {
            this.alertService.error(resp.message, this.options);
          }
        } else if (resp.message && resp.status_code !== 200) {
          this.showDeleteModal = false;
          this.alertService.error(resp.message, this.options);
        } else {
          this.showDeleteModal = false;
          this.alertService.error("Something bad happened. Please try again!", this.options);
        }
      }
    }, (err) => {
      this.hideLoader();
      this.showDeleteModal = false;
      if (err.error.statusCode === 403) {
        this.alertService.error("Session Time Out! Please login Again", this.options);
        this.router.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alertService.error(err.error.message, this.options);
      } else {
        this.alertService.error("Something bad happened. Please try again!", this.options);
      }
    });
  }
  back() {
    this.router.navigate(["/member-hierarchy"]);
  }
  getCustomerById() {
    return __async(this, null, function* () {
      this.showLoader();
      return new Promise((resolve, reject) => {
        const requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          extras: {
            find: {
              // Newly added for getting member id for customer type
              // id: this.hotelId
              member_id: this.memberId
            }
          }
        };
        this.hotelenrollmentservice.getLoginCustomerById(requestBody).subscribe((resp) => __async(this, null, function* () {
          this.hideLoader();
          if (resp?.result?.data?.length) {
            const customerdata = resp.result.data[0];
            this.customerStatus = customerdata.status;
            resolve();
          } else {
            reject(" No customer data found.");
          }
        }), (err) => {
          this.hideLoader();
          if (err.error?.statusCode === 403) {
            this.alertService.error("Session Time Out! Please login Again", this.options);
            this.router.navigate(["/login"], { skipLocationChange: false });
          } else if (err.error?.message) {
            this.alertService.error(err.error.message, this.options);
          } else {
            this.alertService.error("Something bad happened. Please try again!", this.options);
          }
          reject(err);
        });
      });
    });
  }
  // onDelete(id: number) {
  //   this.deleteId = id;
  //   this.showDeleteModal = true;   // Open custom modal
  // }
  closeDeleteModal() {
    this.showDeleteModal = false;
    this.deleteId = null;
    if (this.hierarchyId) {
      this.updateHierarchyById(this.hierarchyId);
    }
  }
  /*   onAdd(parentId?: number, department?: string) {
    // Block add when user has no add permission
    if (!this.canAddSystemSettings) {
      return;
    }
    //console.log("onAdd", parentId, department)
    this.router.navigate(['/edit-hierarchy', this.hierarchyId], {
      state: { parentId, department }
    });
  } */
  onAdd(parentId, department) {
    if (!this.canAddSystemSettings) {
      return;
    }
    const hasChildren = this.getChildren(parentId).length > 0;
    this.router.navigate(["/edit-hierarchy", this.hierarchyId], {
      state: {
        parentId,
        department,
        hasChildren
      }
    });
  }
  static \u0275fac = function HierarchyCustomerViewComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HierarchyCustomerViewComponent)(\u0275\u0275directiveInject(HierarchyService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(PermissionService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HierarchyCustomerViewComponent, selectors: [["app-hierarchy-view"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 12, vars: 5, consts: [["recursiveCard", ""], [1, "container"], ["class", "loader-overlay", 4, "ngIf"], [2, "width", "100%"], [1, "back-btn", "mt-2", 3, "click"], [1, "hierarchy-container"], [1, "root-list"], [4, "ngFor", "ngForOf"], ["class", "delete-modal-backdrop", 4, "ngIf"], [1, "loader-overlay"], [1, "loader-spinner"], [1, "hierarchy-card"], [1, "card-header"], [1, "card-title-row"], ["class", "chevron", 3, "click", 4, "ngIf"], [1, "card-title", "highlight-designation"], ["class", "escalation-time", 4, "ngIf"], [1, "icons"], ["title", "Edit", 1, "icon-button", 3, "click", "disabled"], [1, "fas", "fa-edit"], ["title", "Delete", 1, "icon-button", 3, "click", "disabled"], [1, "fas", "fa-trash"], ["title", "Add Child", 1, "icon-button", 3, "click", "disabled"], [1, "fas", "fa-plus"], ["class", "vertical-connector", 4, "ngIf"], ["class", "children-container", 4, "ngIf"], [1, "chevron", 3, "click"], [1, "fas", 3, "ngClass"], [1, "escalation-time"], [1, "fas", "fa-clock"], [1, "vertical-connector"], [1, "children-container"], [1, "tree-row"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "delete-modal-backdrop"], [1, "delete-modal"], [1, "modal-buttons"], [1, "btn-cancel", 3, "click"], [1, "btn-delete", 3, "click"]], template: function HierarchyCustomerViewComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275template(2, HierarchyCustomerViewComponent_div_2_Template, 2, 0, "div", 2);
      \u0275\u0275elementStart(3, "div", 3)(4, "button", 4);
      \u0275\u0275listener("click", function HierarchyCustomerViewComponent_Template_button_click_4_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.back());
      });
      \u0275\u0275text(5, "Back");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 5);
      \u0275\u0275template(7, HierarchyCustomerViewComponent_ng_template_7_Template, 16, 8, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementStart(9, "div", 6);
      \u0275\u0275template(10, HierarchyCustomerViewComponent_ng_container_10_Template, 2, 4, "ng-container", 7);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(11, HierarchyCustomerViewComponent_div_11_Template, 12, 0, "div", 8);
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275classProp("loading-content", ctx.isLoading);
      \u0275\u0275advance(7);
      \u0275\u0275property("ngForOf", ctx.getChildren(void 0));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showDeleteModal);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, NgTemplateOutlet, AlertsComponent], styles: ["\n\n.view-container[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 0 auto;\n  padding: 2rem;\n  box-sizing: border-box;\n  background: #f5f7fa;\n  min-height: 100vh;\n  overflow-x: hidden;\n}\n.add-root-btn[_ngcontent-%COMP%], \n.back-btn[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n  padding: 0.6rem 1.2rem;\n  font-size: 1rem;\n  background: #800020;\n  color: #fff;\n  border: none;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.add-root-btn[_ngcontent-%COMP%]:hover {\n  background: #800020;\n}\n.hierarchy-container[_ngcontent-%COMP%] {\n  padding: 2rem;\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n  background: #f9f9f9;\n  border-radius: 16px;\n  min-height: 300px;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);\n}\n.hierarchy-level[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 1rem;\n}\n.hierarchy-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 2rem;\n  padding: 1rem 0;\n  overflow-x: auto;\n  min-width: min-content;\n  width: 100%;\n}\n.hierarchy-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);\n  margin-bottom: 1.5rem;\n  padding: 1.2rem 1.5rem 1.2rem 1.5rem;\n  position: relative;\n  margin-left: 0;\n  transition: margin-left 0.2s, box-shadow 0.15s;\n  border: 2px solid #dbeafe;\n}\n.root-list[_ngcontent-%COMP%]    > .hierarchy-card[_ngcontent-%COMP%] {\n  border: 2.5px solid #800020;\n}\n.children-container[_ngcontent-%COMP%]   .hierarchy-card[_ngcontent-%COMP%] {\n  margin-left: 2.5rem;\n}\n.children-container[_ngcontent-%COMP%] {\n  margin-top: 1.2rem;\n  margin-bottom: 0.5rem;\n  padding-left: 0.5rem;\n}\n.tree-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  gap: 1.2rem;\n  margin-bottom: 1.2rem;\n  padding: 1rem 0.5rem;\n  border-radius: 8px;\n  overflow-x: auto;\n  width: 100%;\n}\n.hierarchy-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 16px rgba(220, 38, 38, 0.12);\n  border-color: #800020;\n}\n.connector[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  color: #800020;\n  font-size: 1.5rem;\n}\n.level-connector[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #800020;\n  font-size: 1.5rem;\n  padding: 0.5rem;\n}\n.tree-item[_ngcontent-%COMP%] {\n  background-color: rgba(220, 38, 38, 0.05);\n  border: 2px solid rgba(220, 38, 38, 0.2);\n}\n.item-header[_ngcontent-%COMP%] {\n  padding: 1rem;\n  background: #f8f9fa;\n  border-bottom: 1px solid #eee;\n  border-radius: 8px 8px 0 0;\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  margin-bottom: 0.8rem;\n}\n.card-header[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n}\n.card-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.7rem;\n  justify-content: flex-start;\n}\n.card-title[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  font-weight: 700;\n  font-size: 1.18rem;\n  color: #800020;\n  letter-spacing: 0.01em;\n  padding: 0.08em 0.18em;\n  background:\n    linear-gradient(\n      90deg,\n      #fee2e2 60%,\n      #fecaca 100%);\n  border-radius: 6px;\n  box-shadow: 0 1px 4px rgba(220, 38, 38, 0.05);\n  margin-right: 0;\n}\n.highlight-designation[_ngcontent-%COMP%] {\n  background: none;\n  box-shadow: none;\n}\n.escalation-time[_ngcontent-%COMP%] {\n  color: #800020;\n  font-weight: 600;\n  font-size: 1.02rem;\n  display: inline-flex;\n  align-items: center;\n  margin-left: 0.7em;\n  gap: 0.25em;\n}\n.escalation-time[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 0.15em;\n  font-size: 1em;\n  vertical-align: middle;\n}\n.chevron[_ngcontent-%COMP%] {\n  cursor: pointer;\n  color: #800020;\n  font-size: 1.15rem;\n  display: flex;\n  align-items: center;\n  margin-right: 0.3rem;\n  transition: color 0.15s;\n}\n.chevron[_ngcontent-%COMP%]:hover {\n  color: #800020;\n}\n.level-badge[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #800020 60%,\n      #f87171 100%);\n  color: #fff;\n  font-size: 0.85rem;\n  font-weight: 600;\n  border-radius: 8px;\n  padding: 0.18rem 0.7rem;\n  margin-right: 0.6rem;\n  box-shadow: 0 1px 4px rgba(220, 38, 38, 0.1);\n  letter-spacing: 0.01em;\n}\n.level-0[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #f59e42 60%,\n      #fbbf24 100%);\n  color: #fff;\n}\n.level-1[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #dc2626 60%,\n      #f87171 100%);\n  color: #fff;\n}\n.level-2[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #059669 60%,\n      #34d399 100%);\n  color: #fff;\n}\n.level-3[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #b91c1c 60%,\n      #f87171 100%);\n  color: #fff;\n}\n.vertical-connector[_ngcontent-%COMP%] {\n  position: relative;\n  left: 1.2rem;\n  height: 20px;\n  width: 3px;\n  background:\n    linear-gradient(\n      to bottom,\n      #800020 60%,\n      #fecaca 100%);\n  margin-bottom: 0.2rem;\n  border-radius: 2px;\n}\n.item-content[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.item-content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 1rem 0;\n  color: #333;\n}\n.item-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #666;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.icons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.icon-button[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  margin-left: 0.1rem;\n  border-radius: 50%;\n  padding: 0.38rem 0.38rem;\n  transition: background 0.15s;\n  color: #800020;\n}\n.icon-button[_ngcontent-%COMP%]:hover {\n  background: #fee2e2;\n  color: #800020;\n}\n.icon-button[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n}\n.icon-button[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 0.5rem;\n  color: #6c757d;\n  transition: all 0.2s;\n  border-radius: 4px;\n}\n.icon-button[_ngcontent-%COMP%]:hover {\n  color: #800020;\n  background: rgba(220, 38, 38, 0.1);\n}\n.hierarchy-item[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 8px;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n  width: 100%;\n  overflow: hidden;\n}\n.item-header[_ngcontent-%COMP%] {\n  padding: 1rem;\n  background: #f8f9fa;\n  border-bottom: 1px solid #eee;\n}\n.icons[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 0.5rem;\n}\n.icon-button[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 0.5rem;\n  color: #6c757d;\n  transition:\n    color 0.2s,\n    background-color 0.2s,\n    opacity 0.2s;\n}\n.icon-button[_ngcontent-%COMP%]:hover {\n  color: #007bff;\n  background: rgba(0, 0, 0, 0.02);\n}\n.icon-button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.icon-button[_ngcontent-%COMP%]:disabled:hover {\n  color: #6c757d;\n  background: transparent;\n}\n.item-content[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.item-content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 1rem 0;\n  color: #333;\n}\n.item-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #666;\n}\n.disabled[_ngcontent-%COMP%] {\n  opacity: 0.7;\n  cursor: not-allowed;\n}\n.disabled[_ngcontent-%COMP%]:hover {\n  color: #6c757d;\n}\n.delete-modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n}\n.delete-modal[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 20px;\n  width: 400px;\n  border-radius: 8px;\n  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.3);\n}\n.modal-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 20px;\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  background: #ccc;\n  padding: 8px 14px;\n  border-radius: 5px;\n  border: none;\n}\n.btn-delete[_ngcontent-%COMP%] {\n  background: #800020;\n  color: white;\n  padding: 8px 14px;\n  border-radius: 5px;\n  border: none;\n}\n.loader-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background-color: rgba(0, 0, 0, 0.4);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 1050;\n}\n.loader-spinner[_ngcontent-%COMP%] {\n  border: 5px solid #f3f3f3;\n  border-top: 5px solid #800020;\n  border-radius: 50%;\n  width: 50px;\n  height: 50px;\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.loading-content[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  pointer-events: none;\n}\n/*# sourceMappingURL=hierarchy-customer-view.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HierarchyCustomerViewComponent, { className: "HierarchyCustomerViewComponent", filePath: "src\\app\\hierarchy\\hierarchy-customer-view\\hierarchy-customer-view.component.ts", lineNumber: 23 });
})();

// src/app/hierarchy/hierarchy-list/hierarchy-list.component.ts
function HierarchyListComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "div", 10);
    \u0275\u0275elementEnd();
  }
}
function HierarchyListComponent_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275element(1, "i", 12);
    \u0275\u0275text(2, " Please create all required Departments before starting to create the Hierarchy. ");
    \u0275\u0275elementEnd();
  }
}
function HierarchyListComponent_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 13);
    \u0275\u0275listener("click", function HierarchyListComponent_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.canAddSystemSettings && ctx_r1.canReadSystemSettings ? ctx_r1.createNewHierarchy() : null);
    });
    \u0275\u0275text(1, " Create New Hierarchy ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", !ctx_r1.canAddSystemSettings || !ctx_r1.canReadSystemSettings);
  }
}
function HierarchyListComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 15)(2, "div", 16)(3, "div", 17);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 18)(6, "button", 19);
    \u0275\u0275listener("click", function HierarchyListComponent_div_8_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.canReadSystemSettings ? ctx_r1.viewHierarchy(ctx_r1.allhierarchyData.id) : null);
    });
    \u0275\u0275text(7, " View Hierarchy ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 20);
    \u0275\u0275listener("click", function HierarchyListComponent_div_8_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.canEditSystemSettings ? ctx_r1.getid(ctx_r1.allhierarchyData.id) : null);
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.allhierarchyData.name ? ctx_r1.allhierarchyData.name : "Hierarchy", "");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.canReadSystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.canEditSystemSettings);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.allhierarchyData.name ? "Edit Hierarchy Name" : "Edit Hierarchy Name", " ");
  }
}
function HierarchyListComponent_div_9_p_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 32);
    \u0275\u0275text(1, "Maximum 50 characters allowed.");
    \u0275\u0275elementEnd();
  }
}
function HierarchyListComponent_div_9_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.modalError, " ");
  }
}
function HierarchyListComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 22)(2, "div", 23)(3, "h5", 24);
    \u0275\u0275text(4, "Enter the Hierarchy name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 25);
    \u0275\u0275listener("click", function HierarchyListComponent_div_9_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearModal());
    });
    \u0275\u0275text(6, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 26)(8, "input", 27);
    \u0275\u0275twoWayListener("ngModelChange", function HierarchyListComponent_div_9_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.hierarchyName, $event) || (ctx_r1.hierarchyName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function HierarchyListComponent_div_9_Template_input_input_8_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.modalError = "";
      return \u0275\u0275resetView(ctx_r1.checkNameLength());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, HierarchyListComponent_div_9_p_9_Template, 2, 0, "p", 28)(10, HierarchyListComponent_div_9_div_10_Template, 2, 1, "div", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 30)(12, "button", 31);
    \u0275\u0275listener("click", function HierarchyListComponent_div_9_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateHierarchyData());
    });
    \u0275\u0275text(13, "Save");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.hierarchyName);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.nameLengthError);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.modalError);
  }
}
var HierarchyListComponent = class _HierarchyListComponent {
  hierarchyService;
  router;
  authTokenService;
  alertService;
  localService;
  permissionService;
  departmentService;
  selectedIds = [101];
  expanded = true;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  hierarchyData;
  allhierarchyData;
  showCreateModal = false;
  newHierarchyName = "";
  hierarchyName = "";
  hierarchyId = 0;
  member_id;
  modalError = "";
  showModal = false;
  // Loader
  isLoading = false;
  departments = null;
  nameLengthError = false;
  constructor(hierarchyService, router, authTokenService, alertService, localService, permissionService, departmentService) {
    this.hierarchyService = hierarchyService;
    this.router = router;
    this.authTokenService = authTokenService;
    this.alertService = alertService;
    this.localService = localService;
    this.permissionService = permissionService;
    this.departmentService = departmentService;
  }
  ngOnInit() {
    this.selectedIds = [101];
    this.member_id = this.localService.get("MemberId");
    if (this.member_id) {
      this.getAllDepartments(this.member_id);
      this.getAllHierarchy(this.member_id);
    }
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
  getAllHierarchy(memberId) {
    return __async(this, null, function* () {
      this.isLoading = true;
      return new Promise((resolve, reject) => {
        let requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          extras: {
            find: {
              member_id: memberId
            }
          }
        };
        this.hierarchyService.apiCall(requestBody, ENDPOINTS.GET_HIERARCHY).subscribe((resp) => {
          if (resp) {
            this.allhierarchyData = resp.result.data[0];
            this.isLoading = false;
            resolve();
          } else {
            this.isLoading = false;
            resolve();
          }
        }, (err) => {
          this.isLoading = false;
          if (err.error.statusCode === 403) {
            this.alertService.error("Session Time Out! Please login Again", this.options);
            this.router.navigate([`/login`], { skipLocationChange: false });
          } else if (err.error.message) {
            this.alertService.error(err.error.message, this.options);
          } else {
            this.alertService.error("Something bad happened. Please try again!", this.options);
          }
          reject(err);
        });
      });
    });
  }
  viewHierarchy(hierarchyId) {
    if (this.allhierarchyData && this.allhierarchyData.hasOwnProperty("hierarchy") && Array.isArray(this.allhierarchyData.hierarchy) && this.allhierarchyData.hierarchy.length === 0) {
      this.router.navigate(["/edit-hierarchy", hierarchyId]);
    } else {
      this.router.navigate(["/view-customer-hierarchy", hierarchyId]);
    }
  }
  getid(id) {
    return __async(this, null, function* () {
      this.hierarchyId = id;
      this.showModal = true;
      this.getHierarchyById(this.hierarchyId);
    });
  }
  getHierarchyById(hierarchyId) {
    return new Promise((resolve, reject) => {
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            id: hierarchyId
          }
        }
      };
      this.hierarchyService.apiCall(requestBody, ENDPOINTS.GETBYID_HIERARCHY).subscribe((resp) => {
        if (resp) {
          this.hierarchyData = resp.result.data[0];
          this.hierarchyName = this.hierarchyData.name;
          resolve();
        }
      }, (err) => {
        if (err.error.statusCode === 403) {
          this.alertService.error("Session Time Out! Please login Again", this.options);
          this.router.navigate([`/login`], { skipLocationChange: false });
        } else if (err.error.message) {
          this.alertService.error(err.error.message, this.options);
        } else {
          this.alertService.error("Something bad happened. Please try again!", this.options);
        }
        reject(err);
      });
    });
  }
  // For updating hierarchy name
  updateHierarchyData() {
    this.modalError = "";
    if (!this.hierarchyName || this.hierarchyName.trim() === "") {
      this.modalError = "Hierarchy name cannot be empty!";
      return;
    }
    this.modalError = "";
    delete this.hierarchyData._id;
    this.hierarchyData["name"] = this.hierarchyName;
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        hierarchy_updation: this.hierarchyData
      },
      extras: {
        find: {
          id: this.hierarchyId
        }
      }
    };
    this.hierarchyService.apiCall(requestBody, ENDPOINTS.UPDATE_HIERARCHY).subscribe((resp) => {
      if (resp) {
        if (resp.success === 1 && resp.status_code === 200) {
          this.clearModal();
          this.alertService.success("Hierarchy name updated successfully", this.options);
          this.router.navigateByUrl("/", { skipLocationChange: true }).then(() => {
            this.router.navigate(["member-hierarchy"]);
          });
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
    }, (err) => {
      if (err.error.statusCode === 403) {
        this.alertService.error("Session Time Out! Please login Again", this.options);
        this.router.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alertService.error(err.error.message, this.options);
      } else {
        this.alertService.error("Something bad happened. Please try again!", this.options);
      }
    });
  }
  clearModal() {
    this.showModal = false;
    this.hierarchyName = "";
    this.modalError = "";
  }
  createNewHierarchy() {
    this.router.navigate([`/create-new-hierarchy`], { skipLocationChange: false });
  }
  getItemsByIds(ids) {
    const allItems = this.getHierarchyData();
    return ids.map((id) => allItems.find((item) => item.id === id)).filter((item) => !!item);
  }
  getLevel(item) {
    const allItems = this.getHierarchyData();
    let level = 0;
    let parentId = item.parentId;
    while (parentId !== void 0) {
      const parent = allItems.find((i) => i.id === parentId);
      if (!parent)
        break;
      level++;
      parentId = parent.parentId;
    }
    return level;
  }
  getHierarchyData() {
    return this.hierarchyService.getHierarchyData();
  }
  getChildren(parentId) {
    return this.getHierarchyData().filter((item) => item.parentId === parentId);
  }
  toggleExpand(item) {
    item.expanded = !item.expanded;
  }
  toggleNode(node) {
    node.expanded = !node.expanded;
  }
  getAllDepartments(memberId) {
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: { member_id: memberId }
      }
    };
    this.departmentService.getAllDepartments(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.departments = resp.result.data;
      } else {
        this.departments = [];
      }
    }, (err) => {
      this.departments = [];
    });
  }
  checkNameLength() {
    if (this.hierarchyName.length >= 50) {
      this.nameLengthError = true;
    } else {
      this.nameLengthError = false;
    }
  }
  static \u0275fac = function HierarchyListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HierarchyListComponent)(\u0275\u0275directiveInject(HierarchyService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(DepartmentListService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HierarchyListComponent, selectors: [["app-hierarchy-list"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 10, vars: 7, consts: [[1, "main"], ["class", "loader-overlay", 4, "ngIf"], [1, "centered-container"], [1, "section"], [1, "d-flex", "justify-content-end"], ["class", "dept-assign-note", 4, "ngIf"], ["type", "button", "class", "save_bt", "style", "float: right;", 3, "disabled", "click", 4, "ngIf"], ["class", "row mb-5", 4, "ngIf"], ["class", "custom-modal", 4, "ngIf"], [1, "loader-overlay"], [1, "loader-spinner"], [1, "dept-assign-note"], [1, "fa", "fa-exclamation-triangle"], ["type", "button", 1, "save_bt", 2, "float", "right", 3, "click", "disabled"], [1, "row", "mb-5"], [1, "col-md-4", "w-50"], [1, "card", "h-100", "text-center", 2, "margin-top", "5%"], [1, "card-header", "fw-bold"], [1, "card-body", "text-start"], [1, "isViewBtn", "button", "w-100", "py-1", "my-1", "fw-bold", 3, "click", "disabled"], [1, "isChooseBtn", "button", "w-100", "py-1", "my-1", "fw-bold", 3, "click", "disabled"], [1, "custom-modal"], [1, "custom-modal-content"], [1, "modal-header"], [1, "modal-title"], ["type", "button", 1, "close", 3, "click"], [1, "modal-body"], ["type", "text", "placeholder", "Enter the name", "maxlength", "50", 1, "form-control", 3, "ngModelChange", "input", "ngModel"], ["class", "error-text", "style", "color: red;", 4, "ngIf"], ["class", "error-msg", 4, "ngIf"], [1, "modal-footer"], [1, "btn-save", 3, "click"], [1, "error-text", 2, "color", "red"], [1, "error-msg"]], template: function HierarchyListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275template(2, HierarchyListComponent_div_2_Template, 2, 0, "div", 1);
      \u0275\u0275elementStart(3, "div", 2)(4, "div", 3)(5, "div", 4);
      \u0275\u0275template(6, HierarchyListComponent_p_6_Template, 3, 0, "p", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275template(7, HierarchyListComponent_button_7_Template, 2, 1, "button", 6)(8, HierarchyListComponent_div_8_Template, 10, 4, "div", 7);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(9, HierarchyListComponent_div_9_Template, 14, 3, "div", 8);
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275classProp("loading-content", ctx.isLoading);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", !ctx.isLoading && (ctx.allhierarchyData === void 0 || ctx.allhierarchyData === null) && (ctx.departments == null ? null : ctx.departments.length) === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && (ctx.allhierarchyData === void 0 || ctx.allhierarchyData === null));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && (ctx.allhierarchyData !== void 0 && ctx.allhierarchyData !== null));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showModal);
    }
  }, dependencies: [CommonModule, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, MaxLengthValidator, NgModel, AlertsComponent], styles: ["\n\n.form1_div[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.inputwidth[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.section[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 20px;\n  border-radius: 8px;\n  margin-bottom: 20px;\n  height: 60vh;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: bold;\n  margin-bottom: 15px;\n}\n.form1_div[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.input_box[_ngcontent-%COMP%] {\n  width: 95%;\n  border: 2px solid #DBDBDB;\n  border-radius: 5px;\n  padding: 5px 5px;\n}\n.body[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.cancel_bt[_ngcontent-%COMP%] {\n  padding: 8px 50px;\n  border: none;\n  border-radius: 5px;\n  background: #C6C6C6;\n  color: #4E4E4E;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%] {\n  padding: 8px 15px;\n  border: none;\n  border-radius: 5px;\n  background: #800020;\n  color: white;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%]:disabled {\n  background: #b35a78;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.card[_ngcontent-%COMP%] {\n  width: 65%;\n}\n.card-header[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  border: none;\n  background:\n    linear-gradient(\n      94.24deg,\n      rgba(1, 116, 250, 0.1) -9.75%,\n      rgba(1, 146, 250, 0.1) -9.74%,\n      rgba(139, 0, 224, 0.1) 107.06%);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.card-body[_ngcontent-%COMP%] {\n  background-color: white;\n}\n.card-body[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: #90909c;\n}\n.button[_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  border-radius: 5px;\n  font-size: 14px;\n}\n.isViewBtn[_ngcontent-%COMP%] {\n  color: white;\n  background-color: #800020;\n}\n.isChooseBtn[_ngcontent-%COMP%] {\n  color: #0C0E10;\n  background-color: #FFC300;\n}\n.isViewBtn[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.isChooseBtn[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.disabled-card[_ngcontent-%COMP%] {\n  pointer-events: none;\n  opacity: 0.5;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  min-height: 80vh;\n  width: 95%;\n  margin: 20px auto;\n  border-radius: 10px;\n  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);\n}\n.custom-modal[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 9999;\n}\n.custom-modal-content[_ngcontent-%COMP%] {\n  background: white;\n  width: 30%;\n  border-radius: 10px;\n  padding: 20px;\n  animation: _ngcontent-%COMP%_fadeIn 0.3s ease;\n  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.2);\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-weight: bold;\n  padding-bottom: 1%;\n}\n.modal-header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.close[_ngcontent-%COMP%] {\n  border: none;\n  background: none;\n  font-size: 22px;\n  cursor: pointer;\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 15px 0;\n}\n.modal-body[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  font-size: 14px;\n  background-color: white;\n}\n.error-msg[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 14px;\n  margin-top: 5px;\n}\n.modal-footer[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.btn-save[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: white;\n  padding: 6px 15px;\n  border: none;\n  border-radius: 4px;\n  cursor: pointer;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.loader-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background-color: rgba(0, 0, 0, 0.4);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 1050;\n}\n.loader-spinner[_ngcontent-%COMP%] {\n  border: 5px solid #f3f3f3;\n  border-top: 5px solid #800020;\n  border-radius: 50%;\n  width: 50px;\n  height: 50px;\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n.loading-content[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  pointer-events: none;\n}\n.dept-assign-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 10px 16px;\n  background: #fff8e1;\n  border-left: 4px solid #f59e0b;\n  border-radius: 6px;\n  font-size: 13px;\n  color: #7c5c00;\n  font-weight: 500;\n  line-height: 1.6;\n  margin-bottom: 8px;\n  margin-top: 4px;\n  box-sizing: border-box;\n  width: fit-content;\n}\n.dept-assign-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #f59e0b;\n  font-size: 15px;\n  flex-shrink: 0;\n}\n.dept-assign-note[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  color: #5a3e00;\n  font-weight: 700;\n}\n/*# sourceMappingURL=hierarchy-list.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HierarchyListComponent, { className: "HierarchyListComponent", filePath: "src\\app\\hierarchy\\hierarchy-list\\hierarchy-list.component.ts", lineNumber: 38 });
})();

// src/app/hierarchy/hierarchy-routing.module.ts
var routes = [
  { path: "create-new-hierarchy", component: HierarchyFormComponent },
  { path: "edit-hierarchy/:id", component: HierarchyFormComponent },
  { path: "view", component: HierarchyViewComponent },
  { path: "view-hierarchy/:id", component: HierarchyViewComponent },
  { path: "hierarchy-list", component: HierarchyDetailsComponent },
  // Newly added
  { path: "view-customer-hierarchy/:id", component: HierarchyCustomerViewComponent },
  { path: "member-hierarchy", component: HierarchyListComponent }
];
var HierarchyRoutingModule = class _HierarchyRoutingModule {
  static \u0275fac = function HierarchyRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HierarchyRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HierarchyRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/hierarchy/hierarchy.module.ts
var HierarchyModule = class _HierarchyModule {
  static \u0275fac = function HierarchyModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HierarchyModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HierarchyModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    HierarchyRoutingModule
  ] });
};
export {
  HierarchyModule
};
//# sourceMappingURL=chunk-HIQB5RIZ.js.map
