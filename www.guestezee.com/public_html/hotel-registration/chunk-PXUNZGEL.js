import {
  DepartmentListComponent
} from "./chunk-MLD7CZK4.js";
import {
  ServiceSettingsComponent
} from "./chunk-QNKXG5UC.js";
import "./chunk-43S2CTOA.js";
import "./chunk-BBBZIEFH.js";
import "./chunk-V4XB4OBJ.js";
import {
  focusFirstInvalidField
} from "./chunk-QI53ZYLH.js";
import {
  PermissionService
} from "./chunk-FLXFRSRE.js";
import {
  HotelEnrollmentTabviewService
} from "./chunk-VIKVXB47.js";
import {
  ProfileService
} from "./chunk-YDAI2WXK.js";
import {
  LoaderService
} from "./chunk-6NCVMJYT.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  NgSelectOption,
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
  DOMAIN_NAME,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  CommonModule,
  ElementRef,
  NgClass,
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
import {
  __async,
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/settings/settings.component.ts
function SettingsComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div", 6);
    \u0275\u0275element(3, "i", 18);
    \u0275\u0275elementStart(4, "div")(5, "h6", 8);
    \u0275\u0275text(6, "Room No's");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 9);
    \u0275\u0275text(8, "Manage room numbers");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 19)(10, "i", 20);
    \u0275\u0275listener("click", function SettingsComponent_div_4_Template_i_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.canReadSystemSettings ? ctx_r1.viewRoomNumbers() : null);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "i", 21);
    \u0275\u0275listener("click", function SettingsComponent_div_4_Template_i_click_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.canModifySystemSettings ? ctx_r1.openRoomModal() : null);
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275styleProp("opacity", ctx_r1.canReadSystemSettings ? 1 : 0.4)("cursor", ctx_r1.canReadSystemSettings ? "pointer" : "not-allowed")("pointer-events", ctx_r1.canReadSystemSettings ? "auto" : "auto");
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r1.canModifySystemSettings ? 1 : 0.4)("cursor", ctx_r1.canModifySystemSettings ? "pointer" : "not-allowed")("pointer-events", ctx_r1.canModifySystemSettings ? "auto" : "auto");
  }
}
function SettingsComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div", 6);
    \u0275\u0275element(3, "i", 22);
    \u0275\u0275elementStart(4, "div")(5, "h6", 8);
    \u0275\u0275text(6, "Shift Timings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 9);
    \u0275\u0275text(8, "Duration of shift");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 19)(10, "i", 20);
    \u0275\u0275listener("click", function SettingsComponent_div_5_Template_i_click_10_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.canReadSystemSettings ? ctx_r1.viewShiftTimings() : null);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "i", 21);
    \u0275\u0275listener("click", function SettingsComponent_div_5_Template_i_click_11_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.canModifySystemSettings ? ctx_r1.openDurationModal() : null);
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275styleProp("opacity", ctx_r1.canReadSystemSettings ? 1 : 0.4)("cursor", ctx_r1.canReadSystemSettings ? "pointer" : "not-allowed")("pointer-events", ctx_r1.canReadSystemSettings ? "auto" : "auto");
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r1.canModifySystemSettings ? 1 : 0.4)("cursor", ctx_r1.canModifySystemSettings ? "pointer" : "not-allowed")("pointer-events", ctx_r1.canModifySystemSettings ? "auto" : "auto");
  }
}
function SettingsComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div", 6);
    \u0275\u0275element(3, "i", 23);
    \u0275\u0275elementStart(4, "div")(5, "h6", 8);
    \u0275\u0275text(6, "Late Checkout");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 9);
    \u0275\u0275text(8, "Enable late checkout requirement");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 24)(10, "input", 25);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_div_6_Template_input_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.lateCheckoutRequired, $event) || (ctx_r1.lateCheckoutRequired = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function SettingsComponent_div_6_Template_input_change_10_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onLateCheckoutToggle());
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275styleProp("cursor", ctx_r1.canModifySystemSettings ? "pointer" : "not-allowed");
    \u0275\u0275advance();
    \u0275\u0275styleProp("cursor", ctx_r1.canModifySystemSettings ? "pointer" : "not-allowed")("pointer-events", "auto");
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.lateCheckoutRequired);
    \u0275\u0275property("disabled", !ctx_r1.canModifySystemSettings);
  }
}
function SettingsComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div", 6);
    \u0275\u0275element(3, "i", 26);
    \u0275\u0275elementStart(4, "div")(5, "h6", 8);
    \u0275\u0275text(6, "SOS Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 9);
    \u0275\u0275text(8, "Manage SOS contact number");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 19)(10, "i", 27);
    \u0275\u0275listener("click", function SettingsComponent_div_7_Template_i_click_10_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openSosModal());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "i", 28);
    \u0275\u0275listener("click", function SettingsComponent_div_7_Template_i_click_11_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openSosModal());
    });
    \u0275\u0275elementEnd()()()();
  }
}
function SettingsComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div", 6);
    \u0275\u0275element(3, "i", 29);
    \u0275\u0275elementStart(4, "div")(5, "h6", 8);
    \u0275\u0275text(6, "Desk Phone Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 9);
    \u0275\u0275text(8, "Manage desk contact numbers");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 19)(10, "i", 27);
    \u0275\u0275listener("click", function SettingsComponent_div_8_Template_i_click_10_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDeskPhoneModal());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "i", 28);
    \u0275\u0275listener("click", function SettingsComponent_div_8_Template_i_click_11_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDeskPhoneModal());
    });
    \u0275\u0275elementEnd()()()();
  }
}
function SettingsComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div", 6);
    \u0275\u0275element(3, "i", 30);
    \u0275\u0275elementStart(4, "div")(5, "h6", 8);
    \u0275\u0275text(6, "Food Timing");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 9);
    \u0275\u0275text(8, "Manage breakfast, lunch and dinner timings");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 19)(10, "i", 27);
    \u0275\u0275listener("click", function SettingsComponent_div_9_Template_i_click_10_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openFoodTimingModal());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "i", 28);
    \u0275\u0275listener("click", function SettingsComponent_div_9_Template_i_click_11_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openFoodTimingModal());
    });
    \u0275\u0275elementEnd()()()();
  }
}
function SettingsComponent_div_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 32)(2, "div", 33)(3, "h2", 34);
    \u0275\u0275text(4, "Help");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "i", 35);
    \u0275\u0275listener("click", function SettingsComponent_div_50_Template_i_click_5_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeHelpModal());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 36)(7, "p", 37);
    \u0275\u0275text(8, "Contact us");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 38);
    \u0275\u0275element(10, "i", 39);
    \u0275\u0275elementStart(11, "a", 40);
    \u0275\u0275text(12, "8122693950");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "p", 41);
    \u0275\u0275element(14, "i", 42);
    \u0275\u0275elementStart(15, "a", 43);
    \u0275\u0275text(16, "enquiry@guestezee.com");
    \u0275\u0275elementEnd()()()()();
  }
}
function SettingsComponent_div_51_div_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password is required. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_51_div_12_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password can't be less than 6 characters long. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_51_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275template(1, SettingsComponent_div_51_div_12_div_1_Template, 2, 0, "div", 62)(2, SettingsComponent_div_51_div_12_div_2_Template, 2, 0, "div", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordUpdateForm.controls["current_password"].errors == null ? null : ctx_r1.passwordUpdateForm.controls["current_password"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordUpdateForm.controls["current_password"].errors == null ? null : ctx_r1.passwordUpdateForm.controls["current_password"].errors["minlength"]);
  }
}
function SettingsComponent_div_51_div_18_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password is required. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_51_div_18_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password can't be less than 6 characters long. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_51_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275template(1, SettingsComponent_div_51_div_18_div_1_Template, 2, 0, "div", 62)(2, SettingsComponent_div_51_div_18_div_2_Template, 2, 0, "div", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordUpdateForm.controls["new_password"].errors == null ? null : ctx_r1.passwordUpdateForm.controls["new_password"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordUpdateForm.controls["new_password"].errors == null ? null : ctx_r1.passwordUpdateForm.controls["new_password"].errors["minlength"]);
  }
}
function SettingsComponent_div_51_div_24_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password is required. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_51_div_24_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password can't be less than 6 characters long. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_51_div_24_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "New Password and Confirm Password do not match");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_51_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275template(1, SettingsComponent_div_51_div_24_div_1_Template, 2, 0, "div", 62)(2, SettingsComponent_div_51_div_24_div_2_Template, 2, 0, "div", 62)(3, SettingsComponent_div_51_div_24_div_3_Template, 2, 0, "div", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordUpdateForm.controls["confirm_password"].errors == null ? null : ctx_r1.passwordUpdateForm.controls["confirm_password"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordUpdateForm.controls["confirm_password"].errors == null ? null : ctx_r1.passwordUpdateForm.controls["confirm_password"].errors["minlength"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordUpdateForm.controls["confirm_password"].errors == null ? null : ctx_r1.passwordUpdateForm.controls["confirm_password"].errors["matchError"]);
  }
}
function SettingsComponent_div_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 45)(2, "div", 46)(3, "h2", 47);
    \u0275\u0275text(4, "Change Password");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "img", 48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "form", 49)(7, "div", 50)(8, "h6", 51);
    \u0275\u0275text(9, "Current Password");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 52);
    \u0275\u0275elementStart(11, "i", 53);
    \u0275\u0275listener("click", function SettingsComponent_div_51_Template_i_click_11_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.togglePasswordVisibility("current"));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, SettingsComponent_div_51_div_12_Template, 3, 2, "div", 54);
    \u0275\u0275elementStart(13, "div", 55)(14, "h6", 51);
    \u0275\u0275text(15, "New Password");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "input", 56);
    \u0275\u0275elementStart(17, "i", 53);
    \u0275\u0275listener("click", function SettingsComponent_div_51_Template_i_click_17_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.togglePasswordVisibility("new"));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(18, SettingsComponent_div_51_div_18_Template, 3, 2, "div", 54);
    \u0275\u0275elementStart(19, "div", 55)(20, "h6", 51);
    \u0275\u0275text(21, "Confirm Password");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "input", 57);
    \u0275\u0275elementStart(23, "i", 53);
    \u0275\u0275listener("click", function SettingsComponent_div_51_Template_i_click_23_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.togglePasswordVisibility("confirm"));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(24, SettingsComponent_div_51_div_24_Template, 4, 3, "div", 54);
    \u0275\u0275elementStart(25, "div", 58)(26, "button", 59);
    \u0275\u0275listener("click", function SettingsComponent_div_51_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closePasswordModal());
    });
    \u0275\u0275text(27, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "button", 60);
    \u0275\u0275listener("click", function SettingsComponent_div_51_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.savePasswordChanges());
    });
    \u0275\u0275text(29, " Save ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("formGroup", ctx_r1.passwordUpdateForm);
    \u0275\u0275advance(4);
    \u0275\u0275property("type", ctx_r1.showCurrentPassword ? "text" : "password");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.showCurrentPassword ? "fa fa-eye eye-icon" : "fa fa-eye-slash eye-icon");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordUpdateForm.controls["current_password"].invalid && ctx_r1.passwordUpdateForm.controls["current_password"].touched);
    \u0275\u0275advance(4);
    \u0275\u0275property("type", ctx_r1.showNewPassword ? "text" : "password");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.showNewPassword ? "fa fa-eye eye-icon" : "fa fa-eye-slash eye-icon");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordUpdateForm.controls["new_password"].invalid && ctx_r1.passwordUpdateForm.controls["new_password"].touched);
    \u0275\u0275advance(4);
    \u0275\u0275property("type", ctx_r1.showConfirmPassword ? "text" : "password");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.showConfirmPassword ? "fa fa-eye eye-icon" : "fa fa-eye-slash eye-icon");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordUpdateForm.controls["confirm_password"].invalid && ctx_r1.passwordUpdateForm.controls["confirm_password"].touched);
  }
}
function SettingsComponent_div_52_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 76)(1, "div", 77);
    \u0275\u0275text(2, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 78);
    \u0275\u0275text(4, "Start");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "div", 79);
    \u0275\u0275elementStart(6, "div", 78);
    \u0275\u0275text(7, "End");
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "div", 79);
    \u0275\u0275elementStart(9, "div", 80);
    \u0275\u0275text(10, "Label");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 81);
    \u0275\u0275text(12, "Action");
    \u0275\u0275elementEnd()();
  }
}
function SettingsComponent_div_52_div_8_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 93);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r13 = \u0275\u0275nextContext().index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2022 ", ctx_r1.shiftRowErrors[i_r13], " ");
  }
}
function SettingsComponent_div_52_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 82)(1, "div", 83)(2, "input", 84);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_div_52_div_8_Template_input_ngModelChange_2_listener($event) {
      const shift_r12 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(shift_r12.id, $event) || (shift_r12.id = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function SettingsComponent_div_52_div_8_Template_input_input_2_listener() {
      const i_r13 = \u0275\u0275restoreView(_r11).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.validateId(i_r13));
    })("keypress", function SettingsComponent_div_52_div_8_Template_input_keypress_2_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.allowOnlyAlphanumeric($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 85);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_div_52_div_8_Template_input_ngModelChange_3_listener($event) {
      const shift_r12 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(shift_r12.startTime, $event) || (shift_r12.startTime = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function SettingsComponent_div_52_div_8_Template_input_input_3_listener() {
      const i_r13 = \u0275\u0275restoreView(_r11).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.validateTime(i_r13, "start"));
    })("keypress", function SettingsComponent_div_52_div_8_Template_input_keypress_3_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.restrictTimeInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "select", 86);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_div_52_div_8_Template_select_ngModelChange_4_listener($event) {
      const shift_r12 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(shift_r12.startMeridian, $event) || (shift_r12.startMeridian = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function SettingsComponent_div_52_div_8_Template_select_change_4_listener() {
      const i_r13 = \u0275\u0275restoreView(_r11).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.clearShiftRowError(i_r13);
      return \u0275\u0275resetView(ctx_r1.checkAtLeastOneShift());
    });
    \u0275\u0275elementStart(5, "option", 87);
    \u0275\u0275text(6, "AM");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "option", 88);
    \u0275\u0275text(8, "PM");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "input", 85);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_div_52_div_8_Template_input_ngModelChange_9_listener($event) {
      const shift_r12 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(shift_r12.endTime, $event) || (shift_r12.endTime = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function SettingsComponent_div_52_div_8_Template_input_input_9_listener() {
      const i_r13 = \u0275\u0275restoreView(_r11).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.validateTime(i_r13, "end"));
    })("keypress", function SettingsComponent_div_52_div_8_Template_input_keypress_9_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.restrictTimeInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "select", 86);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_div_52_div_8_Template_select_ngModelChange_10_listener($event) {
      const shift_r12 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(shift_r12.endMeridian, $event) || (shift_r12.endMeridian = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function SettingsComponent_div_52_div_8_Template_select_change_10_listener() {
      const i_r13 = \u0275\u0275restoreView(_r11).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.clearShiftRowError(i_r13);
      return \u0275\u0275resetView(ctx_r1.checkAtLeastOneShift());
    });
    \u0275\u0275elementStart(11, "option", 87);
    \u0275\u0275text(12, "AM");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "option", 88);
    \u0275\u0275text(14, "PM");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "input", 89);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_div_52_div_8_Template_input_ngModelChange_15_listener($event) {
      const shift_r12 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(shift_r12.label, $event) || (shift_r12.label = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function SettingsComponent_div_52_div_8_Template_input_input_15_listener() {
      const i_r13 = \u0275\u0275restoreView(_r11).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.clearShiftRowError(i_r13);
      return \u0275\u0275resetView(ctx_r1.checkAtLeastOneShift());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 90);
    \u0275\u0275listener("click", function SettingsComponent_div_52_div_8_Template_button_click_16_listener() {
      const i_r13 = \u0275\u0275restoreView(_r11).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeShift(i_r13));
    });
    \u0275\u0275element(17, "i", 91);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(18, SettingsComponent_div_52_div_8_div_18_Template, 2, 1, "div", 92);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const shift_r12 = ctx.$implicit;
    const i_r13 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-invalid", ctx_r1.shiftRowErrors[i_r13] ? "true" : null);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", shift_r12.id);
    \u0275\u0275property("disabled", ctx_r1.isShiftViewMode);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", shift_r12.startTime);
    \u0275\u0275property("disabled", ctx_r1.isShiftViewMode);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", shift_r12.startMeridian);
    \u0275\u0275property("disabled", ctx_r1.isShiftViewMode);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", shift_r12.endTime);
    \u0275\u0275property("disabled", ctx_r1.isShiftViewMode);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", shift_r12.endMeridian);
    \u0275\u0275property("disabled", ctx_r1.isShiftViewMode);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", shift_r12.label);
    \u0275\u0275property("disabled", ctx_r1.isShiftViewMode);
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r1.isShiftViewMode || !ctx_r1.canModifySystemSettings ? 0.5 : 1)("cursor", ctx_r1.isShiftViewMode || !ctx_r1.canModifySystemSettings ? "not-allowed" : "pointer");
    \u0275\u0275property("disabled", ctx_r1.isShiftViewMode || !ctx_r1.canModifySystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.shiftRowErrors[i_r13]);
  }
}
function SettingsComponent_div_52_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 94)(1, "button", 95);
    \u0275\u0275listener("click", function SettingsComponent_div_52_div_9_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addShift());
    });
    \u0275\u0275element(2, "i", 96);
    \u0275\u0275text(3, " Add Shift ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r1.canModifySystemSettings ? 1 : 0.5)("cursor", ctx_r1.canModifySystemSettings ? "pointer" : "not-allowed");
    \u0275\u0275property("disabled", !ctx_r1.canModifySystemSettings);
  }
}
function SettingsComponent_div_52_div_11_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 99);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const error_r15 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2022 ", error_r15, " ");
  }
}
function SettingsComponent_div_52_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97);
    \u0275\u0275template(1, SettingsComponent_div_52_div_11_div_1_Template, 2, 1, "div", 98);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.errorMessage);
  }
}
function SettingsComponent_div_52_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 100);
    \u0275\u0275text(1, " Please fill at least one complete shift (ID, Start Time, End Time, and Label) to enable Save. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_52_button_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 101);
    \u0275\u0275listener("click", function SettingsComponent_div_52_button_16_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveShifts());
    });
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("background", ctx_r1.hasAtLeastOneShift && ctx_r1.canModifySystemSettings ? "#800020" : "#cccccc")("cursor", ctx_r1.hasAtLeastOneShift && ctx_r1.canModifySystemSettings ? "pointer" : "not-allowed");
    \u0275\u0275property("disabled", !ctx_r1.hasAtLeastOneShift || !ctx_r1.canModifySystemSettings);
  }
}
function SettingsComponent_div_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 63)(2, "div", 64)(3, "h2", 65);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "i", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 67);
    \u0275\u0275template(7, SettingsComponent_div_52_div_7_Template, 13, 0, "div", 68)(8, SettingsComponent_div_52_div_8_Template, 19, 19, "div", 69)(9, SettingsComponent_div_52_div_9_Template, 4, 5, "div", 70);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 71);
    \u0275\u0275template(11, SettingsComponent_div_52_div_11_Template, 2, 1, "div", 72)(12, SettingsComponent_div_52_div_12_Template, 2, 0, "div", 73);
    \u0275\u0275elementStart(13, "div", 58)(14, "button", 74);
    \u0275\u0275listener("click", function SettingsComponent_div_52_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeShiftModal());
    });
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, SettingsComponent_div_52_button_16_Template, 2, 5, "button", 75);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r1.isShiftViewMode ? "View Shift Timing" : "Shift Timing", " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.shifts.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.shifts);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isShiftViewMode);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.errorMessage && ctx_r1.errorMessage.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.hasAtLeastOneShift);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.isShiftViewMode ? "Close" : "Cancel");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isShiftViewMode);
  }
}
function SettingsComponent_div_53_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 76)(1, "div", 77);
    \u0275\u0275text(2, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 108);
    \u0275\u0275text(4, "Start");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "div", 109);
    \u0275\u0275elementStart(6, "div", 108);
    \u0275\u0275text(7, "End");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 80);
    \u0275\u0275text(9, "Label");
    \u0275\u0275elementEnd()();
  }
}
function SettingsComponent_div_53_div_8_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 115);
    \u0275\u0275element(1, "i", 116);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r20 = \u0275\u0275nextContext().index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.roomRowErrors[i_r20], " ");
  }
}
function SettingsComponent_div_53_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 82)(1, "div", 83)(2, "input", 84);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_div_53_div_8_Template_input_ngModelChange_2_listener($event) {
      const room_r19 = \u0275\u0275restoreView(_r18).$implicit;
      \u0275\u0275twoWayBindingSet(room_r19.id, $event) || (room_r19.id = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function SettingsComponent_div_53_div_8_Template_input_input_2_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onRoomFieldChange());
    })("keypress", function SettingsComponent_div_53_div_8_Template_input_keypress_2_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.allowOnlyAlphanumeric($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 110);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_div_53_div_8_Template_input_ngModelChange_3_listener($event) {
      const room_r19 = \u0275\u0275restoreView(_r18).$implicit;
      \u0275\u0275twoWayBindingSet(room_r19.startRoom, $event) || (room_r19.startRoom = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function SettingsComponent_div_53_div_8_Template_input_input_3_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onRoomFieldChange());
    })("keypress", function SettingsComponent_div_53_div_8_Template_input_keypress_3_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.allowOnlyNumbers($event));
    })("paste", function SettingsComponent_div_53_div_8_Template_input_paste_3_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.handleNumericPaste($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 111);
    \u0275\u0275text(5, "-");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 112);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_div_53_div_8_Template_input_ngModelChange_6_listener($event) {
      const room_r19 = \u0275\u0275restoreView(_r18).$implicit;
      \u0275\u0275twoWayBindingSet(room_r19.endRoom, $event) || (room_r19.endRoom = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function SettingsComponent_div_53_div_8_Template_input_input_6_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onRoomFieldChange());
    })("keypress", function SettingsComponent_div_53_div_8_Template_input_keypress_6_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.allowOnlyNumbers($event));
    })("paste", function SettingsComponent_div_53_div_8_Template_input_paste_6_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.handleNumericPaste($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 113);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_div_53_div_8_Template_input_ngModelChange_7_listener($event) {
      const room_r19 = \u0275\u0275restoreView(_r18).$implicit;
      \u0275\u0275twoWayBindingSet(room_r19.label, $event) || (room_r19.label = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function SettingsComponent_div_53_div_8_Template_input_input_7_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onRoomFieldChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 90);
    \u0275\u0275listener("click", function SettingsComponent_div_53_div_8_Template_button_click_8_listener() {
      const i_r20 = \u0275\u0275restoreView(_r18).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeRoom(i_r20));
    });
    \u0275\u0275element(9, "i", 91);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, SettingsComponent_div_53_div_8_div_10_Template, 3, 1, "div", 114);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const room_r19 = ctx.$implicit;
    const i_r20 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("input-invalid", ctx_r1.invalidFields[i_r20] == null ? null : ctx_r1.invalidFields[i_r20].id);
    \u0275\u0275twoWayProperty("ngModel", room_r19.id);
    \u0275\u0275property("disabled", ctx_r1.isRoomViewMode);
    \u0275\u0275advance();
    \u0275\u0275classProp("input-invalid", ctx_r1.invalidFields[i_r20] == null ? null : ctx_r1.invalidFields[i_r20].startRoom);
    \u0275\u0275twoWayProperty("ngModel", room_r19.startRoom);
    \u0275\u0275property("disabled", ctx_r1.isRoomViewMode);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("input-invalid", ctx_r1.invalidFields[i_r20] == null ? null : ctx_r1.invalidFields[i_r20].endRoom);
    \u0275\u0275twoWayProperty("ngModel", room_r19.endRoom);
    \u0275\u0275property("disabled", ctx_r1.isRoomViewMode);
    \u0275\u0275advance();
    \u0275\u0275classProp("input-invalid", ctx_r1.invalidFields[i_r20] == null ? null : ctx_r1.invalidFields[i_r20].label);
    \u0275\u0275twoWayProperty("ngModel", room_r19.label);
    \u0275\u0275property("disabled", ctx_r1.isRoomViewMode);
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r1.isRoomViewMode || !ctx_r1.canModifySystemSettings ? 0.5 : 1)("cursor", ctx_r1.isRoomViewMode || !ctx_r1.canModifySystemSettings ? "not-allowed" : "pointer");
    \u0275\u0275property("disabled", ctx_r1.isRoomViewMode || !ctx_r1.canModifySystemSettings);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.roomRowErrors[i_r20]);
  }
}
function SettingsComponent_div_53_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 117)(1, "button", 95);
    \u0275\u0275listener("click", function SettingsComponent_div_53_div_9_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addRoom());
    });
    \u0275\u0275element(2, "i", 96);
    \u0275\u0275text(3, " Add Room ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r1.canModifySystemSettings ? 1 : 0.5)("cursor", ctx_r1.canModifySystemSettings ? "pointer" : "not-allowed");
    \u0275\u0275property("disabled", !ctx_r1.canModifySystemSettings);
  }
}
function SettingsComponent_div_53_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 118);
    \u0275\u0275text(1, " * Room numbers should be numeric and cannot exceed 5 characters. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_53_div_11_div_15_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 135)(1, "span", 136);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span", 61);
    \u0275\u0275text(4, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "input", 137);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_div_53_div_11_div_15_div_16_Template_input_ngModelChange_5_listener($event) {
      const num_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      \u0275\u0275twoWayBindingSet(ctx_r1.customLabels[num_r24], $event) || (ctx_r1.customLabels[num_r24] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function SettingsComponent_div_53_div_11_div_15_div_16_Template_input_input_5_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.onRoomFieldChange());
    })("keypress", function SettingsComponent_div_53_div_11_div_15_div_16_Template_input_keypress_5_listener($event) {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.restrictCustomLabelInput($event));
    })("paste", function SettingsComponent_div_53_div_11_div_15_div_16_Template_input_paste_5_listener($event) {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.handleCustomLabelPaste($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const num_r24 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Room ", num_r24, ": ");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("input-invalid", ctx_r1.invalidCustomLabels[num_r24]);
    \u0275\u0275property("placeholder", "Label " + num_r24);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.customLabels[num_r24]);
    \u0275\u0275property("disabled", ctx_r1.isRoomViewMode);
  }
}
function SettingsComponent_div_53_div_11_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 129)(1, "h6", 130);
    \u0275\u0275text(2, " Define Custom Labels for Rooms ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 131);
    \u0275\u0275text(4, " * Only alphanumeric characters and the special characters ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6, "-");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, ", ");
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9, "_");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10, ", and ");
    \u0275\u0275elementStart(11, "strong");
    \u0275\u0275text(12, "/");
    \u0275\u0275elementEnd();
    \u0275\u0275text(13, " are allowed. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 132)(15, "div", 133);
    \u0275\u0275template(16, SettingsComponent_div_53_div_11_div_15_div_16_Template, 6, 6, "div", 134);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(16);
    \u0275\u0275property("ngForOf", ctx_r1.getIndividualRoomNumbers());
  }
}
function SettingsComponent_div_53_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 119)(1, "h6", 120);
    \u0275\u0275text(2, "Room Labeling Option");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 121)(4, "input", 122);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_div_53_div_11_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.labelOption, $event) || (ctx_r1.labelOption = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function SettingsComponent_div_53_div_11_Template_input_change_4_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onLabelOptionChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "label", 123);
    \u0275\u0275text(6, " Same as room range ");
    \u0275\u0275elementStart(7, "span", 124);
    \u0275\u0275text(8, "(Label will be same as room range value)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 125)(10, "input", 126);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_div_53_div_11_Template_input_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.labelOption, $event) || (ctx_r1.labelOption = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function SettingsComponent_div_53_div_11_Template_input_change_10_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onLabelOptionChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "label", 127);
    \u0275\u0275text(12, " Name will differ ");
    \u0275\u0275elementStart(13, "span", 124);
    \u0275\u0275text(14, "(Room label will differ from room range values)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(15, SettingsComponent_div_53_div_11_div_15_Template, 17, 1, "div", 128);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.labelOption);
    \u0275\u0275property("disabled", ctx_r1.isRoomViewMode);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.labelOption);
    \u0275\u0275property("disabled", ctx_r1.isRoomViewMode);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.labelOption === "different" && ctx_r1.getIndividualRoomNumbers().length > 0 && ctx_r1.calculateTotalRooms() <= ctx_r1.allowedRoomCount);
  }
}
function SettingsComponent_div_53_div_13_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 141);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const error_r25 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", error_r25, " ");
  }
}
function SettingsComponent_div_53_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 138);
    \u0275\u0275element(1, "i", 139);
    \u0275\u0275elementStart(2, "div");
    \u0275\u0275template(3, SettingsComponent_div_53_div_13_div_3_Template, 2, 1, "div", 140);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.roomErrorMessage);
  }
}
function SettingsComponent_div_53_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 100);
    \u0275\u0275text(1, " Please fill at least one complete room range (ID, Start Room, End Room, and Label) to enable Save. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_53_button_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 101);
    \u0275\u0275listener("click", function SettingsComponent_div_53_button_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r26);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveRooms());
    });
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("background", ctx_r1.hasAtLeastOneRoomRange && ctx_r1.canModifySystemSettings ? "#800020" : "#cccccc")("cursor", ctx_r1.hasAtLeastOneRoomRange && ctx_r1.canModifySystemSettings ? "pointer" : "not-allowed");
    \u0275\u0275property("disabled", !ctx_r1.hasAtLeastOneRoomRange || !ctx_r1.canModifySystemSettings);
  }
}
function SettingsComponent_div_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 102)(2, "div", 64)(3, "h2", 65);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "i", 103);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 67);
    \u0275\u0275template(7, SettingsComponent_div_53_div_7_Template, 10, 0, "div", 68)(8, SettingsComponent_div_53_div_8_Template, 11, 22, "div", 69)(9, SettingsComponent_div_53_div_9_Template, 4, 5, "div", 104)(10, SettingsComponent_div_53_div_10_Template, 2, 0, "div", 105)(11, SettingsComponent_div_53_div_11_Template, 16, 5, "div", 106);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 71);
    \u0275\u0275template(13, SettingsComponent_div_53_div_13_Template, 4, 1, "div", 107)(14, SettingsComponent_div_53_div_14_Template, 2, 0, "div", 73);
    \u0275\u0275elementStart(15, "div", 58)(16, "button", 74);
    \u0275\u0275listener("click", function SettingsComponent_div_53_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeRoomModal());
    });
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, SettingsComponent_div_53_button_18_Template, 2, 5, "button", 75);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.isRoomViewMode ? "View Room Range" : "Room Range");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.rooms.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.rooms);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isRoomViewMode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.rooms.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.rooms.length > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.roomErrorMessage && ctx_r1.roomErrorMessage.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.rooms.length > 0 && !ctx_r1.hasAtLeastOneRoomRange);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.isRoomViewMode ? "Close" : "Cancel");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isRoomViewMode);
  }
}
function SettingsComponent_div_54_div_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " SOS number is required. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_54_div_12_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Only numbers are allowed. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_54_div_12_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " SOS number must be exactly 10 digits. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_54_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 154);
    \u0275\u0275template(1, SettingsComponent_div_54_div_12_div_1_Template, 2, 0, "div", 62)(2, SettingsComponent_div_54_div_12_div_2_Template, 2, 0, "div", 62)(3, SettingsComponent_div_54_div_12_div_3_Template, 2, 0, "div", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.sosForm.controls["sos_number"].hasError("required"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.sosForm.controls["sos_number"].hasError("pattern"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.sosForm.controls["sos_number"].hasError("minlength") || ctx_r1.sosForm.controls["sos_number"].hasError("maxlength"));
  }
}
function SettingsComponent_div_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 142)(2, "div", 143)(3, "h2", 144);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "i", 145);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 146)(7, "form", 147)(8, "div", 55)(9, "label", 148);
    \u0275\u0275text(10, "SOS Phone Number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 149);
    \u0275\u0275listener("input", function SettingsComponent_div_54_Template_input_input_11_listener($event) {
      \u0275\u0275restoreView(_r27);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSosPhoneInput($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, SettingsComponent_div_54_div_12_Template, 4, 3, "div", 150);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 151)(14, "div", 58)(15, "button", 152);
    \u0275\u0275listener("click", function SettingsComponent_div_54_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeSosModal());
    });
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 153);
    \u0275\u0275listener("click", function SettingsComponent_div_54_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r27);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveSosNumber());
    });
    \u0275\u0275text(18, " Save ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.isSosViewMode ? "View SOS Number" : "SOS Number");
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx_r1.sosForm);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.sosForm.controls["sos_number"].invalid && (ctx_r1.sosForm.controls["sos_number"].touched || ctx_r1.validateSosForm));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isSosViewMode ? "Close" : "Cancel", " ");
  }
}
function SettingsComponent_div_55_div_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "KOT desk number is required.");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_55_div_12_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Only numbers are allowed.");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_55_div_12_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Number can be up to 20 digits.");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_55_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 154);
    \u0275\u0275template(1, SettingsComponent_div_55_div_12_div_1_Template, 2, 0, "div", 62)(2, SettingsComponent_div_55_div_12_div_2_Template, 2, 0, "div", 62)(3, SettingsComponent_div_55_div_12_div_3_Template, 2, 0, "div", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.deskPhoneForm.controls["kot_desk_ph_number"].hasError("required"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.deskPhoneForm.controls["kot_desk_ph_number"].hasError("pattern"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.deskPhoneForm.controls["kot_desk_ph_number"].hasError("maxlength"));
  }
}
function SettingsComponent_div_55_div_17_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "House keeping desk number is required.");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_55_div_17_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Only numbers are allowed.");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_55_div_17_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Number can be up to 20 digits.");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_55_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 154);
    \u0275\u0275template(1, SettingsComponent_div_55_div_17_div_1_Template, 2, 0, "div", 62)(2, SettingsComponent_div_55_div_17_div_2_Template, 2, 0, "div", 62)(3, SettingsComponent_div_55_div_17_div_3_Template, 2, 0, "div", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.deskPhoneForm.controls["hk_desk_ph_number"].hasError("required"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.deskPhoneForm.controls["hk_desk_ph_number"].hasError("pattern"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.deskPhoneForm.controls["hk_desk_ph_number"].hasError("maxlength"));
  }
}
function SettingsComponent_div_55_div_22_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Front office desk number is required.");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_55_div_22_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Only numbers are allowed.");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_55_div_22_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Number can be up to 20 digits.");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_55_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 154);
    \u0275\u0275template(1, SettingsComponent_div_55_div_22_div_1_Template, 2, 0, "div", 62)(2, SettingsComponent_div_55_div_22_div_2_Template, 2, 0, "div", 62)(3, SettingsComponent_div_55_div_22_div_3_Template, 2, 0, "div", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.deskPhoneForm.controls["fn_desk_ph_number"].hasError("required"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.deskPhoneForm.controls["fn_desk_ph_number"].hasError("pattern"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.deskPhoneForm.controls["fn_desk_ph_number"].hasError("maxlength"));
  }
}
function SettingsComponent_div_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 155)(2, "div", 143)(3, "h2", 144);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "i", 156);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 146)(7, "form", 147)(8, "div", 157)(9, "label", 158);
    \u0275\u0275text(10, "KOT desk no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 159);
    \u0275\u0275listener("input", function SettingsComponent_div_55_Template_input_input_11_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDeskPhoneInput($event, "kot_desk_ph_number"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, SettingsComponent_div_55_div_12_Template, 4, 3, "div", 150);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 157)(14, "label", 160);
    \u0275\u0275text(15, "House keeping desk no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 161);
    \u0275\u0275listener("input", function SettingsComponent_div_55_Template_input_input_16_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDeskPhoneInput($event, "hk_desk_ph_number"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, SettingsComponent_div_55_div_17_Template, 4, 3, "div", 150);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 55)(19, "label", 162);
    \u0275\u0275text(20, "Front office desk no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "input", 163);
    \u0275\u0275listener("input", function SettingsComponent_div_55_Template_input_input_21_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDeskPhoneInput($event, "fn_desk_ph_number"));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(22, SettingsComponent_div_55_div_22_Template, 4, 3, "div", 150);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 151)(24, "div", 58)(25, "button", 152);
    \u0275\u0275listener("click", function SettingsComponent_div_55_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDeskPhoneModal());
    });
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "button", 153);
    \u0275\u0275listener("click", function SettingsComponent_div_55_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveDeskPhone());
    });
    \u0275\u0275text(28, " Save ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.isDeskPhoneViewMode ? "View Desk Phone Number" : "Desk Phone Number");
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx_r1.deskPhoneForm);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.deskPhoneForm.controls["kot_desk_ph_number"].invalid && (ctx_r1.deskPhoneForm.controls["kot_desk_ph_number"].touched || ctx_r1.validateDeskPhoneForm));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.deskPhoneForm.controls["hk_desk_ph_number"].invalid && (ctx_r1.deskPhoneForm.controls["hk_desk_ph_number"].touched || ctx_r1.validateDeskPhoneForm));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.deskPhoneForm.controls["fn_desk_ph_number"].invalid && (ctx_r1.deskPhoneForm.controls["fn_desk_ph_number"].touched || ctx_r1.validateDeskPhoneForm));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.isDeskPhoneViewMode ? "Close" : "Cancel", " ");
  }
}
function SettingsComponent_div_56_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 154);
    \u0275\u0275text(1, " Breakfast time is required. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_56_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 154);
    \u0275\u0275text(1, " Lunch time is required. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_56_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 154);
    \u0275\u0275text(1, " Dinner time is required. ");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_div_56_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 155)(2, "div", 143)(3, "h2", 144);
    \u0275\u0275text(4, "Food Timing");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "i", 164);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 146)(7, "form", 147)(8, "div", 157)(9, "label", 165);
    \u0275\u0275text(10, "Breakfast");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "input", 166);
    \u0275\u0275template(12, SettingsComponent_div_56_div_12_Template, 2, 0, "div", 150);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 157)(14, "label", 167);
    \u0275\u0275text(15, "Lunch");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "input", 168);
    \u0275\u0275template(17, SettingsComponent_div_56_div_17_Template, 2, 0, "div", 150);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 55)(19, "label", 169);
    \u0275\u0275text(20, "Dinner");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "input", 170);
    \u0275\u0275template(22, SettingsComponent_div_56_div_22_Template, 2, 0, "div", 150);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 151)(24, "div", 58)(25, "button", 152);
    \u0275\u0275listener("click", function SettingsComponent_div_56_Template_button_click_25_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeFoodTimingModal());
    });
    \u0275\u0275text(26, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "button", 153);
    \u0275\u0275listener("click", function SettingsComponent_div_56_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveFoodTiming());
    });
    \u0275\u0275text(28, " Save ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("formGroup", ctx_r1.foodTimingForm);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.foodTimingForm.controls["breakfast"].invalid && (ctx_r1.foodTimingForm.controls["breakfast"].touched || ctx_r1.validateFoodTimingForm));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.foodTimingForm.controls["lunch"].invalid && (ctx_r1.foodTimingForm.controls["lunch"].touched || ctx_r1.validateFoodTimingForm));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.foodTimingForm.controls["dinner"].invalid && (ctx_r1.foodTimingForm.controls["dinner"].touched || ctx_r1.validateFoodTimingForm));
  }
}
var SettingsComponent = class _SettingsComponent {
  fb;
  alertService;
  localService;
  profileService;
  routerUrl;
  hotelEnrollmentTabviewService;
  permissionService;
  loaderService;
  eRef;
  // Modal
  isPasswordModalOpen = false;
  isHelpModalOpen = false;
  // For eye visibility
  showCurrentPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;
  // Form validation
  passwordUpdateForm;
  validateForm2 = false;
  // stores customer id
  hotelId = null;
  // Slot duration
  isDurationModalOpen = false;
  durations = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  // duration in hours
  availableStartTimes = [];
  selectedDuration = null;
  selectedStartTime = null;
  availableSlots = [];
  selectedSlots = [];
  // Newly added - to update shift timings
  shifts = [{ id: "", startTime: "", startMeridian: "AM", endTime: "", endMeridian: "AM", label: "" }];
  errorMessage = [];
  shiftRowErrors = {};
  isFormValid = false;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  // Newly added - to update room numbers
  rooms = [
    { id: "", startRoom: "", endRoom: "", label: "" }
  ];
  labelOption = "same";
  customLabels = {};
  roomErrorMessage = [];
  roomRowErrors = {};
  invalidFields = {};
  invalidCustomLabels = {};
  isRoomModalOpen = false;
  isRoomFormValid = false;
  customerType;
  lateCheckoutRequired = false;
  hasAtLeastOneRoomRange = false;
  hasAtLeastOneShift = false;
  // View mode flags
  isShiftViewMode = false;
  isRoomViewMode = false;
  // Newly added for getting member id for customer type
  customerStatus;
  memberId;
  allowedRoomCount;
  // SOS Number variables
  isSosModalOpen = false;
  isSosViewMode = false;
  sosForm;
  validateSosForm = false;
  // Desk phone number variables
  isDeskPhoneModalOpen = false;
  isDeskPhoneViewMode = false;
  deskPhoneForm;
  validateDeskPhoneForm = false;
  // Food timing variables
  isFoodTimingModalOpen = false;
  foodTimingForm;
  validateFoodTimingForm = false;
  /**
   * Enable/disable background page scrolling when any modal is open.
   */
  updateBodyScrollLock() {
    const anyModalOpen = this.isPasswordModalOpen || this.isDurationModalOpen || this.isRoomModalOpen || this.isSosModalOpen || this.isDeskPhoneModalOpen || this.isFoodTimingModalOpen;
    if (anyModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }
  constructor(fb, alertService, localService, profileService, routerUrl, hotelEnrollmentTabviewService, permissionService, loaderService, eRef) {
    this.fb = fb;
    this.alertService = alertService;
    this.localService = localService;
    this.profileService = profileService;
    this.routerUrl = routerUrl;
    this.hotelEnrollmentTabviewService = hotelEnrollmentTabviewService;
    this.permissionService = permissionService;
    this.loaderService = loaderService;
    this.eRef = eRef;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.passwordUpdateForm = this.fb.group(
        {
          current_password: ["", [Validators.minLength(6), Validators.required]],
          new_password: ["", [Validators.minLength(6), Validators.required]],
          confirm_password: ["", [Validators.minLength(6), Validators.required]]
        },
        // Newly added for matching new password and confirm password
        {
          validators: this.passwordMatchValidator("new_password", "confirm_password")
        }
        // End of newly added for matching new password and confirm password
      );
      this.sosForm = this.fb.group({
        sos_number: ["", [Validators.required, Validators.pattern(/^[0-9]+$/), Validators.minLength(10), Validators.maxLength(10)]]
      });
      const deskPhoneValidators = [Validators.required, Validators.pattern(/^[0-9]+$/), Validators.maxLength(20)];
      this.deskPhoneForm = this.fb.group({
        kot_desk_ph_number: ["", deskPhoneValidators],
        hk_desk_ph_number: ["", deskPhoneValidators],
        fn_desk_ph_number: ["", deskPhoneValidators]
      });
      this.foodTimingForm = this.fb.group({
        breakfast: ["", Validators.required],
        lunch: ["", Validators.required],
        dinner: ["", Validators.required]
      });
      this.customerType = this.localService.get("CustomerType");
      this.hotelId = Number(this.localService.get("UserId"));
      if (this.hotelId !== void 0 && this.hotelId !== null) {
        yield this.getCustomerStatus(this.hotelId);
      }
      this.getLateCheckoutSettings();
      this.getRoomCount();
      this.getSosNumberSettings();
      this.getDeskPhoneSettings();
      this.getFoodTimingSettings();
    });
  }
  getCustomerStatus(userId) {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            id: userId
          }
        }
      };
      this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe({
        next: (res) => {
          if (res && res.result.data.length > 0) {
            const customer = res.result.data[0];
            this.memberId = customer.customer_member_id ? customer.customer_member_id : customer.member_id;
            this.customerStatus = customer.status;
            resolve(this.memberId);
          } else {
            reject("No customer found");
          }
        },
        error: (err) => {
          reject(err);
        }
      });
    });
  }
  get p() {
    return this.passwordUpdateForm.controls;
  }
  // Permission helpers for SYSTEM SETTINGS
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
  // Helper to check if user can modify (add, edit, or delete)
  get canModifySystemSettings() {
    return this.canAddSystemSettings || this.canEditSystemSettings || this.canDeleteSystemSettings;
  }
  openPasswordModal() {
    this.isPasswordModalOpen = true;
    this.alertService.clear();
    this.updateBodyScrollLock();
  }
  closePasswordModal() {
    if (this.passwordUpdateForm) {
      this.passwordUpdateForm.reset();
      this.passwordUpdateForm.markAsPristine();
      this.passwordUpdateForm.markAsUntouched();
    }
    this.showCurrentPassword = false;
    this.showNewPassword = false;
    this.showConfirmPassword = false;
    this.validateForm2 = false;
    this.alertService.clear();
    this.isPasswordModalOpen = false;
    this.updateBodyScrollLock();
  }
  togglePasswordVisibility(type) {
    if (type === "current") {
      this.showCurrentPassword = !this.showCurrentPassword;
    } else if (type === "new") {
      this.showNewPassword = !this.showNewPassword;
    } else if (type === "confirm") {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }
  savePasswordChanges() {
    const currentPassCtrl = this.p["current_password"];
    const newPassCtrl = this.p["new_password"];
    const confirmPassCtrl = this.p["confirm_password"];
    if (currentPassCtrl.errors) {
      const errors = __spreadValues({}, currentPassCtrl.errors);
      delete errors["incorrect"];
      currentPassCtrl.setErrors(Object.keys(errors).length ? errors : null);
    }
    if (newPassCtrl.errors) {
      const errors = __spreadValues({}, newPassCtrl.errors);
      delete errors["sameAsOld"];
      newPassCtrl.setErrors(Object.keys(errors).length ? errors : null);
    }
    if (confirmPassCtrl.errors) {
      const errors = __spreadValues({}, confirmPassCtrl.errors);
      delete errors["matchError"];
      confirmPassCtrl.setErrors(Object.keys(errors).length ? errors : null);
    }
    this.passwordUpdateForm.updateValueAndValidity();
    if (!this.passwordUpdateForm.valid) {
      this.passwordUpdateForm.markAllAsTouched();
      this.validateForm2 = true;
      focusFirstInvalidField(this.eRef.nativeElement);
      return;
    }
    this.validateForm2 = true;
    const storedPassword = this.localService.get("Password");
    const currentPassword = currentPassCtrl.value;
    if (storedPassword && storedPassword !== currentPassword) {
      currentPassCtrl.setErrors({ incorrect: true });
      this.alertService.error("Current Password is incorrect.", this.options);
      return;
    }
    if (newPassCtrl.value !== confirmPassCtrl.value) {
      confirmPassCtrl.setErrors({ matchError: true });
      this.alertService.error("New Password and Confirm Password do not match.", this.options);
      return;
    }
    if (storedPassword && newPassCtrl.value === storedPassword) {
      newPassCtrl.setErrors({ sameAsOld: true });
      this.alertService.error("New Password cannot be same as old Password", this.options);
      return;
    }
    this.localService.set("Password", newPassCtrl.value);
    let formData = {
      new_password: newPassCtrl.value
    };
    if (this.customerType !== "Staff") {
      formData.password_to_customer = newPassCtrl.value;
    }
    let jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: { password_details: formData },
      extras: { find: {} }
    };
    const customerType = this.localService.get("CustomerType");
    if (customerType === "Staff") {
      jsonObj.extras.find["staff_id"] = this.hotelId;
    } else {
      jsonObj.extras.find["id"] = this.hotelId;
    }
    this.profileService.updatePassword(jsonObj).subscribe((resp) => {
      if (resp?.success === 1) {
        this.localService.set("Password", newPassCtrl.value);
        this.passwordUpdateForm.reset();
        this.isPasswordModalOpen = false;
        this.validateForm2 = false;
        this.alertService.success("Password updated successfully!", this.options);
      } else {
        this.alertService.error(resp?.message || "Something went wrong.", this.options);
      }
    }, (err) => {
      this.alertService.error("Error updating password: " + (err.error?.message || "Please try again!"), this.options);
    });
  }
  openPaymentPlan() {
    this.routerUrl.navigateByUrl("/payment-subscription");
  }
  openDurationModal() {
    if (!this.canModifySystemSettings && !this.canReadSystemSettings)
      return;
    this.isShiftViewMode = false;
    this.loadShiftData();
  }
  viewShiftTimings() {
    if (!this.canReadSystemSettings)
      return;
    this.isShiftViewMode = true;
    this.loadShiftData();
  }
  loadShiftData() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          // id: this.hotelId 
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        const existingData = resp.result.data[0];
        if (existingData.settings && existingData.settings.shift_timings) {
          this.shifts = existingData.settings.shift_timings.map((s) => __spreadProps(__spreadValues({}, s), {
            is_existing: true
          }));
        } else {
          this.shifts = [{ id: "", startTime: "", startMeridian: "AM", endTime: "", endMeridian: "AM", label: "" }];
        }
      } else {
        this.shifts = [{ id: "", startTime: "", startMeridian: "AM", endTime: "", endMeridian: "AM", label: "" }];
      }
      this.shiftRowErrors = {};
      this.errorMessage = [];
      this.checkAtLeastOneShift();
      this.isDurationModalOpen = true;
      this.updateBodyScrollLock();
    }, (err) => {
      this.shifts = [{ id: "", startTime: "", startMeridian: "AM", endTime: "", endMeridian: "AM", label: "" }];
      this.shiftRowErrors = {};
      this.errorMessage = [];
      this.checkAtLeastOneShift();
      this.isDurationModalOpen = true;
      this.updateBodyScrollLock();
    });
  }
  // checks if a slot is already selected
  // isSlotSelected(slot: { start: string, end: string }): boolean {
  //   return this.selectedSlots.some(s => s.start === slot.start && s.end === slot.end);
  // }
  // generateTimeList(start: string, end: string): string[] {
  //   const times: string[] = [];
  //   let current = this.toDateObj(start);
  //   const endDate = this.toDateObj(end);
  //   while (current <= endDate) {
  //     times.push(this.formatAMPM(current));
  //     current.setMinutes(current.getMinutes() + 30);
  //   }
  //   // Ensure 11.59 PM is included if not exactly on 30-min interval
  //   const lastFormatted = this.formatAMPM(endDate);
  //   if (!times.includes(lastFormatted)) {
  //     times.push(lastFormatted);
  //   }
  //   return times;
  // }
  // toDateObj(timeStr: string): Date {
  //   // Normalize input: replace dot with colon and ensure upper case AM/PM
  //   const cleanTime = timeStr.replace('.', ':').toUpperCase();
  //   const date = new Date();
  //   const [time, modifier] = cleanTime.split(' ');
  //   let [hours, minutes] = time.split(':').map(Number);
  //   if (modifier === 'PM' && hours !== 12) hours += 12;
  //   if (modifier === 'AM' && hours === 12) hours = 0;
  //   date.setHours(hours, minutes, 0, 0);
  //   return date;
  // }
  // formatAMPM(date: Date): string {
  //   let hours = date.getHours();
  //   const minutes = date.getMinutes();
  //   const ampm = hours >= 12 ? 'PM' : 'AM';
  //   hours = hours % 12 || 12;
  //   const mins = minutes < 10 ? '0' + minutes : minutes;
  //   return `${hours}.${mins} ${ampm}`;
  // }
  // updateAvailableSlots() {
  //   this.availableSlots = [];
  //   // this.selectedSlots = [];
  //   if (!this.selectedDuration || !this.selectedStartTime) return;
  //   const startIndex = this.availableStartTimes.indexOf(this.selectedStartTime);
  //   const totalSlots = 48; // 24 hours * 2 (30-min slots)
  //   const slotsNeeded = this.selectedDuration * 2;
  //   let currentIndex = startIndex;
  //   let remainingSlots = totalSlots - startIndex;
  //   while (remainingSlots > 0) {
  //     const start = this.availableStartTimes[currentIndex];
  //     let endIndex = currentIndex + slotsNeeded;
  //     if (endIndex >= this.availableStartTimes.length) {
  //       // Cap end index at the last slot
  //       endIndex = this.availableStartTimes.length - 1;
  //     }
  //     const end = this.availableStartTimes[endIndex];
  //     if (start && end) {
  //       this.availableSlots.push({ start, end });
  //     }
  //     // Move to the next block
  //     currentIndex = endIndex;
  //     remainingSlots = totalSlots - currentIndex;
  //   }
  // }
  // onSlotSelect(event: any, slot: { start: string, end: string }) {
  //   if (event.target.checked) {
  //     this.selectedSlots.push(slot);
  //   } else {
  //     this.selectedSlots = this.selectedSlots.filter(s => s.start !== slot.start || s.end !== slot.end);
  //   }
  // }
  // closeDurationModal() {
  //   this.isDurationModalOpen = false;
  //   this.resetFields();
  // }
  // saveDuration() {
  //   // Convert array of objects to JSON string before saving
  //   this.localService.set('selectedSlots', JSON.stringify(this.selectedSlots));
  //   // Retrieve and parse it back to object array
  //   const storedSlots = this.localService.get('selectedSlots');
  //   const parsedSlots = storedSlots ? JSON.parse(storedSlots) : [];
  //   const durationData = {
  //     selectedDuration: this.selectedDuration,
  //     selectedStartTime: this.selectedStartTime
  //   };
  //   this.localService.set('durationData', JSON.stringify(durationData));
  //   console.log('Selected Slots:', storedSlots);
  //   console.log('Selected Duration:', this.selectedDuration);
  //   console.log('Selected Start Time:', this.selectedStartTime);
  //   this.isDurationModalOpen = false;
  //   // this.resetFields();
  // }
  // resetFields() {
  //   this.selectedDuration = null;
  //   this.selectedStartTime = null;
  //   this.availableSlots = [];
  //   this.selectedSlots = [];
  // }
  addShift() {
    if (this.isShiftViewMode || !this.canModifySystemSettings)
      return;
    this.shifts.push({ id: "", startTime: "", startMeridian: "AM", endTime: "", endMeridian: "AM", label: "" });
    this.shiftRowErrors = {};
    this.checkAtLeastOneShift();
  }
  // Allow only numbers + colon in time input
  restrictTimeInput(event) {
    const allowed = /^[0-9:]*$/;
    if (!allowed.test(event.key)) {
      event.preventDefault();
    }
  }
  restrictSpecialChars(event) {
    const allowedKeys = /^[0-9]*$/;
    if (!allowedKeys.test(event.key)) {
      event.preventDefault();
    }
  }
  validateId(index) {
    if (this.shiftRowErrors[index]) {
      delete this.shiftRowErrors[index];
    }
    if (!this.shifts[index].id || this.shifts[index].id.trim() === "") {
      this.errorMessage = ["Please set a unique ID for this shift."];
      this.isFormValid = false;
      return;
    }
    this.errorMessage = [];
    this.checkFormValidity();
    this.checkAtLeastOneShift();
  }
  validateTime(index, type) {
    if (this.shiftRowErrors[index]) {
      delete this.shiftRowErrors[index];
    }
    const timePattern = /^(0?[1-9]|1[0-2]):[0-5][0-9]$/;
    const value = type === "start" ? this.shifts[index].startTime : this.shifts[index].endTime;
    if (!value) {
      this.errorMessage = [type === "start" ? "Please enter start time." : "Please enter end time."];
      this.isFormValid = false;
      return;
    }
    if (!timePattern.test(value)) {
      this.errorMessage = ["Invalid time! Use 12-hour format (HH:MM, e.g., 9:00 or 12:30)."];
      this.isFormValid = false;
      return;
    }
    this.errorMessage = [];
    this.checkFormValidity();
    this.checkAtLeastOneShift();
  }
  validateLabel(index) {
    if (!this.shifts[index].label || this.shifts[index].label.trim() === "") {
      this.errorMessage = ["Please set a label for shift timing."];
      this.isFormValid = false;
      return;
    }
    this.errorMessage = [];
    this.checkFormValidity();
  }
  checkFormValidity() {
    this.isFormValid = this.shifts.every((shift) => shift.id && shift.startTime && shift.endTime && shift.label && /^(0?[1-9]|1[0-2]):[0-5][0-9]$/.test(shift.startTime) && /^(0?[1-9]|1[0-2]):[0-5][0-9]$/.test(shift.endTime) && shift.label.trim() !== "");
  }
  closeShiftModal() {
    this.isDurationModalOpen = false;
    this.isShiftViewMode = false;
    this.updateBodyScrollLock();
  }
  saveShifts() {
    if (this.isShiftViewMode || !this.canModifySystemSettings)
      return;
    this.errorMessage = [];
    this.shiftRowErrors = {};
    const errors = [];
    for (let i = 0; i < this.shifts.length; i++) {
      const shift = this.shifts[i];
      const rowErrors = [];
      if (!shift.id || shift.id.trim() === "") {
        rowErrors.push("ID");
      }
      if (!shift.startTime || shift.startTime.trim() === "") {
        rowErrors.push("Start Time");
      }
      if (!shift.endTime || shift.endTime.trim() === "") {
        rowErrors.push("End Time");
      }
      if (shift.startTime && !/^(0?[1-9]|1[0-2]):[0-5][0-9]$/.test(shift.startTime)) {
        rowErrors.push("Start Time format");
      }
      if (shift.endTime && !/^(0?[1-9]|1[0-2]):[0-5][0-9]$/.test(shift.endTime)) {
        rowErrors.push("End Time format");
      }
      if (!shift.label || shift.label.trim() === "") {
        rowErrors.push("Label");
      }
      if (rowErrors.length > 0) {
        this.shiftRowErrors[i] = `Please fill all required fields: ${rowErrors.join(", ")}.`;
      }
    }
    const labels = this.shifts.map((s) => s.label?.trim().toLowerCase().replace(/\s+/g, " ")).filter(Boolean);
    if (new Set(labels).size !== labels.length) {
      errors.push("Shift Labels must be unique!");
    }
    const ids = this.shifts.map((s) => s.id?.trim().toLowerCase().replace(/\s+/g, " ")).filter(Boolean);
    if (new Set(ids).size !== ids.length) {
      errors.push("Shift IDs must be unique!");
    }
    if (Object.keys(this.shiftRowErrors).length > 0 || errors.length > 0) {
      this.errorMessage = errors;
      focusFirstInvalidField(this.eRef.nativeElement);
      return;
    }
    this.checkFormValidity();
    if (!this.isFormValid) {
      this.errorMessage = ["Please fix errors before saving!"];
      return;
    }
    const cleanShifts = this.shifts.map((s) => {
      const _a = s, { is_existing } = _a, rest = __objRest(_a, ["is_existing"]);
      return rest;
    });
    this.saveShiftSettings(cleanShifts);
  }
  removeShift(index) {
    if (this.isShiftViewMode || !this.canModifySystemSettings)
      return;
    const shiftToDelete = this.shifts[index];
    if (!shiftToDelete.is_existing) {
      this.shifts.splice(index, 1);
      this.updateShiftRowErrorsAfterDelete(index);
      this.checkAtLeastOneShift();
      return;
    }
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.memberId
        }
      }
    };
    this.loaderService.emitLoading();
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe({
      next: (resp) => {
        if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
          const existingData = resp.result.data[0];
          if (!existingData.settings || !Array.isArray(existingData.settings.shift_timings)) {
            this.loaderService.emitComplete();
            this.alertService.error("No existing settings found!", this.options);
            return;
          }
          const updatedShifts = existingData.settings.shift_timings.filter((s) => s.id !== shiftToDelete.id);
          const updateRequestBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: {
              customer_update: {
                settings: __spreadProps(__spreadValues({}, existingData.settings), {
                  shift_timings: updatedShifts
                })
              }
            },
            extras: {
              find: {
                customer_member_id: this.memberId
              }
            }
          };
          this.hotelEnrollmentTabviewService.updateCustomer(updateRequestBody).subscribe({
            next: (updateResp) => {
              this.loaderService.emitComplete();
              if (updateResp.success === 1 && updateResp.status_code === 200) {
                if (updateResp.message === "Record successfully updated") {
                  this.shifts.splice(index, 1);
                  this.updateShiftRowErrorsAfterDelete(index);
                  this.checkAtLeastOneShift();
                  this.localService.set("selectedSlots", JSON.stringify(updatedShifts));
                  this.alertService.success("Shift timing removed successfully!", this.options);
                } else {
                  this.alertService.error(updateResp.message, this.options);
                }
              } else {
                this.alertService.error(updateResp?.message || "Something went wrong while removing shift.", this.options);
              }
            },
            error: () => {
              this.loaderService.emitComplete();
              this.alertService.error("Error while removing shift!", this.options);
            }
          });
        } else {
          this.loaderService.emitComplete();
          this.alertService.error("Could not fetch existing settings.", this.options);
        }
      },
      error: () => {
        this.loaderService.emitComplete();
        this.alertService.error("Something went wrong while fetching existing settings!", this.options);
      }
    });
  }
  updateShiftRowErrorsAfterDelete(index) {
    const newErrors = {};
    Object.keys(this.shiftRowErrors).forEach((key) => {
      const oldIndex = parseInt(key);
      if (oldIndex < index) {
        newErrors[oldIndex] = this.shiftRowErrors[oldIndex];
      } else if (oldIndex > index) {
        newErrors[oldIndex - 1] = this.shiftRowErrors[oldIndex];
      }
    });
    this.shiftRowErrors = newErrors;
  }
  saveShiftSettings(savedShifts) {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          // id: this.hotelId
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        const existingData = resp.result.data[0];
        if (!existingData.settings) {
          existingData.settings = {};
        }
        if (!Array.isArray(existingData.settings.shift_timings)) {
          existingData.settings.shift_timings = [];
        }
        let updatedShifts = [...existingData.settings.shift_timings];
        updatedShifts = updatedShifts.filter((shift) => savedShifts.some((newShift) => newShift.id === shift.id));
        savedShifts.forEach((newShift) => {
          const index = updatedShifts.findIndex((s) => s.id === newShift.id);
          if (index > -1) {
            updatedShifts[index] = __spreadValues(__spreadValues({}, updatedShifts[index]), newShift);
          } else {
            updatedShifts.push(newShift);
          }
        });
        const mergedSettings = __spreadProps(__spreadValues({}, existingData.settings), {
          shift_timings: updatedShifts
        });
        const updateRequestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            customer_update: {
              settings: mergedSettings
            }
          },
          extras: {
            find: {
              // id: this.hotelId
              customer_member_id: this.memberId
            }
          }
        };
        this.hotelEnrollmentTabviewService.updateCustomer(updateRequestBody).subscribe((updateResp) => {
          if (updateResp.success === 1 && updateResp.status_code === 200) {
            this.localService.set("selectedSlots", JSON.stringify(updatedShifts));
            this.alertService.success("Shift timings saved successfully!", this.options);
            this.closeShiftModal();
          } else {
            const message = updateResp?.message || "Something went wrong while saving shifts.";
            this.alertService.error(message, this.options);
          }
        }, () => {
          this.alertService.error("Error while saving shifts!", this.options);
        });
      } else {
        this.alertService.error("No existing settings found!", this.options);
      }
    }, () => {
      this.alertService.error("Something went wrong while fetching existing settings!", this.options);
    });
  }
  // saveShiftSettings(savedShifts: any[]) {
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: {
  //       find: {
  //         id: this.hotelId
  //       }
  //     }
  //   }
  //   this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe(
  //     (resp: any) => {
  //       if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
  //         // Ensure `settings` key exists
  //         const existingData = resp.result.data[0];
  //         if (!existingData.settings) {
  //           existingData.settings = {};
  //         }
  //         // Ensure `shift_timings` key exists
  //         if (!Array.isArray(existingData.settings.shift_timings)) {
  //           existingData.settings.shift_timings = [];
  //         }
  //         // Merge existing shifts with new ones
  //         let updatedShifts = [...existingData.settings.shift_timings];
  //         // Remove shifts that are not in savedShifts anymore
  //         updatedShifts = updatedShifts.filter((shift: any) =>
  //           savedShifts.some((newShift: any) => newShift.id === shift.id)
  //         );
  //         // Loop through new shifts and update/push
  //         savedShifts.forEach((newShift: any) => {
  //           const index = updatedShifts.findIndex(
  //             (s: any) => s.id === newShift.id //  or use better unique condition
  //           );
  //           if (index > -1) {
  //             // update existing
  //             updatedShifts[index] = { ...updatedShifts[index], ...newShift };
  //           } else {
  //             // add new
  //             updatedShifts.push(newShift);
  //           }
  //         });
  //         console.log("Updated Shifts:", updatedShifts);
  //         // payload for update
  //         let updateRequestBody = {
  //           domain_name: DOMAIN_NAME,
  //           user_id: USER_ID,
  //           payload: {
  //             customer_update: {
  //               settings: {
  //                 shift_timings: updatedShifts
  //               }
  //             }
  //           },
  //           extras: { find: { id: this.hotelId } }
  //         };
  //         // Call update API
  //         this.hotelEnrollmentTabviewService.updateCustomer(updateRequestBody).subscribe(
  //           (updateResp: any) => {
  //             if (updateResp.success === 1 && updateResp.status_code === 200) {
  //               this.localService.set('selectedSlots', JSON.stringify(updatedShifts));
  //               this.alertService.success('Shift timings saved successfully!', this.options);
  //             } else {
  //               const message = updateResp?.message || 'Something went wrong while saving shifts.';
  //               this.alertService.error(message, this.options);
  //             }
  //           },
  //           (err: any) => {
  //             this.alertService.error('Error while saving shifts!', this.options);
  //           }
  //         );
  //       } else {
  //         this.alertService.error('No existing settings found!', this.options);
  //       }
  //     },
  //     (err: any) => {
  //       this.alertService.error('Something went wrong while fetching existing settings!', this.options);
  //     }
  //   );
  // }
  // Room Modal
  openRoomModal() {
    if (!this.canModifySystemSettings && !this.canReadSystemSettings)
      return;
    this.isRoomViewMode = false;
    this.loadRoomData();
  }
  viewRoomNumbers() {
    if (!this.canReadSystemSettings)
      return;
    this.isRoomViewMode = true;
    this.loadRoomData();
  }
  loadRoomData() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          // id: this.hotelId
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        const existingData = resp.result.data[0];
        this.labelOption = existingData.settings?.label_option || "same";
        this.customLabels = existingData.settings?.custom_labels || {};
        if (existingData.settings && existingData.settings.room_range && existingData.settings.room_range.length > 0) {
          this.rooms = existingData.settings.room_range.map((r) => __spreadProps(__spreadValues({}, r), { is_existing: true }));
        } else {
          this.rooms = [{ id: "", startRoom: "", endRoom: "", label: "" }];
        }
      } else {
        this.labelOption = "same";
        this.customLabels = {};
        this.rooms = [{ id: "", startRoom: "", endRoom: "", label: "" }];
      }
      this.roomRowErrors = {};
      this.invalidFields = {};
      this.invalidCustomLabels = {};
      this.roomErrorMessage = [];
      this.checkAtLeastOneRoomRange();
      this.isRoomModalOpen = true;
      this.updateBodyScrollLock();
    }, (err) => {
      this.labelOption = "same";
      this.customLabels = {};
      this.rooms = [{ id: "", startRoom: "", endRoom: "", label: "" }];
      this.roomRowErrors = {};
      this.invalidFields = {};
      this.invalidCustomLabels = {};
      this.roomErrorMessage = [];
      this.checkAtLeastOneRoomRange();
      this.isRoomModalOpen = true;
      this.updateBodyScrollLock();
    });
  }
  getIndividualRoomNumbers() {
    const list = [];
    for (const room of this.rooms) {
      if (room.startRoom !== void 0 && room.startRoom !== null && String(room.startRoom).trim() !== "" && room.endRoom !== void 0 && room.endRoom !== null && String(room.endRoom).trim() !== "") {
        const start = Number(room.startRoom);
        const end = Number(room.endRoom);
        if (!isNaN(start) && !isNaN(end) && start <= end) {
          for (let i = start; i <= end; i++) {
            list.push(String(i));
          }
        }
      }
    }
    const unique = Array.from(new Set(list));
    return unique.sort((a, b) => Number(a) - Number(b));
  }
  onLabelOptionChange() {
    if (this.labelOption === "different") {
      const individualRooms = this.getIndividualRoomNumbers();
      for (const num of individualRooms) {
        if (!this.customLabels[num]) {
          this.customLabels[num] = "";
        }
      }
    } else {
      this.customLabels = {};
    }
    this.onRoomFieldChange();
  }
  /* addRoom() {
    if (this.isRoomViewMode || !this.canModifySystemSettings) return;
    this.rooms.push({ id: '', startRoom: '', endRoom: '', label: '' });
    this.roomRowErrors = {};
    this.checkAtLeastOneRoomRange();
  } */
  addRoom() {
    if (this.isRoomViewMode || !this.canModifySystemSettings)
      return;
    const totalRoomsCreated = this.calculateTotalRooms();
    if (totalRoomsCreated >= this.allowedRoomCount || this.rooms.length >= this.allowedRoomCount) {
      this.roomErrorMessage = [
        `Maximum ${this.allowedRoomCount} rooms allowed. Cannot add more.`
      ];
      return;
    }
    this.rooms.push({ id: "", startRoom: "", endRoom: "", label: "" });
    this.roomRowErrors = {};
    this.checkAtLeastOneRoomRange();
  }
  removeRoom(index) {
    if (this.isRoomViewMode || !this.canModifySystemSettings)
      return;
    const roomToDelete = this.rooms[index];
    if (!roomToDelete.is_existing) {
      this.rooms.splice(index, 1);
      this.updateRoomRowErrorsAfterDelete(index);
      this.cleanCustomLabelsAfterRangeUpdate();
      this.validateAllRoomsLive();
      this.checkAtLeastOneRoomRange();
      return;
    }
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.memberId
        }
      }
    };
    this.loaderService.emitLoading();
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe({
      next: (resp) => {
        if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
          const existingData = resp.result.data[0];
          if (!existingData.settings || !Array.isArray(existingData.settings.room_range)) {
            this.loaderService.emitComplete();
            this.alertService.error("No existing settings found!", this.options);
            return;
          }
          const updatedRooms = existingData.settings.room_range.filter((r) => r.id !== roomToDelete.id);
          const activeRooms = [];
          for (const room of updatedRooms) {
            if (room.startRoom !== void 0 && room.startRoom !== null && String(room.startRoom).trim() !== "" && room.endRoom !== void 0 && room.endRoom !== null && String(room.endRoom).trim() !== "") {
              const start = Number(room.startRoom);
              const end = Number(room.endRoom);
              if (!isNaN(start) && !isNaN(end) && start <= end) {
                for (let r = start; r <= end; r++) {
                  activeRooms.push(String(r));
                }
              }
            }
          }
          const activeSet = new Set(activeRooms);
          const cleanedCustomLabels = __spreadValues({}, existingData.settings.custom_labels);
          Object.keys(cleanedCustomLabels).forEach((key) => {
            if (!activeSet.has(key)) {
              delete cleanedCustomLabels[key];
            }
          });
          const updateRequestBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: {
              customer_update: {
                settings: __spreadProps(__spreadValues({}, existingData.settings), {
                  room_range: updatedRooms,
                  label_option: updatedRooms.length === 0 ? "" : existingData.settings.label_option || "",
                  custom_labels: cleanedCustomLabels
                })
              }
            },
            extras: {
              find: {
                customer_member_id: this.memberId
              }
            }
          };
          this.hotelEnrollmentTabviewService.updateCustomer(updateRequestBody).subscribe({
            next: (updateResp) => {
              this.loaderService.emitComplete();
              if (updateResp.success === 1 && updateResp.status_code === 200) {
                if (updateResp.message === "Record successfully updated") {
                  this.rooms.splice(index, 1);
                  this.updateRoomRowErrorsAfterDelete(index);
                  this.cleanCustomLabelsAfterRangeUpdate();
                  this.validateAllRoomsLive();
                  this.checkAtLeastOneRoomRange();
                  this.localService.set("roomRange", JSON.stringify(updatedRooms));
                  this.alertService.success("Room range removed successfully!", this.options);
                } else {
                  this.alertService.error(updateResp.message, this.options);
                }
              } else {
                this.alertService.error(updateResp?.message || "Something went wrong while removing room range.", this.options);
              }
            },
            error: () => {
              this.loaderService.emitComplete();
              this.alertService.error("Error while removing room range!", this.options);
            }
          });
        } else {
          this.loaderService.emitComplete();
          this.alertService.error("Could not fetch existing settings.", this.options);
        }
      },
      error: () => {
        this.loaderService.emitComplete();
        this.alertService.error("Something went wrong while fetching existing settings!", this.options);
      }
    });
  }
  updateRoomRowErrorsAfterDelete(index) {
    const newErrors = {};
    Object.keys(this.roomRowErrors).forEach((key) => {
      const oldIndex = parseInt(key);
      if (oldIndex < index) {
        newErrors[oldIndex] = this.roomRowErrors[oldIndex];
      } else if (oldIndex > index) {
        newErrors[oldIndex - 1] = this.roomRowErrors[oldIndex];
      }
    });
    this.roomRowErrors = newErrors;
  }
  validateRoom(index, type) {
    if (this.roomRowErrors[index]) {
      delete this.roomRowErrors[index];
    }
    const value = type === "start" ? this.rooms[index].startRoom : this.rooms[index].endRoom;
    if (value.length > 5) {
      this.roomErrorMessage = ["Room number must be 5 characters or less."];
    } else {
      this.roomErrorMessage = [];
    }
    this.checkAtLeastOneRoomRange();
  }
  closeRoomModal() {
    this.isRoomModalOpen = false;
    this.isRoomViewMode = false;
    this.updateBodyScrollLock();
  }
  checkRoomFormValidity() {
    this.isRoomFormValid = this.rooms.every((r) => r.id && (r.startRoom !== void 0 && r.startRoom !== null && String(r.startRoom).trim() !== "") && (r.endRoom !== void 0 && r.endRoom !== null && String(r.endRoom).trim() !== "") && r.label && String(r.startRoom).length <= 5 && String(r.endRoom).length <= 5) && (this.labelOption !== "different" || this.getIndividualRoomNumbers().every((num) => this.customLabels[num] && this.customLabels[num].trim() !== ""));
  }
  checkAtLeastOneRoomRange() {
    this.hasAtLeastOneRoomRange = this.rooms.some((room) => room.id && room.id.trim() !== "" && room.startRoom !== void 0 && room.startRoom !== null && String(room.startRoom).trim() !== "" && room.endRoom !== void 0 && room.endRoom !== null && String(room.endRoom).trim() !== "" && room.label && room.label.trim() !== "") && (this.labelOption !== "different" || this.getIndividualRoomNumbers().every((num) => this.customLabels[num] && this.customLabels[num].trim() !== ""));
  }
  checkAtLeastOneShift() {
    this.hasAtLeastOneShift = this.shifts.some((shift) => shift.id && shift.id.trim() !== "" && shift.startTime && shift.startTime.trim() !== "" && shift.endTime && shift.endTime.trim() !== "" && shift.label && shift.label.trim() !== "" && /^(0?[1-9]|1[0-2]):[0-5][0-9]$/.test(shift.startTime) && /^(0?[1-9]|1[0-2]):[0-5][0-9]$/.test(shift.endTime));
  }
  clearShiftRowError(index) {
    if (this.shiftRowErrors[index]) {
      delete this.shiftRowErrors[index];
    }
  }
  clearRoomRowError(index) {
    if (this.roomRowErrors[index]) {
      delete this.roomRowErrors[index];
    }
  }
  // saveRooms() {
  //   for (let i = 0; i < this.rooms.length; i++) {
  //     const room = this.rooms[i];
  //     // Start Room required
  //     if (!room.startRoom || room.startRoom.trim() === '') {
  //       this.roomErrorMessage = `Please enter a Start Room for "${room.label || room.id || 'this entry'}".`;
  //       return;
  //     }
  //     // End Room required
  //     if (!room.endRoom || room.endRoom.trim() === '') {
  //       this.roomErrorMessage = `Please enter an End Room for "${room.label || room.id || 'this entry'}".`;
  //       return;
  //     }
  //     // Label required
  //     if (!room.label || room.label.trim() === '') {
  //       this.roomErrorMessage = `Please set a Label for "${room.id || `Start:${room.startRoom}-End:${room.endRoom}`}".`;
  //       return;
  //     }
  //     // ID required
  //     if (!room.id || room.id.trim() === '') {
  //       this.roomErrorMessage = `Please enter an ID for "${room.label || `Start:${room.startRoom}-End:${room.endRoom}`}".`;
  //       return;
  //     }
  //     // Max length check (≤ 5 chars)
  //     if (room.startRoom.length > 5) {
  //       this.roomErrorMessage = `Start Room cannot exceed 5 characters for "${room.label || room.id}".`;
  //       return;
  //     }
  //     if (room.endRoom.length > 5) {
  //       this.roomErrorMessage = `End Room cannot exceed 5 characters for "${room.label || room.id}".`;
  //       return;
  //     }
  //   }
  //   // Check unique Labels (case-insensitive)
  //   const labels = this.rooms.map(r => r.label.trim().toLowerCase());
  //   if (new Set(labels).size !== labels.length) {
  //     this.roomErrorMessage = 'Room Labels must be unique!';
  //     return;
  //   }
  //   // Check unique IDs (case-insensitive)
  //   const ids = this.rooms.map(r => r.id.trim().toLowerCase());
  //   if (new Set(ids).size !== ids.length) {
  //     this.roomErrorMessage = 'Room IDs must be unique!';
  //     return;
  //   }
  //   // Check unique Start/End Room ranges
  //   const ranges = this.rooms.map(r => `${r.startRoom.trim().toLowerCase()}-${r.endRoom.trim().toLowerCase()}`);
  //   if (new Set(ranges).size !== ranges.length) {
  //     this.roomErrorMessage = 'Room ranges must be unique!';
  //     return;
  //   }
  //   // Call your existing form validity check
  //   this.checkRoomFormValidity();
  //   if (!this.isRoomFormValid) {
  //     this.roomErrorMessage = 'Please fix errors before saving!';
  //     return;
  //   }
  //   // All validations passed
  //   this.roomErrorMessage = '';
  //   console.log("Saved rooms: ", this.rooms);
  //   this.saveRoomSettings(this.rooms);
  //   this.closeRoomModal();
  // }
  // saveRooms() {
  //   // helper: expand A..Z, AA.. etc
  //   const expandAlphaRange = (start: string, end: string): string[] => {
  //     const result: string[] = [];
  //     const toNumber = (str: string) => {
  //       let n = 0;
  //       for (let i = 0; i < str.length; i++) {
  //         n = n * 26 + (str.charCodeAt(i) - 65 + 1);
  //       }
  //       return n;
  //     };
  //     const toLetters = (num: number) => {
  //       let s = '';
  //       while (num > 0) {
  //         const rem = (num - 1) % 26;
  //         s = String.fromCharCode(65 + rem) + s;
  //         num = Math.floor((num - 1) / 26);
  //       }
  //       return s;
  //     };
  //     const sNum = toNumber(start.toUpperCase());
  //     const eNum = toNumber(end.toUpperCase());
  //     for (let i = sNum; i <= eNum; i++) result.push(toLetters(i));
  //     return result;
  //   };
  //   // helper: expand a single range like "A1-A5" or "1-10" -> array of concrete room names
  //   const expandRange = (startRaw: string, endRaw: string): string[] => {
  //     const start = String(startRaw).trim();
  //     const end = String(endRaw).trim();
  //     if (!start || !end) return [];
  //     // Case 1: Pure numeric 1-100
  //     if (!isNaN(Number(start)) && !isNaN(Number(end))) {
  //       const s = Number(start), e = Number(end);
  //       if (s > e) return [];
  //       const out: string[] = [];
  //       for (let i = s; i <= e; i++) out.push(String(i));
  //       return out;
  //     }
  //     // Case 2: Pure alphabetic A-C
  //     if (/^[A-Z]+$/i.test(start) && /^[A-Z]+$/i.test(end)) {
  //       return expandAlphaRange(start.toUpperCase(), end.toUpperCase());
  //     }
  //     // Case 3: NumberPrefix + LetterSuffix (e.g. 10A-10C)
  //     if (/^\d+[A-Z]+$/i.test(start) && /^\d+[A-Z]+$/i.test(end)) {
  //       const startMatch = start.match(/^(\d+)([A-Z]+)$/i);
  //       const endMatch = end.match(/^(\d+)([A-Z]+)$/i);
  //       const sPrefix = startMatch![1];
  //       const ePrefix = endMatch![1];
  //       const sSuffix = startMatch![2].toUpperCase();
  //       const eSuffix = endMatch![2].toUpperCase();
  //       // Case 3A: Same numeric prefix, suffix increases → 10A-10C
  //       if (sPrefix === ePrefix) {
  //         const suffixes = expandAlphaRange(sSuffix, eSuffix);
  //         return suffixes.map(suf => `${sPrefix}${suf}`);
  //       }
  //       // Case 3B: Numeric increases, suffix fixed → 1A-100A  (YOUR CASE)
  //       if (sSuffix === eSuffix) {
  //         const sNum = Number(sPrefix);
  //         const eNum = Number(ePrefix);
  //         if (sNum > eNum) return [];
  //         const out: string[] = [];
  //         for (let i = sNum; i <= eNum; i++) out.push(`${i}${sSuffix}`);
  //         return out;
  //       }
  //     }
  //     // Case 4: LetterPrefix + NumberSuffix (e.g. A1-A5)
  //     if (/^[A-Z]+\d+$/i.test(start) && /^[A-Z]+\d+$/i.test(end)) {
  //       const prefix = (start.match(/^[A-Z]+/i) || [''])[0];
  //       const sNum = parseInt(start.slice(prefix.length));
  //       const eNum = parseInt(end.slice(prefix.length));
  //       if (isNaN(sNum) || isNaN(eNum) || sNum > eNum) return [];
  //       const out: string[] = [];
  //       for (let i = sNum; i <= eNum; i++) out.push(`${prefix}${i}`);
  //       return out;
  //     }
  //     // fallback
  //     if (start === end) return [start];
  //     return [];
  //   };
  //   // validations 
  //   for (let i = 0; i < this.rooms.length; i++) {
  //     const room = this.rooms[i];
  //     // Required checks (same as before)
  //     if (!room.startRoom || room.startRoom.trim() === '') {
  //       this.roomErrorMessage = `Please enter a Start Room for "${room.label || room.id || 'this entry'}".`;
  //       return;
  //     }
  //     if (!room.endRoom || room.endRoom.trim() === '') {
  //       this.roomErrorMessage = `Please enter an End Room for "${room.label || room.id || 'this entry'}".`;
  //       return;
  //     }
  //     if (!room.label || room.label.trim() === '') {
  //       this.roomErrorMessage = `Please set a Label for "${room.id || `Start:${room.startRoom}-End:${room.endRoom}`}".`;
  //       return;
  //     }
  //     if (!room.id || room.id.trim() === '') {
  //       this.roomErrorMessage = `Please enter an ID for "${room.label || `Start:${room.startRoom}-End:${room.endRoom}`}".`;
  //       return;
  //     }
  //     if (room.startRoom.length > 5) {
  //       this.roomErrorMessage = `Start Room cannot exceed 5 characters for "${room.label || room.id}".`;
  //       return;
  //     }
  //     if (room.endRoom.length > 5) {
  //       this.roomErrorMessage = `End Room cannot exceed 5 characters for "${room.label || room.id}".`;
  //       return;
  //     }
  //     // If both start and end are numeric: check start <= end (keeps old behavior)
  //     const startNum = Number(room.startRoom);
  //     const endNum = Number(room.endRoom);
  //     if (!isNaN(startNum) && !isNaN(endNum)) {
  //       if (startNum > endNum) {
  //         this.roomErrorMessage = `Start Room cannot be greater than End Room for "${room.label || room.id}".`;
  //         return;
  //       }
  //     } else {
  //       // For non-numeric ranges we will not throw a numeric-only error here,
  //       // but we do a lightweight sanity check: if expansion returns empty treat as invalid range
  //       const expanded = expandRange(room.startRoom, room.endRoom);
  //       if (!expanded || expanded.length === 0) {
  //         this.roomErrorMessage = `Invalid range "${room.startRoom}-${room.endRoom}" for "${room.label || room.id}".`;
  //         return;
  //       }
  //     }
  //   }
  //   // Build expanded value lists for each room so we can detect overlaps and duplicates robustly
  //   const expandedPerRoom: string[][] = [];
  //   for (let i = 0; i < this.rooms.length; i++) {
  //     const r = this.rooms[i];
  //     const expanded = expandRange(r.startRoom, r.endRoom).map(x => String(x).trim());
  //     // If expansion produced duplicates inside the same room, reduce to unique
  //     expandedPerRoom.push([...new Set(expanded)]);
  //   }
  //   // Overlap check: if any two rooms share any expanded room name -> overlap
  //   for (let i = 0; i < expandedPerRoom.length; i++) {
  //     for (let j = 0; j < expandedPerRoom.length; j++) {
  //       if (i === j) continue;
  //       const setA = new Set(expandedPerRoom[i]);
  //       for (const val of expandedPerRoom[j]) {
  //         if (setA.has(val)) {
  //           this.roomErrorMessage = `Room range ${this.rooms[i].startRoom}-${this.rooms[i].endRoom} overlaps with existing range ${this.rooms[j].startRoom}-${this.rooms[j].endRoom}.`;
  //           return;
  //         }
  //       }
  //     }
  //   }
  //   // Uniqueness checks (labels & ids unchanged)
  //   const labels = this.rooms.map(r => r.label.trim().toLowerCase());
  //   if (new Set(labels).size !== labels.length) {
  //     this.roomErrorMessage = 'Room Labels must be unique!';
  //     return;
  //   }
  //   const ids = this.rooms.map(r => r.id.trim().toLowerCase());
  //   if (new Set(ids).size !== ids.length) {
  //     this.roomErrorMessage = 'Room IDs must be unique!';
  //     return;
  //   }
  //   // Also check that no single expanded room value is repeated across the whole set (additional safety)
  //   const allExpanded = expandedPerRoom.flat();
  //   if (new Set(allExpanded).size !== allExpanded.length) {
  //     this.roomErrorMessage = 'Room ranges expand to duplicate room numbers — please adjust ranges so expanded rooms are unique.';
  //     return;
  //   }
  //   // Final validity check (keeps your existing check)
  //   this.checkRoomFormValidity();
  //   if (!this.isRoomFormValid) {
  //     this.roomErrorMessage = 'Please fix errors before saving!';
  //     return;
  //   }
  //   // All validations passed
  //   this.roomErrorMessage = '';
  //   console.log("Saved rooms: ", this.rooms);
  //   // remove is_existing before saving
  //   const cleanRooms = this.rooms.map(r => {
  //     const { is_existing, ...rest } = r;
  //     return rest;
  //   });
  //   console.log("Cleared rooms: ", cleanRooms);
  //   // If you want to persist the expanded values to this.labelRoomArray as prepareAndCallProcessedTaskApi does:
  //   // this.labelRoomArray = allExpanded;  // uncomment if intended
  //   this.saveRoomSettings(cleanRooms);
  //   this.closeRoomModal();
  // }
  saveRoomSettings(savedRooms) {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          // id: this.hotelId
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        const existingData = resp.result.data[0];
        if (!existingData.settings) {
          existingData.settings = {};
        }
        if (!Array.isArray(existingData.settings.room_range)) {
          existingData.settings.room_range = [];
        }
        let updatedRooms = [...existingData.settings.room_range];
        updatedRooms = updatedRooms.filter((room) => savedRooms.some((newRoom) => newRoom.id === room.id));
        savedRooms.forEach((newRoom) => {
          const index = updatedRooms.findIndex((r) => r.id === newRoom.id);
          if (index > -1) {
            updatedRooms[index] = __spreadValues(__spreadValues({}, updatedRooms[index]), newRoom);
          } else {
            updatedRooms.push(newRoom);
          }
        });
        const mergedSettings = __spreadProps(__spreadValues({}, existingData.settings), {
          room_range: updatedRooms,
          label_option: updatedRooms.length === 0 ? "" : this.labelOption,
          custom_labels: this.customLabels
        });
        const updateRequestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            customer_update: {
              settings: mergedSettings
            }
          },
          extras: {
            find: {
              // id: this.hotelId
              customer_member_id: this.memberId
            }
          }
        };
        this.hotelEnrollmentTabviewService.updateCustomer(updateRequestBody).subscribe((updateResp) => {
          if (updateResp.success === 1 && updateResp.status_code === 200) {
            this.localService.set("roomRange", JSON.stringify(updatedRooms));
            this.alertService.success("Room ranges saved successfully!", this.options);
            this.closeRoomModal();
          } else {
            const message = updateResp?.message || "Something went wrong while saving room ranges.";
            this.alertService.error(message, this.options);
          }
        }, () => this.alertService.error("Error while saving room ranges!", this.options));
      } else {
        this.alertService.error("No existing settings found!", this.options);
      }
    }, () => this.alertService.error("Something went wrong while fetching existing settings!", this.options));
  }
  //  openDurationModal() {
  //   this.isDurationModalOpen = true;
  //   // To salect previously saved slots
  //   const storedSlots = this.localService.get('selectedSlots');
  //   this.selectedSlots = storedSlots ? JSON.parse(storedSlots) : [];
  //   // Restore duration & start time
  //   const storedDurationData = this.localService.get('durationData');
  //   if (storedDurationData) {
  //     const parsedData = JSON.parse(storedDurationData);
  //     this.selectedDuration = parsedData.selectedDuration || null;
  //     this.selectedStartTime = parsedData.selectedStartTime || null;
  //     // Rebuild available slots based on restored values
  //     if (this.selectedDuration && this.selectedStartTime) {
  //       this.updateAvailableSlots();
  //     }
  //   }
  // }
  // checks if a slot is already selected
  // isSlotSelected(slot: { start: string, end: string }): boolean {
  //   return this.selectedSlots.some(s => s.start === slot.start && s.end === slot.end);
  // }
  // generateTimeList(start: string, end: string): string[] {
  //   const times: string[] = [];
  //   let current = this.toDateObj(start);
  //   const endDate = this.toDateObj(end);
  //   while (current <= endDate) {
  //     times.push(this.formatAMPM(current));
  //     current.setMinutes(current.getMinutes() + 30);
  //   }
  //   // Ensure 11.59 PM is included if not exactly on 30-min interval
  //   const lastFormatted = this.formatAMPM(endDate);
  //   if (!times.includes(lastFormatted)) {
  //     times.push(lastFormatted);
  //   }
  //   return times;
  // }
  // toDateObj(timeStr: string): Date {
  //   // Normalize input: replace dot with colon and ensure upper case AM/PM
  //   const cleanTime = timeStr.replace('.', ':').toUpperCase();
  //   const date = new Date();
  //   const [time, modifier] = cleanTime.split(' ');
  //   let [hours, minutes] = time.split(':').map(Number);
  //   if (modifier === 'PM' && hours !== 12) hours += 12;
  //   if (modifier === 'AM' && hours === 12) hours = 0;
  //   date.setHours(hours, minutes, 0, 0);
  //   return date;
  // }
  // formatAMPM(date: Date): string {
  //   let hours = date.getHours();
  //   const minutes = date.getMinutes();
  //   const ampm = hours >= 12 ? 'PM' : 'AM';
  //   hours = hours % 12 || 12;
  //   const mins = minutes < 10 ? '0' + minutes : minutes;
  //   return `${hours}.${mins} ${ampm}`;
  // }
  // updateAvailableSlots() {
  //   this.availableSlots = [];
  //   // this.selectedSlots = [];
  //   if (!this.selectedDuration || !this.selectedStartTime) return;
  //   const startIndex = this.availableStartTimes.indexOf(this.selectedStartTime);
  //   const totalSlots = 48; // 24 hours * 2 (30-min slots)
  //   const slotsNeeded = this.selectedDuration * 2;
  //   let currentIndex = startIndex;
  //   let remainingSlots = totalSlots - startIndex;
  //   while (remainingSlots > 0) {
  //     const start = this.availableStartTimes[currentIndex];
  //     let endIndex = currentIndex + slotsNeeded;
  //     if (endIndex >= this.availableStartTimes.length) {
  //       // Cap end index at the last slot
  //       endIndex = this.availableStartTimes.length - 1;
  //     }
  //     const end = this.availableStartTimes[endIndex];
  //     if (start && end) {
  //       this.availableSlots.push({ start, end });
  //     }
  //     // Move to the next block
  //     currentIndex = endIndex;
  //     remainingSlots = totalSlots - currentIndex;
  //   }
  // }
  // onSlotSelect(event: any, slot: { start: string, end: string }) {
  //   if (event.target.checked) {
  //     this.selectedSlots.push(slot);
  //   } else {
  //     this.selectedSlots = this.selectedSlots.filter(s => s.start !== slot.start || s.end !== slot.end);
  //   }
  // }
  // closeDurationModal() {
  //   this.isDurationModalOpen = false;
  //   this.resetFields();
  // }
  // saveDuration() {
  //   // Convert array of objects to JSON string before saving
  //   this.localService.set('selectedSlots', JSON.stringify(this.selectedSlots));
  //   // Retrieve and parse it back to object array
  //   const storedSlots = this.localService.get('selectedSlots');
  //   const parsedSlots = storedSlots ? JSON.parse(storedSlots) : [];
  //   const durationData = {
  //     selectedDuration: this.selectedDuration,
  //     selectedStartTime: this.selectedStartTime
  //   };
  //   this.localService.set('durationData', JSON.stringify(durationData));
  //   console.log('Selected Slots:', storedSlots);
  //   console.log('Selected Duration:', this.selectedDuration);
  //   console.log('Selected Start Time:', this.selectedStartTime);
  //   this.isDurationModalOpen = false;
  //   // this.resetFields();
  // }
  // resetFields() {
  //   this.selectedDuration = null;
  //   this.selectedStartTime = null;
  //   this.availableSlots = [];
  //   this.selectedSlots = [];
  // }
  navigateToPrivacy() {
    this.routerUrl.navigate(["/privacy-policy"]);
  }
  navigateToTerms() {
    this.routerUrl.navigate(["/terms-conditions"]);
  }
  openHelpModal() {
    this.isHelpModalOpen = true;
  }
  closeHelpModal() {
    this.isHelpModalOpen = false;
  }
  getLateCheckoutSettings() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          // id: this.hotelId 
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        const existingData = resp.result.data[0];
        if (existingData.settings && existingData.settings.late_checkout_required !== void 0) {
          this.lateCheckoutRequired = existingData.settings.late_checkout_required;
        }
      }
    }, (err) => {
      console.error("Error loading late checkout setting:", err);
      this.lateCheckoutRequired = false;
    });
  }
  onLateCheckoutToggle() {
    if (!this.canModifySystemSettings) {
      this.lateCheckoutRequired = !this.lateCheckoutRequired;
      return;
    }
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          // id: this.hotelId
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        const existingData = resp.result.data[0];
        if (!existingData.settings) {
          existingData.settings = {};
        }
        const mergedSettings = __spreadProps(__spreadValues({}, existingData.settings), {
          late_checkout_required: this.lateCheckoutRequired
        });
        const updateRequestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            customer_update: {
              settings: mergedSettings
            }
          },
          extras: {
            find: {
              // id: this.hotelId
              customer_member_id: this.memberId
            }
          }
        };
        this.hotelEnrollmentTabviewService.updateCustomer(updateRequestBody).subscribe((updateResp) => {
          if (updateResp.success === 1 && updateResp.status_code === 200) {
            const msg = this.lateCheckoutRequired ? "Late checkout has been enabled." : "Late checkout has been disabled.";
            this.alertService.success(msg, this.options);
          } else {
            const message = updateResp?.message || "Something went wrong while updating late checkout setting.";
            this.alertService.error(message, this.options);
            this.lateCheckoutRequired = !this.lateCheckoutRequired;
          }
        }, () => {
          this.alertService.error("Error while updating late checkout setting!", this.options);
          this.lateCheckoutRequired = !this.lateCheckoutRequired;
        });
      } else {
        this.alertService.error("No existing settings found!", this.options);
        this.lateCheckoutRequired = !this.lateCheckoutRequired;
      }
    }, () => {
      this.alertService.error("Something went wrong while fetching existing settings!", this.options);
      this.lateCheckoutRequired = !this.lateCheckoutRequired;
    });
  }
  // Newly added for room restiction
  getRoomCount() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          // id: this.hotelId 
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        const existingData = resp.result.data[0];
        const roomCount = existingData?.property_details?.property_address?.number_of_rooms;
        this.allowedRoomCount = Number(roomCount) || 0;
      }
    }, (err) => {
      console.error("Error loading room count:", err);
    });
  }
  calculateTotalRooms() {
    let total = 0;
    for (const room of this.rooms) {
      if (room.startRoom !== void 0 && room.startRoom !== null && String(room.startRoom).trim() !== "" && room.endRoom !== void 0 && room.endRoom !== null && String(room.endRoom).trim() !== "") {
        const start = Number(room.startRoom);
        const end = Number(room.endRoom);
        if (!isNaN(start) && !isNaN(end) && start <= end) {
          total += end - start + 1;
        }
      }
    }
    return total;
  }
  onRoomFieldChange() {
    this.sanitizeRoomRanges();
    this.cleanCustomLabelsAfterRangeUpdate();
    this.checkAtLeastOneRoomRange();
    this.validateAllRoomsLive();
  }
  sanitizeRoomRanges() {
    for (const room of this.rooms) {
      if (room.startRoom) {
        let s = String(room.startRoom).replace(/^0+/, "");
        if (s !== room.startRoom) {
          room.startRoom = s;
        }
      }
      if (room.endRoom) {
        let e = String(room.endRoom).replace(/^0+/, "");
        if (e !== room.endRoom) {
          room.endRoom = e;
        }
      }
    }
  }
  cleanCustomLabelsAfterRangeUpdate() {
    const activeRooms = this.getIndividualRoomNumbers();
    const activeSet = new Set(activeRooms);
    Object.keys(this.customLabels).forEach((key) => {
      if (!activeSet.has(key)) {
        delete this.customLabels[key];
      }
    });
  }
  saveRooms() {
    if (this.isRoomViewMode || !this.canModifySystemSettings)
      return;
    this.validateAllRoomsLive();
    if (Object.keys(this.roomRowErrors).length > 0 || this.roomErrorMessage.length > 0) {
      focusFirstInvalidField(this.eRef.nativeElement);
      return;
    }
    const cleanRooms = this.rooms.map((r) => {
      const _a = r, { is_existing } = _a, rest = __objRest(_a, ["is_existing"]);
      return rest;
    });
    this.saveRoomSettings(cleanRooms);
  }
  validateAllRoomsLive() {
    this.roomRowErrors = {};
    this.invalidFields = {};
    this.invalidCustomLabels = {};
    this.roomErrorMessage = [];
    const errors = [];
    for (let i = 0; i < this.rooms.length; i++) {
      const room = this.rooms[i];
      const missingFields = [];
      const validationErrors = [];
      const isIdInvalid = !room.id?.trim();
      const isStartMissing = room.startRoom === void 0 || room.startRoom === null || String(room.startRoom).trim() === "";
      const isEndMissing = room.endRoom === void 0 || room.endRoom === null || String(room.endRoom).trim() === "";
      const isLabelInvalid = !room.label?.trim();
      let isStartInvalid = isStartMissing;
      let isEndInvalid = isEndMissing;
      if (isIdInvalid)
        missingFields.push("ID");
      if (isStartMissing)
        missingFields.push("Start Room");
      if (isEndMissing)
        missingFields.push("End Room");
      if (isLabelInvalid)
        missingFields.push("Label");
      if (room.startRoom && String(room.startRoom).length > 5) {
        validationErrors.push("Start Room exceeds 5 characters");
        isStartInvalid = true;
      }
      if (room.endRoom && String(room.endRoom).length > 5) {
        validationErrors.push("End Room exceeds 5 characters");
        isEndInvalid = true;
      }
      if (room.startRoom && room.endRoom) {
        const start = Number(room.startRoom);
        const end = Number(room.endRoom);
        if (isNaN(start) || isNaN(end)) {
          validationErrors.push("Start/End Room must be numeric");
          if (isNaN(start))
            isStartInvalid = true;
          if (isNaN(end))
            isEndInvalid = true;
        } else if (start > end) {
          validationErrors.push("Start Room cannot be greater than End Room");
          isStartInvalid = true;
          isEndInvalid = true;
        }
      }
      this.invalidFields[i] = {
        id: isIdInvalid,
        startRoom: isStartInvalid,
        endRoom: isEndInvalid,
        label: isLabelInvalid
      };
      if (missingFields.length || validationErrors.length) {
        let message = "";
        if (missingFields.length) {
          message = `Please fill: ${missingFields.join(", ")}.`;
        }
        if (validationErrors.length) {
          if (message)
            message += " ";
          message += validationErrors.join(", ") + ".";
        }
        this.roomRowErrors[i] = message;
      }
    }
    for (let i = 0; i < this.rooms.length; i++) {
      const r1 = this.rooms[i];
      const s1 = Number(r1.startRoom);
      const e1 = Number(r1.endRoom);
      if (isNaN(s1) || isNaN(e1))
        continue;
      for (let j = i + 1; j < this.rooms.length; j++) {
        const r2 = this.rooms[j];
        const s2 = Number(r2.startRoom);
        const e2 = Number(r2.endRoom);
        if (isNaN(s2) || isNaN(e2))
          continue;
        if (s1 <= e2 && s2 <= e1) {
          this.roomRowErrors[i] = `Room range overlaps with ${s2}-${e2}.`;
          this.roomRowErrors[j] = `Room range overlaps with ${s1}-${e1}.`;
          if (!this.invalidFields[i])
            this.invalidFields[i] = {};
          this.invalidFields[i].startRoom = true;
          this.invalidFields[i].endRoom = true;
          if (!this.invalidFields[j])
            this.invalidFields[j] = {};
          this.invalidFields[j].startRoom = true;
          this.invalidFields[j].endRoom = true;
        }
      }
    }
    const totalRoomsCreated = this.calculateTotalRooms();
    if (this.labelOption === "different" && this.getIndividualRoomNumbers().length > 0 && totalRoomsCreated <= this.allowedRoomCount) {
      const individualRooms = this.getIndividualRoomNumbers();
      let hasMissing = false;
      let hasTooLong = false;
      let hasInvalidChars = false;
      const allowedRegex = /^[a-zA-Z0-9\-\/_]*$/;
      for (const num of individualRooms) {
        const val = this.customLabels[num];
        if (!val || !val.trim()) {
          hasMissing = true;
          this.invalidCustomLabels[num] = true;
        } else if (val.trim().length > 10) {
          hasTooLong = true;
          this.invalidCustomLabels[num] = true;
        } else if (!allowedRegex.test(val)) {
          hasInvalidChars = true;
          this.invalidCustomLabels[num] = true;
        }
      }
      if (hasMissing) {
        errors.push("Please enter a label for each custom room number.");
      }
      if (hasTooLong) {
        errors.push("Custom room labels cannot exceed 10 characters.");
      }
      if (hasInvalidChars) {
        errors.push("Custom room labels can only contain alphanumeric characters and the special characters '-', '_', and '/'. Spaces are not allowed.");
      }
      const customLabelsMap = /* @__PURE__ */ new Map();
      for (const num of individualRooms) {
        const val = this.customLabels[num]?.trim().toLowerCase().replace(/\s+/g, " ");
        if (val) {
          if (!customLabelsMap.has(val))
            customLabelsMap.set(val, []);
          customLabelsMap.get(val).push(num);
        }
      }
      let hasDuplicateCustom = false;
      customLabelsMap.forEach((nums) => {
        if (nums.length > 1) {
          hasDuplicateCustom = true;
          nums.forEach((num) => {
            this.invalidCustomLabels[num] = true;
          });
        }
      });
      if (hasDuplicateCustom) {
        errors.push("Custom room labels must be unique.");
      }
    }
    const labelsMap = /* @__PURE__ */ new Map();
    this.rooms.forEach((r, idx) => {
      const lbl = r.label?.trim().toLowerCase().replace(/\s+/g, " ");
      if (lbl) {
        if (!labelsMap.has(lbl))
          labelsMap.set(lbl, []);
        labelsMap.get(lbl).push(idx);
      }
    });
    let hasDuplicateLabels = false;
    labelsMap.forEach((indices) => {
      if (indices.length > 1) {
        hasDuplicateLabels = true;
        indices.forEach((idx) => {
          if (!this.invalidFields[idx])
            this.invalidFields[idx] = {};
          this.invalidFields[idx].label = true;
        });
      }
    });
    if (hasDuplicateLabels) {
      errors.push("Room Labels must be unique!");
    }
    const idsMap = /* @__PURE__ */ new Map();
    this.rooms.forEach((r, idx) => {
      const idVal = r.id?.trim().toLowerCase().replace(/\s+/g, " ");
      if (idVal) {
        if (!idsMap.has(idVal))
          idsMap.set(idVal, []);
        idsMap.get(idVal).push(idx);
      }
    });
    let hasDuplicateIds = false;
    idsMap.forEach((indices) => {
      if (indices.length > 1) {
        hasDuplicateIds = true;
        indices.forEach((idx) => {
          if (!this.invalidFields[idx])
            this.invalidFields[idx] = {};
          this.invalidFields[idx].id = true;
        });
      }
    });
    if (hasDuplicateIds) {
      errors.push("Room IDs must be unique!");
    }
    const rangesMap = /* @__PURE__ */ new Map();
    this.rooms.forEach((r, idx) => {
      if (r.startRoom && r.endRoom) {
        const rng = `${r.startRoom}-${r.endRoom}`;
        if (!rangesMap.has(rng))
          rangesMap.set(rng, []);
        rangesMap.get(rng).push(idx);
      }
    });
    let hasDuplicateRanges = false;
    rangesMap.forEach((indices) => {
      if (indices.length > 1) {
        hasDuplicateRanges = true;
        indices.forEach((idx) => {
          if (!this.invalidFields[idx])
            this.invalidFields[idx] = {};
          this.invalidFields[idx].startRoom = true;
          this.invalidFields[idx].endRoom = true;
        });
      }
    });
    if (hasDuplicateRanges) {
      errors.push("Room ranges must be unique!");
    }
    if (totalRoomsCreated > this.allowedRoomCount) {
      errors.push(`You are allowed to create only ${this.allowedRoomCount} rooms. Currently creating ${totalRoomsCreated}.`);
    }
    this.roomErrorMessage = errors;
  }
  /* saveRooms() {
    if (this.isRoomViewMode || !this.canModifySystemSettings) return;
    this.roomErrorMessage = [];
    this.roomRowErrors = {};
    const errors: string[] = [];
    // Validate each room and populate row-specific errors
    for (let i = 0; i < this.rooms.length; i++) {
      const room = this.rooms[i];
      const missingFields: string[] = [];
      const validationErrors: string[] = [];
      // Required checks
      if (!room.startRoom || room.startRoom.trim() === '') {
        missingFields.push('Start Room');
      }
      if (!room.endRoom || room.endRoom.trim() === '') {
        missingFields.push('End Room');
      }
      if (!room.label || room.label.trim() === '') {
        missingFields.push('Label');
      }
      if (!room.id || room.id.trim() === '') {
        missingFields.push('ID');
      }
      if (room.startRoom && room.startRoom.length > 5) {
        validationErrors.push('Start Room exceeds 5 characters');
      }
      if (room.endRoom && room.endRoom.length > 5) {
        validationErrors.push('End Room exceeds 5 characters');
      }
      // Convert start/end to numbers for validation
      if (room.startRoom && room.endRoom) {
        const start = Number(room.startRoom);
        const end = Number(room.endRoom);
        if (isNaN(start) || isNaN(end)) {
          validationErrors.push('Start/End Room must be numeric');
        } else {
          if (start > end) {
            validationErrors.push('Start Room cannot be greater than End Room');
          }
        }
      }
      // Build single consolidated message
      if (missingFields.length > 0 || validationErrors.length > 0) {
        let message = '';
        if (missingFields.length > 0) {
          message = `Please fill: ${missingFields.join(', ')}.`;
        }
        if (validationErrors.length > 0) {
          if (message) message += ' ';
          message += validationErrors.join(', ') + '.';
        }
        this.roomRowErrors[i] = message;
      }
    }
    // Overlap checks
    for (let i = 0; i < this.rooms.length; i++) {
      const room = this.rooms[i];
      if (room.startRoom && room.endRoom) {
        const start = Number(room.startRoom);
        const end = Number(room.endRoom);
        if (!isNaN(start) && !isNaN(end)) {
          for (let j = i + 1; j < this.rooms.length; j++) {
            const otherRoom = this.rooms[j];
            if (otherRoom.startRoom && otherRoom.endRoom) {
              const otherStart = Number(otherRoom.startRoom);
              const otherEnd = Number(otherRoom.endRoom);
              if (!isNaN(otherStart) && !isNaN(otherEnd)) {
                if (!(end < otherStart || start > otherEnd)) {
                  const overlapError = `Room range overlaps with range ${otherStart}-${otherEnd}.`;
                  if (this.roomRowErrors[i]) {
                    this.roomRowErrors[i] = `${this.roomRowErrors[i]} ${overlapError}`;
                  } else {
                    this.roomRowErrors[i] = overlapError;
                  }
                  if (this.roomRowErrors[j]) {
                    this.roomRowErrors[j] = `${this.roomRowErrors[j]} ${overlapError}`;
                  } else {
                    this.roomRowErrors[j] = overlapError;
                  }
                }
              }
            }
          }
        }
      }
    }
    // Uniqueness checks
    const labels = this.rooms.map(r => r.label && r.label.trim() ? r.label.trim().toLowerCase() : '').filter(l => l !== '');
    if (new Set(labels).size !== labels.length) {
      errors.push('Room Labels must be unique!');
    }
    const ids = this.rooms.map(r => r.id && r.id.trim() ? r.id.trim().toLowerCase() : '').filter(id => id !== '');
    if (new Set(ids).size !== ids.length) {
      errors.push('Room IDs must be unique!');
    }
    const ranges = this.rooms
      .map(r => r.startRoom && r.endRoom ? `${r.startRoom.trim().toLowerCase()}-${r.endRoom.trim().toLowerCase()}` : '')
      .filter(r => r !== '');
    if (new Set(ranges).size !== ranges.length) {
      errors.push('Room ranges must be unique!');
    }
    // If there are row errors or general errors, display them
    if (Object.keys(this.roomRowErrors).length > 0 || errors.length > 0) {
      this.roomErrorMessage = errors;
      return;
    }
    // Newly added for room restiction
    const totalRoomsCreated = this.calculateTotalRooms();
    if (totalRoomsCreated > this.allowedRoomCount) {
      this.roomErrorMessage = [
        `You are allowed to create only ${this.allowedRoomCount} rooms.
     Currently you are trying to create ${totalRoomsCreated} rooms.`
      ];
      return;
    }
    // End of room restiction
    // Final validity check
    this.checkRoomFormValidity();
    if (!this.isRoomFormValid) {
      this.roomErrorMessage = ['Please fix errors before saving!'];
      return;
    }
    // All validations passed
    // console.log("Saved rooms: ", this.rooms);
    // remove is_existing before saving
    const cleanRooms = this.rooms.map(r => {
      const { is_existing, ...rest } = r;
      return rest;
    });
    // console.log("Cleared rooms: ", cleanRooms);
    this.saveRoomSettings(cleanRooms);
    this.closeRoomModal();
  } */
  // Allow only alphanumeric characters for IDs
  allowOnlyAlphanumeric(event) {
    const allowed = /^[a-zA-Z0-9]*$/;
    if (!allowed.test(event.key)) {
      event.preventDefault();
    }
  }
  // Restrict custom label typing to alphanumeric and -, _, /
  restrictCustomLabelInput(event) {
    const allowed = /^[a-zA-Z0-9\-\/_]*$/;
    if (!allowed.test(event.key)) {
      event.preventDefault();
    }
  }
  // Handle custom label pasting to allow only alphanumeric and -, _, /
  handleCustomLabelPaste(event) {
    const pasted = event.clipboardData?.getData("text") ?? "";
    const allowed = /^[a-zA-Z0-9\-\/_]*$/;
    if (!allowed.test(pasted)) {
      event.preventDefault();
    }
  }
  // Allow only numbers for room ranges, but do not allow a leading 0 (e.g., 0, 01, 000)
  allowOnlyNumbers(event) {
    const allowed = /^[0-9]*$/;
    if (!allowed.test(event.key)) {
      event.preventDefault();
      return;
    }
    const inputElement = event.target;
    const selectionStart = inputElement.selectionStart ?? 0;
    if (event.key === "0" && selectionStart === 0) {
      event.preventDefault();
    }
  }
  // Handle numeric-only paste and prevent leading 0
  handleNumericPaste(event) {
    const pasted = event.clipboardData?.getData("text") ?? "";
    if (!/^[0-9]*$/.test(pasted) || pasted.startsWith("0")) {
      event.preventDefault();
    }
  }
  // Newly added for matching new password and confirm password
  passwordMatchValidator(controlName, matchingControlName) {
    return (formGroup) => {
      const control = formGroup.controls[controlName];
      const matchingControl = formGroup.controls[matchingControlName];
      if (!control || !matchingControl) {
        return;
      }
      const errors = __spreadValues({}, matchingControl.errors);
      if (matchingControl.value && control.value !== matchingControl.value) {
        errors["matchError"] = true;
        matchingControl.setErrors(errors);
      } else {
        delete errors["matchError"];
        matchingControl.setErrors(Object.keys(errors).length ? errors : null);
      }
    };
  }
  // End of newly added for matching new password and confirm password
  // SOS Number functionality
  getSosNumberSettings() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        const existingData = resp.result.data[0];
        if (existingData.settings && existingData.settings.sos_number !== void 0) {
          const sosNum = existingData.settings.sos_number;
          if (this.sosForm) {
            this.sosForm.controls["sos_number"].setValue(sosNum);
          }
        }
      }
    }, (err) => {
      console.error("Error loading SOS number setting:", err);
    });
  }
  onSosPhoneInput(event) {
    let input = event.target;
    let value = input.value.toString();
    value = value.replace(/[^0-9]/g, "");
    input.value = value;
    if (this.sosForm && this.sosForm.controls["sos_number"]) {
      this.sosForm.controls["sos_number"].setValue(value);
    }
  }
  openSosModal() {
    this.isSosViewMode = false;
    this.validateSosForm = false;
    this.loadSosData();
  }
  viewSosNumber() {
    if (!this.canReadSystemSettings)
      return;
    this.isSosViewMode = true;
    this.validateSosForm = false;
    this.loadSosData();
  }
  loadSosData() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        const existingData = resp.result.data[0];
        const sosNum = existingData.settings?.sos_number || "";
        this.sosForm.controls["sos_number"].setValue(sosNum);
      } else {
        this.sosForm.controls["sos_number"].setValue("");
      }
      this.sosForm.controls["sos_number"].enable();
      this.isSosModalOpen = true;
      this.updateBodyScrollLock();
    }, (err) => {
      this.sosForm.controls["sos_number"].setValue("");
      this.sosForm.controls["sos_number"].enable();
      this.isSosModalOpen = true;
      this.updateBodyScrollLock();
    });
  }
  closeSosModal() {
    this.isSosModalOpen = false;
    this.isSosViewMode = false;
    this.validateSosForm = false;
    if (this.sosForm) {
      this.sosForm.controls["sos_number"].enable();
    }
    this.updateBodyScrollLock();
  }
  getDeskPhoneSettings() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        this.patchDeskPhoneForm(resp.result.data[0]?.settings);
      }
    }, (err) => {
      console.error("Error loading desk phone settings:", err);
    });
  }
  onDeskPhoneInput(event, controlName) {
    const input = event.target;
    const value = input.value.toString().replace(/[^0-9]/g, "").slice(0, 20);
    input.value = value;
    this.deskPhoneForm?.controls[controlName]?.setValue(value);
  }
  openDeskPhoneModal() {
    this.isDeskPhoneViewMode = false;
    this.validateDeskPhoneForm = false;
    this.loadDeskPhoneData();
  }
  viewDeskPhone() {
    if (!this.canReadSystemSettings)
      return;
    this.isDeskPhoneViewMode = true;
    this.validateDeskPhoneForm = false;
    this.loadDeskPhoneData();
  }
  patchDeskPhoneForm(settings) {
    this.deskPhoneForm.patchValue({
      kot_desk_ph_number: settings?.kot_desk_ph_number || "",
      hk_desk_ph_number: settings?.hk_desk_ph_number || "",
      fn_desk_ph_number: settings?.fn_desk_ph_number || ""
    });
  }
  setDeskPhoneEnabled(enabled) {
    const method = enabled ? "enable" : "disable";
    this.deskPhoneForm.controls["kot_desk_ph_number"][method]();
    this.deskPhoneForm.controls["hk_desk_ph_number"][method]();
    this.deskPhoneForm.controls["fn_desk_ph_number"][method]();
  }
  loadDeskPhoneData() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        this.patchDeskPhoneForm(resp.result.data[0]?.settings);
      } else {
        this.deskPhoneForm.reset();
      }
      this.setDeskPhoneEnabled(true);
      this.isDeskPhoneModalOpen = true;
      this.updateBodyScrollLock();
    }, () => {
      this.deskPhoneForm.reset();
      this.setDeskPhoneEnabled(true);
      this.isDeskPhoneModalOpen = true;
      this.updateBodyScrollLock();
    });
  }
  closeDeskPhoneModal() {
    this.isDeskPhoneModalOpen = false;
    this.isDeskPhoneViewMode = false;
    this.validateDeskPhoneForm = false;
    if (this.deskPhoneForm) {
      this.setDeskPhoneEnabled(true);
    }
    this.updateBodyScrollLock();
  }
  saveDeskPhone() {
    if (this.isDeskPhoneViewMode)
      return;
    this.validateDeskPhoneForm = true;
    if (this.deskPhoneForm.invalid) {
      this.deskPhoneForm.markAllAsTouched();
      return;
    }
    const deskPhoneValue = this.deskPhoneForm.getRawValue();
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        const existingData = resp.result.data[0];
        if (!existingData.settings) {
          existingData.settings = {};
        }
        const mergedSettings = __spreadProps(__spreadValues({}, existingData.settings), {
          kot_desk_ph_number: deskPhoneValue.kot_desk_ph_number,
          hk_desk_ph_number: deskPhoneValue.hk_desk_ph_number,
          fn_desk_ph_number: deskPhoneValue.fn_desk_ph_number
        });
        const updateRequestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            customer_update: {
              settings: mergedSettings
            }
          },
          extras: {
            find: {
              customer_member_id: this.memberId
            }
          }
        };
        this.hotelEnrollmentTabviewService.updateCustomer(updateRequestBody).subscribe((updateResp) => {
          if (updateResp.success === 1 && updateResp.status_code === 200) {
            this.alertService.success("Desk phone numbers saved successfully!", this.options);
            this.closeDeskPhoneModal();
          } else {
            const message = updateResp?.message || "Something went wrong while saving desk phone numbers.";
            this.alertService.error(message, this.options);
          }
        }, () => this.alertService.error("Error while saving desk phone numbers!", this.options));
      } else {
        this.alertService.error("No existing settings found!", this.options);
      }
    }, () => this.alertService.error("Something went wrong while fetching existing settings!", this.options));
  }
  getFoodTimingSettings() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        this.patchFoodTimingForm(resp.result.data[0]?.settings?.food_timing);
      }
    }, (err) => {
      console.error("Error loading food timing settings:", err);
    });
  }
  openFoodTimingModal() {
    this.validateFoodTimingForm = false;
    this.loadFoodTimingData();
  }
  patchFoodTimingForm(foodTiming) {
    this.foodTimingForm.patchValue({
      breakfast: foodTiming?.breakfast || "",
      lunch: foodTiming?.lunch || "",
      dinner: foodTiming?.dinner || ""
    });
  }
  loadFoodTimingData() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        this.patchFoodTimingForm(resp.result.data[0]?.settings?.food_timing);
      } else {
        this.foodTimingForm.reset();
      }
      this.isFoodTimingModalOpen = true;
      this.updateBodyScrollLock();
    }, () => {
      this.foodTimingForm.reset();
      this.isFoodTimingModalOpen = true;
      this.updateBodyScrollLock();
    });
  }
  closeFoodTimingModal() {
    this.isFoodTimingModalOpen = false;
    this.validateFoodTimingForm = false;
    this.updateBodyScrollLock();
  }
  saveFoodTiming() {
    this.validateFoodTimingForm = true;
    if (this.foodTimingForm.invalid) {
      this.foodTimingForm.markAllAsTouched();
      return;
    }
    const foodTimingValue = this.foodTimingForm.getRawValue();
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        const existingData = resp.result.data[0];
        if (!existingData.settings) {
          existingData.settings = {};
        }
        const mergedSettings = __spreadProps(__spreadValues({}, existingData.settings), {
          food_timing: {
            breakfast: foodTimingValue.breakfast,
            lunch: foodTimingValue.lunch,
            dinner: foodTimingValue.dinner
          }
        });
        const updateRequestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            customer_update: {
              settings: mergedSettings
            }
          },
          extras: {
            find: {
              customer_member_id: this.memberId
            }
          }
        };
        this.hotelEnrollmentTabviewService.updateCustomer(updateRequestBody).subscribe((updateResp) => {
          if (updateResp.success === 1 && updateResp.status_code === 200) {
            this.alertService.success("Food timing saved successfully!", this.options);
            this.closeFoodTimingModal();
          } else {
            const message = updateResp?.message || "Something went wrong while saving food timing.";
            this.alertService.error(message, this.options);
          }
        }, () => this.alertService.error("Error while saving food timing!", this.options));
      } else {
        this.alertService.error("No existing settings found!", this.options);
      }
    }, () => this.alertService.error("Something went wrong while fetching existing settings!", this.options));
  }
  saveSosNumber() {
    if (this.isSosViewMode)
      return;
    this.validateSosForm = true;
    if (this.sosForm.invalid) {
      this.sosForm.markAllAsTouched();
      return;
    }
    const sosNumberValue = this.sosForm.controls["sos_number"].value;
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelEnrollmentTabviewService.getCustomerById(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        const existingData = resp.result.data[0];
        if (!existingData.settings) {
          existingData.settings = {};
        }
        const mergedSettings = __spreadProps(__spreadValues({}, existingData.settings), {
          sos_number: sosNumberValue
        });
        const updateRequestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            customer_update: {
              settings: mergedSettings
            }
          },
          extras: {
            find: {
              customer_member_id: this.memberId
            }
          }
        };
        this.hotelEnrollmentTabviewService.updateCustomer(updateRequestBody).subscribe((updateResp) => {
          if (updateResp.success === 1 && updateResp.status_code === 200) {
            this.alertService.success("SOS number saved successfully!", this.options);
            this.closeSosModal();
          } else {
            const message = updateResp?.message || "Something went wrong while saving SOS number.";
            this.alertService.error(message, this.options);
          }
        }, () => this.alertService.error("Error while saving SOS number!", this.options));
      } else {
        this.alertService.error("No existing settings found!", this.options);
      }
    }, () => this.alertService.error("Something went wrong while fetching existing settings!", this.options));
  }
  static \u0275fac = function SettingsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SettingsComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(ElementRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SettingsComponent, selectors: [["app-settings"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 57, vars: 13, consts: [[1, "main"], [1, "centered-container"], [1, "container", "mt-2"], ["class", "card p-3 mb-1 settings-item", 4, "ngIf"], [1, "card", "p-3", "mb-1", "settings-item"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "d-flex", "align-items-center"], ["src", "assets/images/guestezee/password.png", "alt", "Change Password", 1, "me-3", "password"], [1, "mb-1", "fw-bold"], [1, "mb-0", "fw-medium", "small"], [1, "bi", "bi-chevron-right", "arrow-icon", 3, "click"], ["src", "assets/images/guestezee/policy.png", "alt", "Privacy", 1, "me-3"], ["src", "assets/images/guestezee/terms.png", "alt", "Terms", 1, "me-3"], [1, "fa-solid", "fa-circle-question", "me-3", 2, "font-size", "16px", "color", "#800020"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 1050;", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;\n            background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center;", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;\n            background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 1050;", 4, "ngIf"], [1, "fa-solid", "fa-door-open", "me-3", 2, "font-size", "16px", "color", "#800020"], [1, "d-flex", "align-items-center", "gap-2"], ["title", "View", 1, "fa", "fa-eye", "view-icon", 2, "font-size", "16px", "color", "#800020", "margin-right", "8px", 3, "click"], [1, "bi", "bi-chevron-right", 3, "click"], [1, "fa-solid", "fa-clock", "me-3", 2, "font-size", "16px", "color", "#800020"], [1, "fa-solid", "fa-calendar-check", "me-3", 2, "font-size", "16px", "color", "#800020"], [1, "form-check", "form-switch"], ["type", "checkbox", "role", "switch", "id", "lateCheckoutToggle", 1, "form-check-input", 3, "ngModelChange", "change", "ngModel", "disabled"], [1, "fa-solid", "fa-phone", "me-3", 2, "font-size", "16px", "color", "#800020"], ["title", "Edit", 1, "fa", "fa-eye", "view-icon", 2, "font-size", "16px", "color", "#800020", "margin-right", "8px", "cursor", "pointer", 3, "click"], [1, "bi", "bi-chevron-right", 2, "cursor", "pointer", 3, "click"], [1, "fa-solid", "fa-phone-volume", "me-3", 2, "font-size", "16px", "color", "#800020"], [1, "fa-solid", "fa-utensils", "me-3", 2, "font-size", "16px", "color", "#800020"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center", "z-index", "1050"], [2, "background", "white", "border-radius", "15px", "width", "35%", "min-width", "320px", "text-align", "left", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [1, "d-flex", "justify-content-between", "align-items-center", 2, "padding", "20px 24px", "background-color", "#FFF6F8", "border-radius", "15px 15px 0 0"], [2, "margin-bottom", "0", "font-size", "20px", "font-weight", "bold"], [1, "bi", "bi-x-lg", 2, "cursor", "pointer", 3, "click"], [2, "padding", "24px"], [1, "mb-2", "fw-medium"], [1, "mb-2"], [1, "fa-solid", "fa-phone", "me-2", 2, "color", "#800020"], ["href", "tel:8122693950", 2, "color", "#1A1A1A", "text-decoration", "none"], [1, "mb-0"], [1, "fa-solid", "fa-envelope", "me-2", 2, "color", "#800020"], ["href", "mailto:enquiry@guestezee.com", 2, "color", "#1A1A1A", "text-decoration", "none"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center"], [2, "background", "white", "border-radius", "15px", "width", "35%", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)", "margin-top", "2%"], [1, "d-flex", "justify-content-between", "align-items-center", 2, "padding", "30px", "padding-top", "3%", "padding-bottom", "3%", "background-color", "#FFF6F8 !important", "border-radius", "15px"], [2, "margin-bottom", "10px", "font-size", "20px", "font-weight", "bold"], ["src", "assets/images/guestezee/passwordSettings.png", "alt", "lock icon", 2, "width", "8% !important"], ["novalidate", "", 2, "padding-top", "0px !important", "padding", "30px", 3, "formGroup"], [1, "mt-3", 2, "position", "relative", "margin-bottom", "10px"], [2, "text-align", "start"], ["placeholder", "Current Password", "formControlName", "current_password", "autocomplete", "current-password", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", 3, "type"], [2, "position", "absolute", "right", "15px", "top", "70%", "transform", "translateY(-50%)", "cursor", "pointer", 3, "click", "ngClass"], ["style", "color: red;", 4, "ngIf"], [2, "position", "relative", "margin-bottom", "10px"], ["placeholder", "New Password", "formControlName", "new_password", "autocomplete", "new-password", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", 3, "type"], ["placeholder", "Confirm Password", "formControlName", "confirm_password", "autocomplete", "new-password", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", 3, "type"], [1, "d-flex", "justify-content-end"], ["type", "button", 1, "mr-3", 2, "padding", "12px", "background", "#959FA34D", "color", "#000000B2", "border", "none", "cursor", "pointer", "width", "25%", "margin-top", "10px", "font-size", "16px", "border-radius", "8px", 3, "click"], ["type", "button", 2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "25%", "margin-top", "10px", "font-size", "16px", "border-radius", "8px", 3, "click"], [2, "color", "red"], [4, "ngIf"], [2, "background", "white", "border-radius", "15px", "width", "45%", "max-height", "65vh", "box-shadow", "0 0 10px rgba(0,0,0,0.2)", "text-align", "center", "display", "flex", "flex-direction", "column"], [1, "d-flex", "justify-content-between", "align-items-center", 2, "padding", "10px 20px", "background-color", "#FFF6F8", "border-radius", "15px", "flex-shrink", "0"], [2, "font-size", "19px", "font-weight", "bold"], [1, "fa-solid", "fa-business-time", 2, "font-size", "16px"], [2, "padding", "15px 20px", "overflow-y", "auto", "flex", "1", "min-height", "0"], ["class", "d-flex align-items-center mb-2", "style", "font-weight: bold; font-size: 14px; color: #333;", 4, "ngIf"], ["style", "margin-bottom: 10px;", 4, "ngFor", "ngForOf"], ["class", "d-flex justify-content-start mb-2", 4, "ngIf"], [2, "padding", "15px 20px", "border-top", "1px solid #e0e0e0", "flex-shrink", "0"], ["style", "color: red; font-size: 14px; text-align: left; margin-bottom: 10px;", 4, "ngIf"], ["style", "color: #d32f2f; font-size: 13px; text-align: center; margin-bottom: 10px; font-style: italic;", 4, "ngIf"], ["type", "button", 2, "padding", "5px", "background", "#959FA34D", "color", "#000000B2", "border", "none", "cursor", "pointer", "width", "20%", "font-size", "16px", "border-radius", "8px", "margin-right", "5px", 3, "click"], ["type", "button", "style", "padding: 5px; color: white;\n                       border: none; width: 20%;\n                       font-size: 16px; border-radius: 8px;", 3, "disabled", "background", "cursor", "click", 4, "ngIf"], [1, "d-flex", "align-items-center", "mb-2", 2, "font-weight", "bold", "font-size", "14px", "color", "#333"], [1, "me-2", 2, "width", "60px", "text-align", "center"], [1, "me-1", 2, "width", "70px", "text-align", "center"], [1, "me-2", 2, "width", "70px", "text-align", "center"], [1, "me-2", 2, "width", "150px", "text-align", "center"], [2, "width", "50px", "text-align", "center"], [2, "margin-bottom", "10px"], [1, "d-flex", "align-items-center", "mb-1"], ["type", "text", "placeholder", "ID", 1, "form-control", "me-2", 2, "max-width", "60px", "font-size", "14px", "text-align", "center", 3, "ngModelChange", "input", "keypress", "ngModel", "disabled"], ["type", "text", "placeholder", "HH:MM", 1, "form-control", "me-1", 2, "max-width", "70px", "text-align", "center", "font-size", "14px", "padding", "5px 10px", 3, "ngModelChange", "input", "keypress", "ngModel", "disabled"], [1, "form-select", "me-2", 2, "max-width", "70px", "font-size", "14px", 3, "ngModelChange", "change", "ngModel", "disabled"], ["value", "AM"], ["value", "PM"], ["type", "text", "placeholder", "Label (e.g., Shift 1)", 1, "form-control", "me-2", 2, "max-width", "150px", "font-size", "14px", 3, "ngModelChange", "input", "ngModel", "disabled"], ["type", "button", 1, "btn", 2, "background-color", "#800020", "color", "white", "border", "none", "font-size", "14px", 3, "click", "disabled"], [1, "fa-solid", "fa-trash"], ["style", "color: red; font-size: 12px; text-align: left; margin-left: 0; margin-bottom: 5px;", 4, "ngIf"], [2, "color", "red", "font-size", "12px", "text-align", "left", "margin-left", "0", "margin-bottom", "5px"], [1, "d-flex", "justify-content-start", "mb-2"], ["type", "button", 1, "btn", 2, "background-color", "#800020", "color", "white", "border", "none", 3, "click", "disabled"], [1, "fa-solid", "fa-plus"], [2, "color", "red", "font-size", "14px", "text-align", "left", "margin-bottom", "10px"], ["style", "margin-bottom: 5px;", 4, "ngFor", "ngForOf"], [2, "margin-bottom", "5px"], [2, "color", "#d32f2f", "font-size", "13px", "text-align", "center", "margin-bottom", "10px", "font-style", "italic"], ["type", "button", 2, "padding", "5px", "color", "white", "border", "none", "width", "20%", "font-size", "16px", "border-radius", "8px", 3, "click", "disabled"], [2, "background", "white", "border-radius", "15px", "width", "60%", "max-height", "66vh", "box-shadow", "0 0 10px rgba(0,0,0,0.2)", "text-align", "center", "display", "flex", "flex-direction", "column"], [1, "fa-solid", "fa-door-open", 2, "font-size", "16px"], ["class", "d-flex justify-content-start mb-2 mt-2", 4, "ngIf"], ["style", "font-size: 13px; color: #555; text-align: left; margin-bottom: 5px;", 4, "ngIf"], ["class", "mt-4 text-start p-3", "style", "background-color: #ffffff; border-radius: 12px; border: 1px solid #e5e7eb; box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.05); margin-bottom: 15px;", 4, "ngIf"], ["class", "alert alert-danger d-flex align-items-start gap-2 py-2 px-3 border-0 mb-3", "style", "background-color: #fdf2f2; color: #9b1c1c; border-radius: 8px; font-size: 13px; text-align: left; box-shadow: 0 1px 2px rgba(0,0,0,0.05);", 4, "ngIf"], [1, "me-2", 2, "width", "100px", "text-align", "center"], [1, "me-2", 2, "width", "20px", "text-align", "center"], ["type", "text", "placeholder", "Start Room", "maxlength", "5", 1, "form-control", "me-2", 2, "max-width", "100px", "font-size", "14px", "text-align", "center", 3, "ngModelChange", "input", "keypress", "paste", "ngModel", "disabled"], [2, "margin", "0 5px", "font-weight", "bold"], ["type", "text", "placeholder", "End Room", "maxlength", "5", 1, "form-control", "me-2", 2, "max-width", "100px", "font-size", "14px", "text-align", "center", 3, "ngModelChange", "input", "keypress", "paste", "ngModel", "disabled"], ["type", "text", "placeholder", "Label (e.g., Floor 1)", 1, "form-control", "me-2", 2, "max-width", "150px", "font-size", "14px", 3, "ngModelChange", "input", "ngModel", "disabled"], ["style", "color: #c81e1e; font-size: 11px; font-weight: 500; text-align: left; margin-left: 0; margin-top: 3px; margin-bottom: 5px; display: flex; align-items: center; gap: 4px;", 4, "ngIf"], [2, "color", "#c81e1e", "font-size", "11px", "font-weight", "500", "text-align", "left", "margin-left", "0", "margin-top", "3px", "margin-bottom", "5px", "display", "flex", "align-items", "center", "gap", "4px"], [1, "fa-solid", "fa-triangle-exclamation"], [1, "d-flex", "justify-content-start", "mb-2", "mt-2"], [2, "font-size", "13px", "color", "#555", "text-align", "left", "margin-bottom", "5px"], [1, "mt-4", "text-start", "p-3", 2, "background-color", "#ffffff", "border-radius", "12px", "border", "1px solid #e5e7eb", "box-shadow", "0 1px 3px 0 rgba(0, 0, 0, 0.05)", "margin-bottom", "15px"], [1, "fw-bold", "mb-3", 2, "color", "#800020", "font-size", "14px", "letter-spacing", "0.3px"], [1, "form-check", "mb-2"], ["type", "radio", "name", "labelOption", "id", "optionSame", "value", "same", 1, "form-check-input", 2, "cursor", "pointer", "width", "1.1em", "height", "1.1em", "accent-color", "#800020", 3, "ngModelChange", "change", "ngModel", "disabled"], ["for", "optionSame", 1, "form-check-label", "fw-bold", 2, "cursor", "pointer", "font-size", "13.5px", "color", "#2c3e50 !important", "margin-left", "6px", "display", "inline-block", "vertical-align", "middle"], [2, "font-weight", "normal", "color", "#7f8c8d", "font-size", "12px"], [1, "form-check", "mb-3"], ["type", "radio", "name", "labelOption", "id", "optionDiff", "value", "different", 1, "form-check-input", 2, "cursor", "pointer", "width", "1.1em", "height", "1.1em", "accent-color", "#800020", 3, "ngModelChange", "change", "ngModel", "disabled"], ["for", "optionDiff", 1, "form-check-label", "fw-bold", 2, "cursor", "pointer", "font-size", "13.5px", "color", "#2c3e50 !important", "margin-left", "6px", "display", "inline-block", "vertical-align", "middle"], ["class", "mt-4 p-3 bg-light rounded-3 border", "style", "border-color: #e5e7eb !important;", 4, "ngIf"], [1, "mt-4", "p-3", "bg-light", "rounded-3", "border", 2, "border-color", "#e5e7eb !important"], [1, "fw-bold", "mb-1", "text-uppercase", "tracking-wider", "text-muted", 2, "font-size", "11px", "letter-spacing", "1px"], [2, "font-size", "11px", "color", "#555", "text-align", "left", "margin-bottom", "10px", "font-style", "italic"], [2, "max-height", "250px", "overflow-y", "auto", "padding-right", "8px"], [2, "display", "grid", "grid-template-columns", "repeat(auto-fill, minmax(130px, 1fr))", "gap", "10px 15px"], ["class", "d-flex flex-column align-items-stretch", 4, "ngFor", "ngForOf"], [1, "d-flex", "flex-column", "align-items-stretch"], [1, "fw-bold", "text-dark", "mb-1", 2, "font-size", "12px"], ["type", "text", "maxlength", "10", 1, "form-control", "form-control-sm", 2, "font-size", "12px", "padding", "4px 8px", "border-radius", "6px", 3, "ngModelChange", "input", "keypress", "paste", "placeholder", "ngModel", "disabled"], [1, "alert", "alert-danger", "d-flex", "align-items-start", "gap-2", "py-2", "px-3", "border-0", "mb-3", 2, "background-color", "#fdf2f2", "color", "#9b1c1c", "border-radius", "8px", "font-size", "13px", "text-align", "left", "box-shadow", "0 1px 2px rgba(0,0,0,0.05)"], [1, "fa-solid", "fa-circle-exclamation", "mt-1", 2, "flex-shrink", "0"], ["style", "margin-bottom: 2px; font-weight: 500;", 4, "ngFor", "ngForOf"], [2, "margin-bottom", "2px", "font-weight", "500"], [2, "background", "white", "border-radius", "15px", "width", "35%", "text-align", "center", "box-shadow", "0 0 10px rgba(0,0,0,0.2)", "display", "flex", "flex-direction", "column"], [1, "d-flex", "justify-content-between", "align-items-center", 2, "padding", "15px 20px", "background-color", "#FFF6F8", "border-radius", "15px 15px 0 0"], [2, "font-size", "19px", "font-weight", "bold", "margin-bottom", "0"], [1, "fa-solid", "fa-phone", 2, "font-size", "16px", "color", "#800020"], [2, "padding", "30px", "text-align", "start"], ["novalidate", "", 3, "formGroup"], ["for", "sos_number", 2, "font-weight", "600", "margin-bottom", "8px", "font-size", "14px"], ["type", "text", "id", "sos_number", "placeholder", "Enter SOS Number", "formControlName", "sos_number", "maxlength", "10", 1, "form-control", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", "box-shadow", "none", 3, "input"], ["style", "color: red; font-size: 13px; margin-top: 5px;", 4, "ngIf"], [2, "padding", "15px 20px", "border-top", "1px solid #e0e0e0", "border-radius", "0 0 15px 15px"], ["type", "button", 2, "padding", "8px 16px", "background", "#959FA34D", "color", "#000000B2", "border", "none", "cursor", "pointer", "width", "25%", "font-size", "16px", "border-radius", "8px", "margin-right", "10px", 3, "click"], ["type", "button", 2, "padding", "8px 16px", "color", "white", "background", "#800020", "border", "none", "width", "25%", "font-size", "16px", "border-radius", "8px", "cursor", "pointer", 3, "click"], [2, "color", "red", "font-size", "13px", "margin-top", "5px"], [2, "background", "white", "border-radius", "15px", "width", "40%", "text-align", "center", "box-shadow", "0 0 10px rgba(0,0,0,0.2)", "display", "flex", "flex-direction", "column"], [1, "fa-solid", "fa-phone-volume", 2, "font-size", "16px", "color", "#800020"], [2, "position", "relative", "margin-bottom", "16px"], ["for", "kot_desk_ph_number", 2, "font-weight", "600", "margin-bottom", "8px", "font-size", "14px"], ["type", "text", "id", "kot_desk_ph_number", "placeholder", "Enter KOT desk number", "formControlName", "kot_desk_ph_number", "maxlength", "20", 1, "form-control", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", "box-shadow", "none", 3, "input"], ["for", "hk_desk_ph_number", 2, "font-weight", "600", "margin-bottom", "8px", "font-size", "14px"], ["type", "text", "id", "hk_desk_ph_number", "placeholder", "Enter house keeping desk number", "formControlName", "hk_desk_ph_number", "maxlength", "20", 1, "form-control", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", "box-shadow", "none", 3, "input"], ["for", "fn_desk_ph_number", 2, "font-weight", "600", "margin-bottom", "8px", "font-size", "14px"], ["type", "text", "id", "fn_desk_ph_number", "placeholder", "Enter front office desk number", "formControlName", "fn_desk_ph_number", "maxlength", "20", 1, "form-control", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", "box-shadow", "none", 3, "input"], [1, "fa-solid", "fa-utensils", 2, "font-size", "16px", "color", "#800020"], ["for", "breakfast", 2, "font-weight", "600", "margin-bottom", "8px", "font-size", "14px"], ["type", "time", "id", "breakfast", "formControlName", "breakfast", 1, "form-control", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", "box-shadow", "none"], ["for", "lunch", 2, "font-weight", "600", "margin-bottom", "8px", "font-size", "14px"], ["type", "time", "id", "lunch", "formControlName", "lunch", 1, "form-control", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", "box-shadow", "none"], ["for", "dinner", 2, "font-weight", "600", "margin-bottom", "8px", "font-size", "14px"], ["type", "time", "id", "dinner", "formControlName", "dinner", 1, "form-control", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", "box-shadow", "none"]], template: function SettingsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 1)(3, "div", 2);
      \u0275\u0275template(4, SettingsComponent_div_4_Template, 12, 12, "div", 3)(5, SettingsComponent_div_5_Template, 12, 12, "div", 3)(6, SettingsComponent_div_6_Template, 11, 8, "div", 3)(7, SettingsComponent_div_7_Template, 12, 0, "div", 3)(8, SettingsComponent_div_8_Template, 12, 0, "div", 3)(9, SettingsComponent_div_9_Template, 12, 0, "div", 3);
      \u0275\u0275elementStart(10, "div", 4)(11, "div", 5)(12, "div", 6);
      \u0275\u0275element(13, "img", 7);
      \u0275\u0275elementStart(14, "div")(15, "h6", 8);
      \u0275\u0275text(16, "Change Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "p", 9);
      \u0275\u0275text(18, "Reset your account password");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(19, "i", 10);
      \u0275\u0275listener("click", function SettingsComponent_Template_i_click_19_listener() {
        return ctx.openPasswordModal();
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(20, "div", 4)(21, "div", 5)(22, "div", 6);
      \u0275\u0275element(23, "img", 11);
      \u0275\u0275elementStart(24, "div")(25, "h6", 8);
      \u0275\u0275text(26, "Privacy Policy");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "p", 9);
      \u0275\u0275text(28, "Read Company policy");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(29, "i", 10);
      \u0275\u0275listener("click", function SettingsComponent_Template_i_click_29_listener() {
        return ctx.navigateToPrivacy();
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(30, "div", 4)(31, "div", 5)(32, "div", 6);
      \u0275\u0275element(33, "img", 12);
      \u0275\u0275elementStart(34, "div")(35, "h6", 8);
      \u0275\u0275text(36, "Terms and Conditions");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "p", 9);
      \u0275\u0275text(38, "Read User Terms");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(39, "i", 10);
      \u0275\u0275listener("click", function SettingsComponent_Template_i_click_39_listener() {
        return ctx.navigateToTerms();
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(40, "div", 4)(41, "div", 5)(42, "div", 6);
      \u0275\u0275element(43, "i", 13);
      \u0275\u0275elementStart(44, "div")(45, "h6", 8);
      \u0275\u0275text(46, "Help");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "p", 9);
      \u0275\u0275text(48, "Contact support");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(49, "i", 10);
      \u0275\u0275listener("click", function SettingsComponent_Template_i_click_49_listener() {
        return ctx.openHelpModal();
      });
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275template(50, SettingsComponent_div_50_Template, 17, 0, "div", 14)(51, SettingsComponent_div_51_Template, 30, 10, "div", 15)(52, SettingsComponent_div_52_Template, 17, 8, "div", 16)(53, SettingsComponent_div_53_Template, 19, 10, "div", 16)(54, SettingsComponent_div_54_Template, 19, 4, "div", 17)(55, SettingsComponent_div_55_Template, 29, 6, "div", 17)(56, SettingsComponent_div_56_Template, 29, 4, "div", 17);
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.customerType == "Customer" && (ctx.customerStatus == "approved" || ctx.customerStatus == "Approved"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerType == "Customer" && (ctx.customerStatus == "approved" || ctx.customerStatus == "Approved"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerType == "Customer" && (ctx.customerStatus == "approved" || ctx.customerStatus == "Approved"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerType == "Customer" && (ctx.customerStatus == "approved" || ctx.customerStatus == "Approved"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerType == "Customer" && (ctx.customerStatus == "approved" || ctx.customerStatus == "Approved"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerType == "Customer" && (ctx.customerStatus == "approved" || ctx.customerStatus == "Approved"));
      \u0275\u0275advance(41);
      \u0275\u0275property("ngIf", ctx.isHelpModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isPasswordModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isDurationModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isRoomModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isSosModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isDeskPhoneModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isFoodTimingModalOpen);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, NgModel, ReactiveFormsModule, FormGroupDirective, FormControlName, AlertsComponent], styles: [`

body[_ngcontent-%COMP%] {
  font-family: urbanist;
}
.centered-container[_ngcontent-%COMP%] {
  min-height: 100vh;
  width: 98%;
  margin: 0 auto;
  border-radius: 10px;
  margin-top: 1%;
}
.settings-item[_ngcontent-%COMP%] {
  background-color: white;
}
.arrow-icon[_ngcontent-%COMP%] {
  cursor: pointer;
}
.bi-chevron-right[_ngcontent-%COMP%] {
  font-size: 18px !important;
}
h6[_ngcontent-%COMP%], 
.bi-chevron-right[_ngcontent-%COMP%] {
  color: #1A1A1A !important;
}
p[_ngcontent-%COMP%] {
  color: rgba(70, 70, 70, 0.7490196078);
}
img[_ngcontent-%COMP%] {
  width: 9%;
  height: 9%;
}
.password[_ngcontent-%COMP%] {
  width: 7% !important;
}
.payment[_ngcontent-%COMP%], 
.authentication[_ngcontent-%COMP%] {
  width: 4% !important;
}
app-alerts[_ngcontent-%COMP%] {
  z-index: 1100 !important;
}
h6[_ngcontent-%COMP%] {
  font-size: 16px !important;
}
p[_ngcontent-%COMP%] {
  font-size: 12px !important;
}
input[type=checkbox][_ngcontent-%COMP%] {
  accent-color: #800020;
}
.form-switch[_ngcontent-%COMP%]   #lateCheckoutToggle[_ngcontent-%COMP%], 
#lateCheckoutToggle.form-check-input[_ngcontent-%COMP%] {
  background-color: #8d9296 !important;
  border-color: #8d9296 !important;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='-4 -4 8 8'%3e%3ccircle r='3' fill='%23fff'/%3e%3c/svg%3e") !important;
}
.form-switch[_ngcontent-%COMP%]   #lateCheckoutToggle[_ngcontent-%COMP%]:checked, 
#lateCheckoutToggle.form-check-input[_ngcontent-%COMP%]:checked {
  background-color: #28a745 !important;
  border-color: #28a745 !important;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='-4 -4 8 8'%3e%3ccircle r='3' fill='%23fff'/%3e%3c/svg%3e") !important;
  background-position: right center !important;
}
.form-switch[_ngcontent-%COMP%]   #lateCheckoutToggle[_ngcontent-%COMP%]:focus, 
.form-switch[_ngcontent-%COMP%]   #lateCheckoutToggle[_ngcontent-%COMP%]:focus-visible, 
#lateCheckoutToggle.form-check-input[_ngcontent-%COMP%]:focus, 
#lateCheckoutToggle.form-check-input[_ngcontent-%COMP%]:focus-visible {
  box-shadow: none !important;
  outline: none !important;
}
.form-switch[_ngcontent-%COMP%]   #lateCheckoutToggle[_ngcontent-%COMP%]:disabled, 
#lateCheckoutToggle.form-check-input[_ngcontent-%COMP%]:disabled {
  opacity: 0.6;
  cursor: not-allowed !important;
  pointer-events: auto !important;
}
.view-icon[style*="cursor: not-allowed"][_ngcontent-%COMP%], 
.bi-chevron-right[style*="cursor: not-allowed"][_ngcontent-%COMP%] {
  cursor: not-allowed !important;
  pointer-events: auto !important;
}
.form-control[_ngcontent-%COMP%]:disabled, 
input[disabled][_ngcontent-%COMP%], 
select[disabled][_ngcontent-%COMP%], 
.form-select[_ngcontent-%COMP%]:disabled {
  background-color: #f5f5f5 !important;
  cursor: not-allowed !important;
  opacity: 0.8;
  pointer-events: auto !important;
}
.btn[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed !important;
  pointer-events: auto !important;
}
[disabled][_ngcontent-%COMP%], 
[_ngcontent-%COMP%]:disabled {
  pointer-events: auto !important;
  cursor: not-allowed !important;
}
[style*="cursor: not-allowed"][_ngcontent-%COMP%] {
  pointer-events: auto !important;
  cursor: not-allowed !important;
}
[_ngcontent-%COMP%]::placeholder {
  color: #b0b5b9 !important;
  opacity: 0.85 !important;
}
[_ngcontent-%COMP%]:-ms-input-placeholder {
  color: #b0b5b9 !important;
}
[_ngcontent-%COMP%]::-ms-input-placeholder {
  color: #b0b5b9 !important;
}
.input-invalid[_ngcontent-%COMP%] {
  border-color: #dc3545 !important;
  outline: none !important;
  box-shadow: none !important;
}
.input-invalid[_ngcontent-%COMP%]:focus {
  border-color: #dc3545 !important;
  outline: none !important;
  box-shadow: none !important;
}
/*# sourceMappingURL=settings.component.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SettingsComponent, { className: "SettingsComponent", filePath: "src\\app\\settings\\settings.component.ts", lineNumber: 24 });
})();

// src/app/settings/settings-routing.module.ts
var routes = [
  { path: "settings", component: SettingsComponent },
  { path: "department-list", component: DepartmentListComponent },
  { path: "service-list", component: ServiceSettingsComponent }
  // { path: 'hierarchy-list', component: ServiceSettingsComponent }, 
];
var SettingsRoutingModule = class _SettingsRoutingModule {
  static \u0275fac = function SettingsRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SettingsRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _SettingsRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/settings/settings.module.ts
var SettingsModule = class _SettingsModule {
  static \u0275fac = function SettingsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SettingsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _SettingsModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    SettingsRoutingModule,
    RouterModule
  ] });
};
export {
  SettingsModule
};
//# sourceMappingURL=chunk-PXUNZGEL.js.map
