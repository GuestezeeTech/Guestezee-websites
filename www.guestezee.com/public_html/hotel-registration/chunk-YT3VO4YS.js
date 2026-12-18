import {
  StaffListingService
} from "./chunk-RNKRYWAI.js";
import {
  focusFirstInvalidField
} from "./chunk-QI53ZYLH.js";
import {
  HierarchyDetailService
} from "./chunk-HAZ6CRN2.js";
import {
  StaffService
} from "./chunk-EHD75IIW.js";
import {
  HierarchyService
} from "./chunk-FHYLZMO2.js";
import {
  HotelEnrollmentTabviewService
} from "./chunk-VIKVXB47.js";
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
  NgSelectOption,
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
  DOMAIN_NAME,
  ENDPOINTS,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  ActivatedRoute,
  ChangeDetectorRef,
  CommonModule,
  ElementRef,
  NgClass,
  NgForOf,
  NgIf,
  NgStyle,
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
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpropertyInterpolate,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵreference,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate5
} from "./chunk-RCNFPG3S.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/user-access/staff/staff.component.ts
var _c0 = (a0) => ({ "disabled-dropdown": a0 });
var _c1 = (a0, a1) => ({ cursor: a0, opacity: a1 });
var _c2 = (a0, a1, a2) => ({ "cursor": a0, "font-size": "25px", "margin-left": "10%", "color": a1, "opacity": a2 });
var _c3 = (a0, a1) => ({ "cursor": a0, "opacity": a1 });
function StaffComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11)(2, "span", 12);
    \u0275\u0275text(3, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 13);
    \u0275\u0275text(5, "Loading staff details...");
    \u0275\u0275elementEnd()();
  }
}
function StaffComponent_form_9_div_8_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "please enter email");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_8_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "invalid email");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275template(1, StaffComponent_form_9_div_8_div_1_Template, 2, 0, "div", 31)(2, StaffComponent_form_9_div_8_div_2_Template, 2, 0, "div", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["email"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["email"].errors["pattern"]);
  }
}
function StaffComponent_form_9_div_15_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "please enter full name");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_15_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Full name is too short");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_15_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Maximum length exceeded.");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275template(1, StaffComponent_form_9_div_15_div_1_Template, 2, 0, "div", 31)(2, StaffComponent_form_9_div_15_div_2_Template, 2, 0, "div", 31)(3, StaffComponent_form_9_div_15_div_3_Template, 2, 0, "div", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["full_name"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["full_name"].errors["minlength"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["full_name"].errors["maxlength"]);
  }
}
function StaffComponent_form_9_div_22_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "please enter phone number");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_22_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Please enter valid number");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275template(1, StaffComponent_form_9_div_22_div_1_Template, 2, 0, "div", 31)(2, StaffComponent_form_9_div_22_div_2_Template, 2, 0, "div", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["phone_number"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["phone_number"].errors["pattern"]);
  }
}
function StaffComponent_form_9_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "label", 23);
    \u0275\u0275text(2, "Employee ID Number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "input", 60);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.memberIdDisplay);
  }
}
function StaffComponent_form_9_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "label", 23);
    \u0275\u0275text(2, "Employee ID Number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "input", 60);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("value", ctx_r1.staff_member_id);
  }
}
function StaffComponent_form_9_ng_container_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "Select Hierarchy");
    \u0275\u0275elementContainerEnd();
  }
}
function StaffComponent_form_9_ng_container_35_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "...");
    \u0275\u0275elementContainerEnd();
  }
}
function StaffComponent_form_9_ng_container_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275template(2, StaffComponent_form_9_ng_container_35_ng_container_2_Template, 2, 0, "ng-container", 31);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getSelectedHierarchyLabels(), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedHierarchies.length > 1);
  }
}
function StaffComponent_form_9_div_37_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275text(1, " No hierarchies found ");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_37_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 65)(1, "input", 66);
    \u0275\u0275listener("change", function StaffComponent_form_9_div_37_div_2_Template_input_change_1_listener($event) {
      const supervisor_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      ctx_r1.onHierarchySelect(supervisor_r5, $event);
      return \u0275\u0275resetView(ctx_r1.clearError("higher_level_hierarchy"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 67);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const supervisor_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.isHierarchySelected(supervisor_r5));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", supervisor_r5.designation + " - " + supervisor_r5.department, " ");
  }
}
function StaffComponent_form_9_div_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275listener("click", function StaffComponent_form_9_div_37_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275template(1, StaffComponent_form_9_div_37_div_1_Template, 2, 0, "div", 62)(2, StaffComponent_form_9_div_37_div_2_Template, 4, 2, "div", 63);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.supervisorList.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.supervisorList);
  }
}
function StaffComponent_form_9_div_38_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Please select a hierarchy ");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275template(1, StaffComponent_form_9_div_38_div_1_Template, 2, 0, "div", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["higher_level_hierarchy"].errors["required"]);
  }
}
function StaffComponent_form_9_ng_container_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "Select Staff Hierarchy");
    \u0275\u0275elementContainerEnd();
  }
}
function StaffComponent_form_9_ng_container_48_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "...");
    \u0275\u0275elementContainerEnd();
  }
}
function StaffComponent_form_9_ng_container_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275template(2, StaffComponent_form_9_ng_container_48_ng_container_2_Template, 2, 0, "ng-container", 31);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getSelectedStaffHierarchyLabels(), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedStaffHierarchies.length > 1);
  }
}
function StaffComponent_form_9_div_50_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275text(1, " No staff hierarchies found ");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_50_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 65)(1, "input", 70);
    \u0275\u0275listener("change", function StaffComponent_form_9_div_50_div_2_Template_input_change_1_listener($event) {
      const staff_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      ctx_r1.onStaffHierarchyToggle(staff_r8, $event);
      return \u0275\u0275resetView(ctx_r1.clearError("staffHierarchy"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 67);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const staff_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.isStaffHierarchySelected(staff_r8));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", staff_r8.designation, " - ", staff_r8.department, " ");
  }
}
function StaffComponent_form_9_div_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275listener("click", function StaffComponent_form_9_div_50_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275template(1, StaffComponent_form_9_div_50_div_1_Template, 2, 0, "div", 62)(2, StaffComponent_form_9_div_50_div_2_Template, 4, 3, "div", 63);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.supervisorChildList.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.supervisorChildList);
  }
}
function StaffComponent_form_9_div_51_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Please select a staff hierarchy ");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275template(1, StaffComponent_form_9_div_51_div_1_Template, 2, 0, "div", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["hierarchy"].errors["required"]);
  }
}
function StaffComponent_form_9_div_65_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "please select");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275template(1, StaffComponent_form_9_div_65_div_1_Template, 2, 0, "div", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["at_desk"].errors["at_desk"]);
  }
}
function StaffComponent_form_9_div_66_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "Select Officer");
    \u0275\u0275elementContainerEnd();
  }
}
function StaffComponent_form_9_div_66_ng_container_9_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "...");
    \u0275\u0275elementContainerEnd();
  }
}
function StaffComponent_form_9_div_66_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275template(2, StaffComponent_form_9_div_66_ng_container_9_ng_container_2_Template, 2, 0, "ng-container", 31);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getSelectedOfficerLabels(), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedOfficers.length > 1);
  }
}
function StaffComponent_form_9_div_66_div_11_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275text(1, " No officers found ");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_66_div_11_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 65)(1, "input", 71);
    \u0275\u0275listener("change", function StaffComponent_form_9_div_66_div_11_div_2_Template_input_change_1_listener($event) {
      const officer_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      ctx_r1.onOfficerToggle(officer_r12, $event);
      return \u0275\u0275resetView(ctx_r1.clearError("officer"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 67);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const officer_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.isOfficerSelected(officer_r12));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", officer_r12.full_name, " - ", officer_r12.phone_number, " ");
  }
}
function StaffComponent_form_9_div_66_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275listener("click", function StaffComponent_form_9_div_66_div_11_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275template(1, StaffComponent_form_9_div_66_div_11_div_1_Template, 2, 0, "div", 62)(2, StaffComponent_form_9_div_66_div_11_div_2_Template, 4, 3, "div", 63);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.officersData.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.officersData);
  }
}
function StaffComponent_form_9_div_66_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.f["higher_level_officer"].errors == null ? null : ctx_r1.f["higher_level_officer"].errors["message"], " ");
  }
}
function StaffComponent_form_9_div_66_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "label", 23);
    \u0275\u0275text(2, " Higher Level Officer ");
    \u0275\u0275elementStart(3, "span", 18);
    \u0275\u0275text(4, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 28)(6, "div", 29);
    \u0275\u0275listener("click", function StaffComponent_form_9_div_66_Template_div_click_6_listener($event) {
      let tmp_4_0;
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      !((tmp_4_0 = ctx_r1.staffForm.get("higher_level_officer")) == null ? null : tmp_4_0.disabled) && ctx_r1.toggleDropdown($event, "officer");
      return \u0275\u0275resetView(ctx_r1.clearError("officer"));
    });
    \u0275\u0275elementStart(7, "p", 30);
    \u0275\u0275template(8, StaffComponent_form_9_div_66_ng_container_8_Template, 2, 0, "ng-container", 31)(9, StaffComponent_form_9_div_66_ng_container_9_Template, 3, 2, "ng-container", 31);
    \u0275\u0275element(10, "i", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, StaffComponent_form_9_div_66_div_11_Template, 3, 2, "div", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, StaffComponent_form_9_div_66_div_12_Template, 2, 1, "div", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(7, _c0, (tmp_3_0 = ctx_r1.staffForm.get("higher_level_officer")) == null ? null : tmp_3_0.disabled))("ngStyle", \u0275\u0275pureFunction2(9, _c1, ctx_r1.isViewMode ? "not-allowed" : "pointer", ctx_r1.isViewMode ? 0.6 : 1));
    \u0275\u0275attribute("data-invalid", (ctx_r1.f["higher_level_officer"].errors == null ? null : ctx_r1.f["higher_level_officer"].errors["noStaff"]) ? "true" : null);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.selectedOfficers.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedOfficers.length > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.officerDropdownOpen);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.officerDropdownOpen && (ctx_r1.f["higher_level_officer"].errors == null ? null : ctx_r1.f["higher_level_officer"].errors["noStaff"]));
  }
}
function StaffComponent_form_9_ng_container_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "Select Room No");
    \u0275\u0275elementContainerEnd();
  }
}
function StaffComponent_form_9_ng_container_76_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "...");
    \u0275\u0275elementContainerEnd();
  }
}
function StaffComponent_form_9_ng_container_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275template(2, StaffComponent_form_9_ng_container_76_ng_container_2_Template, 2, 0, "ng-container", 31);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getSelectedRoomLabels(), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedRooms.length > 2);
  }
}
function StaffComponent_form_9_div_78_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275text(1, " No rooms found ");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_78_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 65)(1, "input", 71);
    \u0275\u0275listener("change", function StaffComponent_form_9_div_78_div_2_Template_input_change_1_listener($event) {
      const room_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      ctx_r1.onRoomSelect(room_r15, $event);
      return \u0275\u0275resetView(ctx_r1.clearError("room"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 67);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const room_r15 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.isRoomSelected(room_r15));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(room_r15.label);
  }
}
function StaffComponent_form_9_div_78_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275listener("click", function StaffComponent_form_9_div_78_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275template(1, StaffComponent_form_9_div_78_div_1_Template, 2, 0, "div", 62)(2, StaffComponent_form_9_div_78_div_2_Template, 4, 2, "div", 63);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.roomRanges.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.roomRanges);
  }
}
function StaffComponent_form_9_div_79_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Please select at least one room");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_79_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275template(1, StaffComponent_form_9_div_79_div_1_Template, 2, 0, "div", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["room_no"].errors["required"]);
  }
}
function StaffComponent_form_9_ng_container_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "Select Shift Time");
    \u0275\u0275elementContainerEnd();
  }
}
function StaffComponent_form_9_ng_container_90_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "...");
    \u0275\u0275elementContainerEnd();
  }
}
function StaffComponent_form_9_ng_container_90_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275template(2, StaffComponent_form_9_ng_container_90_ng_container_2_Template, 2, 0, "ng-container", 31);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getSelectedShiftLabels(), " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedShiftTimes.length > 2);
  }
}
function StaffComponent_form_9_div_92_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275text(1, " No shifts found ");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_92_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 65)(1, "input", 71);
    \u0275\u0275listener("change", function StaffComponent_form_9_div_92_div_2_Template_input_change_1_listener($event) {
      const slot_r18 = \u0275\u0275restoreView(_r17).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      ctx_r1.onShiftSelect(slot_r18, $event);
      return \u0275\u0275resetView(ctx_r1.clearError("shift"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 67);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const slot_r18 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.isShiftSelected(slot_r18));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate5(" ", slot_r18.label, " (", slot_r18.startTime, " ", slot_r18.startMeridian, " - ", slot_r18.endTime, " ", slot_r18.endMeridian, ") ");
  }
}
function StaffComponent_form_9_div_92_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275listener("click", function StaffComponent_form_9_div_92_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r16);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275template(1, StaffComponent_form_9_div_92_div_1_Template, 2, 0, "div", 62)(2, StaffComponent_form_9_div_92_div_2_Template, 4, 6, "div", 63);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedSlots.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.selectedSlots);
  }
}
function StaffComponent_form_9_div_93_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Please select at least one shift");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_93_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275template(1, StaffComponent_form_9_div_93_div_1_Template, 2, 0, "div", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["shift_time"].errors["required"]);
  }
}
function StaffComponent_form_9_span_97_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_small_98_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 72);
    \u0275\u0275text(1, "(Minimum 6 characters long)");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_span_101_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 73);
    \u0275\u0275listener("click", function StaffComponent_form_9_span_101_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(!ctx_r1.isPasswordToggleDisabled() && ctx_r1.togglePasswordVisibility());
    });
    \u0275\u0275element(1, "i", 74);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction2(2, _c3, ctx_r1.isPasswordToggleDisabled() ? "not-allowed" : "pointer", ctx_r1.isPasswordToggleDisabled() ? 0.5 : 1));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.isPasswordToggleDisabled() ? "bi bi-eye-slash" : ctx_r1.showPassword ? "bi bi-eye" : "bi bi-eye-slash");
  }
}
function StaffComponent_form_9_div_102_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "please enter password");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_102_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "password is too short");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_102_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275template(1, StaffComponent_form_9_div_102_div_1_Template, 2, 0, "div", 31)(2, StaffComponent_form_9_div_102_div_2_Template, 2, 0, "div", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["password"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["password"].errors["minlength"]);
  }
}
function StaffComponent_form_9_small_103_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 75);
    \u0275\u0275text(1, " Type a new password to change it, or leave it empty to keep your current password. ");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_option_112_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const role_r20 = ctx.$implicit;
    \u0275\u0275property("ngValue", role_r20.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(role_r20.name);
  }
}
function StaffComponent_form_9_div_113_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "please select a role");
    \u0275\u0275elementEnd();
  }
}
function StaffComponent_form_9_div_113_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275template(1, StaffComponent_form_9_div_113_div_1_Template, 2, 0, "div", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["role_id"].errors["required"]);
  }
}
function StaffComponent_form_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 14)(1, "div", 15)(2, "div", 16)(3, "label", 17);
    \u0275\u0275text(4, "Email");
    \u0275\u0275elementStart(5, "span", 18);
    \u0275\u0275text(6, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "input", 19);
    \u0275\u0275listener("input", function StaffComponent_form_9_Template_input_input_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearError("email"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, StaffComponent_form_9_div_8_Template, 3, 2, "div", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 16)(10, "label", 21);
    \u0275\u0275text(11, "Full Name");
    \u0275\u0275elementStart(12, "span", 18);
    \u0275\u0275text(13, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "input", 22);
    \u0275\u0275listener("input", function StaffComponent_form_9_Template_input_input_14_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearError("full_name"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, StaffComponent_form_9_div_15_Template, 4, 3, "div", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 16)(17, "label", 23);
    \u0275\u0275text(18, "Phone Number");
    \u0275\u0275elementStart(19, "span", 18);
    \u0275\u0275text(20, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "input", 24);
    \u0275\u0275listener("keypress", function StaffComponent_form_9_Template_input_keypress_21_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.allowOnlyNumbers($event));
    })("input", function StaffComponent_form_9_Template_input_input_21_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearError("phone_number"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, StaffComponent_form_9_div_22_Template, 3, 2, "div", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 25);
    \u0275\u0275template(24, StaffComponent_form_9_div_24_Template, 4, 1, "div", 26)(25, StaffComponent_form_9_div_25_Template, 4, 1, "div", 26);
    \u0275\u0275elementStart(26, "div", 27)(27, "label", 23);
    \u0275\u0275text(28, " Higher Level Hierarchy ");
    \u0275\u0275elementStart(29, "span", 18);
    \u0275\u0275text(30, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 28)(32, "div", 29);
    \u0275\u0275listener("click", function StaffComponent_form_9_Template_div_click_32_listener($event) {
      let tmp_3_0;
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      !ctx_r1.isViewMode && !((tmp_3_0 = ctx_r1.staffForm.get("higher_level_hierarchy")) == null ? null : tmp_3_0.disabled) && ctx_r1.toggleDropdown($event, "hierarchy");
      return \u0275\u0275resetView(ctx_r1.clearError("higher_level_hierarchy"));
    });
    \u0275\u0275elementStart(33, "p", 30);
    \u0275\u0275template(34, StaffComponent_form_9_ng_container_34_Template, 2, 0, "ng-container", 31)(35, StaffComponent_form_9_ng_container_35_Template, 3, 2, "ng-container", 31);
    \u0275\u0275element(36, "i", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(37, StaffComponent_form_9_div_37_Template, 3, 2, "div", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275template(38, StaffComponent_form_9_div_38_Template, 2, 1, "div", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 27)(40, "label", 23);
    \u0275\u0275text(41, " Staff Hierarchy ");
    \u0275\u0275elementStart(42, "span", 18);
    \u0275\u0275text(43, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 28)(45, "div", 29);
    \u0275\u0275listener("click", function StaffComponent_form_9_Template_div_click_45_listener($event) {
      let tmp_3_0;
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      !((tmp_3_0 = ctx_r1.staffForm.get("hierarchy")) == null ? null : tmp_3_0.disabled) && ctx_r1.toggleDropdown($event, "staffHierarchy");
      return \u0275\u0275resetView(ctx_r1.clearError("staffHierarchy"));
    });
    \u0275\u0275elementStart(46, "p", 30);
    \u0275\u0275template(47, StaffComponent_form_9_ng_container_47_Template, 2, 0, "ng-container", 31)(48, StaffComponent_form_9_ng_container_48_Template, 3, 2, "ng-container", 31);
    \u0275\u0275element(49, "i", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(50, StaffComponent_form_9_div_50_Template, 3, 2, "div", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275template(51, StaffComponent_form_9_div_51_Template, 2, 1, "div", 34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(52, "div", 15)(53, "div", 27)(54, "label", 23);
    \u0275\u0275text(55, "Desk");
    \u0275\u0275elementStart(56, "span", 18);
    \u0275\u0275text(57, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "select", 36);
    \u0275\u0275listener("change", function StaffComponent_form_9_Template_select_change_58_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.onDeskChange();
      return \u0275\u0275resetView(ctx_r1.clearError("at_desk"));
    })("click", function StaffComponent_form_9_Template_select_click_58_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeAllDropdowns());
    });
    \u0275\u0275elementStart(59, "option", 37);
    \u0275\u0275text(60, "Please select");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "option", 38);
    \u0275\u0275text(62, "true");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "option", 38);
    \u0275\u0275text(64, "false");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(65, StaffComponent_form_9_div_65_Template, 2, 1, "div", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275template(66, StaffComponent_form_9_div_66_Template, 13, 12, "div", 39);
    \u0275\u0275elementStart(67, "div", 27)(68, "label", 23);
    \u0275\u0275text(69, "Room No");
    \u0275\u0275elementStart(70, "span", 18);
    \u0275\u0275text(71, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(72, "div", 28)(73, "div", 29);
    \u0275\u0275listener("click", function StaffComponent_form_9_Template_div_click_73_listener($event) {
      let tmp_3_0;
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      !((tmp_3_0 = ctx_r1.staffForm.get("room_no")) == null ? null : tmp_3_0.disabled) && ctx_r1.toggleDropdown($event, "room");
      return \u0275\u0275resetView(ctx_r1.clearError("room"));
    });
    \u0275\u0275elementStart(74, "p", 30);
    \u0275\u0275template(75, StaffComponent_form_9_ng_container_75_Template, 2, 0, "ng-container", 31)(76, StaffComponent_form_9_ng_container_76_Template, 3, 2, "ng-container", 31);
    \u0275\u0275element(77, "i", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(78, StaffComponent_form_9_div_78_Template, 3, 2, "div", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275template(79, StaffComponent_form_9_div_79_Template, 2, 1, "div", 34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(80, "div", 40)(81, "div", 27)(82, "label", 23);
    \u0275\u0275text(83, "Shift Time");
    \u0275\u0275elementStart(84, "span", 18);
    \u0275\u0275text(85, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(86, "div", 28)(87, "div", 29);
    \u0275\u0275listener("click", function StaffComponent_form_9_Template_div_click_87_listener($event) {
      let tmp_3_0;
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      !ctx_r1.isViewMode && !((tmp_3_0 = ctx_r1.staffForm.get("shift_time")) == null ? null : tmp_3_0.disabled) && ctx_r1.toggleDropdown($event, "shift");
      return \u0275\u0275resetView(ctx_r1.clearError("shift"));
    });
    \u0275\u0275elementStart(88, "p", 30);
    \u0275\u0275template(89, StaffComponent_form_9_ng_container_89_Template, 2, 0, "ng-container", 31)(90, StaffComponent_form_9_ng_container_90_Template, 3, 2, "ng-container", 31);
    \u0275\u0275element(91, "i", 32);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(92, StaffComponent_form_9_div_92_Template, 3, 2, "div", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275template(93, StaffComponent_form_9_div_93_Template, 2, 1, "div", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "div", 16)(95, "label", 23);
    \u0275\u0275text(96, "Password");
    \u0275\u0275template(97, StaffComponent_form_9_span_97_Template, 2, 0, "span", 41)(98, StaffComponent_form_9_small_98_Template, 2, 0, "small", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(99, "div", 43);
    \u0275\u0275element(100, "input", 44);
    \u0275\u0275template(101, StaffComponent_form_9_span_101_Template, 2, 5, "span", 45)(102, StaffComponent_form_9_div_102_Template, 3, 2, "div", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275template(103, StaffComponent_form_9_small_103_Template, 2, 0, "small", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "div", 27)(105, "label", 23);
    \u0275\u0275text(106, "Role");
    \u0275\u0275elementStart(107, "span", 18);
    \u0275\u0275text(108, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(109, "select", 47);
    \u0275\u0275listener("change", function StaffComponent_form_9_Template_select_change_109_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearError("role_id"));
    })("click", function StaffComponent_form_9_Template_select_click_109_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeAllDropdowns());
    });
    \u0275\u0275elementStart(110, "option", 48);
    \u0275\u0275text(111, "Please select");
    \u0275\u0275elementEnd();
    \u0275\u0275template(112, StaffComponent_form_9_option_112_Template, 2, 2, "option", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275template(113, StaffComponent_form_9_div_113_Template, 2, 1, "div", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(114, "h5", 50);
    \u0275\u0275text(115, "Created Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(116, "div", 40)(117, "div", 51)(118, "label", 52);
    \u0275\u0275text(119, "Created By");
    \u0275\u0275elementEnd();
    \u0275\u0275element(120, "input", 53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(121, "div", 54)(122, "div")(123, "div", 55)(124, "span", 56);
    \u0275\u0275text(125, "Activate Staff");
    \u0275\u0275elementEnd();
    \u0275\u0275element(126, "input", 57, 0);
    \u0275\u0275elementStart(128, "i", 58);
    \u0275\u0275listener("click", function StaffComponent_form_9_Template_i_click_128_listener() {
      \u0275\u0275restoreView(_r1);
      const isActivatedCheckbox_r21 = \u0275\u0275reference(127);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(!ctx_r1.isViewMode && isActivatedCheckbox_r21.click());
    });
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_11_0;
    let tmp_18_0;
    let tmp_31_0;
    let tmp_38_0;
    let tmp_47_0;
    let tmp_50_0;
    const isActivatedCheckbox_r21 = \u0275\u0275reference(127);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.staffForm);
    \u0275\u0275advance(7);
    \u0275\u0275classProp("is-invalid", ctx_r1.validateForm && ctx_r1.f["email"].errors);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["email"].errors);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", ctx_r1.validateForm && ctx_r1.f["full_name"].errors);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["full_name"].errors);
    \u0275\u0275advance(6);
    \u0275\u0275classProp("is-invalid", ctx_r1.validateForm && ctx_r1.f["phone_number"].errors);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["phone_number"].errors);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r1.staff_member_id);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.staff_member_id);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(68, _c0, (tmp_11_0 = ctx_r1.staffForm.get("higher_level_hierarchy")) == null ? null : tmp_11_0.disabled))("ngStyle", \u0275\u0275pureFunction2(70, _c1, ctx_r1.isViewMode ? "not-allowed" : "pointer", ctx_r1.isViewMode ? 0.6 : 1));
    \u0275\u0275attribute("data-invalid", ctx_r1.validateForm && ctx_r1.f["higher_level_hierarchy"].errors && ctx_r1.selectedHierarchies.length == 0 ? "true" : null);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.selectedHierarchies.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedHierarchies.length > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.hierarchyDropdownOpen);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.validateForm && ctx_r1.f["higher_level_hierarchy"].errors && ctx_r1.selectedHierarchies.length == 0 && !ctx_r1.hierarchyDropdownOpen);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(73, _c0, (tmp_18_0 = ctx_r1.staffForm.get("hierarchy")) == null ? null : tmp_18_0.disabled))("ngStyle", \u0275\u0275pureFunction2(75, _c1, ctx_r1.isViewMode ? "not-allowed" : "pointer", ctx_r1.isViewMode ? 0.6 : 1));
    \u0275\u0275attribute("data-invalid", ctx_r1.validateForm && ctx_r1.f["hierarchy"].errors && ctx_r1.selectedStaffHierarchies.length == 0 ? "true" : null);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.selectedStaffHierarchies.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedStaffHierarchies.length > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.staffHierarchyDropdownOpen);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.validateForm && ctx_r1.f["hierarchy"].errors && ctx_r1.selectedStaffHierarchies.length == 0 && !ctx_r1.staffHierarchyDropdownOpen);
    \u0275\u0275advance(7);
    \u0275\u0275styleProp("cursor", ctx_r1.isViewMode ? "not-allowed" : "pointer");
    \u0275\u0275classProp("is-invalid", ctx_r1.validateForm && ctx_r1.f["at_desk"].errors);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngValue", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngValue", false);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.f["at_desk"].errors);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showHigherLevelOfficer && ctx_r1.showLowestHigherLevelOfficer);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(78, _c0, (tmp_31_0 = ctx_r1.staffForm.get("room_no")) == null ? null : tmp_31_0.disabled))("ngStyle", \u0275\u0275pureFunction2(80, _c1, ctx_r1.isViewMode ? "not-allowed" : "pointer", ctx_r1.isViewMode ? 0.6 : 1));
    \u0275\u0275attribute("data-invalid", ctx_r1.validateForm && ctx_r1.f["room_no"].errors && ctx_r1.selectedRooms.length == 0 ? "true" : null);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.selectedRooms.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedRooms.length > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.roomDropdownOpen);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.validateForm && ctx_r1.f["room_no"].errors && ctx_r1.selectedRooms.length == 0 && !ctx_r1.roomDropdownOpen);
    \u0275\u0275advance(8);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(83, _c0, (tmp_38_0 = ctx_r1.staffForm.get("shift_time")) == null ? null : tmp_38_0.disabled))("ngStyle", \u0275\u0275pureFunction2(85, _c1, ctx_r1.isViewMode ? "not-allowed" : "pointer", ctx_r1.isViewMode ? 0.6 : 1));
    \u0275\u0275attribute("data-invalid", ctx_r1.validateForm && ctx_r1.f["shift_time"].errors && ctx_r1.selectedShiftTimes.length == 0 ? "true" : null);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.selectedShiftTimes.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedShiftTimes.length > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.shiftDropdownOpen);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.validateForm && ctx_r1.f["shift_time"].errors && ctx_r1.selectedShiftTimes.length == 0 && !ctx_r1.shiftDropdownOpen);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", !ctx_r1.enableEdit && !ctx_r1.isViewMode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isViewMode);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("border-right", !ctx_r1.isViewMode && ((tmp_47_0 = ctx_r1.staffForm.get("password")) == null ? null : tmp_47_0.value) ? "none" : null);
    \u0275\u0275classProp("is-invalid", ctx_r1.validateForm && ctx_r1.f["password"].errors);
    \u0275\u0275property("type", ctx_r1.showPassword ? "text" : "password");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isViewMode && ((tmp_50_0 = ctx_r1.staffForm.get("password")) == null ? null : tmp_50_0.value));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["password"].errors);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isViewMode && ctx_r1.enableEdit);
    \u0275\u0275advance(6);
    \u0275\u0275styleProp("cursor", ctx_r1.isViewMode ? "not-allowed" : "pointer");
    \u0275\u0275classProp("is-invalid", ctx_r1.validateForm && ctx_r1.f["role_id"].errors);
    \u0275\u0275advance();
    \u0275\u0275property("ngValue", null);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.roleList);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["role_id"].errors);
    \u0275\u0275advance(7);
    \u0275\u0275propertyInterpolate("value", ctx_r1.createdByName);
    \u0275\u0275advance(8);
    \u0275\u0275property("ngClass", isActivatedCheckbox_r21.checked ? "bi bi-toggle-on" : "bi bi-toggle-off")("ngStyle", \u0275\u0275pureFunction3(88, _c2, ctx_r1.isViewMode ? "not-allowed" : "pointer", isActivatedCheckbox_r21.checked ? "#1AA080" : "rgb(212, 14, 14)", ctx_r1.isViewMode ? 0.6 : 1));
  }
}
function StaffComponent_div_10_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 78)(1, "button", 81);
    \u0275\u0275listener("click", function StaffComponent_div_10_div_5_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveForm());
    });
    \u0275\u0275text(2, "Save");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isViewMode)("ngStyle", \u0275\u0275pureFunction2(2, _c1, ctx_r1.isViewMode ? "not-allowed" : "pointer", ctx_r1.isViewMode ? 0.8 : 1));
  }
}
function StaffComponent_div_10_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 78)(1, "button", 82);
    \u0275\u0275listener("click", function StaffComponent_div_10_div_6_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveFormChanges());
    });
    \u0275\u0275text(2, " Save Changes");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isViewMode)("ngStyle", \u0275\u0275pureFunction2(2, _c1, ctx_r1.isViewMode ? "not-allowed" : "pointer", ctx_r1.isViewMode ? 0.8 : 1));
  }
}
function StaffComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 76)(1, "div", 77)(2, "div", 78)(3, "button", 79);
    \u0275\u0275listener("click", function StaffComponent_div_10_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openExitModal());
    });
    \u0275\u0275text(4, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, StaffComponent_div_10_div_5_Template, 3, 5, "div", 80)(6, StaffComponent_div_10_div_6_Template, 3, 5, "div", 80);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", !ctx_r1.enableEdit);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.enableEdit);
  }
}
function StaffComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 83)(1, "div", 84)(2, "h2", 85);
    \u0275\u0275text(3, "Are you sure you want to exit?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 86)(5, "button", 87);
    \u0275\u0275listener("click", function StaffComponent_div_11_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeExitModal());
    });
    \u0275\u0275text(6, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 88);
    \u0275\u0275listener("click", function StaffComponent_div_11_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r25);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.navigateToStaff());
    });
    \u0275\u0275text(8, " Exit ");
    \u0275\u0275elementEnd()()()();
  }
}
var StaffComponent = class _StaffComponent {
  formBuilder;
  routerUrl;
  localStorageService;
  alertService;
  loaderService;
  staffService;
  router;
  hierarchyService;
  staffListingService;
  hierarchyLowestService;
  hotelenrollmentservice;
  eRef;
  cdRef;
  staffForm;
  showalertmsg = false;
  validateForm = false;
  hotelId;
  alertOptions = {
    autoClose: true,
    keepAfterRouteChange: true
  };
  name;
  // For modal
  isExitModalOpen = false;
  // Department data's 
  departmentList = [
    "Sales",
    "Marketing",
    "IT",
    "Finance",
    "HR",
    "Operations",
    "Customer Service",
    "Research and Development",
    "Procurement",
    "Logistics"
  ];
  // Supervisor data's
  supervisorList;
  // For room no
  roomDropdownOpen = false;
  // roomRanges: string[] = ['101-150', '151-200', '201-250', '251-300'];
  roomRanges = [];
  selectedRooms = [];
  //  For shift time
  selectedSlots = [];
  selectedShiftTimes = [];
  shiftDropdownOpen = false;
  // Hierarchy
  customerHierarchy;
  customerHierarchydata;
  hierarchyParentIds;
  supervisorChildList;
  staffId;
  editScreen = false;
  enableEdit = false;
  // Created
  createdById;
  createdByName;
  officer;
  officersData = [];
  staff = [];
  matchedStaff = false;
  staff_member_id;
  isFirstStaff = false;
  dh;
  password;
  // For showing higher level officer
  showHigherLevelOfficer = true;
  // While viewing
  defaultHierarchy;
  showLowestHigherLevelOfficer = true;
  // While creating / editing (selects lower)
  showInitalHigherLevelOfficer;
  // While creating (selects higher)
  filteredRoomRanges = [];
  // rooms allowed for current officer
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  memberId;
  memberIdDisplay;
  roleList = [];
  existingStaff = null;
  staffRoleId = null;
  hierarchyDropdownOpen = false;
  selectedHierarchies = [];
  officerDropdownOpen = false;
  selectedOfficers = [];
  selectedStaffHierarchies = [];
  staffHierarchyDropdownOpen = false;
  hierarchyOptions;
  // View-only mode (when opened from eye icon)
  isViewMode = false;
  showPassword = false;
  isPageLoading = false;
  //newly added for loader
  constructor(formBuilder, routerUrl, localStorageService, alertService, loaderService, staffService, router, hierarchyService, staffListingService, hierarchyLowestService, hotelenrollmentservice, eRef, cdRef) {
    this.formBuilder = formBuilder;
    this.routerUrl = routerUrl;
    this.localStorageService = localStorageService;
    this.alertService = alertService;
    this.loaderService = loaderService;
    this.staffService = staffService;
    this.router = router;
    this.hierarchyService = hierarchyService;
    this.staffListingService = staffListingService;
    this.hierarchyLowestService = hierarchyLowestService;
    this.hotelenrollmentservice = hotelenrollmentservice;
    this.eRef = eRef;
    this.cdRef = cdRef;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.isFirstStaff = this.localStorageService.get("isFirstStaff") === "true";
      if (this.isFirstStaff) {
        this.dh = yield this.staffService.getDefaultHierarchyForFirstStaff();
      }
      this.staffForm = new FormGroup({
        email: this.formBuilder.control("", [Validators.required, Validators.pattern(/^[a-zA-Z0-9%+_-]+(?:\.[a-zA-Z0-9%+_-]+)*@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/)]),
        full_name: this.formBuilder.control("", [Validators.required, Validators.maxLength(30), Validators.minLength(3)]),
        phone_number: this.formBuilder.control("", [Validators.required, Validators.maxLength(10), Validators.pattern(/^[0-9]{10}$/)]),
        // employee_id: this.formBuilder.control('', [Validators.required]),
        // higher_level_hierarchy: this.formBuilder.control('', [Validators.required]),
        // higher_level_officer: this.formBuilder.control(null),
        // hierarchy: this.formBuilder.control('', [Validators.required]),
        higher_level_hierarchy: this.formBuilder.control([], [Validators.required]),
        higher_level_officer: this.formBuilder.control([], []),
        // optional initially
        hierarchy: this.formBuilder.control([], [Validators.required]),
        shift_time: this.formBuilder.control("", [Validators.required]),
        room_no: this.formBuilder.control("", [Validators.required]),
        is_staff_active: this.formBuilder.control(true),
        at_desk: this.formBuilder.control("", [Validators.required]),
        role_id: this.formBuilder.control(null, [Validators.required]),
        password: this.formBuilder.control("")
        //  Newly commented because no need of fo desk 
        // front_office_desk: this.formBuilder.control(false)
        // End of newly commented code
      });
      const isEditModeOrViewMode = this.router.snapshot.params["id"] !== void 0;
      if (!isEditModeOrViewMode) {
        this.staffForm.get("password")?.setValidators([Validators.required, Validators.minLength(6), Validators.maxLength(30)]);
      } else {
        this.staffForm.get("password")?.setValidators([Validators.minLength(6), Validators.maxLength(30)]);
      }
      this.staffForm.get("password")?.updateValueAndValidity();
      this.updateHigherLevelOfficerValidator();
      this.hotelId = Number(this.localStorageService.get("UserId"));
      this.createdByName = this.localStorageService.get("Name");
      this.getCustomerHierarchy();
      const navState = window.history.state;
      this.isViewMode = navState?.mode === "view";
      const isEditOrView = this.router.snapshot.params["id"] !== void 0;
      if (isEditOrView) {
        this.isPageLoading = true;
      }
      try {
        yield this.getCustomerById();
        this.getRoles();
        if (this.router.snapshot.params["id"] !== void 0) {
          this.staffId = this.router.snapshot.params["id"];
          this.setInitialValues(this.staffId);
          this.enableEdit = true;
        } else {
          this.editScreen = false;
          this.createdById = Number(this.localStorageService.get("UserId"));
          this.isPageLoading = false;
        }
      } catch (error) {
        console.error("Error fetching customer:", error);
        this.isPageLoading = false;
      }
      if (this.isViewMode) {
        this.staffForm.disable({ emitEvent: false });
      }
    });
  }
  // For throwing error
  get f() {
    return this.staffForm.controls;
  }
  updateHigherLevelOfficerValidator() {
    const officerControl = this.staffForm.get("higher_level_officer");
    if (this.showHigherLevelOfficer && this.showLowestHigherLevelOfficer) {
      officerControl?.setValidators([Validators.required]);
    } else {
      officerControl?.clearValidators();
    }
    officerControl?.updateValueAndValidity();
  }
  getCustomerById() {
    const memberId = this.localStorageService.get("MemberId");
    return new Promise((resolve, reject) => {
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // "id": this.hotelId
            // Newly added for getting member id for customer type
            "customer_member_id": this.localStorageService.get("MemberId")
          }
        }
      };
      this.hotelenrollmentservice.getLoginCustomerById(requestBody).subscribe((resp) => {
        if (resp) {
          const customerdata = resp.result.data[0];
          this.memberId = customerdata.customer_member_id;
          const roomRangeJson = customerdata?.settings?.room_range !== void 0 ? JSON.stringify(customerdata.settings.room_range) : null;
          const shiftTimingsJson = customerdata?.settings?.shift_timings !== void 0 ? JSON.stringify(customerdata.settings.shift_timings) : null;
          if (roomRangeJson !== null)
            this.localStorageService.set("roomRange", roomRangeJson);
          if (shiftTimingsJson !== null)
            this.localStorageService.set("selectedSlots", shiftTimingsJson);
          const slots = this.localStorageService.get("selectedSlots");
          this.selectedSlots = slots && slots !== "undefined" ? JSON.parse(slots) : [];
          const room_ranges = this.localStorageService.get("roomRange");
          this.roomRanges = room_ranges && room_ranges !== "undefined" ? JSON.parse(room_ranges) : [];
          const memberIdForDisplay = this.memberId ? this.memberId.substring(1) + "XXX" : "";
          this.memberIdDisplay = memberIdForDisplay;
          resolve();
        }
      }, (err) => {
        if (err.error.statusCode === 403) {
          this.alertService.error("Session Time Out! Please login Again", this.options);
          this.routerUrl.navigate([`/login`], { skipLocationChange: false });
        } else if (err.error.message) {
          this.alertService.error(err.error.message, this.options);
        } else {
          this.alertService.error("Something bad happened. Please try again!", this.options);
        }
        reject(err);
      });
    });
  }
  allowOnlyNumbers(event) {
    const charCode = event.charCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
      return;
    }
    const input = event.target;
    if (input.value.length >= 10) {
      event.preventDefault();
    }
  }
  // For saving the new staff form
  // saveForm() {
  //   this.alertService.clear();
  //   // if (this.officersData.length == 0) {
  //   //   this.alertService.error('No officer available for this hierarchy. Cannot create staff.', this.alertOptions);
  //   //   return;
  //   // }
  //   this.showalertmsg = true;
  //   if (this.staffForm.valid) {
  //     this.validateForm = false;
  //     this.loaderService.emitLoading();
  //     const formValues = this.staffForm.getRawValue();
  //     const selectedOfficer = formValues.higher_level_officer;
  //     let officerDetails = null;
  //     if (selectedOfficer) {
  //       officerDetails = {
  //         id: selectedOfficer.id,
  //         name: selectedOfficer.full_name,
  //         phone_number: selectedOfficer.phone_number
  //       };
  //     }
  //     // console.log('Selected Officer Details:', this.officersData.length);
  //     // Newly added for is_available
  //     // Determine is_available based on hierarchy structure
  //     let isAvailable = false;
  //     const selectedHierarchy = formValues.hierarchy; // from form selection
  //     if (selectedHierarchy && this.customerHierarchy?.hierarchy?.length > 0) {
  //       const lowerHierarchy = this.customerHierarchy.hierarchy.find(
  //         (item: any) => item.parentId === selectedHierarchy.id
  //       );
  //       isAvailable = !!lowerHierarchy; // true if any lower hierarchy exists
  //     }
  //     // Check phone number against existing staff
  //     const requestBody = {
  //       domain_name: DOMAIN_NAME,
  //       user_id: USER_ID,
  //       extras: { find: { member_id: this.memberId } }
  //     };
  //     this.staffListingService.getAllStaves(requestBody).subscribe({
  //       next: (staffList: any) => {
  //         // console.log('Existing Staff List:', staffList);
  //         const phoneExists = staffList.result.data.find((staff: any) => staff.phone_number === formValues.phone_number);
  //         if (phoneExists) {
  //           this.loaderService.emitComplete();
  //           this.alertService.error('Phone number is already linked with another staff.', this.alertOptions);
  //           return;
  //         }
  //         // Proceed with payload if phone is unique
  //         const payloadData = {
  //           email: formValues.email,
  //           full_name: formValues.full_name,
  //           phone_number: formValues.phone_number,
  //           employee_id: formValues.employee_id,
  //           higher_level_hierarchy: formValues.higher_level_hierarchy,
  //           hierarchy: formValues.hierarchy,
  //           at_desk: formValues.at_desk,
  //           // Newly changed for shift time
  //           // shift_time: this.selectedShiftTimes,
  //           shift_time: this.selectedShiftTimes.map(st => ({ label: st.label })),
  //           // room_no: this.selectedRooms,
  //           room_no: this.selectedRooms.map(st => ({ label: st.label })),
  //           created_by_id: this.createdById,
  //           created_by_name: this.createdByName,
  //           is_staff_active: formValues.is_staff_active,
  //           member_id: this.memberId,
  //           higher_level_officer: officerDetails,
  //           password: formValues.password,
  //           is_available: isAvailable
  //         };
  //         const requestData: any = {
  //           domain_name: DOMAIN_NAME,
  //           user_id: USER_ID,
  //           payload: { staff_creation: payloadData }
  //         };
  //         // console.log('Payload Data:', requestData);
  //         this.staffService.addStaff(requestData).subscribe({
  //           next: (resp) => {
  //             this.loaderService.emitComplete();
  //             if (resp && resp.success === 1 && resp.status_code === 200) {
  //               this.staffService.clearAdminFormEvent();
  //               this.alertService.success(resp.message, this.alertOptions);
  //               setTimeout(() =>
  //                 this.routerUrl.navigate(['/staff-list'], {
  //                   state: { result: resp.message },
  //                   relativeTo: this.router,
  //                   skipLocationChange: false
  //                 }), 1000);
  //             } else if (resp.message) {
  //               this.alertService.error(resp.message, this.alertOptions);
  //             } else {
  //               this.alertService.error('Something bad happened. Please try again!', this.alertOptions);
  //             }
  //           },
  //           error: (err) => {
  //             this.loaderService.emitComplete();
  //             if (err.error.statusCode === 403) {
  //               this.alertService.error('Session Time Out! Please login Again', this.alertOptions);
  //               this.routerUrl.navigate([`/login`], { skipLocationChange: false });
  //             } else if (err.error.message) {
  //               this.alertService.error(err.error.message, this.alertOptions);
  //             } else {
  //               this.alertService.error('Something bad happened. Please try again!', this.alertOptions);
  //             }
  //           }
  //         });
  //       },
  //       error: (err: any) => {
  //         this.loaderService.emitComplete();
  //         this.alertService.error('Failed to fetch existing staff. Please try again!', this.alertOptions);
  //       }
  //     });
  //   } else {
  //     this.validateForm = true;
  //   }
  // }
  // For saving the existing staff form
  // saveFormChanges() {
  //   this.editScreen = this.enableEdit;
  //   // if (this.officersData.length == 0) {
  //   //   this.alertService.error('No officer available for this hierarchy. Cannot create staff.', this.alertOptions);
  //   //   return;
  //   // }
  //   this.showalertmsg = true;
  //   // this.staffForm.get('room_no')?.setValue(this.selectedRooms.length ? this.selectedRooms : null);
  //   // this.staffForm.get('shift_time')?.setValue(this.selectedShiftTimes.length ? this.selectedShiftTimes : null);
  //   // this.staffForm.updateValueAndValidity();
  //   // Sync custom dropdowns with form controls
  //   this.staffForm.get('shift_time')?.setValue(
  //     this.selectedShiftTimes.length ? this.selectedShiftTimes.map(st => ({ label: st.label })) : null
  //   );
  //   this.staffForm.get('room_no')?.setValue(
  //     this.selectedRooms.length ? this.selectedRooms.map(r => ({ label: r.label })) : null
  //   );
  //   this.staffForm.updateValueAndValidity();
  //   // Update dynamic validator for higher_level_officer
  //   this.updateHigherLevelOfficerValidator();
  //   const selectedOfficer = this.staffForm.get('higher_level_officer')?.value;
  //   let officerDetails = null;
  //   if (selectedOfficer) {
  //     officerDetails = {
  //       id: selectedOfficer.id,
  //       name: selectedOfficer.full_name,
  //       phone_number: selectedOfficer.phone_number
  //     };
  //   }
  //   console.log(this.staffForm.valid, 'Valid/Not')
  //   if (!this.staffForm.valid) {
  //     this.validateForm = true;
  //     return;
  //   }
  //   console.log('Staff Form Values:', this.staffForm.value);
  //   this.loaderService.emitLoading();
  //   this.validateForm = false;
  //   const formValues = this.staffForm.getRawValue();
  //   // Build request to fetch staff list
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: { find: { member_id: this.memberId } }
  //   };
  //   this.staffListingService.getAllStaves(requestBody).subscribe({
  //     next: (staffList: any) => {
  //       const phoneExists = staffList.result.data.find(
  //         (staff: any) =>
  //           staff.phone_number === formValues.phone_number &&
  //           staff.id !== Number(this.staffId) // exclude current staff from duplicate check
  //       );
  //       if (phoneExists) {
  //         this.loaderService.emitComplete();
  //         this.alertService.error('Phone number is already linked with another staff.', this.alertOptions);
  //         return;
  //       }
  //       // Build payload only if phone validation passed
  //       const payloadData: any = {
  //         email: formValues.email,
  //         full_name: formValues.full_name,
  //         phone_number: formValues.phone_number,
  //         staff_member_id: this.staff_member_id,
  //         higher_level_hierarchy: formValues.higher_level_hierarchy,
  //         at_desk: formValues.at_desk,
  //         hierarchy: formValues.hierarchy,
  //         // Newly changed for shift time
  //         // shift_time: this.selectedShiftTimes.length ? this.selectedShiftTimes : null,
  //         shift_time: this.selectedShiftTimes.length ? this.selectedShiftTimes.map(st => ({ label: st.label })) : null,
  //         // room_no: this.selectedRooms.length ? this.selectedRooms : null,
  //         room_no: this.selectedRooms.length ? this.selectedRooms.map(st => ({ label: st.label })) : null,
  //         is_staff_active: formValues.is_staff_active,
  //         created_by_id: this.createdById,
  //         created_by_name: this.createdByName,
  //         password: this.password,
  //         // higher_level_officer: officerDetails
  //       };
  //       // only include password if changed
  //       if (formValues.password && formValues.password !== '********') {
  //         payloadData.password = formValues.password;
  //       }
  //       // Add higher_level_officer only if condition true
  //       // if (this.showHigherLevelOfficer) {
  //       //   payloadData.higher_level_officer = officerDetails;
  //       // }
  //       // Include higher_level_officer only if visible and selected
  //       if (!this.isFirstStaff && this.showHigherLevelOfficer && this.showLowestHigherLevelOfficer && officerDetails) {
  //         payloadData.higher_level_officer = officerDetails;
  //       }
  //       const formatJson = {
  //         domain_name: DOMAIN_NAME,
  //         user_id: USER_ID,
  //         payload: { staff_updation: payloadData },
  //         extras: { find: { id: Number(this.staffId) } }
  //       };
  //       // Proceed with updateStaff API
  //       this.staffService.updateStaff(formatJson).subscribe({
  //         next: (resp: any) => {
  //           this.loaderService.emitComplete();
  //           if (resp && resp.success === 1 && resp.status_code === 200) {
  //             this.alertService.success(resp.message, this.alertOptions);
  //             setTimeout(() =>
  //               this.routerUrl.navigate(['/staff-list'], {
  //                 state: { result: resp.message },
  //                 relativeTo: this.router,
  //                 skipLocationChange: false
  //               }), 1000);
  //           } else if (resp.message) {
  //             this.alertService.error(resp.message, this.alertOptions);
  //           } else {
  //             this.alertService.error('Something bad happened. Please try again!', this.alertOptions);
  //           }
  //         },
  //         error: (err: any) => {
  //           this.loaderService.emitComplete();
  //           if (err.error?.statusCode === 403) {
  //             this.alertService.error('Session Time Out! Please login Again', this.alertOptions);
  //             this.routerUrl.navigate([`/login`], { skipLocationChange: false });
  //           } else if (err.error?.message) {
  //             this.alertService.error(err.error.message, this.alertOptions);
  //           } else {
  //             this.alertService.error('Something bad happened. Please try again!', this.alertOptions);
  //           }
  //         }
  //       });
  //     },
  //     error: (err: any) => {
  //       this.loaderService.emitComplete();
  //       this.alertService.error('Failed to fetch existing staff. Please try again!', this.alertOptions);
  //     }
  //   });
  // }
  // Sets initial values for editing staff
  // setInitialValues(staffId: any) {
  //   console.log('Staff ID:', staffId, this.memberId);
  //   this.staffId = staffId;
  //   const jsonObj = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: {
  //       find: {
  //         id: Number(staffId),
  //         member_id: this.memberId
  //       }
  //     }
  //   };
  //   this.loaderService.emitLoading();
  //   this.staffService.getStaffById(jsonObj).subscribe(
  //     (resp: any) => {
  //       this.loaderService.emitComplete();
  //       if (resp.success === 1 && resp.status_code === 200) {
  //         const respData = resp.result.data[0];
  //         const requestBody = {
  //           domain_name: DOMAIN_NAME,
  //           user_id: USER_ID,
  //           extras: { find: { member_id: this.memberId } }
  //         };
  //         this.staffListingService.getAllStaves(requestBody).subscribe(
  //           (resp: any) => {
  //             if (resp?.success === 1 && resp.status_code === 200) {
  //               // Filter staff who report to this supervisor
  //               this.officersData = resp.result.data;
  //               // console.log('Officers Data:', this.officersData);
  //               if (respData.higher_level_officer) {
  //                 this.showHigherLevelOfficer = true;
  //                 // Find officer in officersData by id
  //                 const matchedOfficer = this.officersData.find(
  //                   (o: any) => o.id == respData.higher_level_officer.id
  //                 );
  //                 this.staffForm.patchValue({
  //                   higher_level_officer: matchedOfficer || null
  //                 });
  //                 this.showInitalHigherLevelOfficer = true;
  //                 // console.log('Higher Level Officer:', respData.higher_level_officer);
  //                 // console.log('Matched Officer:', matchedOfficer);
  //               }
  //               else {
  //                 this.showHigherLevelOfficer = false;
  //                 this.staffForm.patchValue({
  //                   higher_level_officer: null
  //                 });
  //               }
  //               // Update the validator dynamically
  //               this.updateHigherLevelOfficerValidator();
  //             }
  //           })
  //         this.password = respData.password;
  //         // Patch basic info
  //         this.staffForm.patchValue({
  //           email: respData.email,
  //           full_name: respData.full_name,
  //           phone_number: respData.phone_number,
  //           is_staff_active: respData.is_staff_active,
  //           at_desk: !!respData.at_desk,
  //         });
  //         // Password handling
  //         if (respData.password) {
  //           this.staffForm.patchValue({
  //             password: '********'
  //           })
  //         }
  //         // Decides if Higher Level Officer should show
  //         // if (respData.higher_level_officer && respData.higher_level_officer != null) {
  //         //   this.showHigherLevelOfficer = true;
  //         //   console.log('Higher Level Officer:', respData.higher_level_officer);
  //         //   this.staffForm.patchValue({
  //         //     higher_level_officer: respData.higher_level_officer
  //         //   });
  //         // } 
  //         //  staff member ID
  //         this.staff_member_id = respData.staff_employee_number;
  //         // Newly changed for shift time
  //         // this.selectedShiftTimes = respData.shift_time?.map((t: any) => t.split(' - ')[0]) || [];
  //         this.selectedShiftTimes = respData.shift_time;
  //         // console.log('Shift:', this.selectedShiftTimes);
  //         // selected rooms
  //         this.selectedRooms = respData.room_no;
  //         // console.log('Rooms:', this.selectedRooms);
  //         // Set selected supervisor safely
  //         let selectedSupervisor = null;
  //         if (respData.higher_level_hierarchy) {
  //           selectedSupervisor = this.supervisorList?.find((s: any) =>
  //             s.id === respData.higher_level_hierarchy.id
  //           );
  //         }
  //         // console.log('Selected Supervisor:', selectedSupervisor);
  //         this.staffForm.patchValue({ higher_level_hierarchy: selectedSupervisor || null });
  //         // Fetch hierarchy list for this supervisor
  //         if (selectedSupervisor) {
  //           this.getChildHierarchy(selectedSupervisor.id, respData);
  //         }
  //       } else {
  //         this.alertService.error('Something bad happened. Please try again!', this.alertOptions);
  //       }
  //     },
  //     err => {
  //       this.loaderService.emitComplete();
  //       if (err.error?.statusCode === 403) {
  //         this.alertService.error('Session Time Out! Please login Again', this.alertOptions);
  //         this.routerUrl.navigate(['/login']);
  //       } else {
  //         this.alertService.error(err.error?.message || 'Something bad happened!', this.alertOptions);
  //       }
  //     }
  //   );
  // }
  // async getChildHierarchy(supervisorId: any, respData?: any) {
  //   console.log('Fetching child hierarchy for supervisor ID:', supervisorId);
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: { find: { customer_id: Number(this.hotelId) } }
  //   };
  //   this.hierarchyService.getAllHierarchy(requestBody).subscribe(async (resp: any) => {
  //     this.loaderService.emitComplete();
  //     if (resp?.success === 1 && resp.status_code === 200) {
  //       const allHierarchies = resp.result.data.flatMap((item: any) => item.hierarchy || []);
  //       // Filter child hierarchies under selected supervisor
  //       this.supervisorChildList = allHierarchies.filter((item: any) =>
  //         item.parentId === supervisorId
  //       );
  //       // console.log('Resp Data:', respData);
  //       // Patch staff hierarchy safely
  //       let selectedHierarchy = null;
  //       if (respData?.hierarchy) {
  //         // Viewing/editing existing staff: use respData
  //         selectedHierarchy = this.supervisorChildList.find(
  //           (child: any) => child.id === respData.hierarchy.id
  //         );
  //       } else {
  //         // Dropdown click: get selected hierarchy directly from form
  //         selectedHierarchy = this.staffForm.get('higher_level_hierarchy')?.value || null;
  //       }
  //       this.staffForm.patchValue({ hierarchy: selectedHierarchy || null });
  //       // console.log('Selected Hierarchy:', selectedHierarchy);
  //       // getLowestLevelHierarchy() to check if lowest is selected**
  //       const lowestHierarchy = await this.getLowestLevelHierarchy();
  //       // console.log('Lowest Hierarchy:', lowestHierarchy);
  //       if (!this.showInitalHigherLevelOfficer) {
  //         if (selectedHierarchy && lowestHierarchy && selectedHierarchy.id === lowestHierarchy.id) {
  //           // Lowest hierarchy selected: higher_level_officer
  //           this.showLowestHigherLevelOfficer = false;
  //           this.staffForm.patchValue({ higher_level_officer: null });
  //           // removes validation when hidden
  //           this.staffForm.get('higher_level_officer')?.clearValidators();
  //           this.staffForm.get('higher_level_officer')?.updateValueAndValidity();
  //           // populate room dropdown directly from respData.room_no
  //           // if (respData?.room_no?.length > 0) {
  //           const room_ranges = this.localStorageService.get('roomRange');
  //           this.roomRanges = room_ranges ? JSON.parse(room_ranges) : [];
  //           // console.log('Room Ranges for Lowest Hierarchy:', this.roomRanges);
  //           // } else {
  //           //   this.roomRanges = [];
  //           // }
  //         } else {
  //           this.showLowestHigherLevelOfficer = true;
  //           // make it required when shown
  //           this.staffForm.get('higher_level_officer')?.setValidators([Validators.required]);
  //           this.staffForm.get('higher_level_officer')?.updateValueAndValidity();
  //           // Existing officer fetching logic
  //           this.getOfficerDetails(supervisorId);
  //         }
  //       }
  //       this.showInitalHigherLevelOfficer = false; // Reset for next use
  //     } else {
  //       this.alertService.error(resp?.message || 'Something bad happened!', this.alertOptions);
  //     }
  //   }, err => {
  //     this.loaderService.emitComplete();
  //     this.alertService.error(err?.error?.message || 'Something bad happened!', this.alertOptions);
  //   });
  // }
  isShiftSelected(slot) {
    return this.selectedShiftTimes.some((s) => s.label === slot.label);
  }
  // async getLowestLevelHierarchy(): Promise<any> {
  //   return new Promise((resolve) => {
  //     const requestBody = {
  //       domain_name: DOMAIN_NAME,
  //       user_id: USER_ID,
  //       extras: { find: { customer_id: Number(this.hotelId) } }
  //     };
  //     this.hierarchyLowestService.apiCall(requestBody, ENDPOINTS.GET_HIERARCHY)
  //       .subscribe({
  //         next: (resp: any) => {
  //           if (resp?.success && Array.isArray(resp.result?.data) && resp.result.data.length) {
  //             const hierarchy = resp.result.data[0].hierarchy || [];
  //             // pick only items without parentId
  //             const rootLevel = hierarchy.filter((h: any) => !h.parentId && h.parentId !== 0);
  //             // find the lowest (min id)
  //             const lowest = rootLevel.length
  //               ? rootLevel.reduce((min: any, h: any) => (h.id < min.id ? h : min), rootLevel[0])
  //               : null;
  //             this.defaultHierarchy = lowest;
  //             // console.log('Lowest hierarchy found:', lowest);
  //             resolve(lowest);
  //           } else {
  //             this.defaultHierarchy = null;
  //             resolve(null);
  //           }
  //         },
  //         error: () => {
  //           this.defaultHierarchy = null;
  //           resolve(null);
  //         }
  //       });
  //   });
  // }
  // getOfficerDetails(supervisorId: any) {
  //   console.log('Fetching officers for supervisor ID:', supervisorId);
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: { find: { member_id: this.memberId } }
  //   };
  //   this.staffListingService.getAllStaves(requestBody).subscribe(
  //     (resp: any) => {
  //       if (resp?.success === 1 && resp.status_code === 200) {
  //         // Filter staff who report to this supervisor
  //         this.officersData = resp.result.data.filter(
  //           (staff: any) => staff.hierarchy?.id == supervisorId
  //         );
  //         // console.log('Officers Data:', this.officersData);
  //         // if (this.officersData.length == 0) {
  //         // No officers under this supervisor
  //         // this.alertService.error('No officer available for this hierarchy. Cannot create staff.', this.alertOptions);
  //         //   // disable save functionality
  //         //   this.staffForm.get('higher_level_officer')?.setValue(null);
  //         //   // add a form-level error so saveForm/saveFormChanges cannot pass
  //         //   this.staffForm.setErrors({ noOfficer: true });
  //         // return;
  //         // }
  //         // // Officers found
  //         // this.staffForm.setErrors(null);
  //         // // Preselect officer if any
  //         // let selectedOfficer = this.officersData.find(
  //         //   (officer: any) => officer.hierarchy.id == supervisorId
  //         // );
  //         // this.staffForm.patchValue({ higher_level_officer: selectedOfficer || null });
  //         // Find the selected officer from respData if available
  //         let selectedOfficer = null;
  //         if (supervisorId != undefined) {
  //           selectedOfficer = this.officersData.find(
  //             (officer: any) => officer.hierarchy.id == supervisorId
  //           );
  //           // console.log('Selected Officer:', selectedOfficer);
  //           // Patch the form with the selected officer (or null)
  //           // if (selectedOfficer == null || selectedOfficer == undefined) {
  //           //   this.alertService.error('No officer available for this hierarchy. Cannot create staff.', this.alertOptions);
  //           //   this.staffForm.patchValue({ higher_level_officer: selectedOfficer || null });
  //           // }
  //           // Enable the field if there’s data
  //           // if (selectedOfficer) {
  //           //   this.staffForm.get('higher_level_officer')?.enable();
  //           // } else {
  //           // Disable if no officer is available
  //           // this.staffForm.get('higher_level_officer')?.disable();
  //           // }
  //         }
  //       }
  //     },
  //     err => {
  //       if (err?.error?.statusCode === 403) {
  //         this.routerUrl.navigate(['/login']);
  //       }
  //     }
  //   );
  // }
  // For getting higher level hierarchies
  // getCustomerHierarchy(): void {
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     "extras": {
  //       "find": {
  //         "customer_id": Number(this.hotelId)
  //       }
  //     }
  //   };
  //   this.hierarchyService.getAllHierarchy(requestBody).subscribe(
  //     (resp: any) => {
  //       this.loaderService.emitComplete();
  //       if (resp?.success === 1 && resp.status_code === 200) {
  //         this.customerHierarchy = resp.result.data[0];
  //         //console.log("Fetched customer hierarchy:", this.customerHierarchy);
  //         this.customerHierarchydata = resp.result.data[0];
  //         this.hierarchyParentIds = [
  //           ...new Set(
  //             this.customerHierarchydata?.hierarchy
  //               .map((item: any) => item.parentId)
  //               .filter((id: any) => id != null)
  //           )
  //         ];
  //         //console.log('Hierarchy parent ids:', this.hierarchyParentIds)
  //         this.supervisorList = this.customerHierarchydata?.hierarchy.filter(
  //           (item: any) =>
  //             this.hierarchyParentIds.includes(item.id)
  //         );
  //         //console.log('Supervisor List:', this.supervisorList);
  //         // If first staff, prefill hierarchy
  //         if (this.isFirstStaff && this.dh) {
  //           // console.log('Default Hierarchy Level Hierarchy:', this.dh);
  //           const supervisorObj = this.supervisorList?.find(
  //             (s: any) => s.designation === this.dh.designation && s.department === this.dh.department
  //           );
  //           // console.log('Default Hierarchy Level Hierarchy:', supervisorObj);
  //           this.staffForm.patchValue({
  //             higher_level_hierarchy: supervisorObj || null
  //           });
  //           this.staffForm.get('higher_level_hierarchy')?.disable();
  //           // remove officer validation for first staff
  //           this.staffForm.get('higher_level_officer')?.clearValidators();
  //           this.staffForm.get('higher_level_officer')?.updateValueAndValidity();
  //         }
  //       } else {
  //         const message = resp?.message || 'Something bad happened. Please try again!';
  //         this.alertService.error(message, this.alertOptions);
  //       }
  //     },
  //     (err: any) => {
  //       this.loaderService.emitComplete();
  //       const errorMsg = err?.error?.message || 'Something bad happened. Please try again!';
  //       this.alertService.error(errorMsg, this.alertOptions);
  //       if (err?.error?.statusCode === 403) {
  //         this.routerUrl.navigate(['/login'], { skipLocationChange: false });
  //       }
  //     }
  //   );
  // }
  onDeskChange() {
    const selectedHierarchyId = this.staffForm.get("higher_level_hierarchy")?.value?.id;
    if (selectedHierarchyId) {
      this.getChildHierarchy(selectedHierarchyId);
    }
  }
  // showNoOfficerModal() {
  // this.matchedStaff = false;
  // setTimeout(() => {
  // this.alertService.error('No officer found for the selected hierarchy.', this.alertOptions);
  // },200);
  // }
  openExitModal() {
    if (this.isViewMode) {
      this.routerUrl.navigate(["/staff-list"]);
      return;
    }
    this.isExitModalOpen = true;
  }
  closeExitModal() {
    this.isExitModalOpen = false;
  }
  navigateToStaff() {
    this.isExitModalOpen = false;
    this.routerUrl.navigate(["/staff-list"]);
  }
  // For storing room no's in an array
  // onRoomSelect(room: string, event: Event): void {
  //   const isChecked = (event.target as HTMLInputElement).checked;
  //   if (isChecked) {
  //     this.selectedRooms.push(room);
  //   } else {
  //     this.selectedRooms = this.selectedRooms.filter(r => r !== room);
  //   }
  //   this.staffForm.get('room_no')?.setValue(this.selectedRooms.length > 0 ? this.selectedRooms : null);
  //   this.staffForm.get('room_no')?.updateValueAndValidity();
  // }
  onRoomSelect(room, event) {
    if (event.target.checked) {
      this.selectedRooms.push(room);
    } else {
      this.selectedRooms = this.selectedRooms.filter((r) => r.label !== room.label);
    }
    this.staffForm.get("room_no")?.setValue(this.selectedRooms.length > 0 ? this.selectedRooms : null);
    this.staffForm.get("room_no")?.updateValueAndValidity();
  }
  // onShiftSelect(slot: any, event: any): void {
  //   if (event.target.checked) {
  //     if (!this.selectedShiftTimes.includes(slot.start + "-" + slot.end)) {
  //       this.selectedShiftTimes.push(slot.start + "-" + slot.end);
  //     }
  //   } else {
  //     this.selectedShiftTimes = this.selectedShiftTimes.filter(time => time !== slot.start + "-" + slot.end);
  //   }
  //   //console.log('Selected Shift Times:', this.selectedShiftTimes);
  //   this.staffForm.get('shift_time')?.setValue(this.selectedShiftTimes);
  //   this.staffForm.get('shift_time')?.updateValueAndValidity();
  // }
  onShiftSelect(slot, event) {
    if (event.target.checked) {
      if (!this.selectedShiftTimes.some((s) => s.label == slot.label)) {
        this.selectedShiftTimes.push(slot);
      }
    } else {
      this.selectedShiftTimes = this.selectedShiftTimes.filter((s) => s.label !== slot.label);
    }
    this.staffForm.get("shift_time")?.setValue(this.selectedShiftTimes);
    this.staffForm.get("shift_time")?.updateValueAndValidity();
  }
  getSelectedShiftLabels() {
    return this.selectedShiftTimes.slice(0, 2).map((st) => st.label).join(", ");
  }
  getSelectedRoomLabels() {
    return this.selectedRooms.slice(0, 2).map((r) => r.label).join(", ");
  }
  isRoomSelected(room) {
    return this.selectedRooms.some((r) => r.label === room.label);
  }
  // onOfficerChange(officer: any) {
  //   if (officer && officer.room_no && officer.room_no.length > 0) {
  //     // use only officer’s room_no for new staff
  //     this.filteredRoomRanges = officer.room_no;
  //     this.roomRanges = this.filteredRoomRanges;
  //   } else {
  //     this.filteredRoomRanges = []; // no rooms if officer has none
  //     this.roomRanges = [];
  //   }
  //   // reset previously selected rooms
  //   // this.selectedRooms = [];
  // }
  // Newly added for multiple selection
  // Display selected labels
  getSelectedHierarchyLabels() {
    const labels = this.selectedHierarchies.slice(0, 1).map((h) => `${h.designation}-${h.department}`);
    return labels.join(", ");
  }
  // Check if hierarchy already selected
  isHierarchySelected(hierarchy) {
    return this.selectedHierarchies.some((h) => h.id === hierarchy.id);
  }
  // Handle checkbox selection
  // onHierarchySelect(hierarchy: any, event: any) {
  //   if (event.target.checked) {
  //     // Add if not already selected
  //     if (!this.isHierarchySelected(hierarchy)) {
  //       this.selectedHierarchies.push(hierarchy);
  //     }
  //   } else {
  //     // Remove if unchecked
  //     this.selectedHierarchies = this.selectedHierarchies.filter((h: any) => h.id !== hierarchy.id);
  //   }
  //   // Update reactive form value
  //   this.staffForm.patchValue({ higher_level_hierarchy: this.selectedHierarchies });
  //   console.log('Selected Higher level hierarchies:', this.selectedHierarchies);
  //   // this.getChildHierarchy(this.selectedHierarchies);
  //   const selectedIds = this.selectedHierarchies.map((h: any) => h.id);
  //   this.getChildHierarchy(selectedIds);
  // }
  // Handle checkbox selection for Higher Level Hierarchy
  // onHierarchySelect(hierarchy: any, event: any) {
  //   console.log('Calling')
  //   const isChecked = event.target.checked;
  //   if (isChecked) {
  //     // Add if not already selected
  //     if (!this.isHierarchySelected(hierarchy)) {
  //       this.selectedHierarchies.push(hierarchy);
  //     }
  //   } else {
  //     // Remove if unchecked
  //     this.selectedHierarchies = this.selectedHierarchies.filter(
  //       (h: any) => h.id !== hierarchy.id
  //     );
  //   }
  //   // Update the form
  //   this.staffForm.patchValue({
  //     higher_level_hierarchy: this.selectedHierarchies,
  //   });
  //   console.log('Selected Higher Level Hierarchies:', this.selectedHierarchies);
  //   const selectedIds = this.selectedHierarchies.map((h: any) => h.id);
  //   // When no hierarchy is selected — clear dependent data
  //   if (selectedIds.length === 0) {
  //     this.supervisorChildList = [];
  //     this.officersData = [];
  //     this.staffForm.patchValue({
  //       hierarchy: [],
  //       higher_level_officer: [],
  //     });
  //     return;
  //   }
  //   // Fetch child hierarchy and officer details again after add/remove
  //   this.getChildHierarchy(selectedIds);
  // }
  onHierarchySelect(hierarchy, event) {
    const isChecked = event.target.checked;
    if (isChecked) {
      this.selectedHierarchies = [hierarchy];
    } else {
      this.selectedHierarchies = [];
    }
    this.staffForm.patchValue({
      higher_level_hierarchy: this.selectedHierarchies
    });
    const selectedIds = this.selectedHierarchies.map((h) => h.id);
    if (selectedIds.length === 0) {
      this.supervisorChildList = [];
      this.officersData = [];
      this.staffForm.patchValue({
        hierarchy: [],
        higher_level_officer: []
      });
      this.getChildHierarchy([]);
      this.cdRef.detectChanges();
    } else {
      this.getChildHierarchy(selectedIds);
    }
  }
  // async getChildHierarchy(supervisorIds: any[], respData?: any) {
  //   console.log('Fetching child hierarchy for supervisor IDs:', supervisorIds);
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: { find: { customer_id: Number(this.hotelId) } },
  //   };
  //   this.hierarchyService.getAllHierarchy(requestBody).subscribe(
  //     async (resp: any) => {
  //       this.loaderService.emitComplete();
  //       if (resp?.success === 1 && resp.status_code === 200) {
  //         const allHierarchies = resp.result.data.flatMap(
  //           (item: any) => item.hierarchy || []
  //         );
  //         // Get children for selected supervisors
  //         this.supervisorChildList = allHierarchies.filter((item: any) =>
  //           supervisorIds.includes(item.parentId) ||
  //           supervisorIds.includes(item.parent_id)
  //         );
  //         // console.log(
  //           'Child hierarchies for selected higher level hierarchies:',
  //           this.supervisorChildList
  //         );
  //         // Now check for lowest hierarchy
  //         const lowestHierarchy = await this.getLowestLevelHierarchy();
  //         const includesLowestHierarchy = this.selectedHierarchies.some(
  //           (h: any) => h.id === lowestHierarchy?.id
  //         );
  //         // Get Officer Details based on new selection
  //         if (includesLowestHierarchy) {
  //           // Lowest hierarchy → skip officer validation
  //           this.showLowestHigherLevelOfficer = false;
  //           this.staffForm.patchValue({ higher_level_officer: null });
  //           this.staffForm.get('higher_level_officer')?.clearValidators();
  //           this.staffForm.get('higher_level_officer')?.updateValueAndValidity();
  //         } else {
  //           this.showLowestHigherLevelOfficer = true;
  //           this.staffForm
  //             .get('higher_level_officer')
  //             ?.setValidators([Validators.required]);
  //           this.staffForm.get('higher_level_officer')?.updateValueAndValidity();
  //           // Fetch officers for current hierarchy IDs
  //           this.getOfficerDetails(supervisorIds);
  //         }
  //         // Update hierarchy control
  //         this.staffForm.patchValue({
  //           hierarchy: this.supervisorChildList || [],
  //         });
  //       } else {
  //         this.alertService.error(
  //           resp?.message || 'Something went wrong while fetching hierarchy!',
  //           this.alertOptions
  //         );
  //       }
  //     },
  //     (err) => {
  //       this.loaderService.emitComplete();
  //       this.alertService.error(
  //         err?.error?.message || 'Network error while fetching hierarchy!',
  //         this.alertOptions
  //       );
  //     }
  //   );
  // }
  // getOfficerDetails(supervisorIds: any[]) {
  //   console.log('Fetching officers for higher level hierarchy IDs:', supervisorIds);
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: { find: { member_id: this.memberId } },
  //   };
  //   this.staffListingService.getAllStaves(requestBody).subscribe(
  //     (resp: any) => {
  //       if (resp?.success === 1 && resp.status_code === 200) {
  //         const allStaff = resp.result.data || [];
  //         const officersForSelected: any[] = [];
  //         const missingHierarchies: any[] = [];
  //         // find officers under each selected hierarchy
  //         supervisorIds.forEach((id: number) => {
  //           const officers = allStaff.filter((staff: any) =>
  //             staff.hierarchy?.some((h: any) => h.id === id)
  //           );
  //           if (officers.length > 0) {
  //             officersForSelected.push(...officers);
  //           } else {
  //             const missingHierarchy = this.selectedHierarchies.find((h: any) => h.id === id);
  //             if (missingHierarchy) missingHierarchies.push(missingHierarchy);
  //           }
  //         });
  //         this.officersData = officersForSelected;
  //         // console.log('Officers found:', this.officersData);
  //         // console.log('Missing hierarchies:', missingHierarchies);
  //         // check if lowest hierarchy included
  //         const lowest = this.defaultHierarchy;
  //         const includesLowest = this.selectedHierarchies.some(
  //           (h: any) => h.id === lowest?.id
  //         );
  //         const control = this.staffForm.get('higher_level_officer');
  //         // clear previous errors
  //         control?.setErrors(null);
  //         if (!includesLowest && missingHierarchies.length > 0) {
  //           let errorMessage = '';
  //           if (missingHierarchies.length === 1) {
  //             const h = missingHierarchies[0];
  //             errorMessage = `No staff found under ${h.designation}. Please create staff first.`;
  //           } else {
  //             const list = missingHierarchies
  //               .map((h: any) => `${h.designation}`)
  //               .join(', ');
  //             errorMessage = `No staff found under the following hierarchies: ${list}. Please create staff first.`;
  //           }
  //           // set custom error
  //           control?.setErrors({ noStaff: true, message: errorMessage });
  //           control?.markAsTouched();
  //         } else {
  //           // clear error if staff available
  //           control?.setErrors(null);
  //         }
  //       }
  //     },
  //     (err) => {
  //       if (err?.error?.statusCode === 403) {
  //         this.routerUrl.navigate(['/login']);
  //       }
  //     }
  //   );
  // }
  getOfficerDetails(supervisorIds) {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: { member_id: this.memberId } }
    };
    this.staffListingService.getAllStaves(requestBody).subscribe((resp) => {
      if (resp?.success === 1 && resp.status_code === 200) {
        const allStaff = resp.result.data || [];
        const officersForSelected = [];
        const missingHierarchies = [];
        supervisorIds.forEach((id) => {
          const officers = allStaff.filter((staff) => Array.isArray(staff.hierarchy) && staff.hierarchy.some((h) => h.id === id));
          if (officers.length > 0) {
            officersForSelected.push(...officers);
          } else {
            const missingHierarchy = this.selectedHierarchies?.find((h) => h.id === id);
            if (missingHierarchy)
              missingHierarchies.push(missingHierarchy);
          }
        });
        const uniqueOfficersMap = /* @__PURE__ */ new Map();
        officersForSelected.forEach((staff) => {
          if (!uniqueOfficersMap.has(staff.id)) {
            uniqueOfficersMap.set(staff.id, staff);
          }
        });
        this.officersData = Array.from(uniqueOfficersMap.values());
        const allowedIds = new Set(this.officersData.map((o) => o.id));
        const newSelectedOfficers = (this.selectedOfficers || []).filter((officer) => allowedIds.has(officer.id));
        this.selectedOfficers = [...newSelectedOfficers];
        const control = this.staffForm.get("higher_level_officer");
        if (control) {
          control.setValue(this.selectedOfficers.length > 0 ? [...this.selectedOfficers] : []);
          control.updateValueAndValidity();
        }
        const lowest = this.defaultHierarchy;
        const includesLowest = this.selectedHierarchies?.some((h) => !h.parentId && h.parentId !== 0 && !h.parent_id && h.parent_id !== 0);
        control?.setErrors(null);
        if (!includesLowest && missingHierarchies.length > 0) {
          let errorMessage = "";
          if (missingHierarchies.length === 1) {
            const h = missingHierarchies[0];
            errorMessage = `No staff found under ${h.designation}. Please create staff first.`;
          } else {
            const list = missingHierarchies.map((h) => h.designation).join(", ");
            errorMessage = `No staff found under the following hierarchies: ${list}. Please create staff first.`;
          }
          control?.setErrors({ noStaff: true, message: errorMessage });
        }
        setTimeout(() => {
          this.cdRef.detectChanges();
        });
      }
    }, (err) => {
      console.error("Error fetching officers:", err);
      if (err?.error?.statusCode === 403) {
        this.routerUrl.navigate(["/login"]);
      }
    });
  }
  // async getChildHierarchy(supervisorIds: any[], respData?: any) {
  //   console.log('Fetching child hierarchy for supervisor IDs:', supervisorIds);
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: { find: { customer_id: Number(this.hotelId) } }
  //   };
  //   this.hierarchyService.getAllHierarchy(requestBody).subscribe(async (resp: any) => {
  //     this.loaderService.emitComplete();
  //     if (resp?.success === 1 && resp.status_code === 200) {
  //       const allHierarchies = resp.result.data.flatMap((item: any) => item.hierarchy || []);
  //       // All possible child hierarchies for selected supervisors
  //       this.supervisorChildList = allHierarchies.filter((item: any) =>
  //         supervisorIds.includes(item.parentId)
  //       );
  //       // console.log('Child hierarchies for selected higher level hierarchies:', this.supervisorChildList);
  //       // Find the lowest hierarchy (default one)
  //       const lowestHierarchy = await this.getLowestLevelHierarchy();
  //       // If creating a staff and selected hierarchy includes the lowest one — hide officer field
  //       const includesLowestHierarchy = this.selectedHierarchies.some(
  //         (h: any) => h.id === lowestHierarchy?.id
  //       );
  //       if (includesLowestHierarchy) {
  //         // console.log('Selected hierarchy includes lowest level → hiding officer field');
  //         // Hide officer field and clear validators
  //         this.showLowestHigherLevelOfficer = false;
  //         this.staffForm.patchValue({ higher_level_officer: null });
  //         this.staffForm.get('higher_level_officer')?.clearValidators();
  //         this.staffForm.get('higher_level_officer')?.updateValueAndValidity();
  //         // Load room list for lowest hierarchy
  //         const room_ranges = this.localStorageService.get('roomRange');
  //         this.roomRanges = room_ranges ? JSON.parse(room_ranges) : [];
  //         // console.log('Room Ranges for Lowest Hierarchy:', this.roomRanges);
  //       } else {
  //         // Show and validate officer field
  //         this.showLowestHigherLevelOfficer = true;
  //         this.staffForm.get('higher_level_officer')?.setValidators([Validators.required]);
  //         this.staffForm.get('higher_level_officer')?.updateValueAndValidity();
  //         // Fetch officers for *all* selected supervisors
  //         this.getOfficerDetails(supervisorIds);
  //       }
  //       // Update hierarchy field in form
  //       this.staffForm.patchValue({
  //         hierarchy: this.selectedHierarchies.length ? this.selectedHierarchies : null
  //       });
  //     } else {
  //       this.alertService.error(resp?.message || 'Something bad happened!', this.alertOptions);
  //     }
  //   }, err => {
  //     this.loaderService.emitComplete();
  //     this.alertService.error(err?.error?.message || 'Something bad happened!', this.alertOptions);
  //   });
  // }
  getChildHierarchy(supervisorIds, respData) {
    return __async(this, null, function* () {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // Newly added for getting member id for customer type
            // customer_id: Number(this.hotelId)
            "member_id": this.localStorageService.get("MemberId")
          }
        }
      };
      this.hierarchyService.getAllHierarchy(requestBody).subscribe((resp) => __async(this, null, function* () {
        if (resp?.success === 1 && resp.status_code === 200) {
          const allHierarchies = resp.result.data.flatMap((item) => item.hierarchy || []);
          this.supervisorChildList = allHierarchies.filter(
            (item) => supervisorIds.includes(item.parentId) || supervisorIds.includes(item.parent_id)
            // cover different prop names
          );
          if (respData?.hierarchy) {
            const respHierarchyArr = Array.isArray(respData?.hierarchy) ? respData?.hierarchy : [respData?.hierarchy];
            const mappedHierarchies = respHierarchyArr.map((h) => {
              const incomingId = (h.id ?? h._id ?? "").toString();
              let matched = this.supervisorChildList.find((c) => (c.id ?? c._id ?? "").toString() === incomingId);
              if (!matched && h.designation) {
                matched = this.supervisorChildList.find((c) => (c.designation ?? "").toString().toLowerCase() === (h.designation ?? "").toString().toLowerCase() && (c.department ?? "").toString().toLowerCase() === (h.department ?? "").toString().toLowerCase());
              }
              return matched || h;
            });
            this.selectedStaffHierarchies = mappedHierarchies.slice(0, 1);
            this.staffForm.patchValue({ hierarchy: this.selectedStaffHierarchies.length ? this.selectedStaffHierarchies : null });
          } else {
            this.selectedStaffHierarchies = [];
            this.staffForm.patchValue({ hierarchy: [] });
          }
          const includesLowestHierarchy = this.selectedHierarchies.some((h) => !h.parentId && h.parentId !== 0 && !h.parent_id && h.parent_id !== 0);
          if (includesLowestHierarchy) {
            this.showLowestHigherLevelOfficer = false;
            this.staffForm.patchValue({ higher_level_officer: [] });
            this.staffForm.get("higher_level_officer")?.clearValidators();
            this.staffForm.get("higher_level_officer")?.updateValueAndValidity();
            const room_ranges = this.localStorageService.get("roomRange");
            this.roomRanges = room_ranges ? JSON.parse(room_ranges) : [];
          } else {
            this.showLowestHigherLevelOfficer = true;
            this.staffForm.get("higher_level_officer")?.setValidators([Validators.required]);
            this.staffForm.get("higher_level_officer")?.updateValueAndValidity();
            this.getOfficerDetails(supervisorIds);
          }
          if (!respData?.hierarchy) {
            this.staffForm.patchValue({
              hierarchy: this.selectedStaffHierarchies.length ? this.selectedStaffHierarchies : null
            });
          }
        } else {
          this.alertService.error(resp?.message || "Something bad happened!", this.alertOptions);
        }
      }), (err) => {
        this.alertService.error(err?.error?.message || "Something bad happened!", this.alertOptions);
      });
    });
  }
  getLowestLevelHierarchy() {
    return __async(this, null, function* () {
      return new Promise((resolve) => {
        const requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          extras: {
            find: {
              // Newly added for getting member id for customer type
              // customer_id: Number(this.hotelId) 
              "member_id": this.localStorageService.get("MemberId")
            }
          }
        };
        this.hierarchyLowestService.apiCall(requestBody, ENDPOINTS.GET_HIERARCHY).subscribe({
          next: (resp) => {
            if (resp?.success && Array.isArray(resp.result?.data) && resp.result.data.length) {
              const hierarchy = resp.result.data[0].hierarchy || [];
              const rootLevel = hierarchy.filter((h) => !h.parentId && h.parentId !== 0);
              const lowest = rootLevel.length ? rootLevel.reduce((min, h) => h.id < min.id ? h : min, rootLevel[0]) : null;
              this.defaultHierarchy = lowest;
              resolve(lowest);
            } else {
              this.defaultHierarchy = null;
              resolve(null);
            }
          },
          error: () => {
            this.defaultHierarchy = null;
            resolve(null);
          }
        });
      });
    });
  }
  // getOfficerDetails(supervisorIds: any[]) {
  //   console.log('Fetching officers for higher level hierarchy IDs:', supervisorIds);
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: { find: { member_id: this.memberId } }
  //   };
  //   this.staffListingService.getAllStaves(requestBody).subscribe(
  //     (resp: any) => {
  //       if (resp?.success === 1 && resp.status_code === 200) {
  //         // Filter officers belonging to any of the selected hierarchies
  //         // console.log('All Officers:', resp.result.data);
  //         const allOfficers = resp.result.data.filter((staff: any) =>
  //           staff.hierarchy?.some((h: any) => supervisorIds.includes(h.id))
  //         );
  //         this.officersData = allOfficers;
  //         // console.log('Officers details selected hierarchies:', this.officersData);
  //         // Optionally preselect first officer if needed
  //         const selectedOfficer = this.officersData.length ? this.officersData[0] : null;
  //         this.staffForm.patchValue({ higher_level_officer: selectedOfficer || null });
  //       }
  //     },
  //     (err) => {
  //       if (err?.error?.statusCode === 403) {
  //         this.routerUrl.navigate(['/login']);
  //       }
  //     }
  //   );
  // }
  // Display labels (first two)
  getSelectedOfficerLabels() {
    const labels = this.selectedOfficers.slice(0, 1).map((o) => `${o.full_name}-${o.phone_number}`);
    return labels.join(", ");
  }
  isOfficerSelected(officer) {
    return this.selectedOfficers.some((o) => o.id === officer.id);
  }
  // Toggle selection
  onOfficerToggle(officer, event) {
    if (event.target.checked) {
      if (!this.isOfficerSelected(officer)) {
        this.selectedOfficers.push(officer);
      }
    } else {
      this.selectedOfficers = this.selectedOfficers.filter((o) => o.member_id !== officer.member_id);
    }
    let combinedRooms = [];
    this.selectedOfficers.forEach((officer2) => {
      if (officer2.room_no && officer2.room_no.length > 0) {
        combinedRooms.push(...officer2.room_no);
      }
    });
    const uniqueRooms = [...new Set(combinedRooms.map((room) => JSON.stringify(room)))].map((str) => JSON.parse(str));
    this.filteredRoomRanges = uniqueRooms;
    this.roomRanges = uniqueRooms;
    this.staffForm.patchValue({ higher_level_officer: this.selectedOfficers });
  }
  // Labels for Staff Hierarchy
  // getSelectedStaffHierarchyLabels(): string {
  //   const labels = this.selectedStaffHierarchies
  //     .slice(0, 1)
  //     .map((h: any) => `${h.designation}-${h.department}`);
  //   return labels.join(', ');
  // }
  getSelectedStaffHierarchyLabels() {
    const labels = (this.selectedStaffHierarchies || []).slice(0, 1).map((h) => `${h.designation}-${h.department}`);
    return labels.join(", ");
  }
  // Check if already selected
  // isStaffHierarchySelected(hierarchy: any): boolean {
  //   return this.selectedStaffHierarchies.some((h: any) => h.id === hierarchy.id);
  // }
  isStaffHierarchySelected(hierarchy) {
    if (!this.selectedStaffHierarchies || !this.selectedStaffHierarchies.length)
      return false;
    const hid = (hierarchy.id ?? hierarchy._id ?? "").toString();
    return this.selectedStaffHierarchies.some((s) => (s.id ?? s._id ?? "").toString() === hid);
  }
  // Checkbox toggle handler
  onStaffHierarchyToggle(hierarchy, event) {
    if (event.target.checked) {
      this.selectedStaffHierarchies = [hierarchy];
    } else {
      this.selectedStaffHierarchies = [];
    }
    this.staffForm.patchValue({ hierarchy: this.selectedStaffHierarchies });
  }
  syncFormValuesFromDOM() {
    const inputs = this.eRef.nativeElement.querySelectorAll("input[formControlName]");
    inputs.forEach((input) => {
      const controlName = input.getAttribute("formControlName");
      if (controlName) {
        const control = this.staffForm.get(controlName);
        if (control) {
          let domValue = input.value;
          if (controlName !== "password" && typeof domValue === "string") {
            domValue = domValue.trim();
          }
          if (control.value !== domValue) {
            control.setValue(domValue);
            control.updateValueAndValidity();
          }
        }
      }
    });
  }
  saveForm() {
    this.syncFormValuesFromDOM();
    this.alertService.clear();
    this.showalertmsg = true;
    if (this.staffForm.valid) {
      this.validateForm = false;
      this.loaderService.emitLoading();
      const formValues = this.staffForm.getRawValue();
      let officerDetails = [];
      if (formValues.higher_level_officer && formValues.higher_level_officer.length) {
        officerDetails = formValues.higher_level_officer.map((officer) => ({
          id: officer.id,
          name: officer.full_name,
          phone_number: officer.phone_number,
          department: officer.hierarchy?.map((h) => h.department) || []
        }));
      }
      let isAvailable = false;
      const selectedHierarchy = formValues.hierarchy;
      if (Array.isArray(selectedHierarchy) && this.customerHierarchy?.hierarchy?.length > 0) {
        const lowerHierarchy = this.customerHierarchy.hierarchy.find((item) => selectedHierarchy.some((selected) => item.parentId === selected.id));
        isAvailable = !!lowerHierarchy;
      }
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: { find: { member_id: this.memberId } }
      };
      this.staffListingService.getAllStaves(requestBody).subscribe({
        next: (staffList) => {
          const phoneExists = staffList.result.data.find((staff) => staff.phone_number === formValues.phone_number);
          if (phoneExists) {
            this.loaderService.emitComplete();
            this.alertService.error("Phone number is already linked with another staff.", this.alertOptions);
            return;
          }
          const payloadData = {
            email: formValues.email,
            full_name: formValues.full_name,
            phone_number: formValues.phone_number,
            // employee_id: formValues.employee_id,
            higher_level_hierarchy: formValues.higher_level_hierarchy,
            hierarchy: formValues.hierarchy,
            at_desk: formValues.at_desk,
            // Newly changed for shift time
            // shift_time: this.selectedShiftTimes,
            shift_time: this.selectedShiftTimes.map((st) => ({ label: st.label })),
            // room_no: this.selectedRooms,
            room_no: this.selectedRooms.map((st) => ({ label: st.label })),
            created_by_id: this.createdById,
            created_by_name: this.createdByName,
            is_staff_active: formValues.is_staff_active,
            member_id: this.memberId,
            role_id: formValues.role_id,
            higher_level_officer: officerDetails,
            password: formValues.password
            // Newly commnted for is_available because while logging in the staff will be available while logging out it will be unavailable
            // is_available: isAvailable,
            // Ended
            //  Newly commented because no need of fo desk 
            // front_office_desk: formValues.front_office_desk
            // End of newly commented code
          };
          const requestData = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: { staff_creation: payloadData }
          };
          this.staffService.addStaff(requestData).subscribe({
            next: (resp) => {
              this.loaderService.emitComplete();
              if (resp && resp.success === 1 && resp.status_code === 200) {
                this.staffService.clearAdminFormEvent();
                this.alertService.success(resp.message, this.alertOptions);
                setTimeout(() => this.routerUrl.navigate(["/staff-list"], {
                  state: { result: resp.message },
                  relativeTo: this.router,
                  skipLocationChange: false
                }), 1e3);
              } else if (resp && resp.success === 0) {
                if (resp.message) {
                  this.alertService.error(resp.message, this.alertOptions);
                }
              } else if (resp.message) {
                this.alertService.error(resp.message, this.alertOptions);
              } else {
                this.alertService.error("Something bad happened. Please try again!", this.alertOptions);
              }
            },
            error: (err) => {
              this.loaderService.emitComplete();
              if (err.error.statusCode === 403) {
                this.alertService.error("Session Time Out! Please login Again", this.alertOptions);
                this.routerUrl.navigate([`/login`], { skipLocationChange: false });
              } else if (err.error.message) {
                this.alertService.error(err.error.message, this.alertOptions);
              } else {
                this.alertService.error("Something bad happened. Please try again!", this.alertOptions);
              }
            }
          });
        },
        error: (err) => {
          this.loaderService.emitComplete();
          this.alertService.error("Failed to fetch existing staff. Please try again!", this.alertOptions);
        }
      });
    } else {
      this.validateForm = true;
      focusFirstInvalidField(this.eRef.nativeElement);
    }
  }
  saveFormChanges() {
    this.syncFormValuesFromDOM();
    this.editScreen = this.enableEdit;
    this.showalertmsg = true;
    this.staffForm.get("shift_time")?.setValue(this.selectedShiftTimes.length ? this.selectedShiftTimes.map((st) => ({ label: st.label })) : null);
    this.staffForm.get("room_no")?.setValue(this.selectedRooms.length ? this.selectedRooms.map((r) => ({ label: r.label })) : null);
    this.staffForm.updateValueAndValidity();
    this.updateHigherLevelOfficerValidator();
    const selectedOfficers = this.staffForm.get("higher_level_officer")?.value || [];
    let officerDetails = [];
    if (selectedOfficers.length > 0) {
      officerDetails = selectedOfficers.map((officer) => ({
        id: officer.id,
        name: officer.full_name,
        phone_number: officer.phone_number,
        department: officer.hierarchy?.map((h) => h.department) || []
      }));
    }
    if (!this.staffForm.valid) {
      this.validateForm = true;
      focusFirstInvalidField(this.eRef.nativeElement);
      return;
    }
    this.loaderService.emitLoading();
    this.validateForm = false;
    const formValues = this.staffForm.getRawValue();
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: { member_id: this.memberId } }
    };
    this.staffListingService.getAllStaves(requestBody).subscribe({
      next: (staffList) => {
        const phoneExists = staffList.result.data.find(
          (staff) => staff.phone_number === formValues.phone_number && staff.id !== Number(this.staffId)
          // exclude current staff from duplicate check
        );
        if (phoneExists) {
          this.loaderService.emitComplete();
          this.alertService.error("Phone number is already linked with another staff.", this.alertOptions);
          return;
        }
        const payloadData = __spreadProps(__spreadValues({}, this.existingStaff || {}), {
          email: formValues.email,
          full_name: formValues.full_name,
          phone_number: formValues.phone_number,
          staff_employee_number: this.staff_member_id,
          higher_level_hierarchy: formValues.higher_level_hierarchy,
          at_desk: formValues.at_desk,
          hierarchy: formValues.hierarchy,
          shift_time: this.selectedShiftTimes.length ? this.selectedShiftTimes.map((st) => ({ label: st.label })) : null,
          room_no: this.selectedRooms.length ? this.selectedRooms.map((st) => ({ label: st.label })) : null,
          is_staff_active: formValues.is_staff_active,
          role_id: formValues.role_id,
          created_by_id: this.createdById,
          created_by_name: this.createdByName,
          password: this.password
        });
        delete payloadData._id;
        delete payloadData.id;
        if (formValues.password) {
          payloadData.password = formValues.password;
        }
        if (this.showHigherLevelOfficer && this.showLowestHigherLevelOfficer && officerDetails.length) {
          payloadData.higher_level_officer = officerDetails;
        }
        const formatJson = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: { staff_updation: payloadData },
          extras: { find: { id: Number(this.staffId) } }
        };
        this.staffService.updateStaff(formatJson).subscribe({
          next: (resp) => {
            this.loaderService.emitComplete();
            if (resp && resp.success === 1 && resp.status_code === 200) {
              this.alertService.success(resp.message, this.alertOptions);
              setTimeout(() => this.routerUrl.navigate(["/staff-list"], {
                state: { result: resp.message },
                relativeTo: this.router,
                skipLocationChange: false
              }), 1e3);
            } else if (resp && resp.success === 0) {
              if (resp.message) {
                this.alertService.error(resp.message, this.alertOptions);
              }
            } else if (resp.message) {
              this.alertService.error(resp.message, this.alertOptions);
            } else {
              this.alertService.error("Something bad happened. Please try again!", this.alertOptions);
            }
          },
          error: (err) => {
            this.loaderService.emitComplete();
            if (err.error?.statusCode === 403) {
              this.alertService.error("Session Time Out! Please login Again", this.alertOptions);
              this.routerUrl.navigate([`/login`], { skipLocationChange: false });
            } else if (err.error?.message) {
              this.alertService.error(err.error.message, this.alertOptions);
            } else {
              this.alertService.error("Something bad happened. Please try again!", this.alertOptions);
            }
          }
        });
      },
      error: (err) => {
        this.loaderService.emitComplete();
        this.alertService.error("Failed to fetch existing staff. Please try again!", this.alertOptions);
      }
    });
  }
  // setInitialValues(staffId: any) {
  //   console.log('Staff ID:', staffId, this.memberId);
  //   this.staffId = staffId;
  //   const jsonObj = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: {
  //       find: {
  //         id: Number(staffId),
  //         member_id: this.memberId
  //       }
  //     }
  //   };
  //   this.loaderService.emitLoading();
  //   this.staffService.getStaffById(jsonObj).subscribe(
  //     (resp: any) => {
  //       this.loaderService.emitComplete();
  //       if (resp.success === 1 && resp.status_code === 200) {
  //         const respData = resp.result.data[0];
  //         // Patch basic info
  //         this.staffForm.patchValue({
  //           email: respData.email,
  //           full_name: respData.full_name,
  //           phone_number: respData.phone_number,
  //           is_staff_active: respData.is_staff_active,
  //           at_desk: !!respData.at_desk,
  //         });
  //         // Password handling
  //         if (respData.password) {
  //           this.password = respData.password;
  //           this.staffForm.patchValue({ password: '********' });
  //         }
  //         // Shift times and rooms
  //         this.selectedShiftTimes = respData.shift_time || [];
  //         this.staffForm.get('shift_time')?.setValue(
  //           this.selectedShiftTimes.length ? this.selectedShiftTimes.map(st => ({ label: st.label })) : null
  //         );
  //         this.selectedRooms = respData.room_no || [];
  //         this.staffForm.get('room_no')?.setValue(
  //           this.selectedRooms.length ? this.selectedRooms.map(r => ({ label: r.label })) : null
  //         );
  //         // Staff member ID
  //         this.staff_member_id = respData.staff_employee_number;
  //         // fetch all staff to populate officersData
  //         const requestBody = {
  //           domain_name: DOMAIN_NAME,
  //           user_id: USER_ID,
  //           extras: { find: { member_id: this.memberId } }
  //         };
  //         this.staffListingService.getAllStaves(requestBody).subscribe(
  //           (staffResp: any) => {
  //             if (staffResp?.success === 1 && staffResp.status_code === 200) {
  //               this.officersData = staffResp.result.data || [];
  //               // --- Higher Level Officers (multi-select) ---
  //               if (respData.higher_level_officer && Array.isArray(respData.higher_level_officer)) {
  //                 this.showHigherLevelOfficer = true;
  //                 this.selectedOfficers = respData.higher_level_officer.map((officer: any) => {
  //                   const matched = this.officersData.find((o: any) => o.id === officer.id);
  //                   return matched || officer;
  //                 });
  //                 this.staffForm.patchValue({ higher_level_officer: this.selectedOfficers });
  //                 this.showInitalHigherLevelOfficer = true;
  //               } else {
  //                 this.showHigherLevelOfficer = false;
  //                 this.selectedOfficers = [];
  //                 this.staffForm.patchValue({ higher_level_officer: [] });
  //               }
  //               // Update officer validator
  //               this.updateHigherLevelOfficerValidator();
  //             }
  //           },
  //           (err) => {
  //             console.error('Error fetching all staff for officers:', err);
  //           }
  //         );
  //         // --- Higher Level Hierarchy (multi-select) ---
  //         if (respData.higher_level_hierarchy && Array.isArray(respData.higher_level_hierarchy)) {
  //           this.selectedHierarchies = respData.higher_level_hierarchy.map((h: any) =>
  //             this.supervisorList?.find((s: any) => s.id === h.id) || h
  //           );
  //           this.staffForm.patchValue({ higher_level_hierarchy: this.selectedHierarchies });
  //           // Fetch child hierarchy for all selected supervisors
  //           const selectedIds = this.selectedHierarchies.map((h: any) => h.id);
  //           this.getChildHierarchy(selectedIds, respData);
  //         } else {
  //           this.selectedHierarchies = [];
  //           this.staffForm.patchValue({ higher_level_hierarchy: [] });
  //         }
  //       } else {
  //         this.alertService.error('Something bad happened. Please try again!', this.alertOptions);
  //       }
  //     },
  //     (err) => {
  //       this.loaderService.emitComplete();
  //       if (err.error?.statusCode === 403) {
  //         this.alertService.error('Session Time Out! Please login Again', this.alertOptions);
  //         this.routerUrl.navigate(['/login']);
  //       } else {
  //         this.alertService.error(err.error?.message || 'Something bad happened!', this.alertOptions);
  //       }
  //     }
  //   );
  // }
  getRoles() {
    const memberId = this.memberId || this.localStorageService.get("MemberId");
    if (!memberId || memberId === "undefined" || memberId === "null") {
      return;
    }
    this.staffService.getAllRoles(memberId).subscribe({
      next: (resp) => {
        const roles = resp?.result?.data || [];
        this.roleList = roles.filter((role) => role.is_active !== false).map((role) => __spreadProps(__spreadValues({}, role), {
          id: Number(role.id),
          name: role.name || role.role_name
        }));
        this.applySavedRole();
      },
      error: (err) => {
        console.error("Error fetching roles", err);
        this.roleList = [];
      }
    });
  }
  applySavedRole() {
    if (this.staffRoleId == null) {
      return;
    }
    this.staffForm.patchValue({ role_id: this.staffRoleId });
  }
  setInitialValues(staffId) {
    this.staffId = staffId;
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: { id: Number(staffId), member_id: this.memberId }
      }
    };
    this.staffService.getStaffById(jsonObj).subscribe((resp) => {
      this.isPageLoading = false;
      if (resp.success === 1 && resp.status_code === 200) {
        const respData = resp.result.data[0];
        this.existingStaff = respData;
        const savedRoleId = respData?.role_id ?? respData?.["role-id"];
        this.staffRoleId = savedRoleId != null && savedRoleId !== "" ? Number(savedRoleId) : null;
        this.staffForm.patchValue({
          email: respData?.email,
          full_name: respData?.full_name,
          phone_number: respData?.phone_number,
          is_staff_active: respData?.is_staff_active,
          at_desk: !!respData?.at_desk,
          role_id: this.staffRoleId
        });
        this.applySavedRole();
        if (respData?.password) {
          this.password = respData?.password;
          this.staffForm.patchValue({ password: "" });
        }
        this.selectedShiftTimes = respData?.shift_time || [];
        this.staffForm.get("shift_time")?.setValue(this.selectedShiftTimes.length ? this.selectedShiftTimes.map((st) => ({ label: st.label })) : null);
        this.selectedRooms = respData?.room_no || [];
        this.staffForm.get("room_no")?.setValue(this.selectedRooms.length ? this.selectedRooms.map((r) => ({ label: r.label })) : null);
        this.staff_member_id = respData?.staff_employee_number;
        const requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          extras: { find: { member_id: this.memberId } }
        };
        this.staffListingService.getAllStaves(requestBody).subscribe((staffResp) => {
          if (staffResp?.success === 1 && staffResp.status_code === 200) {
            this.officersData = staffResp.result.data || [];
            if (respData?.higher_level_officer) {
              const rawOfficer = respData.higher_level_officer;
              const officerArr = Array.isArray(rawOfficer) ? rawOfficer : [rawOfficer];
              this.showHigherLevelOfficer = true;
              this.selectedOfficers = officerArr.map((officer) => {
                const matched = this.officersData.find((o) => (o.id ?? o._id) === (officer.id ?? officer._id));
                return matched || officer;
              });
              this.staffForm.patchValue({ higher_level_officer: this.selectedOfficers });
              this.showInitalHigherLevelOfficer = true;
            } else {
              this.showHigherLevelOfficer = false;
              this.selectedOfficers = [];
              this.staffForm.patchValue({ higher_level_officer: [] });
            }
            this.updateHigherLevelOfficerValidator();
          }
        }, (err) => {
          console.error("Error fetching all staff for officers:", err);
        });
        if (respData?.higher_level_hierarchy) {
          const rawHierarchy = respData.higher_level_hierarchy;
          const hierarchyArr = Array.isArray(rawHierarchy) ? rawHierarchy : [rawHierarchy];
          const mappedHierarchies = hierarchyArr.map((h) => this.supervisorList?.find((s) => (s.id ?? s._id ?? "").toString() === (h.id ?? h._id ?? "").toString()) || h);
          this.selectedHierarchies = mappedHierarchies.slice(0, 1);
          this.staffForm.patchValue({ higher_level_hierarchy: this.selectedHierarchies });
          if (!this.isViewMode) {
            this.staffForm.get("higher_level_hierarchy")?.enable({ emitEvent: false });
          }
          const selectedIds = this.selectedHierarchies.map((h) => h.id ?? h._id);
          this.getChildHierarchy(selectedIds, respData);
        } else {
          this.selectedHierarchies = [];
          this.staffForm.patchValue({ higher_level_hierarchy: [] });
        }
      } else {
        this.alertService.error("Something bad happened. Please try again!", this.alertOptions);
      }
    }, (err) => {
      this.isPageLoading = false;
      if (err.error?.statusCode === 403) {
        this.alertService.error("Session Time Out! Please login Again", this.alertOptions);
        this.routerUrl.navigate(["/login"]);
      } else {
        this.alertService.error(err.error?.message || "Something bad happened!", this.alertOptions);
      }
    });
  }
  getCustomerHierarchy() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      "extras": {
        "find": {
          // Newly added for getting member id for customer type
          // "customer_id": Number(this.hotelId)
          "member_id": this.localStorageService.get("MemberId")
        }
      }
    };
    this.hierarchyService.getAllHierarchy(requestBody).subscribe((resp) => {
      if (resp?.success === 1 && resp.status_code === 200) {
        this.customerHierarchy = resp.result.data[0];
        this.customerHierarchydata = resp.result.data[0];
        this.hierarchyParentIds = [
          ...new Set(this.customerHierarchydata?.hierarchy.map((item) => item.parentId).filter((id) => id != null))
        ];
        this.supervisorList = this.customerHierarchydata?.hierarchy.filter((item) => this.hierarchyParentIds.includes(item.id) || !item.parentId && item.parentId !== 0 && !item.parent_id && item.parent_id !== 0);
        if (this.isFirstStaff && this.dh) {
          const supervisorObj = this.supervisorList?.find((s) => s.designation === this.dh.designation && s.department === this.dh.department);
          this.selectedHierarchies = supervisorObj ? [supervisorObj] : [];
          this.staffForm.patchValue({
            higher_level_hierarchy: this.selectedHierarchies
          });
          const includesLowest = this.selectedHierarchies.some((h) => !h.parentId && h.parentId !== 0 && !h.parent_id && h.parent_id !== 0);
          this.showLowestHigherLevelOfficer = !includesLowest;
          this.staffForm.get("higher_level_officer")?.clearValidators();
          this.staffForm.get("higher_level_officer")?.updateValueAndValidity();
          this.supervisorChildList = this.customerHierarchy.hierarchy.filter((item) => this.selectedHierarchies.some((parent) => parent.id === item.parentId));
          this.selectedStaffHierarchies = [];
          this.staffForm.patchValue({ hierarchy: [] });
        }
      } else {
        const message = resp?.message || "Something bad happened. Please try again!";
        this.alertService.error(message, this.alertOptions);
      }
    }, (err) => {
      const errorMsg = err?.error?.message || "Something bad happened. Please try again!";
      this.alertService.error(errorMsg, this.alertOptions);
      if (err?.error?.statusCode === 403) {
        this.routerUrl.navigate(["/login"], { skipLocationChange: false });
      }
    });
  }
  // Close dropdowns when clicking anywhere outside
  // @HostListener('document:mousedown', ['$event'])
  onDocumentClick(event) {
    this.closeAllDropdowns();
  }
  toggleDropdown(event, dropdownName) {
    event.stopPropagation();
    const prop = `${dropdownName}DropdownOpen`;
    const isAlreadyOpen = this[prop];
    this.closeAllDropdowns();
    if (!isAlreadyOpen) {
      this[prop] = true;
    }
  }
  closeAllDropdowns() {
    this.hierarchyDropdownOpen = false;
    this.staffHierarchyDropdownOpen = false;
    this.officerDropdownOpen = false;
    this.roomDropdownOpen = false;
    this.shiftDropdownOpen = false;
  }
  clearError(controlName) {
    this.validateForm = false;
    this.staffForm.get(controlName)?.markAsPristine();
  }
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }
  isPasswordToggleDisabled() {
    if (this.isViewMode) {
      return true;
    }
    const passwordVal = this.staffForm?.get("password")?.value;
    if (this.enableEdit) {
      return !passwordVal || passwordVal === "********";
    }
    return !passwordVal;
  }
  static \u0275fac = function StaffComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(StaffService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(HierarchyDetailService), \u0275\u0275directiveInject(StaffListingService), \u0275\u0275directiveInject(HierarchyService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StaffComponent, selectors: [["app-staff"]], hostBindings: function StaffComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("click", function StaffComponent_click_HostBindingHandler($event) {
        return ctx.onDocumentClick($event);
      }, false, \u0275\u0275resolveDocument);
    }
  }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 12, vars: 6, consts: [["isActivatedCheckbox", ""], [1, "main"], [1, "centered-container"], [1, "container"], [1, "fw-bolder", 2, "margin-bottom", "0"], [2, "color", "#9E9E9E", "font-size", "14px", "margin-bottom", "1%"], ["class", "d-flex flex-column justify-content-center align-items-center", "style", "height: 400px; width: 100%;", 4, "ngIf"], [3, "formGroup", 4, "ngIf"], ["class", "row my-4  me-1", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center;", 4, "ngIf"], [1, "d-flex", "flex-column", "justify-content-center", "align-items-center", 2, "height", "400px", "width", "100%"], ["role", "status", 1, "spinner-border", 2, "width", "3rem", "height", "3rem", "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "fw-semibold", 2, "color", "#800020"], [3, "formGroup"], [1, "row"], [1, "col-md-4", "form-group"], [1, "fw-semibold", 2, "font-size", "15px"], [1, "text-danger"], ["type", "text", "formControlName", "email", 1, "form-control", "shadow-none", 2, "background-color", "white !important", 3, "input"], ["class", "invalid-feedback", 4, "ngIf"], ["placeholder", "Elakkiya", 1, "fw-semibold", 2, "font-size", "14px"], ["type", "text", "formControlName", "full_name", 1, "form-control", "shadow-none", 2, "background-color", "white !important", 3, "input"], [1, "fw-semibold", 2, "font-size", "14px"], ["type", "tel", "placeholder", "+91", "formControlName", "phone_number", 1, "form-control", "shadow-none", 2, "background-color", "white !important", 3, "keypress", "input"], [1, "row", "mt-3"], ["class", "col-md-4 form-group", 4, "ngIf"], [1, "col-md-4", "mb-4", "form-group", "pb-3"], [2, "position", "relative"], ["tabindex", "-1", 2, "border", "1px solid #ccc", "padding", "6px", "border-radius", "5px", "background", "white", 3, "click", "ngClass", "ngStyle"], [1, "mb-0", 2, "font-size", "15px"], [4, "ngIf"], [1, "fa", "fa-chevron-down", "mt-2", "float-end", 2, "font-size", "10px"], ["style", "position: absolute; top: 100%; left: 0; width: 100%; border: 1px solid #ccc; background: white; z-index: 1000; max-height: 200px; overflow-y: auto; margin-top: 2px; border-radius: 5px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);", 3, "click", 4, "ngIf"], ["class", "invalid-feedback d-block", 4, "ngIf"], ["style", "position: absolute; top: 100%; left: 0; width: 100%; border: 1px solid #ccc; background: white; z-index: 1000; max-height: 220px; overflow-y: auto; margin-top: 2px; border-radius: 5px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);", 3, "click", 4, "ngIf"], ["formControlName", "at_desk", 1, "form-control", "shadow-none", 2, "appearance", "auto", "background-color", "white !important", 3, "change", "click"], ["value", "", "disabled", "", 2, "font-size", "14px"], [3, "ngValue"], ["class", "col-md-4 mb-4 form-group pb-3", 4, "ngIf"], [1, "row", "border-bottom"], ["class", "text-danger", 4, "ngIf"], ["class", "fw-medium text-muted", 4, "ngIf"], [1, "input-group"], ["placeholder", "********", "formControlName", "password", 1, "form-control", "shadow-none", 2, "background-color", "white !important", "height", "38px", 3, "type"], ["class", "input-group-text bg-white", "style", "border-left: none; display: flex; align-items: center; height: 38px;", 3, "ngStyle", "click", 4, "ngIf"], ["class", "text-muted d-block mt-1", "style", "font-size: 11.5px; line-height: 1.3;", 4, "ngIf"], ["formControlName", "role_id", 1, "form-control", "shadow-none", 2, "appearance", "auto", "background-color", "white !important", 3, "change", "click"], ["disabled", "", 3, "ngValue"], [3, "ngValue", 4, "ngFor", "ngForOf"], [1, "fw-bolder", "mt-3", 2, "margin-bottom", "0"], [1, "col-md-4"], [1, "fw-semibold", "mt-3", 2, "font-size", "14px"], ["type", "text", "readonly", "", 1, "form-control", "mb-4", "shadow-none", 2, "color", "#8F9899", "font-size", "14px", 3, "value"], [1, "row", "mt-4", "form-group"], [2, "display", "flex", "align-items", "center", "border", "1px solid #ddd", "padding", "5px 10px", "border-radius", "10px", "width", "16%"], [2, "font-weight", "600", "font-size", "14px"], ["type", "checkbox", "formControlName", "is_staff_active", "hidden", ""], [3, "click", "ngClass", "ngStyle"], [1, "invalid-feedback"], ["type", "text", "readonly", "", 1, "form-control", "shadow-none", 2, "background-color", "white !important", "cursor", "not-allowed", 3, "value"], [2, "position", "absolute", "top", "100%", "left", "0", "width", "100%", "border", "1px solid #ccc", "background", "white", "z-index", "1000", "max-height", "200px", "overflow-y", "auto", "margin-top", "2px", "border-radius", "5px", "box-shadow", "0 4px 6px rgba(0,0,0,0.1)", 3, "click"], ["style", "padding: 6px 12px; text-align: center; color: #9E9E9E; font-size: 14px;", 4, "ngIf"], ["style", "padding: 6px 8px; display: flex; align-items: flex-start;", 4, "ngFor", "ngForOf"], [2, "padding", "6px 12px", "text-align", "center", "color", "#9E9E9E", "font-size", "14px"], [2, "padding", "6px 8px", "display", "flex", "align-items", "flex-start"], ["type", "radio", "name", "higher_level_hierarchy", 2, "margin-top", "4px", "flex-shrink", "0", 3, "change", "checked"], [2, "margin-left", "8px", "margin-bottom", "0", "font-size", "14px", "line-height", "1.4"], [1, "invalid-feedback", "d-block"], [2, "position", "absolute", "top", "100%", "left", "0", "width", "100%", "border", "1px solid #ccc", "background", "white", "z-index", "1000", "max-height", "220px", "overflow-y", "auto", "margin-top", "2px", "border-radius", "5px", "box-shadow", "0 4px 6px rgba(0,0,0,0.1)", 3, "click"], ["type", "radio", "name", "staff_hierarchy", 2, "margin-top", "4px", "flex-shrink", "0", 3, "change", "checked"], ["type", "checkbox", 2, "margin-top", "4px", "flex-shrink", "0", 3, "change", "checked"], [1, "fw-medium", "text-muted"], [1, "input-group-text", "bg-white", 2, "border-left", "none", "display", "flex", "align-items", "center", "height", "38px", 3, "click", "ngStyle"], [3, "ngClass"], [1, "text-muted", "d-block", "mt-1", 2, "font-size", "11.5px", "line-height", "1.3"], [1, "row", "my-4", "me-1"], [1, "col-md-12", "d-flex", "justify-content-end"], [1, "col-md-2"], [1, "btn", "w-100", "fw-semibold", 2, "color", "#4E4E4E", "background-color", "#C6C6C6", 3, "click"], ["class", "col-md-2", 4, "ngIf"], [1, "btn", "w-100", "ms-2", "fw-semibold", "save_bt", 2, "color", "white", "background-color", "#800020", 3, "click", "disabled", "ngStyle"], [1, "btn", "ms-2", "fw-semibold", "save_bt", 2, "color", "white", "background-color", "#800020", 3, "click", "disabled", "ngStyle"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center"], [2, "background", "white", "padding", "30px", "border-radius", "15px", "width", "450px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [2, "margin-bottom", "10px", "font-size", "20px", "font-weight", "bold"], [2, "display", "flex", "justify-content", "space-around"], [2, "padding", "12px", "background", "#E1E2EB", "color", "black", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"], [2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"]], template: function StaffComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "h5", 4);
      \u0275\u0275text(5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 5);
      \u0275\u0275text(7);
      \u0275\u0275elementEnd();
      \u0275\u0275template(8, StaffComponent_div_8_Template, 6, 0, "div", 6)(9, StaffComponent_form_9_Template, 129, 92, "form", 7);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(10, StaffComponent_div_10_Template, 7, 2, "div", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275template(11, StaffComponent_div_11_Template, 9, 0, "div", 9);
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", ctx.isViewMode ? "View Staff" : ctx.enableEdit ? "Edit Staff" : "Create New Staff", " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.isViewMode ? "View Staff Details" : ctx.enableEdit ? "Update Staff" : "Create Staff", " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isPageLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isPageLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isPageLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isExitModalOpen);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, NgStyle, AlertsComponent, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 96%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 0.5rem !important;\n}\ninput[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\nbutton[_ngcontent-%COMP%] {\n  border: none;\n  border-radius: 5px;\n  font-weight: 600;\n}\n.cancel_bt[_ngcontent-%COMP%] {\n  background: #C6C6C6;\n  color: #4E4E4E;\n}\n.save_bt[_ngcontent-%COMP%] {\n  background: #800020;\n  color: white;\n}\n.form-control[_ngcontent-%COMP%]:disabled, \ninput[disabled][_ngcontent-%COMP%], \nselect[disabled][_ngcontent-%COMP%], \ntextarea[disabled][_ngcontent-%COMP%] {\n  background-color: #f5f5f5 !important;\n  cursor: not-allowed;\n  opacity: 0.8;\n}\ninput[_ngcontent-%COMP%]::placeholder {\n  color: #808091;\n  font-size: 14px;\n}\n.bi-toggle-on[_ngcontent-%COMP%] {\n  color: #1AA080;\n}\n.bi-toggle-off[_ngcontent-%COMP%] {\n  color: rgb(212, 14, 14);\n}\n.btn[_ngcontent-%COMP%]:disabled, \n.save_bt[_ngcontent-%COMP%]:disabled {\n  background: #b35a78;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.disabled-dropdown[_ngcontent-%COMP%] {\n  cursor: not-allowed !important;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=staff.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StaffComponent, { className: "StaffComponent", filePath: "src\\app\\user-access\\staff\\staff.component.ts", lineNumber: 29 });
})();

// src/app/user-access/staff/staff-routing.module.ts
var routes = [
  { path: "staff", component: StaffComponent },
  { path: "staff/:id", component: StaffComponent }
];
var StaffRoutingModule = class _StaffRoutingModule {
  static \u0275fac = function StaffRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _StaffRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/user-access/staff/staff.module.ts
var StaffModule = class _StaffModule {
  static \u0275fac = function StaffModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _StaffModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    StaffRoutingModule
  ] });
};
export {
  StaffModule
};
//# sourceMappingURL=chunk-YT3VO4YS.js.map
