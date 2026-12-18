import {
  ServiceSettingsComponent
} from "./chunk-QNKXG5UC.js";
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
  CustomValidators
} from "./chunk-TAGFDBH3.js";
import {
  PermissionService
} from "./chunk-FLXFRSRE.js";
import {
  LoaderService
} from "./chunk-6NCVMJYT.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormControl,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  NumberValueAccessor,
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
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  ActivatedRoute,
  CommonModule,
  HttpHeaders,
  NgClass,
  NgForOf,
  NgIf,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-RCNFPG3S.js";
import {
  __async
} from "./chunk-QAWDIRWS.js";

// src/app/service-settings/service/service.component.ts
var _c0 = ["imageInput"];
var _c1 = ["iconInput"];
var _c2 = (a0) => ({ "disabled-upload": a0 });
function ServiceComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275text(1, " Service name is required ");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 41)(2, "span", 42);
    \u0275\u0275text(3, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 43);
    \u0275\u0275text(5, "Loading departments...");
    \u0275\u0275elementEnd()();
  }
}
function ServiceComponent_select_16_option_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const dept_r2 = ctx.$implicit;
    \u0275\u0275property("value", dept_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(dept_r2);
  }
}
function ServiceComponent_select_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "select", 44);
    \u0275\u0275template(1, ServiceComponent_select_16_option_1_Template, 2, 2, "option", 45);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.isViewMode || ctx_r2.isLoadingDepartments || !ctx_r2.service_id && !ctx_r2.canAddSystemSettings || !!ctx_r2.service_id && !ctx_r2.canEditSystemSettings);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.departments);
  }
}
function ServiceComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275text(1, " Department is required ");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275text(1, " Belongs To is required ");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_24_div_5_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Hours before is required when Scheduled service is selected. ");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_24_div_5_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Hours before should be at least 1 ");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_24_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275template(1, ServiceComponent_div_24_div_5_span_1_Template, 2, 0, "span", 48)(2, ServiceComponent_div_24_div_5_span_2_Template, 2, 0, "span", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_4_0 = ctx_r2.serviceForm.get("hours_before")) == null ? null : tmp_4_0.hasError("required"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_5_0 = ctx_r2.serviceForm.get("hours_before")) == null ? null : tmp_5_0.errors == null ? null : tmp_5_0.errors["minValue"]);
  }
}
function ServiceComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "label");
    \u0275\u0275text(3, "Hours Before");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 47);
    \u0275\u0275listener("keydown", function ServiceComponent_div_24_Template_input_keydown_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.preventInvalidNumberInput($event));
    })("input", function ServiceComponent_div_24_Template_input_input_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.filterInvalidNumberInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ServiceComponent_div_24_div_5_Template, 3, 2, "div", 9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r2.isViewMode || !ctx_r2.service_id && !ctx_r2.canAddSystemSettings || !!ctx_r2.service_id && !ctx_r2.canEditSystemSettings);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_4_0 = ctx_r2.serviceForm.get("hours_before")) == null ? null : tmp_4_0.invalid) && ((tmp_4_0 = ctx_r2.serviceForm.get("hours_before")) == null ? null : tmp_4_0.touched));
  }
}
function ServiceComponent_div_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 41)(2, "span", 42);
    \u0275\u0275text(3, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "span", 43);
    \u0275\u0275text(5, "Loading service tabs...");
    \u0275\u0275elementEnd()();
  }
}
function ServiceComponent_select_30_option_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 46);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const serviceTab_r5 = ctx.$implicit;
    \u0275\u0275property("value", serviceTab_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(serviceTab_r5);
  }
}
function ServiceComponent_select_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "select", 49);
    \u0275\u0275template(1, ServiceComponent_select_30_option_1_Template, 2, 2, "option", 45);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r2.isViewMode || ctx_r2.isLoadingServiceTabs || !ctx_r2.service_id && !ctx_r2.canAddSystemSettings || !!ctx_r2.service_id && !ctx_r2.canEditSystemSettings);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.serviceTabs);
  }
}
function ServiceComponent_div_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275text(1, " Service Tab is required ");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275text(1, "Choose file...");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("disabled-text", ctx_r2.isViewMode);
  }
}
function ServiceComponent_div_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275text(1, "Uploaded");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("disabled-text", ctx_r2.isViewMode);
  }
}
function ServiceComponent_i_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "i", 51);
    \u0275\u0275listener("click", function ServiceComponent_i_49_Template_i_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(!ctx_r2.isViewMode && ctx_r2.deleteIcon());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("disabled-icon", ctx_r2.isViewMode);
  }
}
function ServiceComponent_i_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "i", 52);
    \u0275\u0275listener("click", function ServiceComponent_i_50_Template_i_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openImagePreview("icon"));
    });
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_p_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53);
    \u0275\u0275text(1, " * Allowed formats: JPG, JPEG, PNG. Max size: 2MB. Dimensions: 150 x 150 pixels. ");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275text(1, "Choose file...");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("disabled-text", ctx_r2.isViewMode);
  }
}
function ServiceComponent_div_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275text(1, "Uploaded");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("disabled-text", ctx_r2.isViewMode);
  }
}
function ServiceComponent_i_65_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "i", 51);
    \u0275\u0275listener("click", function ServiceComponent_i_65_Template_i_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(!ctx_r2.isViewMode && ctx_r2.deleteImage());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("disabled-icon", ctx_r2.isViewMode);
  }
}
function ServiceComponent_i_66_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "i", 52);
    \u0275\u0275listener("click", function ServiceComponent_i_66_Template_i_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openImagePreview("image"));
    });
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_p_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53);
    \u0275\u0275text(1, " * Allowed formats: JPG, JPEG, PNG. Max size: 2MB. Dimensions: 1280 x 720 pixels. ");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_75_div_5_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Minimum quantity is required");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_75_div_5_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Minimum quantity should be at least 1");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_75_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275template(1, ServiceComponent_div_75_div_5_span_1_Template, 2, 0, "span", 48)(2, ServiceComponent_div_75_div_5_span_2_Template, 2, 0, "span", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_4_0 = ctx_r2.serviceForm.get("minimum_quantity")) == null ? null : tmp_4_0.errors == null ? null : tmp_4_0.errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_5_0 = ctx_r2.serviceForm.get("minimum_quantity")) == null ? null : tmp_5_0.errors == null ? null : tmp_5_0.errors["minValue"]);
  }
}
function ServiceComponent_div_75_div_10_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Maximum quantity is required");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_75_div_10_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Maximum quantity should be greater than minimum quantity");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_75_div_10_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Please enter a valid number");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_75_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275template(1, ServiceComponent_div_75_div_10_span_1_Template, 2, 0, "span", 48)(2, ServiceComponent_div_75_div_10_span_2_Template, 2, 0, "span", 48)(3, ServiceComponent_div_75_div_10_span_3_Template, 2, 0, "span", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_4_0 = ctx_r2.serviceForm.get("maximum_quantity")) == null ? null : tmp_4_0.errors == null ? null : tmp_4_0.errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_5_0 = ctx_r2.serviceForm.get("maximum_quantity")) == null ? null : tmp_5_0.errors == null ? null : tmp_5_0.errors["maxQuantity"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_6_0 = ctx_r2.serviceForm.get("maximum_quantity")) == null ? null : tmp_6_0.errors == null ? null : tmp_6_0.errors["invalidNumber"]);
  }
}
function ServiceComponent_div_75_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "label");
    \u0275\u0275text(3, "Minimum Quantity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 54);
    \u0275\u0275listener("keydown", function ServiceComponent_div_75_Template_input_keydown_4_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.preventInvalidNumberInput($event));
    })("input", function ServiceComponent_div_75_Template_input_input_4_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.filterInvalidNumberInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ServiceComponent_div_75_div_5_Template, 3, 2, "div", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 7)(7, "label");
    \u0275\u0275text(8, "Maximum Quantity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 55);
    \u0275\u0275listener("keydown", function ServiceComponent_div_75_Template_input_keydown_9_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.preventInvalidNumberInput($event));
    })("input", function ServiceComponent_div_75_Template_input_input_9_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.filterInvalidNumberInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, ServiceComponent_div_75_div_10_Template, 4, 3, "div", 9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_6_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r2.isViewMode || !ctx_r2.service_id && !ctx_r2.canAddSystemSettings || !!ctx_r2.service_id && !ctx_r2.canEditSystemSettings);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_4_0 = ctx_r2.serviceForm.get("minimum_quantity")) == null ? null : tmp_4_0.invalid) && ((tmp_4_0 = ctx_r2.serviceForm.get("minimum_quantity")) == null ? null : tmp_4_0.touched));
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r2.isViewMode || !ctx_r2.service_id && !ctx_r2.canAddSystemSettings || !!ctx_r2.service_id && !ctx_r2.canEditSystemSettings);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_6_0 = ctx_r2.serviceForm.get("maximum_quantity")) == null ? null : tmp_6_0.invalid) && ((tmp_6_0 = ctx_r2.serviceForm.get("maximum_quantity")) == null ? null : tmp_6_0.touched));
  }
}
function ServiceComponent_div_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275text(1, " Time bound is mandatory for this department ");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_83_div_5_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Time bound value is required");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_83_div_5_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Time bound value should be at least 1");
    \u0275\u0275elementEnd();
  }
}
function ServiceComponent_div_83_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275template(1, ServiceComponent_div_83_div_5_span_1_Template, 2, 0, "span", 48)(2, ServiceComponent_div_83_div_5_span_2_Template, 2, 0, "span", 48);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_4_0 = ctx_r2.serviceForm.get("time_bound_value")) == null ? null : tmp_4_0.errors == null ? null : tmp_4_0.errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_5_0 = ctx_r2.serviceForm.get("time_bound_value")) == null ? null : tmp_5_0.errors == null ? null : tmp_5_0.errors["minValue"]);
  }
}
function ServiceComponent_div_83_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "label");
    \u0275\u0275text(3, "Minutes ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 56);
    \u0275\u0275listener("keydown", function ServiceComponent_div_83_Template_input_keydown_4_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.preventInvalidNumberInput($event));
    })("input", function ServiceComponent_div_83_Template_input_input_4_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.filterInvalidNumberInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ServiceComponent_div_83_div_5_Template, 3, 2, "div", 9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r2.isViewMode || !ctx_r2.service_id && !ctx_r2.canAddSystemSettings || !!ctx_r2.service_id && !ctx_r2.canEditSystemSettings);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_4_0 = ctx_r2.serviceForm.get("time_bound_value")) == null ? null : tmp_4_0.invalid) && ((tmp_4_0 = ctx_r2.serviceForm.get("time_bound_value")) == null ? null : tmp_4_0.touched));
  }
}
function ServiceComponent_div_96_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 57)(1, "div", 58)(2, "h2", 59);
    \u0275\u0275text(3, "Are you sure you want to exit?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 60)(5, "button", 61);
    \u0275\u0275listener("click", function ServiceComponent_div_96_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeBackModal());
    });
    \u0275\u0275text(6, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 62);
    \u0275\u0275listener("click", function ServiceComponent_div_96_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.navigateBack());
    });
    \u0275\u0275text(8, " Exit ");
    \u0275\u0275elementEnd()()()();
  }
}
function ServiceComponent_div_97_img_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 67);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r2.previewImageSrc, \u0275\u0275sanitizeUrl);
  }
}
function ServiceComponent_div_97_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 63)(1, "div", 64);
    \u0275\u0275template(2, ServiceComponent_div_97_img_2_Template, 1, 1, "img", 65);
    \u0275\u0275elementStart(3, "button", 66);
    \u0275\u0275listener("click", function ServiceComponent_div_97_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeImagePreview());
    });
    \u0275\u0275text(4, "Close");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.previewImageSrc);
  }
}
function ServiceComponent_div_98_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 57)(1, "div", 58)(2, "h2", 59);
    \u0275\u0275text(3, "Are you sure you want to exit?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 60)(5, "button", 61);
    \u0275\u0275listener("click", function ServiceComponent_div_98_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeBackModal());
    });
    \u0275\u0275text(6, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 62);
    \u0275\u0275listener("click", function ServiceComponent_div_98_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.navigateBack());
    });
    \u0275\u0275text(8, " Exit ");
    \u0275\u0275elementEnd()()()();
  }
}
var ServiceComponent = class _ServiceComponent {
  loaderService;
  alertService;
  router;
  activatedRoute;
  serviceSettingsService;
  authTokenService;
  localService;
  departmentService;
  serviceTabListService;
  permissionService;
  imageInput;
  iconInput;
  departments = [];
  serviceTabs = [];
  // serviceTypes = ['Scheduled', 'Non-Scheduled'];
  serviceTypes = ["Non-Scheduled"];
  selectedFileName = "Choose file...";
  quantityEnabled = false;
  timeBoundEnabled = true;
  // Mandatory by default
  showHoursBefore = false;
  previewImgUrl = null;
  imageName = "";
  enableEdit = true;
  imgFile = null;
  logo_image = "";
  service_id = 0;
  service_image = "";
  serviceData;
  // Track whether icon/image originally came from API (existing service)
  initialIconFromApi = false;
  initialImageFromApi = false;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  serviceForm = new FormGroup({});
  belongsToList = [];
  showBackModal = false;
  isViewMode = false;
  member_id;
  hotel_id;
  alertOptions = {
    autoClose: true,
    keepAfterRouteChange: true
  };
  // Image preview modal state
  previewImageSrc = null;
  isPreviewOpen = false;
  // Newly added for loader
  isLoadingDepartments = false;
  isLoadingServiceTabs = false;
  from = null;
  constructor(loaderService, alertService, router, activatedRoute, serviceSettingsService, authTokenService, localService, departmentService, serviceTabListService, permissionService) {
    this.loaderService = loaderService;
    this.alertService = alertService;
    this.router = router;
    this.activatedRoute = activatedRoute;
    this.serviceSettingsService = serviceSettingsService;
    this.authTokenService = authTokenService;
    this.localService = localService;
    this.departmentService = departmentService;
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
  ngOnInit() {
    this.member_id = this.localService.get("MemberId");
    this.hotel_id = Number(this.localService.get("UserId"));
    if (this.member_id) {
      this.getDepartmentsById(this.member_id);
      this.getServiceTabsById(this.member_id);
    }
    this.serviceForm = new FormGroup({
      service_name: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      department: new FormControl("", Validators.required),
      service_tab: new FormControl("", Validators.required),
      // Allow description to be empty, but if user types, it cannot be just spaces
      description: new FormControl("", [CustomValidators.noWhitespaceValidator]),
      is_active: new FormControl(false),
      is_time_bound: new FormControl(true),
      // Mandatory by default
      hours_before: new FormControl(""),
      service_type: new FormControl("Non-Scheduled", Validators.required),
      time_bound_value: new FormControl("", [
        Validators.required,
        CustomValidators.minValueValidator(1)
      ]),
      quantity: new FormControl(false),
      minimum_quantity: new FormControl(""),
      maximum_quantity: new FormControl(""),
      icon: new FormControl(""),
      image: new FormControl(""),
      belongs_to: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator])
    });
    const serviceId = this.activatedRoute.snapshot.paramMap.get("id");
    const navState = history.state;
    this.isViewMode = navState?.["mode"] === "view";
    this.from = navState?.["from"] || null;
    if (this.isViewMode) {
      this.serviceForm.disable();
    }
    if (navState && !serviceId) {
      if (navState.service_tab) {
        this.serviceForm.get("service_tab")?.setValue(navState.service_tab);
        this.serviceForm.get("service_tab")?.disable();
      }
    }
    if (serviceId != null && serviceId != void 0) {
      this.service_id = Number(serviceId);
      if (this.service_id != 0) {
        this.getserviceById();
      }
    }
    this.serviceForm.get("service_type")?.valueChanges.subscribe((serviceType) => {
      const hoursControl = this.serviceForm.get("hours_before");
      if (serviceType === "Scheduled") {
        hoursControl?.setValidators([
          CustomValidators.minValueValidator(1)
        ]);
      } else {
        hoursControl?.clearValidators();
        hoursControl?.setValue(null);
        hoursControl?.setErrors(null);
        hoursControl?.markAsPristine();
        hoursControl?.markAsUntouched();
      }
      hoursControl?.updateValueAndValidity();
    });
    this.serviceForm.get("department")?.valueChanges.subscribe((department) => {
      this.updateTimeBoundValidation();
    });
    this.serviceForm.get("is_time_bound")?.valueChanges.subscribe((isTimeBound) => {
      this.timeBoundEnabled = isTimeBound;
      this.updateTimeBoundValidation();
    });
    this.serviceForm.get("quantity")?.valueChanges.subscribe((isQuantity) => {
      const minQtyControl = this.serviceForm.get("minimum_quantity");
      const maxQtyControl = this.serviceForm.get("maximum_quantity");
      if (isQuantity) {
        minQtyControl?.setValidators([
          Validators.required,
          CustomValidators.minValueValidator(1)
        ]);
        maxQtyControl?.setValidators([
          Validators.required,
          CustomValidators.maxQuantityValidator(minQtyControl)
        ]);
      } else {
        minQtyControl?.clearValidators();
        minQtyControl?.setValue(0);
        maxQtyControl?.clearValidators();
        maxQtyControl?.setValue(0);
      }
      minQtyControl?.updateValueAndValidity();
      maxQtyControl?.updateValueAndValidity();
    });
    this.serviceForm.get("minimum_quantity")?.valueChanges.subscribe(() => {
      const maxQtyControl = this.serviceForm.get("maximum_quantity");
      const quantityEnabled = this.serviceForm.get("quantity")?.value;
      if (quantityEnabled && maxQtyControl) {
        maxQtyControl.updateValueAndValidity();
      }
    });
    this.updateTimeBoundValidation();
  }
  toggleChanged(event) {
    this.quantityEnabled = event.target.checked;
  }
  toggleTimeBound(event) {
    this.timeBoundEnabled = event.target.checked;
    this.updateTimeBoundValidation();
  }
  updateTimeBoundValidation() {
    const department = this.serviceForm.get("department")?.value;
    const isTimeBound = this.serviceForm.get("is_time_bound")?.value;
    const timeBoundValueControl = this.serviceForm.get("time_bound_value");
    const isTimeBoundControl = this.serviceForm.get("is_time_bound");
    if (department === "Default") {
      if (isTimeBound === true) {
        timeBoundValueControl?.setValidators([
          Validators.required,
          CustomValidators.minValueValidator(1)
        ]);
      } else {
        timeBoundValueControl?.clearValidators();
        timeBoundValueControl?.setValue(0);
      }
      isTimeBoundControl?.clearValidators();
    } else {
      isTimeBoundControl?.setValidators([Validators.requiredTrue]);
      if (isTimeBound === true) {
        timeBoundValueControl?.setValidators([
          Validators.required,
          CustomValidators.minValueValidator(1)
        ]);
      } else {
        if (department) {
          isTimeBoundControl?.setValue(true, { emitEvent: false });
          this.timeBoundEnabled = true;
        }
        timeBoundValueControl?.setValidators([
          Validators.required,
          CustomValidators.minValueValidator(1)
        ]);
      }
    }
    timeBoundValueControl?.updateValueAndValidity({ emitEvent: false });
    isTimeBoundControl?.updateValueAndValidity({ emitEvent: false });
  }
  preventInvalidNumberInput(event) {
    if ([46, 8, 9, 27, 13, 37, 38, 39, 40].indexOf(event.keyCode) !== -1 || // Allow: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
    event.keyCode === 65 && event.ctrlKey === true || event.keyCode === 67 && event.ctrlKey === true || event.keyCode === 86 && event.ctrlKey === true || event.keyCode === 88 && event.ctrlKey === true || // Allow: home, end, left, right
    event.keyCode >= 35 && event.keyCode <= 39) {
      return;
    }
    if (event.key === "+" || event.key === "-" || event.key === "e" || event.key === "E" || event.key === "." || event.key === ",") {
      event.preventDefault();
      return;
    }
    if ((event.keyCode < 48 || event.keyCode > 57) && (event.keyCode < 96 || event.keyCode > 105)) {
      event.preventDefault();
    }
  }
  filterInvalidNumberInput(event) {
    const input = event.target;
    let value = input.value.replace(/[^0-9]/g, "");
    if (input.value !== value) {
      const controlName = input.getAttribute("formControlName");
      if (controlName) {
        const numValue = value === "" ? null : value === "0" ? null : Number(value);
        this.serviceForm.get(controlName)?.setValue(numValue, { emitEvent: true });
        input.value = value === "" ? "" : value;
      }
    }
  }
  deleteIcon() {
    const wasFromApi = this.initialIconFromApi && !!this.logo_image;
    this.logo_image = "";
    if (wasFromApi && this.service_id) {
      this.alertService.success("Icon will be removed after you save the service.", this.alertOptions);
    } else {
      this.alertService.success("Icon removed successfully.", this.alertOptions);
    }
  }
  deleteImage() {
    const wasFromApi = this.initialImageFromApi && !!this.service_image;
    this.service_image = "";
    if (wasFromApi && this.service_id) {
      this.alertService.success("Image will be removed after you save the service.", this.alertOptions);
    } else {
      this.alertService.success("Image removed successfully.", this.alertOptions);
    }
  }
  openBackModal() {
    if (this.isViewMode) {
      this.navigateBack();
    } else {
      this.showBackModal = true;
    }
  }
  closeBackModal() {
    this.showBackModal = false;
  }
  navigateBack() {
    this.showBackModal = false;
    if (this.from === "service-tab-list") {
      this.router.navigate(["/service-tab-list"]);
    } else {
      this.router.navigate(["/service-list"]);
    }
  }
  selectedServiceType(event) {
    if (event.target.value == "Scheduled") {
      this.showHoursBefore = true;
    } else {
      this.showHoursBefore = false;
    }
  }
  saveDta() {
    return __async(this, null, function* () {
      const requiredErrors = [];
      const minValueErrors = [];
      const otherErrors = [];
      const department = this.serviceForm.get("department")?.value;
      const isTimeBound = this.serviceForm.get("is_time_bound")?.value;
      const timeBoundValue = this.serviceForm.get("time_bound_value")?.value;
      const serviceType = this.serviceForm.get("service_type")?.value;
      const hoursBefore = this.serviceForm.get("hours_before")?.value;
      if (!this.serviceForm.get("service_name")?.value?.trim()) {
        this.serviceForm.get("service_name")?.markAsTouched();
        requiredErrors.push("Service Name");
      }
      if (!this.serviceForm.get("department")?.value) {
        this.serviceForm.get("department")?.markAsTouched();
        requiredErrors.push("Department");
      }
      if (!this.serviceForm.get("service_type")?.value) {
        this.serviceForm.get("service_type")?.markAsTouched();
        requiredErrors.push("Service Type");
      }
      if (!this.serviceForm.get("service_tab")?.value) {
        this.serviceForm.get("service_tab")?.markAsTouched();
        requiredErrors.push("Service Tab");
      }
      if (!this.serviceForm.get("belongs_to")?.value?.trim()) {
        this.serviceForm.get("belongs_to")?.markAsTouched();
        requiredErrors.push("Belongs To");
      }
      if (department && department !== "Default" && !isTimeBound) {
        this.serviceForm.get("is_time_bound")?.setValue(true, { emitEvent: false });
        this.serviceForm.get("is_time_bound")?.markAsTouched();
        otherErrors.push("Time bound is mandatory for this department.");
      }
      if (isTimeBound) {
        if (timeBoundValue === null || timeBoundValue === void 0 || timeBoundValue === "") {
          this.serviceForm.get("time_bound_value")?.markAsTouched();
          requiredErrors.push("Time bound value");
        } else {
          const timeBoundNum = Number(timeBoundValue);
          if (isNaN(timeBoundNum) || timeBoundNum < 1 || timeBoundNum === 0) {
            this.serviceForm.get("time_bound_value")?.markAsTouched();
            minValueErrors.push("Time bound value");
          }
        }
      }
      if (serviceType === "Scheduled" && this.showHoursBefore) {
        if (hoursBefore === null || hoursBefore === void 0 || hoursBefore === "") {
          this.serviceForm.get("hours_before")?.markAsTouched();
          requiredErrors.push("Hours before");
        } else {
          const hoursBeforeNum = Number(hoursBefore);
          if (isNaN(hoursBeforeNum) || hoursBeforeNum < 1 || hoursBeforeNum === 0) {
            this.serviceForm.get("hours_before")?.markAsTouched();
            minValueErrors.push("Hours before");
          }
        }
      }
      const quantityEnabled = this.serviceForm.get("quantity")?.value;
      if (quantityEnabled) {
        const minQuantity = this.serviceForm.get("minimum_quantity")?.value;
        const maxQuantity = this.serviceForm.get("maximum_quantity")?.value;
        if (minQuantity === null || minQuantity === void 0 || minQuantity === "") {
          this.serviceForm.get("minimum_quantity")?.markAsTouched();
          requiredErrors.push("Minimum quantity");
        } else {
          const minQtyNum = Number(minQuantity);
          if (isNaN(minQtyNum) || minQtyNum < 1 || minQtyNum === 0) {
            this.serviceForm.get("minimum_quantity")?.markAsTouched();
            minValueErrors.push("Minimum quantity");
          } else {
            if (maxQuantity === null || maxQuantity === void 0 || maxQuantity === "") {
              this.serviceForm.get("maximum_quantity")?.markAsTouched();
              requiredErrors.push("Maximum quantity");
            } else {
              const maxQtyNum = Number(maxQuantity);
              if (isNaN(maxQtyNum) || maxQtyNum < 1 || maxQtyNum === 0) {
                this.serviceForm.get("maximum_quantity")?.markAsTouched();
                minValueErrors.push("Maximum quantity");
              } else if (maxQtyNum <= minQtyNum) {
                this.serviceForm.get("maximum_quantity")?.markAsTouched();
                otherErrors.push("Maximum quantity must be greater than minimum quantity.");
              }
            }
          }
        }
      }
      this.serviceForm.markAllAsTouched();
      const errorMessages = [];
      if (requiredErrors.length > 0) {
        const fields = requiredErrors.length === 1 ? requiredErrors[0] : requiredErrors.slice(0, -1).join(", ") + " and " + requiredErrors[requiredErrors.length - 1];
        errorMessages.push(`${fields} ${requiredErrors.length === 1 ? "is" : "are"} required.`);
      }
      if (minValueErrors.length > 0) {
        const fields = minValueErrors.length === 1 ? minValueErrors[0] : minValueErrors.slice(0, -1).join(", ") + " and " + minValueErrors[minValueErrors.length - 1];
        errorMessages.push(`${fields} must be at least 1.`);
      }
      if (otherErrors.length > 0) {
        errorMessages.push(...otherErrors);
      }
      if (errorMessages.length > 0) {
        const errorMessage = errorMessages.join(" ");
        this.alertService.error(errorMessage, this.options);
        return;
      }
      if (this.serviceForm.invalid) {
        this.alertService.error("Please fill all the required fields.", this.options);
        return;
      }
      this.addNewService();
    });
  }
  onFileSelected(event) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFileName = file.name;
    }
  }
  logoupload(event) {
    let dragEvent = false;
    let file_data = { name: "", size: 0 };
    if (event.target && event.target.files && event.target.files[0]) {
      file_data = event.target.files[0];
    } else {
      file_data = event.dataTransfer.files[0];
      dragEvent = true;
    }
    this.imageName = file_data.name;
    let splitFileName = this.imageName.split(".");
    const maxBytes = 2 * 1024 * 1024;
    if (file_data.size > maxBytes) {
      this.serviceForm.get("icon")?.setErrors({ sizeHigh: true });
      this.serviceForm.get("icon")?.setValue(null);
      this.alertService.error("Icon size should not exceed 2 MB.", this.options);
      return;
    }
    if (Math.round(file_data.size / 1e3) > 2e3) {
      this.serviceForm.controls["icon"].setErrors({ "sizehigh": true });
      this.alertService.error("Icon size is too large.", this.options);
      return;
    }
    if (!["jpg", "jpeg", "png", "JPG", "JPEG", "PNG"].includes(splitFileName[splitFileName.length - 1])) {
      this.serviceForm.controls["icon"].setErrors({ "type": true });
      this.alertService.error("Invalid icon format. Allowed types: JPG, JPEG, PNG.", this.options);
      return;
    }
    const iconImg = new Image();
    const iconUrl = URL.createObjectURL(file_data);
    iconImg.onload = () => {
      const validSize = iconImg.width === 150 && iconImg.height === 150;
      URL.revokeObjectURL(iconUrl);
      if (!validSize) {
        this.serviceForm.controls["icon"].setErrors({ invalidDimensions: true });
        this.alertService.error("Icon must be exactly 150x150 pixels.", this.options);
        return;
      }
      this.imgFile = file_data;
      this.previewImgUrl = iconUrl;
      this.serviceForm.controls["icon"].setValue("");
      let headers = new HttpHeaders().set("source", "Brand").set("domain_name", DOMAIN_NAME);
      let formData_imageCate = new FormData();
      if (this.imgFile !== null) {
        formData_imageCate.append("upload", this.imgFile);
      }
      this.serviceSettingsService.sendImage(formData_imageCate, headers).subscribe((resp) => {
        if (resp && resp.success === 1 && resp.status_code === 200) {
          const imgVariable = resp.result.data[0];
          if (this.imgFile !== null) {
            this.logo_image = imgVariable.location;
          }
          if (this.service_id) {
            this.alertService.success("Icon uploaded successfully. Please save the service to apply this change.", this.alertOptions);
          } else {
            this.alertService.success("Icon uploaded successfully.", this.alertOptions);
          }
        } else {
          this.alertService.error(resp?.message || "Failed to upload icon.", this.options);
        }
      }, () => {
        this.alertService.error("Failed to upload icon. Please try again.", this.options);
      });
    };
    iconImg.onerror = () => {
      URL.revokeObjectURL(iconUrl);
      this.alertService.error("Unable to read icon image.", this.options);
    };
    iconImg.src = iconUrl;
  }
  openImagefile() {
    this.imageInput.nativeElement.click();
  }
  openLogofile() {
    this.iconInput.nativeElement.click();
  }
  imageupload(event) {
    let dragEvent = false;
    let file_data = { name: "", size: 0 };
    if (event.target && event.target.files && event.target.files[0]) {
      file_data = event.target.files[0];
    } else {
      file_data = event.dataTransfer.files[0];
      dragEvent = true;
    }
    this.imageName = file_data.name;
    let splitFileName = this.imageName.split(".");
    if (Math.round(file_data.size / 1e3) > 2e3) {
      this.serviceForm.controls["image"].setErrors({ "sizehigh": true });
      this.alertService.error("Image size is too large. Maximum allowed is 2 MB.", this.options);
      return;
    }
    if (!["jpg", "jpeg", "png", "JPG", "JPEG", "PNG"].includes(splitFileName[splitFileName.length - 1])) {
      this.serviceForm.controls["image"].setErrors({ "type": true });
      this.alertService.error("Invalid image format. Allowed types: JPG, JPEG, PNG.", this.options);
      return;
    }
    const mainImg = new Image();
    const mainUrl = URL.createObjectURL(file_data);
    mainImg.onload = () => {
      const validSize = mainImg.width === 1280 && mainImg.height === 720;
      URL.revokeObjectURL(mainUrl);
      if (!validSize) {
        this.serviceForm.controls["image"].setErrors({ invalidDimensions: true });
        this.alertService.error("Image must be exactly 1280x720 pixels.", this.options);
        return;
      }
      this.imgFile = file_data;
      this.previewImgUrl = mainUrl;
      let headers = new HttpHeaders().set("source", "Brand").set("domain_name", DOMAIN_NAME);
      let formData_imageCate = new FormData();
      if (this.imgFile !== null) {
        formData_imageCate.append("upload", this.imgFile);
      }
      this.serviceSettingsService.sendImage(formData_imageCate, headers).subscribe((resp) => {
        if (resp && resp.success === 1 && resp.status_code === 200) {
          const imgVariable = resp.result.data[0];
          if (this.imgFile !== null) {
            this.service_image = imgVariable.location;
          }
          if (this.service_id) {
            this.alertService.success("Image uploaded successfully. Please save the service to apply this change.", this.alertOptions);
          } else {
            this.alertService.success("Image uploaded successfully.", this.alertOptions);
          }
        } else {
          this.alertService.error(resp?.message || "Failed to upload image.", this.options);
        }
      }, () => {
        this.alertService.error("Failed to upload image. Please try again.", this.options);
      });
    };
    mainImg.onerror = () => {
      URL.revokeObjectURL(mainUrl);
      this.alertService.error("Unable to read image.", this.options);
    };
    mainImg.src = mainUrl;
  }
  addNewService() {
    const formRawValue = this.serviceForm.getRawValue();
    const minQty = formRawValue.minimum_quantity ? Number(formRawValue.minimum_quantity) : 0;
    const maxQty = formRawValue.maximum_quantity ? Number(formRawValue.maximum_quantity) : 0;
    const timeBoundValue = formRawValue.time_bound_value ? Number(formRawValue.time_bound_value) : 0;
    let serviceObject = {
      name: formRawValue.service_name?.trim(),
      department: formRawValue.department,
      service_tab: formRawValue.service_tab,
      description: formRawValue.description,
      is_active: formRawValue.is_active,
      service_type: "Non-Scheduled",
      hours_before: formRawValue.hours_before,
      is_time_bound: formRawValue.is_time_bound,
      time_bound_value: timeBoundValue,
      quantity: formRawValue.quantity,
      minimum_quantity: minQty,
      maximum_quantity: maxQty,
      icon: this.logo_image,
      image: this.service_image,
      belongs_to: formRawValue.belongs_to,
      member_id: this.member_id,
      customer_id: this.hotel_id
    };
    const restrictedWords = [
      "checkout",
      "latecheckout",
      "helpservice",
      "menuordering",
      "default"
    ];
    const clean = (str) => (str || "").toString().replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    const cleanedName = clean(serviceObject.name);
    const cleanedBelongsTo = clean(serviceObject.belongs_to);
    if (restrictedWords.includes(cleanedName) || restrictedWords.includes(cleanedBelongsTo)) {
      this.alertService.error("You are not allowed to create a service using restricted names like Checkout, Late Checkout, Help Service, or Menu Ordering.", this.options);
      return;
    }
    let fetchReq = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: { member_id: this.member_id }
      }
    };
    this.serviceSettingsService.getAllService(fetchReq).subscribe((resp) => {
      if (resp?.success !== 1) {
        this.alertService.error("Failed to fetch services!", this.options);
        return;
      }
      let all = resp.result.data || [];
      let nameLower = serviceObject.name.toLowerCase();
      let duplicate = all.find((s) => {
        return s.name?.toLowerCase() === nameLower && s.id !== this.service_id;
      });
      if (duplicate) {
        this.alertService.error("Service name already exists!", this.options);
        return;
      }
      if (!this.service_id) {
        let createReq = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          // payload: { service_creation: serviceObject }
          payload: { create: serviceObject }
        };
        this.serviceSettingsService.createService(createReq).subscribe((res) => {
          if (res?.success === 1) {
            this.alertService.success("Service created successfully", this.alertOptions);
            setTimeout(() => {
              if (this.from === "service-tab-list") {
                this.router.navigate(["/service-tab-list"]);
              } else {
                this.router.navigate(["/service-list"]);
              }
            }, 1500);
          } else {
            this.alertService.error(res.message || "Create failed", this.options);
          }
        }, (err) => this.handleError(err));
        return;
      }
      let updateReq = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        // payload: { service_updation: serviceObject },
        payload: { update: serviceObject },
        extras: {
          find: { id: this.service_id }
        }
      };
      this.serviceSettingsService.updateService(updateReq).subscribe((res) => {
        if (res?.success === 1) {
          this.alertService.success("Service updated successfully", this.alertOptions);
          setTimeout(() => {
            this.router.navigate(["/service-list"]);
          }, 1500);
        } else {
          this.alertService.error(res.message || "Update failed", this.options);
        }
      }, (err) => this.handleError(err));
    });
  }
  openImagePreview(type) {
    if (type === "icon" && this.logo_image) {
      this.previewImageSrc = this.logo_image;
      this.isPreviewOpen = true;
    } else if (type === "image" && this.service_image) {
      this.previewImageSrc = this.service_image;
      this.isPreviewOpen = true;
    }
    document.body.style.overflow = "hidden";
  }
  closeImagePreview() {
    this.isPreviewOpen = false;
    this.previewImageSrc = null;
    document.body.style.overflow = "";
  }
  handleError(err) {
    this.loaderService.emitComplete();
    if (err?.error?.statusCode === 403) {
      this.alertService.error("Session Time Out! Please login Again", this.options);
      this.router.navigate(["/login"], { skipLocationChange: false });
    } else if (err?.error?.message) {
      this.alertService.error(err.error.message, this.options);
    } else {
      this.alertService.error("Something bad happened. Please try again!", this.options);
    }
  }
  getserviceById() {
    return new Promise((resolve, reject) => {
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            id: this.service_id
          }
        }
      };
      this.serviceSettingsService.getServiceByid(requestBody).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp) {
          this.serviceData = resp.result.data[0];
          this.logo_image = this.serviceData.icon;
          this.service_image = this.serviceData.image;
          this.initialIconFromApi = !!this.logo_image;
          this.initialImageFromApi = !!this.service_image;
          this.serviceForm.patchValue({
            service_name: this.serviceData.name != null ? this.serviceData.name : "",
            department: this.serviceData.department != null ? this.serviceData.department : "",
            service_tab: this.serviceData.service_tab != null ? this.serviceData.service_tab : "",
            description: this.serviceData.description != null ? this.serviceData.description : "",
            is_active: this.serviceData.is_active != null ? this.serviceData.is_active : false,
            hours_before: this.serviceData.hours_before != null ? this.serviceData.hours_before : "",
            service_type: "Non-Scheduled",
            is_time_bound: this.serviceData.is_time_bound != null ? this.serviceData.is_time_bound : false,
            time_bound_value: this.serviceData.time_bound_value != null && this.serviceData.time_bound_value > 0 ? this.serviceData.time_bound_value : "",
            quantity: this.serviceData.quantity != null ? this.serviceData.quantity : false,
            minimum_quantity: this.serviceData.minimum_quantity != null ? this.serviceData.minimum_quantity : 0,
            maximum_quantity: this.serviceData.maximum_quantity != null ? this.serviceData.maximum_quantity : 0,
            belongs_to: this.serviceData.belongs_to != null ? this.serviceData.belongs_to : ""
            // icon: this.serviceData.icon != null ? this.serviceData.icon : '',
            // image: this.serviceData.image != null ? this.serviceData.image : ''
          });
          this.quantityEnabled = this.serviceData.quantity === true;
          this.timeBoundEnabled = this.serviceData.is_time_bound === true;
          this.showHoursBefore = false;
          if (this.quantityEnabled) {
            const minQtyControl = this.serviceForm.get("minimum_quantity");
            const maxQtyControl = this.serviceForm.get("maximum_quantity");
            minQtyControl?.setValidators([
              Validators.required,
              CustomValidators.minValueValidator(1)
            ]);
            maxQtyControl?.setValidators([
              Validators.required,
              CustomValidators.maxQuantityValidator(minQtyControl)
            ]);
            minQtyControl?.updateValueAndValidity();
            maxQtyControl?.updateValueAndValidity();
          }
          if (this.serviceData.service_type === "Scheduled") {
            const hoursControl = this.serviceForm.get("hours_before");
            hoursControl?.setValidators([
              Validators.required,
              CustomValidators.minValueValidator(1)
            ]);
            hoursControl?.updateValueAndValidity();
          }
          const department = this.serviceForm.get("department")?.value;
          if (department !== "Default" && !this.serviceData.is_time_bound) {
            this.serviceForm.get("is_time_bound")?.setValue(true);
            this.timeBoundEnabled = true;
          }
          this.updateTimeBoundValidation();
          resolve();
        }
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
        reject(err);
      });
    });
  }
  getDepartmentsById(memberId) {
    this.isLoadingDepartments = true;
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
        if (this.isViewMode) {
          this.departments = ["Default", ...allDepartments.map((dept) => dept.name)];
        } else {
          this.departments = allDepartments.map((dept) => dept.name);
        }
        const navState = history.state;
        if (navState && navState.department && !this.departments.includes(navState.department)) {
          this.departments.push(navState.department);
        }
      } else {
        console.error("Failed to fetch department details:", resp.message);
        this.departments = [];
      }
      this.isLoadingDepartments = false;
    }, (error) => {
      console.error("Error fetching department details:", error);
      this.isLoadingDepartments = false;
    });
  }
  getServiceTabsById(memberId) {
    this.isLoadingServiceTabs = true;
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: { member_id: memberId }
      }
    };
    this.serviceTabListService.getAllServiceTabs(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        const allServiceTabs = resp.result.data;
        if (this.isViewMode) {
          this.serviceTabs = ["Default", ...allServiceTabs.map((dept) => dept.name)];
        } else {
          this.serviceTabs = allServiceTabs.map((serviceTab) => serviceTab.name);
        }
        const navState = history.state;
        if (navState && navState.service_tab && !this.serviceTabs.includes(navState.service_tab)) {
          this.serviceTabs.push(navState.service_tab);
        }
      } else {
        console.error("Failed to fetch service tab details:", resp.message);
        this.serviceTabs = [];
      }
      this.isLoadingServiceTabs = false;
    }, (error) => {
      console.error("Error fetching service tab details:", error);
      this.isLoadingServiceTabs = false;
    });
  }
  //newly added for restrict numbers and special characters in service name field
  restrictSpecialChars(event) {
    const allowedKeys = /^[a-zA-Z]$/;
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
    if (!allowedKeys.test(event.key)) {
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
  handleServiceNamePaste(event) {
    const pastedData = event.clipboardData?.getData("text") || "";
    if (/[0-9]/.test(pastedData)) {
      event.preventDefault();
    }
  }
  static \u0275fac = function ServiceComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServiceComponent)(\u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(ServiceSettingsService), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(DepartmentListService), \u0275\u0275directiveInject(ServiceTabListService), \u0275\u0275directiveInject(PermissionService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ServiceComponent, selectors: [["app-service"]], viewQuery: function ServiceComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
      \u0275\u0275viewQuery(_c1, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.imageInput = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.iconInput = _t.first);
    }
  }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 99, vars: 47, consts: [["iconInput", ""], ["imageInput", ""], [1, "main"], [1, "centered-container"], [3, "formGroup"], [1, "form-title"], [1, "form-grid"], [1, "form-group", "form1_div"], ["type", "text", "formControlName", "service_name", 1, "input_box", 3, "keypress", "paste", "disabled"], ["class", "error", 4, "ngIf"], ["class", "d-flex align-items-center", "style", "min-height: 38px;", 4, "ngIf"], ["class", "input_box", "formControlName", "department", 3, "disabled", 4, "ngIf"], ["type", "text", "formControlName", "belongs_to", 1, "input_box", 3, "disabled"], ["class", "form-grid", 4, "ngIf"], ["class", "input_box", "formControlName", "service_tab", 3, "disabled", 4, "ngIf"], ["formControlName", "description", "rows", "4", "placeholder", "Enter description", 1, "form-control", "input_box", 2, "font-size", "14px", 3, "disabled"], [1, "custom-file-upload", 3, "ngClass"], ["type", "file", "formControlName", "icon", "accept", "image/*", 3, "change", "disabled"], [1, "upload-label"], [1, "file-preview"], [1, "icon-tag"], ["class", "file-name", 3, "disabled-text", 4, "ngIf"], [1, "upload-actions"], ["class", "fas fa-trash-alt", 3, "disabled-icon", "click", 4, "ngIf"], ["class", "fas fa-eye", 3, "click", 4, "ngIf"], [1, "fas", "fa-upload", 3, "click"], ["style", "font-size: 11px; color: #666; font-style: italic; margin-bottom: 0;", 4, "ngIf"], ["type", "file", "formControlName", "image", "accept", "image/*", 3, "change", "disabled"], [1, "toggle-section"], [1, "switch"], ["type", "checkbox", "formControlName", "quantity", 3, "change", "disabled"], [1, "slider", "round"], ["type", "checkbox", "formControlName", "is_time_bound", 3, "change", "disabled"], ["type", "checkbox", "formControlName", "is_active", 3, "disabled"], [1, "form-actions"], ["type", "button", 1, "back_bt", 3, "click"], ["type", "button", 1, "save_bt", 3, "click", "disabled"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center;", 4, "ngIf"], ["class", "image-preview-overlay", 4, "ngIf"], [1, "error"], [1, "d-flex", "align-items-center", 2, "min-height", "38px"], ["role", "status", 1, "spinner-border", "spinner-border-sm", 2, "color", "#800020", "margin-right", "8px"], [1, "visually-hidden"], [1, "text-muted", 2, "font-size", "14px"], ["formControlName", "department", 1, "input_box", 3, "disabled"], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], ["type", "number", "formControlName", "hours_before", "min", "1", 1, "input_box", 3, "keydown", "input", "disabled"], [4, "ngIf"], ["formControlName", "service_tab", 1, "input_box", 3, "disabled"], [1, "file-name"], [1, "fas", "fa-trash-alt", 3, "click"], [1, "fas", "fa-eye", 3, "click"], [2, "font-size", "11px", "color", "#666", "font-style", "italic", "margin-bottom", "0"], ["type", "number", "formControlName", "minimum_quantity", "min", "1", 1, "input_box", 3, "keydown", "input", "disabled"], ["type", "number", "formControlName", "maximum_quantity", "min", "1", 1, "input_box", 3, "keydown", "input", "disabled"], ["type", "number", "formControlName", "time_bound_value", "min", "1", 1, "input_box", 3, "keydown", "input", "disabled"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center"], [2, "background", "white", "padding", "30px", "border-radius", "15px", "width", "350px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [2, "margin-bottom", "8%", "font-size", "20px", "font-weight", "bold"], [2, "display", "flex", "justify-content", "space-around"], [2, "padding", "10px", "background", "#E1E2EB", "color", "black", "border", "none", "cursor", "pointer", "width", "40%", "border-radius", "8px", 3, "click"], [2, "padding", "10px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "40%", "border-radius", "8px", 3, "click"], [1, "image-preview-overlay"], [1, "image-preview-modal"], ["alt", "Preview", 3, "src", 4, "ngIf"], ["type", "button", 1, "close-preview-btn", 3, "click"], ["alt", "Preview", 3, "src"]], template: function ServiceComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 2);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 3)(3, "form", 4)(4, "h3", 5);
      \u0275\u0275text(5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 6)(7, "div", 7)(8, "label");
      \u0275\u0275text(9, "Service Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "input", 8);
      \u0275\u0275listener("keypress", function ServiceComponent_Template_input_keypress_10_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.blockNumbersOnly($event));
      })("paste", function ServiceComponent_Template_input_paste_10_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.handleServiceNamePaste($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(11, ServiceComponent_div_11_Template, 2, 0, "div", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 7)(13, "label");
      \u0275\u0275text(14, "Department");
      \u0275\u0275elementEnd();
      \u0275\u0275template(15, ServiceComponent_div_15_Template, 6, 0, "div", 10)(16, ServiceComponent_select_16_Template, 2, 2, "select", 11)(17, ServiceComponent_div_17_Template, 2, 0, "div", 9);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "div", 6)(19, "div", 7)(20, "label");
      \u0275\u0275text(21, "Belongs To");
      \u0275\u0275elementEnd();
      \u0275\u0275element(22, "input", 12);
      \u0275\u0275template(23, ServiceComponent_div_23_Template, 2, 0, "div", 9);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(24, ServiceComponent_div_24_Template, 6, 2, "div", 13);
      \u0275\u0275elementStart(25, "div", 6)(26, "div", 7)(27, "label");
      \u0275\u0275text(28, "Service Tab");
      \u0275\u0275elementEnd();
      \u0275\u0275template(29, ServiceComponent_div_29_Template, 6, 0, "div", 10)(30, ServiceComponent_select_30_Template, 2, 2, "select", 14)(31, ServiceComponent_div_31_Template, 2, 0, "div", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "div", 7)(33, "label");
      \u0275\u0275text(34, "Description");
      \u0275\u0275elementEnd();
      \u0275\u0275element(35, "textarea", 15);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(36, "div", 6)(37, "div", 7)(38, "div", 16)(39, "input", 17, 0);
      \u0275\u0275listener("change", function ServiceComponent_Template_input_change_39_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.logoupload($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "label", 18)(42, "div", 19)(43, "div", 20);
      \u0275\u0275text(44, "ICON");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "div");
      \u0275\u0275template(46, ServiceComponent_div_46_Template, 2, 2, "div", 21)(47, ServiceComponent_div_47_Template, 2, 2, "div", 21);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(48, "div", 22);
      \u0275\u0275template(49, ServiceComponent_i_49_Template, 1, 2, "i", 23)(50, ServiceComponent_i_50_Template, 1, 0, "i", 24);
      \u0275\u0275elementStart(51, "i", 25);
      \u0275\u0275listener("click", function ServiceComponent_Template_i_click_51_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(!ctx.isViewMode && ctx.openLogofile());
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(52, ServiceComponent_p_52_Template, 2, 0, "p", 26);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(53, "div", 7)(54, "div", 16)(55, "input", 27, 1);
      \u0275\u0275listener("change", function ServiceComponent_Template_input_change_55_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.imageupload($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(57, "label", 18)(58, "div", 19)(59, "div", 20);
      \u0275\u0275text(60, "IMAGE");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "div");
      \u0275\u0275template(62, ServiceComponent_div_62_Template, 2, 2, "div", 21)(63, ServiceComponent_div_63_Template, 2, 2, "div", 21);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(64, "div", 22);
      \u0275\u0275template(65, ServiceComponent_i_65_Template, 1, 2, "i", 23)(66, ServiceComponent_i_66_Template, 1, 0, "i", 24);
      \u0275\u0275elementStart(67, "i", 25);
      \u0275\u0275listener("click", function ServiceComponent_Template_i_click_67_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(!ctx.isViewMode && ctx.openImagefile());
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(68, ServiceComponent_p_68_Template, 2, 0, "p", 26);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(69, "div", 28)(70, "h5");
      \u0275\u0275text(71, "Quantity");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "label", 29)(73, "input", 30);
      \u0275\u0275listener("change", function ServiceComponent_Template_input_change_73_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.toggleChanged($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(74, "span", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275template(75, ServiceComponent_div_75_Template, 11, 4, "div", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "div", 28)(77, "h5");
      \u0275\u0275text(78, "Escalation Time");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "label", 29)(80, "input", 32);
      \u0275\u0275listener("change", function ServiceComponent_Template_input_change_80_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.toggleTimeBound($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(81, "span", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275template(82, ServiceComponent_div_82_Template, 2, 0, "div", 9)(83, ServiceComponent_div_83_Template, 6, 2, "div", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(84, "div", 6)(85, "div", 28)(86, "h5");
      \u0275\u0275text(87, "Active");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(88, "label", 29);
      \u0275\u0275element(89, "input", 33)(90, "span", 31);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(91, "div", 34)(92, "button", 35);
      \u0275\u0275listener("click", function ServiceComponent_Template_button_click_92_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.openBackModal());
      });
      \u0275\u0275text(93, " Back ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(94, "button", 36);
      \u0275\u0275listener("click", function ServiceComponent_Template_button_click_94_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.isViewMode ? null : ctx.saveDta());
      });
      \u0275\u0275text(95, " Save ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(96, ServiceComponent_div_96_Template, 9, 0, "div", 37)(97, ServiceComponent_div_97_Template, 5, 1, "div", 38)(98, ServiceComponent_div_98_Template, 9, 0, "div", 37);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_5_0;
      let tmp_8_0;
      let tmp_10_0;
      let tmp_14_0;
      let tmp_35_0;
      let tmp_36_0;
      \u0275\u0275advance(3);
      \u0275\u0275property("formGroup", ctx.serviceForm);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.isViewMode ? "View Service" : ctx.service_id ? "Edit Service" : "Create Service", " ");
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", ctx.isViewMode || !ctx.service_id && !ctx.canAddSystemSettings || !!ctx.service_id && !ctx.canEditSystemSettings);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_5_0 = ctx.serviceForm.get("service_name")) == null ? null : tmp_5_0.invalid) && ((tmp_5_0 = ctx.serviceForm.get("service_name")) == null ? null : tmp_5_0.touched));
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.isLoadingDepartments);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoadingDepartments);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_8_0 = ctx.serviceForm.get("department")) == null ? null : tmp_8_0.invalid) && ((tmp_8_0 = ctx.serviceForm.get("department")) == null ? null : tmp_8_0.touched));
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", ctx.isViewMode || !ctx.service_id && !ctx.canAddSystemSettings || !!ctx.service_id && !ctx.canEditSystemSettings);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_10_0 = ctx.serviceForm.get("belongs_to")) == null ? null : tmp_10_0.invalid) && ((tmp_10_0 = ctx.serviceForm.get("belongs_to")) == null ? null : tmp_10_0.touched));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showHoursBefore);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.isLoadingServiceTabs);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoadingServiceTabs);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_14_0 = ctx.serviceForm.get("service_tab")) == null ? null : tmp_14_0.invalid) && ((tmp_14_0 = ctx.serviceForm.get("service_tab")) == null ? null : tmp_14_0.touched));
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.isViewMode || !ctx.service_id && !ctx.canAddSystemSettings || !!ctx.service_id && !ctx.canEditSystemSettings);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(43, _c2, ctx.isViewMode));
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.isViewMode || !ctx.service_id && !ctx.canAddSystemSettings || !!ctx.service_id && !ctx.canEditSystemSettings);
      \u0275\u0275advance(7);
      \u0275\u0275property("ngIf", !ctx.logo_image);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.logo_image);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.logo_image);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.logo_image);
      \u0275\u0275advance();
      \u0275\u0275classProp("disabled-icon", ctx.isViewMode);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.logo_image && !ctx.isViewMode);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(45, _c2, ctx.isViewMode));
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.isViewMode || !ctx.service_id && !ctx.canAddSystemSettings || !!ctx.service_id && !ctx.canEditSystemSettings);
      \u0275\u0275advance(7);
      \u0275\u0275property("ngIf", !ctx.service_image);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.service_image);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.service_image);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.service_image);
      \u0275\u0275advance();
      \u0275\u0275classProp("disabled-icon", ctx.isViewMode);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.service_image && !ctx.isViewMode);
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", ctx.isViewMode || !ctx.service_id && !ctx.canAddSystemSettings || !!ctx.service_id && !ctx.canEditSystemSettings);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.quantityEnabled);
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", ctx.isViewMode || !ctx.service_id && !ctx.canAddSystemSettings || !!ctx.service_id && !ctx.canEditSystemSettings)("disabled", ctx.isViewMode || ((tmp_35_0 = ctx.serviceForm.get("department")) == null ? null : tmp_35_0.value) && ((tmp_35_0 = ctx.serviceForm.get("department")) == null ? null : tmp_35_0.value) !== "Default");
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ((tmp_36_0 = ctx.serviceForm.get("is_time_bound")) == null ? null : tmp_36_0.invalid) && ((tmp_36_0 = ctx.serviceForm.get("is_time_bound")) == null ? null : tmp_36_0.touched) && ((tmp_36_0 = ctx.serviceForm.get("department")) == null ? null : tmp_36_0.value) && ((tmp_36_0 = ctx.serviceForm.get("department")) == null ? null : tmp_36_0.value) !== "Default");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.timeBoundEnabled);
      \u0275\u0275advance(6);
      \u0275\u0275property("disabled", ctx.isViewMode || !ctx.service_id && !ctx.canAddSystemSettings || !!ctx.service_id && !ctx.canEditSystemSettings);
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", ctx.isViewMode || !ctx.service_id && !ctx.canAddSystemSettings || !!ctx.service_id && !ctx.canEditSystemSettings);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.showBackModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isPreviewOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showBackModal);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MinValidator, FormGroupDirective, FormControlName, AlertsComponent], styles: ['\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  min-height: 100vh;\n  width: 95%;\n  margin: 20px auto;\n  padding: 30px;\n  border-radius: 10px;\n  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);\n}\n.form1_div[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.inputwidth[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.section[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 20px;\n  border-radius: 8px;\n  margin-bottom: 20px;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: bold;\n  margin-bottom: 10px;\n}\n.form1_div[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.input_box[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 2px solid #DBDBDB;\n  border-radius: 5px;\n  padding: 10px 10px;\n  background-color: white;\n}\n.label[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 14px;\n}\n.cancel_bt[_ngcontent-%COMP%] {\n  padding: 8px 50px;\n  border: none;\n  border-radius: 5px;\n  background: #C6C6C6;\n  color: #4E4E4E;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%] {\n  padding: 8px 15px;\n  border: none;\n  border-radius: 5px;\n  background: #800020;\n  color: white;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%]:disabled {\n  background: #b35a78;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\nlabel[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 14px;\n}\ninput[_ngcontent-%COMP%] {\n  font-weight: 400;\n  font-size: 13px;\n}\nselect[_ngcontent-%COMP%] {\n  font-weight: 400;\n  font-size: 13px;\n}\n.error[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 13px;\n}\nspan[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 13px;\n}\n.switch[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n  width: 44px;\n  height: 25px;\n}\n.switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.slider[_ngcontent-%COMP%] {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #ccc;\n  -webkit-transition: 0.4s;\n  transition: 0.4s;\n}\n.slider[_ngcontent-%COMP%]:before {\n  position: absolute;\n  content: "";\n  height: 18px;\n  width: 18px;\n  left: 4px;\n  bottom: 4px;\n  background-color: white;\n  -webkit-transition: 0.4s;\n  transition: 0.4s;\n}\ninput[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%] {\n  background-color: #1aa080;\n}\ninput[_ngcontent-%COMP%]:focus    + .slider[_ngcontent-%COMP%] {\n  box-shadow: 0 0 1px #1aa080;\n}\ninput[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%]:before {\n  -webkit-transform: translateX(18px);\n  -ms-transform: translateX(18px);\n  transform: translateX(18px);\n}\n.slider.round[_ngcontent-%COMP%] {\n  border-radius: 34px;\n}\n.slider.round[_ngcontent-%COMP%]:before {\n  border-radius: 50%;\n}\n.custom-file-upload[_ngcontent-%COMP%]   input[type=file][_ngcontent-%COMP%] {\n  display: none;\n}\n.upload-label[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border: 1px solid #e0e0e0;\n  padding: 12px 16px;\n  border-radius: 12px;\n  background-color: #fff;\n  cursor: pointer;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);\n}\n.file-preview[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.icon-tag[_ngcontent-%COMP%] {\n  background-color: orange;\n  color: white;\n  font-size: 10px;\n  padding: 4px 6px;\n  border-radius: 4px;\n  font-weight: bold;\n}\n.file-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #222;\n}\n.file-info[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #999;\n}\n.upload-actions[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-left: 12px;\n  color: #666;\n  cursor: pointer;\n  transition: color 0.3s ease;\n}\n.upload-actions[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:hover {\n  color: #000;\n}\n.image-preview-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 1050;\n}\n.image-preview-modal[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 16px;\n  border-radius: 12px;\n  max-width: 80vw;\n  max-height: 80vh;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.image-preview-modal[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-width: 100%;\n  max-height: 70vh;\n  object-fit: contain;\n}\n.close-preview-btn[_ngcontent-%COMP%] {\n  padding: 5px 15px;\n  border-radius: 6px;\n  border: none;\n  background: #800020;\n  color: #fff;\n  cursor: pointer;\n  align-self: center;\n  margin-top: 5px;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 20px;\n}\n.toggle-section[_ngcontent-%COMP%] {\n  border: 1px solid #ccc;\n  border-radius: 12px;\n  padding: 20px;\n  margin-top: 20px;\n}\n.toggle-section.half-width[_ngcontent-%COMP%] {\n  grid-column: span 1;\n  width: 50%;\n}\n.toggle-section[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 600;\n  margin-bottom: 10px;\n}\n.toggle-content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 15px;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: end;\n  margin-top: 25px;\n}\n.back_bt[_ngcontent-%COMP%] {\n  background: #ccc;\n  color: #000;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  cursor: pointer;\n  margin-right: 2%;\n}\n.save_bt[_ngcontent-%COMP%] {\n  background: #800020;\n  color: #fff;\n  padding: 8px 20px;\n  border-radius: 8px;\n  border: none;\n  cursor: pointer;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: scale(0.95);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n.input_box[_ngcontent-%COMP%]:disabled, \ntextarea[_ngcontent-%COMP%]:disabled, \nselect[_ngcontent-%COMP%]:disabled {\n  background-color: #f1f1f1;\n  cursor: not-allowed;\n  color: #777;\n  border: 1px solid #ccc;\n  position: relative;\n}\n.save_bt[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed !important;\n}\n.switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:disabled    + .slider[_ngcontent-%COMP%] {\n  background-color: #d1d1d1 !important;\n  cursor: not-allowed;\n}\n.switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:disabled    + .slider[_ngcontent-%COMP%]:before {\n  background-color: #aaa !important;\n}\n.upload-actions[_ngcontent-%COMP%]   .disabled-icon[_ngcontent-%COMP%] {\n  cursor: not-allowed !important;\n  color: #a0a0a0;\n}\n.upload-actions[_ngcontent-%COMP%]   .disabled-icon[_ngcontent-%COMP%]:hover {\n  cursor: not-allowed !important;\n  color: #a0a0a0;\n}\n.disabled-text[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  cursor: not-allowed !important;\n}\n/*# sourceMappingURL=service.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ServiceComponent, { className: "ServiceComponent", filePath: "src\\app\\service-settings\\service\\service.component.ts", lineNumber: 27 });
})();

// src/app/service-settings/service-settings-routing.module.ts
var routes = [
  { path: "service-list", component: ServiceSettingsComponent },
  // Default route for this module
  { path: "add-new-service", component: ServiceComponent },
  // Default route for this module
  { path: "edit-service/:id", component: ServiceComponent },
  { path: "view-service/:id", component: ServiceComponent }
];
var ServiceSettingsRoutingModule = class _ServiceSettingsRoutingModule {
  static \u0275fac = function ServiceSettingsRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServiceSettingsRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ServiceSettingsRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/service-settings/service-settings.module.ts
var ServiceSettingsModule = class _ServiceSettingsModule {
  ngOnInit() {
  }
  static \u0275fac = function ServiceSettingsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServiceSettingsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ServiceSettingsModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    ServiceSettingsRoutingModule,
    RouterModule
  ] });
};
export {
  ServiceSettingsModule
};
//# sourceMappingURL=chunk-2YHPHAZM.js.map
