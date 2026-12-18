import {
  LogoutService
} from "./chunk-47NQA2XZ.js";
import {
  PushService
} from "./chunk-IFAU6ZM2.js";
import {
  StaffService
} from "./chunk-EHD75IIW.js";
import {
  UserAccessService
} from "./chunk-HHE75IAW.js";
import "./chunk-FHYLZMO2.js";
import "./chunk-ZSFAFRC2.js";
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
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  ReactiveFormsModule,
  RequiredValidator,
  UntypedFormBuilder,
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
  TaskManagementService
} from "./chunk-FHF2VVDQ.js";
import {
  HotelListService
} from "./chunk-UOBIZS2T.js";
import {
  AuthTokenService,
  DOMAIN_NAME,
  ENDPOINTS,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  CommonModule,
  HttpClient,
  HttpHeaders,
  NgIf,
  Router,
  RouterModule,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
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
  ɵɵsanitizeUrl,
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
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/profile/profile.component.ts
function ProfileComponent_button_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function ProfileComponent_button_21_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.openExitModal());
    });
    \u0275\u0275text(1, "Remove");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", !ctx_r3.enableEdit);
  }
}
function ProfileComponent_div_22_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Invalid file type. Only JPG, JPEG, and PNG are allowed.");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_22_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "File size should be less than 2MB.");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275template(1, ProfileComponent_div_22_div_1_Template, 2, 0, "div", 30)(2, ProfileComponent_div_22_div_2_Template, 2, 0, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.f["imageFile"].errors["type"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.f["imageFile"].errors["sizehigh"]);
  }
}
function ProfileComponent_div_25_div_5_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Maximum length exceeded.");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_25_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275template(1, ProfileComponent_div_25_div_5_div_1_Template, 2, 0, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.f["first_name"].errors["maxlength"]);
  }
}
function ProfileComponent_div_25_div_10_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Maximum length exceeded.");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_25_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275template(1, ProfileComponent_div_25_div_10_div_1_Template, 2, 0, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.f["last_name"].errors["maxlength"]);
  }
}
function ProfileComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 20)(2, "label", 32);
    \u0275\u0275text(3, "First Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "input", 33);
    \u0275\u0275template(5, ProfileComponent_div_25_div_5_Template, 2, 1, "div", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 20)(7, "label", 32);
    \u0275\u0275text(8, "Last Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 34);
    \u0275\u0275template(10, ProfileComponent_div_25_div_10_Template, 2, 1, "div", 15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx_r3.f["first_name"].invalid);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.f["first_name"].errors);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx_r3.f["last_name"].invalid);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.f["last_name"].errors);
  }
}
function ProfileComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 36)(2, "p", 37);
    \u0275\u0275text(3, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 38);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 39);
    \u0275\u0275listener("click", function ProfileComponent_div_26_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.formCheck());
    });
    \u0275\u0275text(7, "Save Changes");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 36)(9, "p", 37);
    \u0275\u0275text(10, "Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 38);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 40);
    \u0275\u0275listener("click", function ProfileComponent_div_26_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.openPasswordModal());
    });
    \u0275\u0275text(14, "Change Password");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r3.mail);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r3.maskedPassword);
  }
}
function ProfileComponent_div_27_div_5_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Maximum length exceeded.");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_27_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275template(1, ProfileComponent_div_27_div_5_div_1_Template, 2, 0, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.f["full_name"].errors["maxlength"]);
  }
}
function ProfileComponent_div_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 20)(2, "label", 32);
    \u0275\u0275text(3, "Full Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "input", 41);
    \u0275\u0275template(5, ProfileComponent_div_27_div_5_Template, 2, 1, "div", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 20)(7, "div", 36)(8, "p", 37);
    \u0275\u0275text(9, "Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 38);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 40);
    \u0275\u0275listener("click", function ProfileComponent_div_27_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.openPasswordModal());
    });
    \u0275\u0275text(13, "Change Password");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx_r3.f["full_name"].invalid);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.f["full_name"].errors);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r3.maskedPassword);
  }
}
function ProfileComponent_div_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 36)(2, "p", 37);
    \u0275\u0275text(3, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 38);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 39);
    \u0275\u0275listener("click", function ProfileComponent_div_28_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.formCheck());
    });
    \u0275\u0275text(7, "Save Changes");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r3.mail);
  }
}
function ProfileComponent_div_38_div_11_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password is required. ");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_38_div_11_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password can't be less than 6 characters long. ");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_38_div_11_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Current Password is incorrect. ");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_38_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57);
    \u0275\u0275template(1, ProfileComponent_div_38_div_11_div_1_Template, 2, 0, "div", 30)(2, ProfileComponent_div_38_div_11_div_2_Template, 2, 0, "div", 30)(3, ProfileComponent_div_38_div_11_div_3_Template, 2, 0, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.passwordUpdateForm.controls["current_password"].errors == null ? null : ctx_r3.passwordUpdateForm.controls["current_password"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.passwordUpdateForm.controls["current_password"].errors == null ? null : ctx_r3.passwordUpdateForm.controls["current_password"].errors["minlength"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.passwordUpdateForm.controls["current_password"].errors == null ? null : ctx_r3.passwordUpdateForm.controls["current_password"].errors["incorrect"]);
  }
}
function ProfileComponent_div_38_div_17_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password is required. ");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_38_div_17_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password can't be less than 6 characters long. ");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_38_div_17_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " New Password cannot be same as old Password. ");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_38_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57);
    \u0275\u0275template(1, ProfileComponent_div_38_div_17_div_1_Template, 2, 0, "div", 30)(2, ProfileComponent_div_38_div_17_div_2_Template, 2, 0, "div", 30)(3, ProfileComponent_div_38_div_17_div_3_Template, 2, 0, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.passwordUpdateForm.controls["new_password"].errors == null ? null : ctx_r3.passwordUpdateForm.controls["new_password"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.passwordUpdateForm.controls["new_password"].errors == null ? null : ctx_r3.passwordUpdateForm.controls["new_password"].errors["minlength"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.passwordUpdateForm.controls["new_password"].errors == null ? null : ctx_r3.passwordUpdateForm.controls["new_password"].errors["sameAsOld"]);
  }
}
function ProfileComponent_div_38_div_21_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password is required. ");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_38_div_21_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password can't be less than 6 characters long. ");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_38_div_21_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " New Password and Confirm Password do not match. ");
    \u0275\u0275elementEnd();
  }
}
function ProfileComponent_div_38_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 57);
    \u0275\u0275template(1, ProfileComponent_div_38_div_21_div_1_Template, 2, 0, "div", 30)(2, ProfileComponent_div_38_div_21_div_2_Template, 2, 0, "div", 30)(3, ProfileComponent_div_38_div_21_div_3_Template, 2, 0, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.passwordUpdateForm.controls["confirm_password"].errors == null ? null : ctx_r3.passwordUpdateForm.controls["confirm_password"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.passwordUpdateForm.controls["confirm_password"].errors == null ? null : ctx_r3.passwordUpdateForm.controls["confirm_password"].errors["minlength"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.passwordUpdateForm.controls["confirm_password"].errors == null ? null : ctx_r3.passwordUpdateForm.controls["confirm_password"].errors["matchError"]);
  }
}
function ProfileComponent_div_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 43)(2, "div", 44);
    \u0275\u0275element(3, "img", 45);
    \u0275\u0275elementStart(4, "i", 46);
    \u0275\u0275listener("click", function ProfileComponent_div_38_Template_i_click_4_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closePasswordModal());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "form", 47)(6, "h4", 48);
    \u0275\u0275text(7, "Change Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 49);
    \u0275\u0275element(9, "input", 50);
    \u0275\u0275elementStart(10, "i", 51);
    \u0275\u0275listener("click", function ProfileComponent_div_38_Template_i_click_10_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.togglePasswordVisibility("current"));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, ProfileComponent_div_38_div_11_Template, 4, 3, "div", 52);
    \u0275\u0275elementStart(12, "h3", 53);
    \u0275\u0275text(13, "Enter New Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 49);
    \u0275\u0275element(15, "input", 54);
    \u0275\u0275elementStart(16, "i", 51);
    \u0275\u0275listener("click", function ProfileComponent_div_38_Template_i_click_16_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.togglePasswordVisibility("new"));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(17, ProfileComponent_div_38_div_17_Template, 4, 3, "div", 52);
    \u0275\u0275elementStart(18, "div", 49);
    \u0275\u0275element(19, "input", 55);
    \u0275\u0275elementStart(20, "i", 51);
    \u0275\u0275listener("click", function ProfileComponent_div_38_Template_i_click_20_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.togglePasswordVisibility("confirm"));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(21, ProfileComponent_div_38_div_21_Template, 4, 3, "div", 52);
    \u0275\u0275elementStart(22, "button", 56);
    \u0275\u0275listener("click", function ProfileComponent_div_38_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.savePasswordChanges());
    });
    \u0275\u0275text(23, " Save ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("formGroup", ctx_r3.passwordUpdateForm);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx_r3.validateForm2 && ctx_r3.p["current_password"].errors);
    \u0275\u0275property("type", ctx_r3.showCurrentPassword ? "text" : "password");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r3.showCurrentPassword ? "fa fa-eye eye-icon" : "fa fa-eye-slash eye-icon");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.passwordUpdateForm.controls["current_password"].invalid && (ctx_r3.passwordUpdateForm.controls["current_password"].touched || ctx_r3.validateForm2));
    \u0275\u0275advance(4);
    \u0275\u0275classProp("is-invalid", ctx_r3.validateForm2 && ctx_r3.p["new_password"].errors);
    \u0275\u0275property("type", ctx_r3.showNewPassword ? "text" : "password");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r3.showNewPassword ? "fa fa-eye eye-icon" : "fa fa-eye-slash eye-icon");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.passwordUpdateForm.controls["new_password"].invalid && (ctx_r3.passwordUpdateForm.controls["new_password"].touched || ctx_r3.validateForm2));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("is-invalid", ctx_r3.validateForm2 && ctx_r3.p["confirm_password"].errors);
    \u0275\u0275property("type", ctx_r3.showConfirmPassword ? "text" : "password");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r3.showConfirmPassword ? "fa fa-eye eye-icon" : "fa fa-eye-slash eye-icon");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.passwordUpdateForm.controls["confirm_password"].invalid && (ctx_r3.passwordUpdateForm.controls["confirm_password"].touched || ctx_r3.validateForm2));
  }
}
function ProfileComponent_div_39_small_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 68);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.currentEmailError, "");
  }
}
function ProfileComponent_div_39_small_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 68);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.newEmailError, " ");
  }
}
function ProfileComponent_div_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 58);
    \u0275\u0275listener("click", function ProfileComponent_div_39_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeEmailModal($event));
    });
    \u0275\u0275elementStart(1, "div", 59)(2, "div", 44);
    \u0275\u0275element(3, "img", 60);
    \u0275\u0275elementStart(4, "i", 61);
    \u0275\u0275listener("click", function ProfileComponent_div_39_Template_i_click_4_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeEmailModal($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "h2", 48);
    \u0275\u0275text(6, "Change Email Id");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 62)(8, "input", 63);
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_div_39_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.currentEmail, $event) || (ctx_r3.currentEmail = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function ProfileComponent_div_39_Template_input_ngModelChange_8_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.validateEmails());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, ProfileComponent_div_39_small_9_Template, 2, 1, "small", 64);
    \u0275\u0275elementStart(10, "h3", 53);
    \u0275\u0275text(11, "Enter New Email Id");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 65)(13, "input", 66);
    \u0275\u0275twoWayListener("ngModelChange", function ProfileComponent_div_39_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.newEmail, $event) || (ctx_r3.newEmail = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function ProfileComponent_div_39_Template_input_ngModelChange_13_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.validateEmails());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, ProfileComponent_div_39_small_14_Template, 2, 1, "small", 64);
    \u0275\u0275elementStart(15, "button", 67);
    \u0275\u0275text(16, " Save ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.currentEmail);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.currentEmailError);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.newEmail);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.newEmailError);
  }
}
function ProfileComponent_div_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 69)(1, "div", 59)(2, "h2", 48);
    \u0275\u0275text(3, "Are you sure you want to delete this image? ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 70)(5, "button", 71);
    \u0275\u0275listener("click", function ProfileComponent_div_40_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeExitModal());
    });
    \u0275\u0275text(6, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 72);
    \u0275\u0275listener("click", function ProfileComponent_div_40_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.deleteImage());
    });
    \u0275\u0275text(8, " Delete ");
    \u0275\u0275elementEnd()()()();
  }
}
var ProfileComponent = class _ProfileComponent {
  localService;
  authService;
  loaderService;
  formBuilder;
  fb;
  router;
  alertService;
  http;
  authTokenService;
  profileService;
  hotellistService;
  taskManagementService;
  pushService;
  staffService;
  userAccessService;
  hotelenrollmenttabviewService;
  logoutService;
  // For online/offline
  isOnline = true;
  // Modal
  isPasswordModalOpen = false;
  isEmailModalOpen = false;
  // For eye visibility
  showCurrentPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;
  mail;
  currentEmail = "";
  newEmail = "";
  currentEmailError = "";
  newEmailError = "";
  adminUserData = {};
  maskedPassword = "********";
  userRegistartionForm;
  passwordUpdateForm;
  validFirstName = false;
  validLastName = false;
  isExitModalOpen = false;
  validateForm2 = false;
  validateImage = false;
  hotelId = null;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  customerType;
  addBrandForm;
  previewImgUrl = null;
  imageName = "";
  enableEdit = true;
  imgFile = null;
  // profile_image: string | null = 'assets/images/guestezee/profile.png';
  profile_image = "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/ChatGPT_Image_Jun_19__2026__01_25_37_PM.webp";
  constructor(localService, authService, loaderService, formBuilder, fb, router, alertService, http, authTokenService, profileService, hotellistService, taskManagementService, pushService, staffService, userAccessService, hotelenrollmenttabviewService, logoutService) {
    this.localService = localService;
    this.authService = authService;
    this.loaderService = loaderService;
    this.formBuilder = formBuilder;
    this.fb = fb;
    this.router = router;
    this.alertService = alertService;
    this.http = http;
    this.authTokenService = authTokenService;
    this.profileService = profileService;
    this.hotellistService = hotellistService;
    this.taskManagementService = taskManagementService;
    this.pushService = pushService;
    this.staffService = staffService;
    this.userAccessService = userAccessService;
    this.hotelenrollmenttabviewService = hotelenrollmenttabviewService;
    this.logoutService = logoutService;
  }
  ngOnInit() {
    this.hotelId = Number(this.localService.get("UserId"));
    this.customerType = this.localService.get("CustomerType");
    this.profileService.getAdminProfileDetails(this.hotelId, this.customerType).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        const data = resp.result.data[0];
        this.mail = this.localService.get("UserEmail");
        const profileImage = data?.profile_image?.trim() || null;
        this.profile_image = profileImage || "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/ChatGPT_Image_Jun_19__2026__01_25_37_PM.webp";
        let profileName;
        if (this.customerType === "Staff") {
          profileName = data?.full_name ? data?.full_name.trim() : data?.phone_number;
        } else {
          profileName = data?.first_name || data?.last_name ? `${data.first_name || ""} ${data.last_name || ""}`.trim() : data?.phone_number;
        }
        this.profileService.updateProfileImage(profileImage);
        this.profileService.updateProfileName(profileName);
        if (this.customerType === "Staff") {
          this.userRegistartionForm.patchValue({
            full_name: data?.full_name || "",
            profile_image: profileImage
          });
        } else {
          this.userRegistartionForm.patchValue({
            first_name: data?.first_name || "",
            last_name: data?.last_name || "",
            profile_image: profileImage
          });
        }
      }
    });
    this.initializeForms();
  }
  // Initialize both profile and password update forms
  initializeForms() {
    if (this.customerType === "Staff") {
      this.userRegistartionForm = this.formBuilder.group({
        full_name: ["", [Validators.maxLength(40), Validators.pattern("^[a-zA-Z][a-z A-Z]*$")]],
        // profile_image: 'assets/images/guestezee/profile.png',
        profile_image: "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/ChatGPT_Image_Jun_19__2026__01_25_37_PM.webp",
        imageFile: [""]
      });
    } else {
      this.userRegistartionForm = this.formBuilder.group({
        first_name: ["", [Validators.maxLength(40), Validators.pattern("^[a-zA-Z][a-z A-Z]*$")]],
        last_name: ["", [Validators.maxLength(40), Validators.pattern("^[a-zA-Z][a-z A-Z]*$")]],
        // profile_image: 'assets/images/guestezee/profile.png',
        profile_image: "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/ChatGPT_Image_Jun_19__2026__01_25_37_PM.webp",
        imageFile: [""]
      });
    }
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
    );
  }
  get f() {
    return this.userRegistartionForm.controls;
  }
  get p() {
    return this.passwordUpdateForm.controls;
  }
  formCheck() {
    if (this.customerType === "Staff") {
      this.validFirstName = this.f["full_name"].invalid;
    } else {
      this.validFirstName = this.f["first_name"].invalid;
      this.validLastName = this.f["last_name"].invalid;
    }
    if (this.userRegistartionForm.valid) {
      this.profileUpdate(this.profile_image);
    }
  }
  imageupload(event) {
    let dragEvent = false;
    let file_data = { name: "", size: 0 };
    let originalFile = null;
    if (event.target && event.target.files && event.target.files[0]) {
      originalFile = event.target.files[0];
      file_data = event.target.files[0];
    } else if (event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]) {
      originalFile = event.dataTransfer.files[0];
      file_data = event.dataTransfer.files[0];
      dragEvent = true;
    }
    if (!originalFile) {
      return;
    }
    this.validateImage = true;
    this.imageName = file_data.name;
    let splitFileName = this.imageName.split(".");
    if (Math.round(file_data.size / 1e3) > 2e3) {
      this.userRegistartionForm.controls["imageFile"].setErrors({ "sizehigh": true });
      this.alertService.error("File size must be less than 2MB.", this.options);
      if (event.target) {
        event.target.value = "";
      }
      return;
    }
    if (!["jpg", "jpeg", "png", "gif", "JPG", "JPEG", "PNG", "GIF"].includes(splitFileName[splitFileName.length - 1])) {
      this.userRegistartionForm.controls["imageFile"].setErrors({ "type": true });
      this.alertService.error("Invalid image format. Allowed types: JPG, JPEG, PNG, GIF.", this.options);
      if (event.target) {
        event.target.value = "";
      }
      return;
    }
    this.userRegistartionForm.controls["imageFile"].setErrors({ "type": false });
    this.userRegistartionForm.controls["imageFile"].setErrors({ "sizehigh": false });
    const img = new Image();
    img.src = window.URL.createObjectURL(originalFile);
    img.onload = () => {
      const width = img.naturalWidth;
      const height = img.naturalHeight;
      window.URL.revokeObjectURL(img.src);
      if (width !== 200 || height !== 200) {
        this.userRegistartionForm.controls["imageFile"].setErrors({ "dimensions": true });
        this.alertService.error(`Image dimensions must be exactly 200 \xD7 200 pixels. (Uploaded image: ${width} \xD7 ${height} pixels)`, this.options);
        if (event.target) {
          event.target.value = "";
        }
        return;
      }
      this.imgFile = originalFile;
      const reader = new FileReader();
      reader.onload = (evt) => {
        this.previewImgUrl = evt.target.result;
        this.userRegistartionForm.controls["imageFile"].setValue(evt.target.result);
      };
      reader.readAsDataURL(originalFile);
      let headers = new HttpHeaders().set("source", "Brand").set("domain_name", DOMAIN_NAME);
      let formData_imageCate = new FormData();
      formData_imageCate.append("upload", originalFile);
      this.profileService.sendImage(formData_imageCate, headers).subscribe((resp) => {
        if (resp && resp.success === 1 && resp.status_code === 200) {
          let imgVariable = resp.result.data[0];
          this.profile_image = imgVariable.location;
          this.profileUpdate(this.profile_image, "Profile image uploaded successfully!");
        }
        if (event.target) {
          event.target.value = "";
        }
      }, (error) => {
        this.alertService.error("Error uploading profile image.", this.options);
        if (event.target) {
          event.target.value = "";
        }
      });
    };
    img.onerror = () => {
      window.URL.revokeObjectURL(img.src);
      this.alertService.error("Invalid image file.", this.options);
      if (event.target) {
        event.target.value = "";
      }
    };
  }
  deleteImage() {
    this.profile_image = "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/ChatGPT_Image_Jun_19__2026__01_25_37_PM.webp";
    this.profileUpdate(this.profile_image, "Profile image deleted successfully!");
    this.userRegistartionForm.controls["imageFile"].setErrors({ "type": false });
    this.userRegistartionForm.controls["imageFile"].setErrors({ "sizehigh": false });
    this.closeExitModal();
  }
  // getAdminProfileDetails() {
  //   let jsonObj = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": 16,
  //     "extras": {
  //       "find": { "id": this.hotelId }
  //     }
  //   };
  //   this.profileService.postApiCall(jsonObj, ENDPOINTS.GET_LOGIN_CUSTOMER).subscribe(resp => {
  //     //console.log("Fetched Profile Data:", resp);
  //     if (resp.success === 1 && resp.status_code === 200) {
  //       this.adminUserData = {
  //         ...resp.result.data[0],
  //         profile_image: resp.result.data[0]?.profile_image ?? 'assets/images/guestezee/profile.png'
  //       };
  //       if (!this.adminUserData) {
  //         //console.error("No admin user data returned!");
  //         return;
  //       }
  //       //console.log("Updated Profile Details:", this.adminUserData);
  //       //console.log(this.adminUserData)
  //       if (this.adminUserData) {
  //         this.userRegistartionForm.patchValue({
  //           first_name: this.adminUserData.first_name || '',
  //           last_name: this.adminUserData.last_name || '',
  //           profile_image: this.adminUserData.profile_image
  //         });
  //         // this.localService.set('profile_image', this.adminUserData.profile_image);
  //         // Update the profile image using BehaviorSubject
  //         const firstName = this.adminUserData.first_name?.trim();
  //         const lastName = this.adminUserData.last_name?.trim();
  //         const profileName = (firstName || lastName) ? `${firstName || ''} ${lastName || ''}`.trim() : (this.adminUserData.phone_number);
  //         const profileImage = this.adminUserData.profile_image?.trim() || 'assets/images/guestezee/profile.png';
  //         this.profileService.updateProfileName(profileName);
  //         // this.profile_image = this.adminUserData.profile_image || 'assets/images/guestezee/profile.png';
  //         this.profileService.updateProfileImage(profileImage);
  //          // this.profileService.updateProfileName(this.adminUserData.first_name + ' ' + this.adminUserData.last_name);
  //       }
  //     }
  //     else {
  //       //console.warn("Failed to fetch updated profile data.");
  //     }
  //   })
  // }
  profileUpdate(profile_image, successMessage = "Profile updated successfully!") {
    if (this.userRegistartionForm.valid) {
      let formData;
      if (this.customerType === "Staff") {
        formData = {
          full_name: this.userRegistartionForm.value.full_name,
          profile_image
        };
      } else {
        formData = {
          first_name: this.userRegistartionForm.value.first_name,
          last_name: this.userRegistartionForm.value.last_name,
          profile_image
        };
      }
      let updateData = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        payload: {
          customer_update: formData
        },
        extras: {
          find: this.customerType == "Staff" ? { staff_id: this.hotelId } : { id: this.hotelId }
        }
      };
      this.profileService.postApiCall(updateData, ENDPOINTS.UPDATE_LOGIN_CUSTOMER).subscribe((resp) => {
        if (resp.success === 1) {
          this.alertService.success(successMessage, this.options);
          const updatedProfileImage = profile_image || this.userRegistartionForm.value.profile_image;
          const updatedProfileName = this.customerType == "Staff" ? this.userRegistartionForm.value.full_name : `${this.userRegistartionForm.value.first_name} ${this.userRegistartionForm.value.last_name}`.trim();
          this.profileService.updateProfileImage(updatedProfileImage);
          this.profileService.updateProfileName(updatedProfileName);
          if (this.customerType == "Staff") {
            this.userRegistartionForm.patchValue({
              full_name: this.userRegistartionForm.value.full_name,
              profile_image: updatedProfileImage
            });
          } else {
            this.userRegistartionForm.patchValue({
              first_name: this.userRegistartionForm.value.first_name,
              last_name: this.userRegistartionForm.value.last_name,
              profile_image: updatedProfileImage
            });
          }
        } else {
          this.alertService.error(resp.message, this.options);
        }
      }, (err) => {
        this.alertService.error("Error updating profile: " + (err.error?.message || "Please try again!"), this.options);
      });
    }
  }
  // savePasswordChanges() {
  //   if (this.passwordUpdateForm.valid) {
  //     this.validateForm2 = true;
  //     const storedPassword = this.localService.get('Password');
  //     //console.log("pwrd", storedPassword)
  //     const currentPassword = this.p['current_password'].value;
  //     // Check if current password matches the stored password
  //     if (storedPassword !== currentPassword) {
  //       this.p['current_password'].setErrors({ incorrect: true });
  //       this.alertService.error("Current Password is incorrect.");
  //       return;
  //     }
  //     // Ensure passwords match
  //     if (this.p['new_password'].value !== this.p['confirm_password'].value) {
  //       this.p['confirm_password'].setErrors({ matchError: true });
  //       this.alertService.error("New Password and Confirm Password do not match.");
  //       return;
  //     }
  //     // if ( pwrd == this.p['current_password'].value) {
  //       let formData = {
  //         new_password: this.p['new_password'].value,
  //         // old_password: this.p['current_password'].value
  //       };
  //       let jsonObj = {
  //         domain_name: DOMAIN_NAME,
  //         user_id: USER_ID,
  //         payload: { password_details: formData },
  //         extras: { find: { id: this.hotelId } }
  //       };
  //       this.profileService.updatePassword(jsonObj).subscribe(
  //         resp => {
  //           if (resp?.success === 1) {
  //             this.passwordUpdateForm.reset();
  //             this.isPasswordModalOpen = false;
  //             this.alertService.success("Password updated successfully!");
  //             this.localService.set('Password', this.p['new_password'].value);
  //             setTimeout(() => {
  //               this.alertService.clear(); // Clears the alert message
  //             }, 2000);
  //           } else {
  //             this.alertService.error(resp?.message || "Something went wrong.");
  //             setTimeout(() => {
  //               this.alertService.clear(); // Clears the alert message
  //             }, 2000);
  //           }
  //         },
  //         err => {
  //           this.alertService.error("Error updating password: " + (err.error?.message || "Please try again!"));
  //           setTimeout(() => {
  //             this.alertService.clear(); // Clears the alert message
  //           }, 2000);
  //         }
  //       );
  //     } else {
  //       this.passwordUpdateForm.markAllAsTouched();
  //       this.validateForm2 = true;
  //     }
  // }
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
      extras: {
        find: this.customerType == "Staff" ? { staff_id: this.hotelId } : { id: this.hotelId }
      }
    };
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
  toggleStatus() {
    this.isOnline = !this.isOnline;
  }
  openPasswordModal() {
    this.isPasswordModalOpen = true;
    this.alertService.clear();
  }
  closePasswordModal() {
    this.passwordUpdateForm.reset();
    this.isPasswordModalOpen = false;
    this.validateForm2 = false;
    this.alertService.clear();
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
  openEmailModal() {
    this.isEmailModalOpen = true;
  }
  closeEmailModal(event) {
    if (event.target === event.currentTarget) {
      this.isEmailModalOpen = false;
    }
  }
  validateEmails() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    this.currentEmailError = !this.currentEmail.trim() ? "Current email is required." : !emailPattern.test(this.currentEmail) ? "Enter a valid email address." : "";
    this.newEmailError = !this.newEmail.trim() ? "New email is required." : !emailPattern.test(this.newEmail) ? "Enter a valid email address." : "";
  }
  openExitModal() {
    this.isExitModalOpen = true;
  }
  closeExitModal() {
    this.isExitModalOpen = false;
  }
  // Newly added & commented for logout
  // logout() {
  //   this.localService.remove('accessToken');
  //   this.localService.remove('refreshToken');
  //   this.localService.remove('expireTime');
  //   this.localService.remove('UserName');
  //   this.localService.remove('UserEmail');
  //   this.localService.remove('UserId');
  //   this.localService.remove('domainName');
  //   this.localService.remove('rexpireTime');
  //   this.localService.remove('db_schema');
  //   this.localService.remove('Password');
  //   this.localService.remove('MemberId');
  //   this.localService.remove('CustomerType');
  //   this.localService.remove('guestData');
  //   this.localService.remove('maxTabReached');
  //   this.localService.remove('currentTab');
  //   this.localService.remove('StaffData');
  //   this.localService.remove('hierarchy');
  //   this.localService.remove('roleName');
  //   this.localService.remove('role_id');
  //   this.localService.remove('selectedSlots');
  //   this.localService.remove('USERACCESS');
  //   this.router.navigate([''], { skipLocationChange: false });
  // }
  logout() {
    return __async(this, null, function* () {
      try {
        const userId = Number(this.localService.get("UserId"));
        const customerType = this.localService.get("CustomerType");
        if (userId) {
          yield Promise.race([
            this.logoutService.removeFcmToken(userId, customerType),
            new Promise((resolve) => setTimeout(resolve, 4e3))
          ]);
        }
      } catch (err) {
        console.error("Error removing FCM token on logout:", err);
      }
      this.localService.remove("accessToken");
      this.localService.remove("refreshToken");
      this.localService.remove("expireTime");
      this.localService.remove("UserName");
      this.localService.remove("UserEmail");
      this.localService.remove("UserId");
      this.localService.remove("domainName");
      this.localService.remove("rexpireTime");
      this.localService.remove("MemberId");
      this.localService.remove("CustomerType");
      this.localService.remove("guestData");
      this.localService.remove("maxTabReached");
      this.localService.remove("currentTab");
      this.localService.remove("StaffData");
      this.localService.remove("hierarchy");
      this.localService.remove("roleName");
      this.localService.remove("role_id");
      this.localService.remove("Password");
      this.localService.remove("db_schema");
      this.localService.remove("selectedSlots");
      this.localService.remove("baseStaffIds");
      this.localService.remove("allLowerStaffIds");
      this.localService.remove("roomRange");
      this.localService.remove("USERACCESS");
      this.localService.remove("payNowButtonState");
      this.localService.remove("isFirstStaff");
      this.localService.remove("defaultHierarchy");
      this.localService.remove("Role");
      this.localService.remove("roleId");
      this.localService.remove("roleName");
      this.localService.remove("roleModules");
      this.localService.remove("outlet_id");
      this.localService.remove("profile_name");
      this.localService.remove("profile_image");
      this.localService.remove("Name");
      this.localService.remove("paymentDone");
      this.localService.remove("lastValidUrl");
      this.localService.remove("UserFcmTokens");
      this.localService.remove("isFcmUnavailable");
      sessionStorage.removeItem("CurrentTabFcmToken");
      sessionStorage.removeItem("CurrentSessionId");
      this.localService.set("loggedOut", "true");
      this.router.navigate([""], { skipLocationChange: false, replaceUrl: true });
      this.userAccessService.removeUserAccess();
    });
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
  static \u0275fac = function ProfileComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProfileComponent)(\u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(UntypedFormBuilder), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(HotelListService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(PushService), \u0275\u0275directiveInject(StaffService), \u0275\u0275directiveInject(UserAccessService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(LogoutService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProfileComponent, selectors: [["app-profile"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 41, vars: 14, consts: [["fileuploadinput", ""], [1, "main"], [1, "centered-container"], [1, "container"], [3, "formGroup"], [1, "row", "align-items-center", "mb-4"], [1, "col-auto"], ["alt", "Profile", 1, "border", 2, "width", "100px", "height", "100px", "object-fit", "contain", "background-color", "#ffffff", "border-radius", "8px", 3, "src"], [1, "col"], [1, "d-block", 2, "font-size", "18px"], [2, "color", "#808091", "font-size", "12px"], ["type", "file", "accept", "image/*", 2, "display", "none", 3, "change"], ["name", "imageFile", "id", "uploadButton", 1, "btn-group"], ["type", "file", 1, "mt-2", "btn", "border", "rounded", "btn-md", "shadow-none", 2, "background-color", "#800020", "color", "white", "padding", "2px 8px", 3, "click", "disabled"], ["class", "mt-2 ms-2 btn border rounded btn-md shadow-none", "style", "background-color: #800020; color: white; padding: 2px 8px", 3, "disabled", "click", 4, "ngIf"], ["class", "invalid-feedback", 4, "ngIf"], [1, "fw-semibold", "mb-0", 2, "font-size", "18px"], ["class", "row g-5", 4, "ngIf"], ["class", "row g-5 mt-3", "style", "border-top: #80809114;", 4, "ngIf"], [1, "row", "mt-4", "border-top", "pt-3", "gx-5"], [1, "col-md-6"], [1, "fw-semibold", "mb-1", 2, "font-size", "18px"], [1, "fa", "fa-sign-out", "text-black", "me-2", 2, "font-size", "16px"], [1, "d-block", "mb-3", 2, "color", "#808091", "font-size", "13px"], [1, "btn", "btn-light", "fw-semibold", 2, "background", "#FFF4F6", "color", "#800020", "font-size", "14px", 3, "click"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center;", 3, "click", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 1050;", 4, "ngIf"], [1, "mt-2", "ms-2", "btn", "border", "rounded", "btn-md", "shadow-none", 2, "background-color", "#800020", "color", "white", "padding", "2px 8px", 3, "click", "disabled"], [1, "invalid-feedback"], [4, "ngIf"], [1, "row", "g-5"], [2, "font-size", "14px"], ["type", "text", "placeholder", "First Name", "formControlName", "first_name", 1, "form-control", "bg-white", "shadow-none", 2, "font-size", "15px", "border-color", "#E1E2EB", "color", "#808091"], ["type", "text", "placeholder", "Last Name", "formControlName", "last_name", 1, "form-control", "bg-white", "shadow-none", 2, "font-size", "15px", "border-color", "#E1E2EB", "color", "#808091"], [1, "row", "g-5", "mt-3", 2, "border-top", "#80809114"], [1, "col-md-6", "mt-0"], [2, "margin-bottom", "1%", "font-size", "14px"], [2, "margin-bottom", "2%", "font-size", "14px"], [1, "btn", "btn-light", "fw-semibold", "mt-1", 2, "background", "#800020", "color", "#FFF4F6", "font-size", "14px", 3, "click"], [1, "btn", "btn-light", "fw-semibold", "border-0", "shadow-none", 2, "background", "#FFF4F6", "color", "#800020", "padding", "1% 2%", "font-size", "14px", 3, "click"], ["type", "text", "placeholder", "Full Name", "formControlName", "full_name", 1, "form-control", "bg-white", "shadow-none", 2, "font-size", "15px", "border-color", "#E1E2EB", "color", "#808091"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center"], [2, "background", "white", "padding", "20px", "border-radius", "15px", "width", "400px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [2, "text-align", "center", "position", "relative", "margin-bottom", "10px"], ["src", "assets/images/guestezee/forgot password.png", "alt", "lock icon", 2, "width", "30px", "height", "30px"], [1, "bi", "bi-x-circle-fill", 2, "position", "absolute", "top", "-10px", "right", "-15px", "font-size", "20px", "color", "black", "background-color", "white", "border-radius", "50%", "cursor", "pointer", 3, "click"], ["novalidate", "", 3, "formGroup"], [2, "margin-bottom", "10px", "font-size", "20px", "font-weight", "bold"], [1, "input-wrapper", 2, "position", "relative", "margin-bottom", "5px"], ["formControlName", "current_password", "placeholder", "Current Password", "required", "", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", 3, "type"], [2, "color", "#878E96", 3, "click"], ["style", "color: red; font-size: 14px; text-align: left;", 4, "ngIf"], [2, "margin-bottom", "15px", "font-size", "18px", "font-weight", "bold"], ["formControlName", "new_password", "placeholder", "New Password", "required", "", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", 3, "type"], ["formControlName", "confirm_password", "placeholder", "Confirm Password", "required", "", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", 3, "type"], ["type", "button", 2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "100%", "margin-top", "10px", "font-size", "16px", "border-radius", "8px", 3, "click"], [2, "color", "red", "font-size", "14px", "text-align", "left"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center", 3, "click"], [2, "background", "white", "padding", "30px", "border-radius", "15px", "width", "450px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], ["src", "assets/images/guestezee/forgot email.png", "alt", "email icon", 2, "width", "40px", "height", "40px"], [1, "bi", "bi-x-circle-fill", 2, "position", "absolute", "top", "-15px", "right", "-15px", "font-size", "24px", "color", "black", "background-color", "white", "border-radius", "50%", "cursor", "pointer", 3, "click"], [2, "position", "relative", "margin-bottom", "1%"], ["type", "text", "placeholder", "Enter current mail id", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", 3, "ngModelChange", "ngModel"], ["style", "color: red; font-size: 14px;font-weight: 500; margin-bottom: 3%; display: flex", 4, "ngIf"], [2, "position", "relative", "margin-bottom", "15px"], ["type", "text", "placeholder", "Enter new mail id", 2, "padding", "12px", "border", "1px solid #E1E2EB", "border-radius", "8px", "width", "100%", "font-size", "14px", "outline", "none", 3, "ngModelChange", "ngModel"], [2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "100%", "margin-top", "10px", "font-size", "16px", "border-radius", "8px"], [2, "color", "red", "font-size", "14px", "font-weight", "500", "margin-bottom", "3%", "display", "flex"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center", "z-index", "1050"], [2, "display", "flex", "justify-content", "space-around"], [2, "padding", "12px", "background", "#E1E2EB", "color", "black", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"], [2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"]], template: function ProfileComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "form", 4)(5, "h5");
      \u0275\u0275text(6, "Profile Photo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 5)(8, "div", 6);
      \u0275\u0275element(9, "img", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 8)(11, "strong", 9);
      \u0275\u0275text(12, "Upload your photo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "small", 10);
      \u0275\u0275text(14, "Maximum file size 2MB. Allowed file types: JPEG/PNG/JPG. (Image dimensions must be exactly 200 x 200 pixels)");
      \u0275\u0275elementEnd();
      \u0275\u0275element(15, "br");
      \u0275\u0275elementStart(16, "input", 11, 0);
      \u0275\u0275listener("change", function ProfileComponent_Template_input_change_16_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.imageupload($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "div", 12)(19, "button", 13);
      \u0275\u0275listener("click", function ProfileComponent_Template_button_click_19_listener() {
        \u0275\u0275restoreView(_r1);
        const fileuploadinput_r2 = \u0275\u0275reference(17);
        return \u0275\u0275resetView(fileuploadinput_r2.click());
      });
      \u0275\u0275text(20, "Upload");
      \u0275\u0275elementEnd();
      \u0275\u0275template(21, ProfileComponent_button_21_Template, 2, 1, "button", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275template(22, ProfileComponent_div_22_Template, 3, 2, "div", 15);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "p", 16);
      \u0275\u0275text(24, "Basic Information");
      \u0275\u0275elementEnd();
      \u0275\u0275template(25, ProfileComponent_div_25_Template, 11, 6, "div", 17)(26, ProfileComponent_div_26_Template, 15, 2, "div", 18)(27, ProfileComponent_div_27_Template, 14, 4, "div", 17)(28, ProfileComponent_div_28_Template, 8, 1, "div", 18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "div", 19)(30, "div", 20)(31, "p", 21);
      \u0275\u0275element(32, "i", 22);
      \u0275\u0275text(33, "Logout");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "small", 23);
      \u0275\u0275text(35, "Logout is the process of ending a user session and preventing further access until re-login.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "button", 24);
      \u0275\u0275listener("click", function ProfileComponent_Template_button_click_36_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.logout());
      });
      \u0275\u0275text(37, "Logout");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275template(38, ProfileComponent_div_38_Template, 24, 19, "div", 25)(39, ProfileComponent_div_39_Template, 17, 4, "div", 26)(40, ProfileComponent_div_40_Template, 9, 0, "div", 27);
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("formGroup", ctx.userRegistartionForm);
      \u0275\u0275advance(5);
      \u0275\u0275property("src", ctx.userRegistartionForm.value.profile_image || "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/ChatGPT_Image_Jun_19__2026__01_25_37_PM.webp", \u0275\u0275sanitizeUrl);
      \u0275\u0275advance(9);
      \u0275\u0275classProp("is-invalid", ctx.validateImage && ctx.f["imageFile"].errors);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", !ctx.enableEdit);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.userRegistartionForm.value.profile_image && !ctx.userRegistartionForm.value.profile_image.includes("https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/ChatGPT_Image_Jun_19__2026__01_25_37_PM.webp"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.validateImage && ctx.f["imageFile"].errors);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.customerType == "Customer");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerType == "Customer");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerType != "Customer");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerType != "Customer");
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", ctx.isPasswordModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isEmailModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isExitModalOpen);
    }
  }, dependencies: [CommonModule, NgIf, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, ReactiveFormsModule, FormGroupDirective, FormControlName, AlertsComponent], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\ninput[_ngcontent-%COMP%]::placeholder {\n  color: #808091;\n}\n.bi-toggle-on[_ngcontent-%COMP%] {\n  color: #1AA080;\n}\n.bi-toggle-off[_ngcontent-%COMP%] {\n  color: rgb(212, 14, 14);\n}\n.eye-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  cursor: pointer;\n  width: 18px;\n  height: 18px;\n}\n/*# sourceMappingURL=profile.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProfileComponent, { className: "ProfileComponent", filePath: "src\\app\\profile\\profile.component.ts", lineNumber: 32 });
})();

// src/app/profile/profile-routing.module.ts
var routes = [
  { path: "profile", component: ProfileComponent }
  // Default route for this module
];
var ProfileRoutingModule = class _ProfileRoutingModule {
  static \u0275fac = function ProfileRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProfileRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ProfileRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/profile/profile.module.ts
var ProfileModule = class _ProfileModule {
  static \u0275fac = function ProfileModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProfileModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ProfileModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    ProfileRoutingModule
  ] });
};
export {
  ProfileModule
};
//# sourceMappingURL=chunk-TQUVOKT7.js.map
