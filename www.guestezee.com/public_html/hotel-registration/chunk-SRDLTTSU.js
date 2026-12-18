import {
  RoleService
} from "./chunk-LPPAY7TE.js";
import {
  COUNTRY_CODES,
  LoginService
} from "./chunk-MMZIBQRU.js";
import {
  TechnicalInfoService
} from "./chunk-5JLE2NW6.js";
import {
  PaymentHelperService
} from "./chunk-SOZZN2I5.js";
import {
  HierarchyDetailService
} from "./chunk-HAZ6CRN2.js";
import {
  RoleListingService
} from "./chunk-GFA2OBYL.js";
import {
  NotificationService,
  PushService
} from "./chunk-IFAU6ZM2.js";
import {
  StaffService
} from "./chunk-EHD75IIW.js";
import {
  UserAccessService
} from "./chunk-HHE75IAW.js";
import {
  HotelEnrollmentTabviewService
} from "./chunk-VIKVXB47.js";
import {
  ProfileService
} from "./chunk-YDAI2WXK.js";
import {
  ServiceDetailService
} from "./chunk-3KD4GMJ2.js";
import {
  LoaderService
} from "./chunk-6NCVMJYT.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  RequiredValidator,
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
  ChangeDetectorRef,
  CommonModule,
  NgForOf,
  NgIf,
  Router,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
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
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-RCNFPG3S.js";
import {
  __async
} from "./chunk-QAWDIRWS.js";

// src/app/login/login.component.ts
function LoginComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "img", 17);
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "img", 19);
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_12_div_4_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Email or Employee ID is required. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_12_div_4_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Invalid Email or Employee ID. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_12_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275template(1, LoginComponent_div_12_div_4_div_1_Template, 2, 0, "div", 39)(2, LoginComponent_div_12_div_4_div_2_Template, 2, 0, "div", 39);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loginForm.controls["email"].errors == null ? null : ctx_r1.loginForm.controls["email"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loginForm.controls["email"].errors == null ? null : ctx_r1.loginForm.controls["email"].errors["invalid"]);
  }
}
function LoginComponent_div_12_div_9_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password is required. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_12_div_9_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password can't be less than 6 characters long. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_12_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275template(1, LoginComponent_div_12_div_9_div_1_Template, 2, 0, "div", 39)(2, LoginComponent_div_12_div_9_div_2_Template, 2, 0, "div", 39);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loginForm.controls["password"].errors == null ? null : ctx_r1.loginForm.controls["password"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loginForm.controls["password"].errors == null ? null : ctx_r1.loginForm.controls["password"].errors["minlength"]);
  }
}
function LoginComponent_div_12_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.loginErrorMessage, " ");
  }
}
function LoginComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "form", 21)(2, "div", 22);
    \u0275\u0275element(3, "input", 23);
    \u0275\u0275template(4, LoginComponent_div_12_div_4_Template, 3, 2, "div", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 25)(6, "div", 26);
    \u0275\u0275element(7, "input", 27);
    \u0275\u0275elementStart(8, "i", 28);
    \u0275\u0275listener("click", function LoginComponent_div_12_Template_i_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showPassword("login"));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, LoginComponent_div_12_div_9_Template, 3, 2, "div", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 30);
    \u0275\u0275template(11, LoginComponent_div_12_div_11_Template, 2, 1, "div", 31);
    \u0275\u0275elementStart(12, "div", 32)(13, "span", 33);
    \u0275\u0275listener("click", function LoginComponent_div_12_Template_span_click_13_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.forgetPassword());
    });
    \u0275\u0275text(14, "Forgot Password?");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "button", 34);
    \u0275\u0275listener("click", function LoginComponent_div_12_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSubmit());
    });
    \u0275\u0275text(16, "Login");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 35)(18, "small", 36);
    \u0275\u0275text(19, "Don't have an Account? ");
    \u0275\u0275elementStart(20, "span", 37);
    \u0275\u0275listener("click", function LoginComponent_div_12_Template_span_click_20_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.signUp());
    });
    \u0275\u0275text(21, "Sign up");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.loginForm);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.loginForm.controls["email"].touched && ctx_r1.loginForm.controls["email"].errors);
    \u0275\u0275advance(3);
    \u0275\u0275property("type", ctx_r1.passwordVisible ? "text" : "password");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r1.passwordVisible ? "fa fa-eye eye-icon" : "fa fa-eye-slash eye-icon");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loginForm.controls["password"].invalid && ctx_r1.loginForm.controls["password"].touched);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.loginErrorMessage);
  }
}
function LoginComponent_div_13_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275text(1, " Please enter a valid email address. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_13_option_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275property("ngValue", item_r4.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", item_r4.code, " ", item_r4.country, "");
  }
}
function LoginComponent_div_13_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275text(1, " Country code is required. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_13_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275text(1, " Enter a phone number of up to 20 digits. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "form", 21)(2, "div", 22);
    \u0275\u0275element(3, "input", 43);
    \u0275\u0275template(4, LoginComponent_div_13_div_4_Template, 2, 0, "div", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 45)(6, "div", 46)(7, "select", 47);
    \u0275\u0275template(8, LoginComponent_div_13_option_8_Template, 2, 3, "option", 48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 49);
    \u0275\u0275listener("input", function LoginComponent_div_13_Template_input_input_9_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onPhoneInput($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, LoginComponent_div_13_div_10_Template, 2, 0, "div", 44)(11, LoginComponent_div_13_div_11_Template, 2, 0, "div", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 34);
    \u0275\u0275listener("click", function LoginComponent_div_13_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.getOtp());
    });
    \u0275\u0275text(13, "Get OTP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 35)(15, "small", 36);
    \u0275\u0275text(16, "Already have an Account? ");
    \u0275\u0275elementStart(17, "span", 37);
    \u0275\u0275listener("click", function LoginComponent_div_13_Template_span_click_17_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.login1());
    });
    \u0275\u0275text(18, "Log In");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.signupForm);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.signupForm.controls["email"].invalid && ctx_r1.signupForm.controls["email"].touched);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r1.countryCodeList);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.signupForm.controls["country_code"].invalid && ctx_r1.signupForm.controls["country_code"].touched);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.signupForm.controls["phone_number"].invalid && ctx_r1.signupForm.controls["phone_number"].touched);
  }
}
function LoginComponent_div_14_input_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 58);
    \u0275\u0275listener("keyup", function LoginComponent_div_14_input_4_Template_input_keyup_0_listener($event) {
      const i_r7 = \u0275\u0275restoreView(_r6).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onOtpKeyUp($event, i_r7));
    })("keydown", function LoginComponent_div_14_input_4_Template_input_keydown_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.preventSpace($event));
    })("input", function LoginComponent_div_14_input_4_Template_input_input_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.allowOnlyNumbers($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r7 = ctx.index;
    \u0275\u0275property("formControlName", "otp" + i_r7);
  }
}
function LoginComponent_div_14_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275listener("click", function LoginComponent_div_14_button_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.verifyOTP(ctx_r1.phoneNumber));
    });
    \u0275\u0275text(1, "Continue");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.otpForm.invalid);
  }
}
function LoginComponent_div_14_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275listener("click", function LoginComponent_div_14_button_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.forgotpasswordOtp());
    });
    \u0275\u0275text(1, "Continue");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.otpForm.invalid);
  }
}
function LoginComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 52)(1, "form", 21)(2, "div", 53)(3, "div", 53);
    \u0275\u0275template(4, LoginComponent_div_14_input_4_Template, 1, 1, "input", 54);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 55)(6, "small", 56);
    \u0275\u0275text(7, "Didn't Received OTP? ");
    \u0275\u0275elementStart(8, "span", 37);
    \u0275\u0275listener("click", function LoginComponent_div_14_Template_span_click_8_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.resendOtp());
    });
    \u0275\u0275text(9, "Resend OTP");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(10, LoginComponent_div_14_button_10_Template, 2, 1, "button", 57)(11, LoginComponent_div_14_button_11_Template, 2, 1, "button", 57);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.otpForm);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.otpArray);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", !ctx_r1.forgotPassword);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.forgotPassword);
  }
}
function LoginComponent_div_15_div_8_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password is required. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_15_div_8_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password can't be less than 6 characters long. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_15_div_8_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password can't be more than 20 characters long. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_15_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275template(1, LoginComponent_div_15_div_8_div_1_Template, 2, 0, "div", 39)(2, LoginComponent_div_15_div_8_div_2_Template, 2, 0, "div", 39)(3, LoginComponent_div_15_div_8_div_3_Template, 2, 0, "div", 39);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordForm.controls["new_password"].errors == null ? null : ctx_r1.passwordForm.controls["new_password"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordForm.controls["new_password"].errors == null ? null : ctx_r1.passwordForm.controls["new_password"].errors["minlength"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordForm.controls["new_password"].errors == null ? null : ctx_r1.passwordForm.controls["new_password"].errors["maxlength"]);
  }
}
function LoginComponent_div_15_div_15_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Confirm Password is required. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_15_div_15_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Confirm password can't be less than 6 characters long. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_15_div_15_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Confirm password can't be more than 20 characters long. ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_15_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275template(1, LoginComponent_div_15_div_15_div_1_Template, 2, 0, "div", 39)(2, LoginComponent_div_15_div_15_div_2_Template, 2, 0, "div", 39)(3, LoginComponent_div_15_div_15_div_3_Template, 2, 0, "div", 39);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordForm.controls["confirm_password"].errors == null ? null : ctx_r1.passwordForm.controls["confirm_password"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordForm.controls["confirm_password"].errors == null ? null : ctx_r1.passwordForm.controls["confirm_password"].errors["minlength"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordForm.controls["confirm_password"].errors == null ? null : ctx_r1.passwordForm.controls["confirm_password"].errors["maxlength"]);
  }
}
function LoginComponent_div_15_button_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 67);
    \u0275\u0275listener("click", function LoginComponent_div_15_button_16_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setPassword());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.isLoggingIn);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isLoggingIn ? "Logging in..." : "Login", " ");
  }
}
function LoginComponent_div_15_button_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function LoginComponent_div_15_button_17_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.setNewPassword());
    });
    \u0275\u0275text(1, " Login ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 60)(1, "form", 21)(2, "div", 22)(3, "label", 61);
    \u0275\u0275text(4, "New Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 26);
    \u0275\u0275element(6, "input", 62);
    \u0275\u0275elementStart(7, "i", 28);
    \u0275\u0275listener("click", function LoginComponent_div_15_Template_i_click_7_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showPassword("new"));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, LoginComponent_div_15_div_8_Template, 4, 3, "div", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 22)(10, "label", 63);
    \u0275\u0275text(11, "Confirm Password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 26);
    \u0275\u0275element(13, "input", 64);
    \u0275\u0275elementStart(14, "i", 28);
    \u0275\u0275listener("click", function LoginComponent_div_15_Template_i_click_14_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showPassword("confirm"));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(15, LoginComponent_div_15_div_15_Template, 4, 3, "div", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, LoginComponent_div_15_button_16_Template, 2, 2, "button", 65)(17, LoginComponent_div_15_button_17_Template, 2, 0, "button", 66);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.passwordForm);
    \u0275\u0275advance(5);
    \u0275\u0275property("type", ctx_r1.showNewPswd ? "text" : "password");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r1.showNewPswd ? "fa fa-eye eye-icon" : "fa fa-eye-slash eye-icon");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordForm.controls["new_password"].invalid && ctx_r1.passwordForm.controls["new_password"].touched);
    \u0275\u0275advance(5);
    \u0275\u0275property("type", ctx_r1.showconfirmPswd ? "text" : "password");
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r1.showconfirmPswd ? "fa fa-eye eye-icon" : "fa fa-eye-slash eye-icon");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordForm.controls["confirm_password"].invalid && ctx_r1.passwordForm.controls["confirm_password"].touched);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.forgotPassword);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.forgotPassword);
  }
}
function LoginComponent_div_16_div_1_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 78);
    \u0275\u0275listener("click", function LoginComponent_div_16_div_1_div_8_Template_div_click_0_listener() {
      const i_r15 = \u0275\u0275restoreView(_r14).index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectedIndex = i_r15);
    });
    \u0275\u0275element(1, "input", 79);
    \u0275\u0275elementStart(2, "label", 80);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r16 = ctx.$implicit;
    const i_r15 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("value", i_r15)("checked", ctx_r1.selectedIndex === i_r15);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r16);
  }
}
function LoginComponent_div_16_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 70)(1, "div", 71);
    \u0275\u0275element(2, "i", 72);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Select Payment Plan");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Choose a billing cycle to reactivate your hotel account.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 73);
    \u0275\u0275template(8, LoginComponent_div_16_div_1_div_8_Template, 4, 3, "div", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 75)(10, "button", 76);
    \u0275\u0275listener("click", function LoginComponent_div_16_div_1_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showPaymentOptions = false);
    });
    \u0275\u0275text(11, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 77);
    \u0275\u0275listener("click", function LoginComponent_div_16_div_1_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.executePaymentPlan());
    });
    \u0275\u0275text(13, "Pay");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275property("ngForOf", ctx_r1.paymentOptions);
  }
}
function LoginComponent_div_16_ng_template_2_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 85)(1, "span", 86);
    \u0275\u0275text(2, "Reason: ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 87);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.deactivatedUserData == null ? null : ctx_r1.deactivatedUserData.inactive_remark);
  }
}
function LoginComponent_div_16_ng_template_2_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 88)(1, "button", 76);
    \u0275\u0275listener("click", function LoginComponent_div_16_ng_template_2_div_8_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.closeDeactivatedModal());
    });
    \u0275\u0275text(2, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 77);
    \u0275\u0275listener("click", function LoginComponent_div_16_ng_template_2_div_8_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.initiatePaymentFlow());
    });
    \u0275\u0275text(4, "Click to Pay");
    \u0275\u0275elementEnd()();
  }
}
function LoginComponent_div_16_ng_template_2_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 77);
    \u0275\u0275listener("click", function LoginComponent_div_16_ng_template_2_ng_template_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.closeDeactivatedModal());
    });
    \u0275\u0275text(1, "OK");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_16_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 70)(1, "div", 81);
    \u0275\u0275element(2, "i", 82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Account Deactivated");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Your hotel account is deactivated. Please contact the administrator for assistance.");
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, LoginComponent_div_16_ng_template_2_p_7_Template, 5, 1, "p", 83)(8, LoginComponent_div_16_ng_template_2_div_8_Template, 5, 0, "div", 84)(9, LoginComponent_div_16_ng_template_2_ng_template_9_Template, 2, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const standardBtn_r19 = \u0275\u0275reference(10);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r1.isHotelOwner && (ctx_r1.deactivatedUserData == null ? null : ctx_r1.deactivatedUserData.inactive_type) !== "Subscription Expiry" && (ctx_r1.deactivatedUserData == null ? null : ctx_r1.deactivatedUserData.inactive_remark));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isHotelOwnerLogin)("ngIfElse", standardBtn_r19);
  }
}
function LoginComponent_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275template(1, LoginComponent_div_16_div_1_Template, 14, 1, "div", 69)(2, LoginComponent_div_16_ng_template_2_Template, 11, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const mainModal_r20 = \u0275\u0275reference(3);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showPaymentOptions)("ngIfElse", mainModal_r20);
  }
}
function LoginComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 68)(1, "div", 70)(2, "div", 71);
    \u0275\u0275element(3, "i", 89);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "Access Restricted");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 90);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 77);
    \u0275\u0275listener("click", function LoginComponent_div_17_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeInactiveUserModal());
    });
    \u0275\u0275text(9, "OK");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.inactiveUserModalMessage);
  }
}
var LoginComponent = class _LoginComponent {
  fb;
  alertService;
  appService;
  authService;
  localService;
  loaderService;
  router;
  userAccessService;
  profileService;
  authTokenService;
  hotellistService;
  loginService;
  localStorageService;
  hotelenrollmenttabviewService;
  serviceDetails;
  hierarchyService;
  technicalInfoService;
  pushService;
  taskManagementService;
  staffService;
  notificationService;
  cdr;
  roleListingService;
  roleService;
  paymentHelperService;
  showalertmsg = false;
  validateForm = false;
  dbSchema;
  passwordVisible = false;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  // Newly added 
  // Login & Signup initial state
  login = true;
  loginForm = new FormGroup({});
  signup = false;
  signupForm = new FormGroup({});
  otpArray = Array.from({ length: 5 }, (_, i) => i);
  otp = false;
  otpForm = new FormGroup({});
  password = false;
  passwordForm;
  showNewPswd = false;
  showconfirmPswd = false;
  validatePasswordForm = false;
  customerList = [];
  // Initialize customerList as an empty array
  email;
  phoneNumber;
  countryCode = "+91";
  countryCodeList = COUNTRY_CODES;
  passwordData;
  customerdata;
  forgotPassword = false;
  isLoggingIn = false;
  forgot_phone_number;
  mail;
  reference_id;
  hotelId;
  orderdata;
  loginData;
  servicedata = {};
  servicedatalength = {};
  checkExistingServiceChoosen;
  isHierarchyExist;
  technicalInfodata;
  technicalInfodatalength;
  checkExistingTechnicalInfoChoosen;
  token;
  // isStaffLogin: Boolean = false;
  navigatingValue = "";
  hasEmailAndPhone = false;
  loginErrorMessage;
  showDeactivatedModal = false;
  isHotelOwnerLogin = false;
  isHotelOwner = false;
  showPaymentOptions = false;
  paymentOptions = ["Quarterly Payment", "Half-Yearly Payment", "Full Payment"];
  selectedIndex = 2;
  deactivatedUserData = null;
  // Newly added for is_active check purpose
  showInactiveUserModal = false;
  inactiveUserModalMessage = "";
  // End of newly added for is_active check purpose
  constructor(fb, alertService, appService, authService, localService, loaderService, router, userAccessService, profileService, authTokenService, hotellistService, loginService, localStorageService, hotelenrollmenttabviewService, serviceDetails, hierarchyService, technicalInfoService, pushService, taskManagementService, staffService, notificationService, cdr, roleListingService, roleService, paymentHelperService) {
    this.fb = fb;
    this.alertService = alertService;
    this.appService = appService;
    this.authService = authService;
    this.localService = localService;
    this.loaderService = loaderService;
    this.router = router;
    this.userAccessService = userAccessService;
    this.profileService = profileService;
    this.authTokenService = authTokenService;
    this.hotellistService = hotellistService;
    this.loginService = loginService;
    this.localStorageService = localStorageService;
    this.hotelenrollmenttabviewService = hotelenrollmenttabviewService;
    this.serviceDetails = serviceDetails;
    this.hierarchyService = hierarchyService;
    this.technicalInfoService = technicalInfoService;
    this.pushService = pushService;
    this.taskManagementService = taskManagementService;
    this.staffService = staffService;
    this.notificationService = notificationService;
    this.cdr = cdr;
    this.roleListingService = roleListingService;
    this.roleService = roleService;
    this.paymentHelperService = paymentHelperService;
  }
  onBrowserBack(event) {
    if (this.otp || this.signup || this.password) {
      this.otp = false;
      this.login = true;
      this.forgotPassword = false;
      this.signup = false;
      this.password = false;
    }
    if (this.localStorageService.get("loggedOut") === "true") {
      window.history.pushState(null, "", window.location.href);
    }
  }
  ngOnInit() {
    this.loginForm = this.fb.group({
      email: ["", [Validators.required, Validators.email]],
      // Email field with validation
      password: ["", [Validators.required, Validators.minLength(6)]]
      // Password field with validation
    });
    this.signupForm = this.fb.group({
      email: ["", [Validators.required, Validators.email]],
      country_code: ["+91", Validators.required],
      phone_number: ["", [Validators.required, Validators.pattern(/^\d{1,20}$/), Validators.maxLength(20)]]
    });
    const group = {};
    for (let i = 0; i < 5; i++) {
      group["otp" + i] = ["", Validators.required];
    }
    this.otpForm = this.fb.group(group);
    this.passwordForm = this.fb.group({
      new_password: ["", [Validators.required, Validators.minLength(6), Validators.maxLength(20)]],
      confirm_password: ["", [Validators.required, Validators.minLength(6), Validators.maxLength(20)]]
    });
    this.checkIfHierarchyExists();
    this.loginForm.get("email")?.valueChanges.subscribe(() => {
      const emailControl = this.loginForm.get("email");
      if (emailControl?.hasError("email") && emailControl.value) {
        emailControl.setErrors(null);
      }
    });
    this.loginForm.valueChanges.subscribe(() => {
      if (this.loginErrorMessage) {
        this.loginErrorMessage = "";
      }
    });
    if (this.localStorageService.get("loggedOut") === "true") {
      window.history.pushState(null, "", window.location.href);
    }
  }
  get f() {
    return this.loginForm.controls;
  }
  // Newly added 
  get s() {
    return this.signupForm.controls;
  }
  get p() {
    return this.passwordForm.controls;
  }
  onSubmit() {
    const formData = this.loginForm.value;
    this.signIn();
  }
  // signIn() {
  //   this.alertService.clear();
  //   this.showalertmsg = true;
  //   if (this.loginForm.valid) {
  //     this.loaderService.emitLoading();
  //     this.validateForm = false;
  //     this.loginData = {
  //       domain_name: DOMAIN_NAME,
  //       // username: this.loginForm.value.email,
  //      username: this.loginForm.value.email + '-' + DOMAIN_NAME,
  //      password: this.loginForm.value.password
  //     }
  //     // MAKE A SERVICE CALL HERE...
  //     this.appService.login(this.loginData).subscribe(
  //       (resp: any) => {
  //         if (resp) {
  //           if (resp.success === 1 && resp.status_code === 200) {
  //             this.authService.setExpiryTime(new Date().getTime() + (resp.access_token_expires_in * 1000))
  //             // this.authService.setExpiryTime(new Date().getTime() + (60*1000))
  //             this.authService.setRTokenExpireTime(new Date().getTime() + (resp.refresh_token_expires_in * 1000))
  //             this.authService.setAccessToken(resp.access_token);
  //             this.authService.setRefreshToken(resp.refresh_token);
  //             // this.localService.set('UserName', resp.user.name);
  //             this.localService.set('UserEmail', resp.user.email);
  //             this.localService.set('UserId', resp.user.id);
  //             this.localService.set('db_schema', resp.user.db_schema);
  //             this.dbSchema = resp.user.db_schema;
  //             // this.localService.set('db_schema', "Tams1");
  //             this.localService.set('domainName', resp.user.domain_name);
  //             this.router.navigate([`/add-new-hotel`], { skipLocationChange: false });
  //             this.appService.dbSchema = resp.user.db_schema;
  //           }
  //           else if (resp.success === 0) {
  //             this.loaderService.emitComplete();
  //             if (resp.message) {
  //               this.alertService.error(resp.message, this.options);
  //             }
  //           }
  //           else if (resp.message && resp.status_code !== 200) {
  //             this.loaderService.emitComplete();
  //             this.alertService.error(resp.message, this.options);
  //           }
  //           else {
  //             this.loaderService.emitComplete();
  //             this.alertService.error('Something bad happened. Please try again!', this.options);
  //           }
  //         }
  //       },
  //       (err: any) => {
  //         this.loaderService.emitComplete();
  //         if (err.error.statusCode === 500) {
  //           this.alertService.error('Please enter a valid UserName/Password', this.options);
  //         }
  //         else if (err.error.statusCode === 401) {
  //           this.alertService.error('Please enter a valid UserName/Password', this.options);
  //         }
  //         else {
  //           this.alertService.error('Something bad happened. Please try again!', this.options);
  //         }
  //       }
  //     )
  //   }
  //   else {
  //     this.validateForm = true;
  //   }
  // }  
  // signIn() {
  //   //console.log('signIn');
  //   this.alertService.clear();
  //   this.showalertmsg = true;
  //   if (this.loginForm.valid) {
  //     this.loaderService.emitLoading();
  //     this.validateForm = false;
  //     this.loginData = {
  //       // domain_name: DOMAIN_NAME,
  //       username: this.loginForm.value.email + '-' + DOMAIN_NAME,
  //       password: this.loginForm.value.password
  //     };
  //     let requestBody = {
  //       domain_name: DOMAIN_NAME,
  //       user_id: USER_ID, // Default user id
  //       extras: {
  //         find: {
  //           email: this.loginForm.value.email
  //         }
  //       }
  //     };
  //     // First: Checks in getSignupAllCustomers
  //     this.hotellistService.getSignupAllCustomers(requestBody).subscribe(
  //       (resp: any) => {
  //         //console.log('Function');
  //         if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
  //           const userData = resp.result.data[0];
  //           //console.log('User Data:', userData);
  //           if (resp.result.data.length > 0) {
  //             // procesed to login
  //             //console.log('procesed to login');
  //             this.appService.login(this.loginData).subscribe(
  //               (resp: any) => {
  //                 //console.log('Respond:', resp);
  //                 if (resp) {
  //                   if (resp.success === 1 && resp.status_code === 200) {
  //                     this.authService.setExpiryTime(new Date().getTime() + (resp.access_token_expires_in * 1000));
  //                     this.authService.setRTokenExpireTime(new Date().getTime() + (resp.refresh_token_expires_in * 1000));
  //                     this.authService.setAccessToken(resp.access_token);
  //                     this.authService.setRefreshToken(resp.refresh_token);
  //                     this.localService.set('UserEmail', userData.email);
  //                     this.localService.set('UserId', userData.id);
  //                     //console.log('User id:', this.localService.get('UserId'))
  //                     this.localService.set('db_schema', userData.db_schema);
  //                     this.localService.set('Password', String(this.loginForm.value.password));
  //                     //console.log('Password:', this.localService.get('Password'));
  //                     this.dbSchema = userData.db_schema;
  //                     this.localService.set('domainName', DOMAIN_NAME);
  //                     //console.log('Usersss:', userData.hierarchy_details)
  //                     //  For tab tracking
  //                     this.getOrderById();
  //                     const validTemplates = ['Gold', 'Silver', 'Platinum', 'Bronze'];
  //                     let maxTabReached;
  //                     if (userData.registered_address !== undefined) maxTabReached = 0;
  //                     if (userData.property_details !== undefined) maxTabReached = 1;
  //                     if (userData.service_details !== undefined) maxTabReached = 2;
  //                     if (userData.hierarchy_details !== undefined) maxTabReached = 3;
  //                     //console.log('Status',this.orderdata?.status)
  //                     if (this.orderdata?.status == 'Confirmed') {
  //                       maxTabReached = 4;
  //                       // this.router.navigateByUrl('/login');
  //                     };
  //                     //console.log('Max:', maxTabReached)
  //                     // Store tab progress in local storage
  //                     this.localService.set('maxTabReached', maxTabReached);
  //                     //console.log(this.localService.get('maxTabReached'))
  //                     this.localService.set('currentTab', maxTabReached);
  //                     this.router.navigate([`/edit-new-hotel/${userData.id}`], { skipLocationChange: false });
  //                     this.appService.dbSchema = userData.db_schema;
  //                   } else {
  //                     this.loaderService.emitComplete();
  //                     if (resp.message) {
  //                       this.alertService.error(resp.message, this.options);
  //                     } else {
  //                       this.alertService.error('Something bad happened. Please try again!', this.options);
  //                     }
  //                   }
  //                 }
  //               },
  //               (err: any) => {
  //                 this.loaderService.emitComplete();
  //                 if (err.error.statusCode === 500 || err.error.statusCode === 401) {
  //                   this.alertService.error('Please enter a valid UserName/Password', this.options);
  //                 }
  //                 else {
  //                   this.alertService.error('Something bad happened. Please try again!', this.options);
  //                 }
  //               }
  //             );
  //           } else {
  //             this.loaderService.emitComplete();
  //             this.alertService.error('Email not found. Please signup first!', this.options);
  //           }
  //         } else {
  //           this.loaderService.emitComplete();
  //           this.alertService.error('Email not found. Please signup first!', this.options);
  //         }
  //       },
  //       (err: any) => {
  //         this.loaderService.emitComplete();
  //         this.alertService.error('Something went wrong while verifying user.', this.options);
  //       }
  //     );
  //   } else {
  //     this.validateForm = true;
  //   }
  // }
  // getOrderById(){  
  //   let formatJson = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: {
  //       find: {
  //         customer_id: Number(this.localService.get('UserId'))
  //         // id: Number(this.parameters['id'])
  //       }
  //     },
  //     "pagination": false,
  //     "paginationDetails": {
  //       "limit": 0,
  //       "pageSize": 10
  //     },
  //     "sorting": true,
  //     "sortingDetails": {
  //       "sortfield": "",
  //       "sortorder": -1
  //     }
  //   }
  //   this.hotelenrollmenttabviewService.orderDetailsGetById(formatJson).subscribe(
  //     resp => {
  //       this.loaderService.emitComplete();
  //       if (resp) {
  //        this.orderdata = resp.result.data[0];
  //       //  const memberId = this.orderdata.customer.member_id;
  //       //  this.localService.set('MemberId', memberId);
  //       //  //console.log(memberId, "MEMBERID");
  //        //console.log(this.orderdata, "RESPDATA");
  //       }
  //     },
  //     err => {
  //       this.loaderService.emitComplete();
  //       if (err.error.statusCode === 403) {
  //         // this.alertsService.error('Session Time Out! Please login Again', this.options);
  //         this.router.navigate([`/login`], { skipLocationChange: false });
  //       } else if (err.error.message) {
  //         // this.alertsService.error(err.error.message, this.options);
  //       } else {
  //         // this.alertsService.error('Something bad happened. Please try again!', this.options);
  //       }
  //         // Reject promise if there is an error
  //     }
  //   ); 
  // }
  signIn() {
    this.loginForm.markAllAsTouched();
    this.validateForm = true;
    this.loginErrorMessage = "";
    const enteredValue = this.loginForm.value.email?.trim();
    const password = this.loginForm.value.password?.trim();
    const emailControl = this.loginForm.controls["email"];
    emailControl.setErrors(null);
    if (!enteredValue) {
      emailControl.setErrors({ required: true });
      this.cdr.detectChanges();
      return;
    }
    const isEmailLogin = enteredValue.includes("@");
    if (isEmailLogin) {
      const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailPattern.test(enteredValue)) {
        emailControl.setErrors({ invalid: true });
        this.cdr.detectChanges();
        return;
      }
    } else {
      const empPattern = /^[a-zA-Z]{2}[a-zA-Z0-9]*\d{8}$/;
      if (!empPattern.test(enteredValue)) {
        emailControl.setErrors({ invalid: true });
        this.cdr.detectChanges();
        return;
      }
    }
    if (this.loginForm.invalid)
      return;
    emailControl.setErrors(null);
    this.validateForm = false;
    this.alertService.clear();
    this.showalertmsg = true;
    if (this.loginForm.valid) {
      this.loaderService.emitLoading();
      this.validateForm = false;
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          // find: {
          //   email: this.loginForm.value.email
          // }
          find: isEmailLogin ? { email: enteredValue } : { staff_employee_number: enteredValue }
        }
      };
      this.hotellistService.getSignupAllCustomers(requestBody).subscribe((resp) => {
        if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
          const userData = resp.result.data[0];
          let loginPayload;
          let loginObservable;
          if (isEmailLogin) {
            loginPayload = {
              domain_name: DOMAIN_NAME,
              username: `${enteredValue}-${DOMAIN_NAME}`,
              password
            };
            loginObservable = this.appService.login(loginPayload);
          } else {
            loginPayload = {
              domain_name: DOMAIN_NAME,
              username: `${enteredValue}-${DOMAIN_NAME}`,
              password
            };
            loginObservable = this.appService.staffLogin(loginPayload);
          }
          loginObservable.subscribe((resp2) => __async(this, null, function* () {
            if (resp2 && resp2.success === 1 && resp2.status_code === 200) {
              const isStaff = userData.staff_employee_number != void 0;
              const isHotelDisabled = userData.hotel_enabled === false || userData.hotel_enabled === "false";
              const isStatusApproved = (userData.status || "").toLowerCase() === "approved";
              if (isHotelDisabled && (isStaff || isStatusApproved)) {
                this.loaderService.emitComplete();
                this.authService.setExpiryTime((/* @__PURE__ */ new Date()).getTime() + resp2.access_token_expires_in * 1e3);
                this.authService.setRTokenExpireTime((/* @__PURE__ */ new Date()).getTime() + resp2.refresh_token_expires_in * 1e3);
                this.authService.setAccessToken(resp2.access_token);
                this.authService.setRefreshToken(resp2.refresh_token);
                this.localService.set("CustomerType", userData.staff_employee_number != void 0 ? "Staff" : "Customer");
                this.localService.set("UserId", Number(userData.id));
                const memberId = userData.customer_member_id && userData.customer_member_id.trim() !== "" ? userData.customer_member_id.trim() : userData.member_id ? userData.member_id.trim() : null;
                if (memberId) {
                  this.localService.set("MemberId", memberId);
                }
                this.localService.set("UserEmail", userData.email);
                this.localService.set("db_schema", userData.db_schema);
                this.localService.set("Password", String(this.loginForm.value.password));
                this.localService.set("Name", userData.first_name);
                this.localService.set("Status", userData.status);
                this.dbSchema = userData.db_schema;
                this.localService.set("domainName", DOMAIN_NAME);
                this.localService.set("isUserInactive", "true");
                this.isHotelOwner = !!userData.customer_member_id && userData.staff_employee_number == void 0;
                this.isHotelOwnerLogin = this.isHotelOwner && userData.inactive_type === "Subscription Expiry";
                this.deactivatedUserData = userData;
                this.localStorageService.remove("loggedOut");
                this.showDeactivatedModal = true;
                return;
              }
              const isInactive = isStaff ? userData.is_staff_active === false || userData.is_staff_active === "false" : userData.is_active === false || userData.is_active === "false";
              if (isInactive) {
                this.loaderService.emitComplete();
                let accountType = "user account";
                if (isStaff) {
                  accountType = "staff profile";
                } else if (userData.customer_member_id) {
                  accountType = "hotel account";
                }
                this.inactiveUserModalMessage = `Your ${accountType} is currently inactive. Please contact the administrator for assistance.`;
                this.showInactiveUserModal = true;
                return;
              }
              this.localStorageService.remove("loggedOut");
              this.localService.remove("isUserInactive");
              if (userData.staff_employee_number != void 0) {
                this.notificationService.clearAll();
                this.localService.set("CustomerType", "Staff");
                this.localService.set("StaffData", JSON.stringify(userData));
                this.localService.set("hierarchy", JSON.stringify(userData.hierarchy));
                this.localService.set("UserId", Number(userData.staff_id));
                this.localService.set("CustomerId", Number(userData.id));
                const staffMemberId = userData.customer_member_id && userData.customer_member_id.trim() !== "" ? userData.customer_member_id.trim() : userData.member_id ? userData.member_id.trim() : null;
                if (!staffMemberId || staffMemberId === "undefined" || staffMemberId === "null") {
                  this.loaderService.emitComplete();
                  this.alertService.error("Member ID is required", this.options);
                  this.alertClear();
                  return;
                }
                this.localService.set("MemberId", staffMemberId);
                const member = userData.member_id;
                const department = userData?.hierarchy?.map((item) => item.department);
                this.getAllStaffIds(userData.staff_id, department, member);
                this.loaderService.emitComplete();
                sessionStorage.setItem("fcmAndAvailabilityUpdated", "pending");
                try {
                  const userId = this.localService.get("UserId");
                  sessionStorage.setItem("CurrentTabFcmToken", "pending");
                  sessionStorage.setItem("__CurrentTabFcmTokenPendingAt", String(Date.now()));
                  const token = yield this.pushService.requestPermissionAndGetToken(userId);
                  const isFcmUnavailable = !token || token.trim() === "";
                  this.localService.set("isFcmUnavailable", isFcmUnavailable ? "true" : "false");
                  if (isFcmUnavailable) {
                    sessionStorage.removeItem("CurrentTabFcmToken");
                    sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
                  }
                  const fetchBody = {
                    domain_name: DOMAIN_NAME,
                    user_id: USER_ID,
                    extras: {
                      find: {
                        id: userData.staff_id
                      }
                    }
                  };
                  this.taskManagementService.getAllStaves(fetchBody).subscribe((resp3) => {
                    if (resp3.success === 1 && resp3.status_code === 200 && resp3.result.data.length > 0) {
                      const staff = resp3.result.data[0];
                      if (!Array.isArray(staff.fcm_token)) {
                        staff.fcm_token = [];
                      }
                      if (token !== null && token !== void 0 && token.trim() !== "") {
                        if (!staff.fcm_token.includes(token)) {
                          staff.fcm_token.push(token);
                        }
                        sessionStorage.setItem("CurrentTabFcmToken", token);
                        sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
                      }
                      localStorage.setItem("UserFcmTokens", JSON.stringify(staff.fcm_token));
                      const staffUpdationPayload = {
                        fcm_token: staff.fcm_token
                      };
                      if (!isFcmUnavailable) {
                        staffUpdationPayload.is_available = true;
                      }
                      const updateBody = {
                        domain_name: DOMAIN_NAME,
                        user_id: USER_ID,
                        payload: {
                          staff_updation: staffUpdationPayload
                        },
                        extras: {
                          find: {
                            id: userData.staff_id
                          }
                        }
                      };
                      this.staffService.updateStaff(updateBody).subscribe((updateResp) => {
                        sessionStorage.setItem("fcmAndAvailabilityUpdated", "true");
                        if (updateResp.success === 1 && updateResp.status_code === 200) {
                        } else {
                          console.error("Failed to update staff FCM token and is_available:", updateResp?.message);
                        }
                      }, (err) => {
                        sessionStorage.setItem("fcmAndAvailabilityUpdated", "true");
                        console.error("Error updating staff FCM token and is_available:", err);
                      });
                      const customerFetchBody = {
                        domain_name: DOMAIN_NAME,
                        user_id: USER_ID,
                        extras: {
                          find: {
                            id: userData.id
                          }
                        }
                      };
                      this.hotelenrollmenttabviewService.getLoginCustomerById(customerFetchBody).subscribe((custResp) => {
                        if (custResp.success === 1 && custResp.status_code === 200 && custResp.result.data.length > 0) {
                          const customer = custResp.result.data[0];
                          if (!Array.isArray(customer.fcm_token)) {
                            customer.fcm_token = [];
                          }
                          if (token !== null && token !== void 0 && token.trim() !== "") {
                            if (!customer.fcm_token.includes(token)) {
                              customer.fcm_token.push(token);
                            }
                          }
                          const customerUpdatePayload = {
                            fcm_token: customer.fcm_token
                          };
                          if (!isFcmUnavailable) {
                            customerUpdatePayload.is_available = true;
                          }
                          const customerUpdateBody = {
                            domain_name: DOMAIN_NAME,
                            user_id: USER_ID,
                            payload: {
                              customer_update: customerUpdatePayload
                            },
                            extras: {
                              find: {
                                id: userData.id
                              }
                            }
                          };
                          this.hotelenrollmenttabviewService.updateCustomerFcm(customerUpdateBody).subscribe((custUpdateResp) => {
                          }, (err) => {
                            console.error("Error updating customer FCM token for staff login:", err);
                          });
                        }
                      }, (err) => {
                        console.error("Error fetching customer document for staff login:", err);
                      });
                    } else {
                      console.error("Staff not found for ID:", userData.staff_id);
                      sessionStorage.setItem("fcmAndAvailabilityUpdated", "true");
                      sessionStorage.removeItem("CurrentTabFcmToken");
                      sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
                    }
                  }, (err) => {
                    console.error("Error fetching staff:", err);
                    sessionStorage.setItem("fcmAndAvailabilityUpdated", "true");
                    sessionStorage.removeItem("CurrentTabFcmToken");
                    sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
                  });
                } catch (err) {
                  console.error("Failed to get FCM token for staff:", err);
                  this.localService.set("isFcmUnavailable", "true");
                  sessionStorage.setItem("fcmAndAvailabilityUpdated", "true");
                  sessionStorage.removeItem("CurrentTabFcmToken");
                  sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
                }
              } else {
                this.localService.set("CustomerType", "Customer");
                this.localService.set("UserId", Number(userData.id));
                const memberId = userData.customer_member_id && userData.customer_member_id.trim() !== "" ? userData.customer_member_id.trim() : userData.member_id ? userData.member_id.trim() : null;
                if (!memberId || memberId === "undefined" || memberId === "null") {
                  this.loaderService.emitComplete();
                  this.alertService.error("Member ID is required", this.options);
                  this.alertClear();
                  return;
                }
                this.localService.set("MemberId", memberId);
              }
              this.authService.setExpiryTime((/* @__PURE__ */ new Date()).getTime() + resp2.access_token_expires_in * 1e3);
              this.authService.setRTokenExpireTime((/* @__PURE__ */ new Date()).getTime() + resp2.refresh_token_expires_in * 1e3);
              this.authService.setAccessToken(resp2.access_token);
              this.authService.setRefreshToken(resp2.refresh_token);
              this.localService.set("UserEmail", userData.email);
              this.localService.set("db_schema", userData.db_schema);
              this.localService.set("Password", String(this.loginForm.value.password));
              this.localService.set("Name", userData.first_name);
              this.localService.set("Status", userData.status);
              this.dbSchema = userData.db_schema;
              this.localService.set("domainName", DOMAIN_NAME);
              const role_id = userData.role_id;
              this.localService.set("roleId", role_id);
              const role_name = userData.role_name;
              this.localService.set("roleName", role_name);
              if (role_id) {
                yield this.getRoleById(role_id);
              }
              this.loaderService.emitComplete();
              if (userData.staff_employee_number != void 0) {
                this.router.navigate([this.getStaffLandingRoute()]);
              } else if (userData.customer_member_id) {
                this.router.navigate([`/edit-new-hotel/${userData.id}`]);
              } else {
                this.router.navigate(["/profile"]);
              }
              if (userData.staff_employee_number === void 0) {
                try {
                  const userId = this.localService.get("UserId");
                  sessionStorage.setItem("CurrentTabFcmToken", "pending");
                  sessionStorage.setItem("__CurrentTabFcmTokenPendingAt", String(Date.now()));
                  const token = yield this.pushService.requestPermissionAndGetToken(userId);
                  const isFcmUnavailable = !token || token.trim() === "";
                  this.localService.set("isFcmUnavailable", isFcmUnavailable ? "true" : "false");
                  if (isFcmUnavailable) {
                    sessionStorage.removeItem("CurrentTabFcmToken");
                    sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
                  }
                  const fetchBody = {
                    domain_name: DOMAIN_NAME,
                    user_id: USER_ID,
                    extras: {
                      find: { id: userData.id }
                    }
                  };
                  this.hotelenrollmenttabviewService.getLoginCustomerById(fetchBody).subscribe((resp3) => {
                    if (resp3.success === 1 && resp3.status_code === 200 && resp3.result.data.length > 0) {
                      const customer = resp3.result.data[0];
                      if (!Array.isArray(customer.fcm_token)) {
                        customer.fcm_token = [];
                      }
                      if (token !== null && token !== void 0 && token.trim() !== "") {
                        if (!customer.fcm_token.includes(token)) {
                          customer.fcm_token.push(token);
                        }
                        sessionStorage.setItem("CurrentTabFcmToken", token);
                        sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
                      }
                      localStorage.setItem("UserFcmTokens", JSON.stringify(customer.fcm_token));
                      const updateBody = {
                        domain_name: DOMAIN_NAME,
                        user_id: USER_ID,
                        payload: {
                          customer_update: {
                            fcm_token: customer.fcm_token
                          }
                        },
                        extras: {
                          find: { id: userData.id }
                        }
                      };
                      this.hotelenrollmenttabviewService.updateCustomerFcm(updateBody).subscribe((updateResp) => {
                        if (updateResp.success === 1 && updateResp.status_code === 200) {
                        } else {
                          console.error("Failed to update FCM token:", updateResp?.message);
                        }
                      }, (err) => {
                        console.error("Error updating customer FCM token:", err);
                      });
                    } else {
                      console.error("Customer not found for email:", this.loginForm.value.email);
                      sessionStorage.removeItem("CurrentTabFcmToken");
                      sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
                    }
                  }, (err) => {
                    console.error("Error fetching customer:", err);
                    sessionStorage.removeItem("CurrentTabFcmToken");
                    sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
                  });
                } catch (err) {
                  console.error("Failed to get FCM token:", err);
                  this.localService.set("isFcmUnavailable", "true");
                  sessionStorage.removeItem("CurrentTabFcmToken");
                  sessionStorage.removeItem("__CurrentTabFcmTokenPendingAt");
                }
              }
            } else {
              this.loaderService.emitComplete();
              const message = resp2?.message || "Something bad happened. Please try again!";
              this.alertService.error(message, this.options);
              this.alertClear();
            }
          }), (err) => {
            this.loaderService.emitComplete();
            if (err.error.statusCode === 500 || err.error.statusCode === 401) {
              this.alertService.error("Please enter a valid UserName/Password", this.options);
              this.loginErrorMessage = "Please enter a valid UserName/Password";
              this.alertClear();
            } else {
              this.alertService.error("Something bad happened. Please try again!", this.options);
              this.alertClear();
            }
          });
        } else {
          this.loaderService.emitComplete();
          const errorMessage = isEmailLogin ? "Email not found. Please signup first!" : "Employee ID not found.";
          this.alertService.error(errorMessage, this.options);
          this.alertClear();
        }
      }, (err) => {
        this.loaderService.emitComplete();
        this.alertService.error("Something went wrong while verifying user.", this.options);
        this.alertClear();
      });
    } else {
      this.validateForm = true;
    }
  }
  closeDeactivatedModal() {
    this.showDeactivatedModal = false;
    this.showPaymentOptions = false;
    localStorage.clear();
    this.login1();
  }
  initiatePaymentFlow() {
    return __async(this, null, function* () {
      if (!this.deactivatedUserData)
        return;
      const memberId = this.localService.get("MemberId");
      if (!memberId)
        return;
      try {
        const orderdata = yield this.paymentHelperService.getLastestOrderOfCustomer(memberId);
        let payment_split = [];
        if (orderdata && orderdata.payment_split) {
          payment_split = orderdata.payment_split;
        }
        const hasUnpaid = payment_split.some((cycle) => cycle.installments.some((inst) => inst.status === "Not Paid"));
        if (hasUnpaid) {
          yield this.paymentHelperService.payNow(this.deactivatedUserData, orderdata, null);
        } else {
          this.showPaymentOptions = true;
        }
      } catch (err) {
        console.error("Error in deactivated payment flow:", err);
      }
    });
  }
  executePaymentPlan() {
    return __async(this, null, function* () {
      if (!this.deactivatedUserData)
        return;
      try {
        yield this.paymentHelperService.payNow(this.deactivatedUserData, null, this.selectedIndex);
      } catch (err) {
        console.error("Error executing payment plan:", err);
      }
    });
  }
  getServiceById(callback) {
    const checkExistingServiceAvailbility = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          // Newly added for getting member id for customer type
          // customer_id: Number(this.localService.get('UserId'))
          member_id: this.localService.get("MemberId")
        }
      }
    };
    this.serviceDetails.getAllServices(checkExistingServiceAvailbility).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp) {
        this.servicedata = resp.result.data[0];
        this.servicedatalength = resp.result.data.length;
        this.checkExistingServiceChoosen = this.customerdata;
        if (this.servicedatalength === 0) {
          callback(false);
        } else {
          callback(true);
        }
      } else {
        callback(false);
      }
    }, (err) => {
      this.loaderService.emitComplete();
      if (err.error?.statusCode === 403) {
        this.alertService.error("Session Time Out! Please login Again", this.options);
        this.router.navigate(["/login"], { skipLocationChange: false });
      } else if (err.error?.message) {
        this.alertService.error(err.error.message, this.options);
      } else {
        this.alertService.error("Something bad happened. Please try again!", this.options);
      }
      callback(false);
    });
  }
  checkIfHierarchyExists() {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // Newly added for getting member id for customer type
            // customer_id: this.hotelId
            member_id: this.localService.get("MemberId")
          }
        }
      };
      this.hierarchyService.getAllHierarchy(requestBody).subscribe((resp) => {
        if (resp && resp.result && resp.result.data) {
          const hierarchydatalength = resp.result.data.length;
          if (hierarchydatalength === 0) {
            this.isHierarchyExist = false;
            resolve(false);
          } else {
            this.isHierarchyExist = true;
          }
        } else {
          resolve(false);
        }
      }, (err) => {
        if (err.error.statusCode === 403) {
          this.alertService.error("Session Time Out! Please login Again", this.options);
          this.router.navigate(["/login"], { skipLocationChange: false });
        } else if (err.error.message) {
          this.alertService.error(err.error.message, this.options);
        } else {
          this.alertService.error("Something bad happened. Please try again!", this.options);
        }
        reject(err);
      });
    });
  }
  getTechnicalInfoById(callback) {
    const checkExistingTechnicalInfoAvailbility = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          // Newly added for getting member id for customer type
          // : Number(this.localService.get('UserId'))
          member_id: this.localService.get("MemberId")
        }
      }
    };
    this.technicalInfoService.getAllTechnicalInfo(checkExistingTechnicalInfoAvailbility).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp) {
        this.technicalInfodata = resp.result.data[0];
        this.technicalInfodatalength = resp.result.data.length;
        this.checkExistingTechnicalInfoChoosen = this.customerdata;
        if (this.technicalInfodatalength === 0) {
          callback(false);
        } else {
          callback(true);
        }
      } else {
        callback(false);
      }
    }, (err) => {
      this.loaderService.emitComplete();
      if (err.error?.statusCode === 403) {
        this.alertService.error("Session Time Out! Please login Again", this.options);
        this.router.navigate(["/login"], { skipLocationChange: false });
      } else if (err.error?.message) {
        this.alertService.error(err.error.message, this.options);
      } else {
        this.alertService.error("Something bad happened. Please try again!", this.options);
      }
      callback(false);
    });
  }
  //to accept userData so we can access it here too
  getOrderById(userData) {
    const formatJson = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          // Newly added for getting member id for customer type
          // customer_id: Number(this.localService.get('UserId'))
          customer_member_id: this.localService.get("MemberId")
        }
      },
      pagination: false,
      paginationDetails: {
        limit: 0,
        pageSize: 10
      },
      sorting: true,
      sortingDetails: {
        sortfield: "",
        sortorder: -1
      }
    };
    this.hotelenrollmenttabviewService.orderDetailsGetById(formatJson).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp) {
        this.orderdata = resp.result.data[0];
        if (this.orderdata?.status === "Order Confirmed" || this.orderdata?.status === "Confirmed") {
          let maxTabReached = 4;
          this.localService.set("maxTabReached", 4);
        }
        this.router.navigate([`/edit-new-hotel/${userData.id}`], { skipLocationChange: false });
        this.appService.dbSchema = userData.db_schema;
      }
    }, (err) => {
      this.loaderService.emitComplete();
      if (err.error.statusCode === 403) {
        this.router.navigate([`/login`], { skipLocationChange: false });
      }
    });
  }
  getUserRolesAndAccess(userID) {
    return new Promise((resolve, reject) => {
      let jsonObj = {
        "domain_name": DOMAIN_NAME,
        "user_id": USER_ID,
        "extras": {
          "find": {
            "id": userID
          }
        }
      };
      this.appService.postApiCall(jsonObj, ENDPOINTS.GETBYID_ADMINUSERS).subscribe((resp) => {
        if (resp.success === 1 && resp.status_code === 200) {
          let respData = resp.result.data[0];
          let respNew = resp.result.data[0];
          let role_id = respData.role_id;
          this.localService.set("roleName", respData.role_name);
          this.localService.set("role_id", respData.role_id);
          const profile_image = respData.profile_image;
          const profile_name = respData.first_name + " " + respData.last_name;
          this.profileService.updateProfileImage(profile_image || "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/ChatGPT_Image_Jun_19__2026__01_25_37_PM.webp");
          this.profileService.updateProfileName(profile_name);
          this.userAccessService.userAccessList.DASHBOARD = {
            has_add_permission: true,
            has_edit_permission: true,
            has_read_permission: true,
            has_delete_permission: true
          };
          this.userAccessService.userAccessList.CUSTOMERS = {
            has_add_permission: true,
            has_edit_permission: true,
            has_read_permission: true,
            has_delete_permission: true
          };
          this.userAccessService.userAccessList.PAYMENT = {
            has_add_permission: true,
            has_edit_permission: true,
            has_read_permission: true,
            has_delete_permission: true
          };
          this.userAccessService.userAccessList.SYSTEMSETTINGS = {
            has_add_permission: true,
            has_edit_permission: true,
            has_read_permission: true,
            has_delete_permission: true
          };
          this.userAccessService.userAccessList.MARKETING = {
            has_add_permission: true,
            has_edit_permission: true,
            has_read_permission: true,
            has_delete_permission: true
          };
          this.userAccessService.userAccessList.USERACCESS = {
            has_add_permission: true,
            has_edit_permission: true,
            has_read_permission: true,
            has_delete_permission: true
          };
          this.userAccessService.userAccessList.DUEPAYMENTS = {
            has_add_permission: false,
            has_edit_permission: false,
            has_read_permission: true,
            has_delete_permission: false
          };
          this.userAccessService.setUserAccess(this.userAccessService.userAccessList);
          if (this.userAccessService.getUserAccess() !== null) {
            resolve(true);
          }
          {
            let roleObj = {
              "domain_name": DOMAIN_NAME,
              "user_id": USER_ID,
              "extras": {
                "find": {
                  "id": Number(role_id)
                }
              }
            };
            this.appService.postApiCall(roleObj, ENDPOINTS.GETBYID_ROLES).subscribe((resp2) => {
              this.loaderService.emitComplete();
              if (resp2.success === 1 && resp2.status_code === 200) {
                let respData1 = resp2.result.data[0];
                respData1.modules.forEach((element) => {
                  if (element.module_name === "DASHBOARD") {
                    this.userAccessService.userAccessList.DASHBOARD = element.permission;
                  } else if (element.module_name === "CUSTOMERS") {
                    this.userAccessService.userAccessList.CUSTOMERS = element.permission;
                  } else if (element.module_name === "PAYMENT") {
                    this.userAccessService.userAccessList.PAYMENT = element.permission;
                  } else if (element.module_name === "MARKETING") {
                    this.userAccessService.userAccessList.MARKETING = element.permission;
                  } else if (element.module_name === "SYSTEM SETTINGS") {
                    this.userAccessService.userAccessList.SYSTEMSETTINGS = element.permission;
                  } else if (element.module_name === "USER ACCESS") {
                    this.userAccessService.userAccessList.USERACCESS = element.permission;
                  } else if (element.module_name === "DUE PAYMENTS") {
                    this.userAccessService.userAccessList.DUEPAYMENTS = element.permission;
                  }
                });
                this.userAccessService.setUserAccess(this.userAccessService.userAccessList);
                if (this.userAccessService.getUserAccess() !== null) {
                  resolve(true);
                }
              }
            });
          }
        }
      });
    });
  }
  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }
  navigateToRegister() {
    this.router.navigate(["/bookings"]);
  }
  // Newly added 
  getOtp() {
    if (this.signupForm.valid) {
      const signupFormData = this.signupForm.value;
      this.getAllCustomers();
    } else {
      this.signupForm.markAllAsTouched();
    }
  }
  forgetPassword() {
    const enteredValue = this.loginForm.value.email?.trim();
    this.navigatingValue = enteredValue;
    if (!enteredValue) {
      this.alertService.error("Please enter Email / Employee ID", this.options);
      return;
    }
    let requestBody;
    const empIdPattern = /^[a-zA-Z]{2}[a-zA-Z0-9]*\d{8}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (enteredValue.includes("@")) {
      if (!emailPattern.test(enteredValue)) {
        this.alertService.error("Invalid Email format", this.options);
        return;
      }
      requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: { email: enteredValue }
        }
      };
    } else if (empIdPattern.test(enteredValue)) {
      requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: { staff_employee_number: enteredValue }
        }
      };
    } else {
      this.alertService.error("Invalid Email / Employee ID format", this.options);
      return;
    }
    this.hotellistService.getSignupAllCustomers(requestBody).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp.success === 1 && resp.status_code === 200) {
        if (resp.result.data.length > 0) {
          const userData = resp.result.data[0];
          const isStaffUser = userData.staff_employee_number != void 0;
          const isHotelDisabled = userData.hotel_enabled === false || userData.hotel_enabled === "false";
          const isStatusApproved = (userData.status || "").toLowerCase() === "approved";
          if (isHotelDisabled && (isStaffUser || isStatusApproved)) {
            this.isHotelOwner = !!userData.customer_member_id && userData.staff_employee_number == void 0;
            this.isHotelOwnerLogin = this.isHotelOwner && userData.inactive_type === "Subscription Expiry";
            this.deactivatedUserData = userData;
            this.showDeactivatedModal = true;
            return;
          }
          const isInactive = isStaffUser ? userData.is_staff_active === false || userData.is_staff_active === "false" : userData.is_active === false || userData.is_active === "false";
          if (isInactive) {
            let accountType = "user account";
            if (userData.staff_employee_number) {
              accountType = "staff profile";
            } else if (userData.customer_member_id) {
              accountType = "hotel account";
            }
            this.inactiveUserModalMessage = `Your ${accountType} is currently inactive. Please contact the administrator for assistance.`;
            this.showInactiveUserModal = true;
            return;
          }
          this.customerList = userData;
          this.forgot_phone_number = userData.phone_number;
          this.mail = resp.result.data[0].email;
          if (this.localService.get("CusromerType") === "Staff") {
            this.hotelId = resp.result.data[0].staff_id;
          } else {
            this.hotelId = resp.result.data[0].id;
          }
          this.hasEmailAndPhone = false;
          this.sendOTP(this.mail, Number(this.forgot_phone_number));
          this.forgotPassword = true;
          this.login = false;
          this.otp = true;
          history.pushState(null, "", location.href);
        } else {
          const errorMessage = enteredValue.includes("@") ? "Email not found. Please signup first!" : "Employee ID not found.";
          this.alertService.error(errorMessage, this.options);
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
  // getAllCustomers() {
  //   const email = String(this.signupForm.value.email);
  //   const phoneNumber = this.signupForm.value.phone_number;
  //   //console.log('Hello3')
  //   let requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID, //Default user id
  //     "extras": {
  //       "find": {
  //         email: email
  //         // phone_number: phoneNumber
  //       }
  //     }
  //   }
  //   this.hotellistService.getSignupAllCustomers(requestBody).subscribe(
  //     (resp: any) => {
  //       //console.log('Hello1')
  //       this.loaderService.emitComplete();
  //       if (resp.success === 1 && resp.status_code === 200) {
  //         if (resp.result.data.length > 0) {
  //           this.customerList = resp.result.data;
  //           //console.log(this.customerList);
  //           this.alertService.error("User already exists.Please login with your credentials.");
  //           this.signup = false;
  //           this.login = true;
  //         }
  //         else {
  //           this.signup = false;
  //           this.sendOTP(Number(phoneNumber));
  //           this.localStorageService.set('UserEamil', this.signupForm.value.email);
  //           this.localStorageService.set('UserPhoneNumber', this.signupForm.value.phone_number);
  //           this.phoneNumber = this.localStorageService.get('UserPhoneNumber');
  //           this.email = this.localStorageService.get('UserEamil');
  //           //console.log("User Phone Number: ", this.localStorageService.get('UserPhoneNumber'));
  //           //console.log("User Email: ", this.localStorageService.get('UserEamil'));
  //           this.alertService.success("OTP has been sent to your registered mobile number.");
  //           this.otp = true;
  //           // this.router.navigate([`/login`], { skipLocationChange: false });
  //         }
  //       }
  //     },
  //     (err: any) => {
  //       //console.log('Hello2')
  //       if (err.error.statusCode === 403) {
  //         this.alertService.error('Session Time Out! Please login Again', this.options)
  //         this.router.navigate([`/login`], { skipLocationChange: false });
  //       }
  //       else if (err.error.message) {
  //         this.alertService.error(err.error.message, this.options)
  //       }
  //       else {
  //         this.alertService.error('Something bad happened. Please try again!', this.options);
  //       }
  //     }
  //   )
  // }
  // getAllCustomers1() {
  //   const email = String(this.signupForm.value.email);
  //   const phoneNumber = this.signupForm.value.phone_number;
  //   let requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID, //Default user id
  //     "extras": {
  //       "find": {
  //         // email: email
  //         // phone_number: phoneNumber
  //       }
  //     }
  //   }
  //   this.hotellistservice.getSignupAllCustomers(requestBody).subscribe(
  //     (resp: any) => {
  //       this.loaderService.emitComplete();
  //       if (resp.success === 1 && resp.status_code === 200) {
  //         if (resp.result.data.length > 0) {
  //           this.customerList = resp.result.data;
  //           //console.log(this.customerList);
  //           this.alertService.error("User already exists with this email id. Please login with your credentials.", this.options);
  //           this.signup = false;
  //           this.login = true;
  //         }
  //         else {
  //           this.signup = true;
  //           this.login = true;
  //           this.sendOTP(Number(phoneNumber));
  //           this.localStorageService.set('UserEamil', this.signupForm.value.email);
  //           this.localStorageService.set('UserPhoneNumber', this.signupForm.value.phone_number);
  //           this.phoneNumber = this.localStorageService.get('UserPhoneNumber');
  //           this.email = this.localStorageService.get('UserEamil');
  //           //console.log("User Phone Number: ", this.localStorageService.get('UserPhoneNumber'));
  //           //console.log("User Email: ", this.localStorageService.get('UserEamil'));
  //           this.otp = true;
  //           // this.router.navigate([`/login`], { skipLocationChange: false });
  //         }
  //       }
  //     },
  //     (err: any) => {
  //       if (err.error.statusCode === 403) {
  //         this.alertService.error('Session Time Out! Please login Again', this.options)
  //         this.router.navigate([`/login`], { skipLocationChange: false });
  //       }
  //       else if (err.error.message) {
  //         this.alertService.error(err.error.message, this.options)
  //       }
  //       else {
  //         this.alertService.error('Something bad happened. Please try again!', this.options);
  //       }
  //     }
  //   )
  // }
  handleSignupError(err) {
    this.loaderService.emitComplete();
    if (err.error.statusCode === 403) {
      this.alertService.error("Session Time Out! Please login Again", this.options);
      this.router.navigate(["/login"], { skipLocationChange: false });
    } else if (err.error.message) {
      this.alertService.error(err.error.message, this.options);
    } else {
      this.alertService.error("Something bad happened. Please try again!", this.options);
    }
  }
  sendOTP(email, mobileNo) {
    return new Promise((resolve, reject) => {
      let requestData = {
        "domain_name": DOMAIN_NAME,
        "user_id": 1,
        "recipient_email": email,
        "recipient_mobile": String(mobileNo),
        "event": "OTP"
      };
      this.loginService.checkoutAPICall(ENDPOINTS.GENERATE_OTP, requestData).then((respData) => {
        let res = respData;
        if (res.success === 1) {
          this.reference_id = res.reference_id;
          this.alertService.success("OTP sent successfully to your email and mobile number.", this.options);
          resolve(true);
        } else {
          this.alertService.error("Failed to send OTP. Please try again!", this.options);
          resolve(false);
        }
      });
    });
  }
  resendOtp() {
    let targetedPhoneNumber = this.hasEmailAndPhone ? this.phoneNumber : this.forgot_phone_number;
    let targetedEmail = this.hasEmailAndPhone ? this.email : this.mail;
    this.alertClear();
    Object.keys(this.otpForm.controls).forEach((key) => {
      this.otpForm.controls[key].setValue("");
    });
    this.sendOTP(targetedEmail, targetedPhoneNumber);
  }
  onOtpKeyUp(event, index) {
    const input = event.target;
    const value = input.value;
    if (event.key === "Backspace") {
      if (!value && index > 0) {
        const prevInput = document.querySelectorAll("input")[index - 1];
        prevInput.focus();
      }
    } else if (value && index < this.otpArray.length - 1) {
      const nextInput = document.querySelectorAll("input")[index + 1];
      nextInput.focus();
    }
  }
  //For OTP empty space validation
  preventSpace(event) {
    if (event.key === " ") {
      event.preventDefault();
    }
  }
  allowOnlyNumbers(event) {
    const input = event.target;
    input.value = input.value.replace(/[^0-9]/g, "");
  }
  onPhoneInput(event) {
    let input = event.target;
    let value = input.value.toString();
    value = value.replace(/[^0-9]/g, "").slice(0, 20);
    if (value === "0") {
      value = "";
    }
    input.value = value;
    if (this.signupForm && this.signupForm.controls["phone_number"]) {
      this.signupForm.controls["phone_number"].setValue(value);
    }
  }
  verifyOTP(phoneNumber) {
    const otp = this.otpArray.map((i) => this.otpForm.get("otp" + i)?.value).join("");
    return new Promise((resolve, reject) => {
      let requestData = {
        "domain_name": DOMAIN_NAME,
        "user_id": 1,
        "reference_id": this.reference_id,
        "otp_code": otp
      };
      this.loginService.checkoutAPICall(ENDPOINTS.VERIFY_GENERATED_OTP, requestData).then((respdata) => {
        let res = respdata;
        if (res.success === 1) {
          resolve({ status: true, msg: res.message });
          this.alertService.success("OTP verified successfully!", this.options);
          this.alertClear();
          this.otp = false;
          this.password = true;
          history.pushState(null, "", location.href);
        } else {
          resolve({ status: false, msg: res.message });
          this.alertService.error("OTP verification failed!", this.options);
          this.alertClear();
        }
      });
    });
  }
  forgotpasswordOtp() {
    const otp = this.otpArray.map((i) => this.otpForm.get("otp" + i)?.value).join("");
    return new Promise((resolve, reject) => {
      let requestData = {
        "domain_name": DOMAIN_NAME,
        "user_id": 1,
        "reference_id": this.reference_id,
        "otp_code": otp
      };
      this.loginService.checkoutAPICall(ENDPOINTS.VERIFY_GENERATED_OTP, requestData).then((respdata) => {
        let res = respdata;
        if (res.success === 1) {
          resolve({ status: true, msg: res.message });
          this.alertService.success("OTP verified successfully!", this.options);
          this.alertClear();
          this.otp = false;
          this.password = true;
          history.pushState(null, "", location.href);
        } else {
          resolve({ status: false, msg: res.message });
          this.alertService.error(res.message || "OTP verification failed!", this.options);
        }
      });
    });
  }
  showPassword(pass) {
    if (pass == "login") {
      this.passwordVisible = !this.passwordVisible;
    } else if (pass == "new") {
      this.showNewPswd = !this.showNewPswd;
    } else if (pass == "confirm") {
      this.showconfirmPswd = !this.showconfirmPswd;
    }
  }
  setPassword() {
    if (this.passwordForm.valid) {
      const passwordFormData = this.passwordForm.value;
      const { new_password, confirm_password } = passwordFormData;
      if (new_password !== confirm_password) {
        this.alertService.error("Confirm password does not match", this.options);
        this.alertClear();
        return;
      }
      this.passwordData = this.passwordForm.value.new_password;
      this.customerCreate();
    } else {
      this.passwordForm.markAllAsTouched();
    }
  }
  setNewPassword() {
    if (this.passwordForm.valid) {
      const passwordFormData = this.passwordForm.value;
      const { new_password, confirm_password } = passwordFormData;
      if (new_password !== confirm_password) {
        this.alertService.error("Confirm password does not match", this.options);
        this.alertClear();
        return;
      }
      this.passwordData = this.passwordForm.value.new_password;
      this.resetNewPassword();
    } else {
      this.passwordForm.markAllAsTouched();
    }
  }
  customerCreate() {
    return __async(this, null, function* () {
      this.isLoggingIn = true;
      return new Promise((resolve, reject) => {
        let customerObject = {
          country_code: this.countryCode || "+91",
          phone_number: this.phoneNumber,
          email: String(this.email),
          password: String(this.passwordData),
          password_to_customer: String(this.passwordData),
          status: "pending",
          send_email: true,
          send_welcome_email: false,
          send_welcome_sms: false,
          property_details: {
            property_address: {
              property_address: "",
              property_city: "Chennai",
              property_country: "India",
              property_doorno: "",
              property_gst: "",
              property_location: "",
              property_pan: "",
              property_size: "01-50 Rooms",
              property_state: "Tamil Nadu"
            }
          }
        };
        let requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            customer_creation: customerObject
          }
        };
        this.hotelenrollmenttabviewService.addCustomerSignup(requestBody).subscribe((resp) => __async(this, null, function* () {
          this.loaderService.emitComplete();
          if (resp) {
            if (resp.success === 1 && resp.status_code === 200) {
              this.customerdata = resp.result.data[0];
              this.authService.setExpiryTime((/* @__PURE__ */ new Date()).getTime() + resp.access_token_expires_in * 1e3);
              this.authService.setRTokenExpireTime((/* @__PURE__ */ new Date()).getTime() + resp.refresh_token_expires_in * 1e3);
              this.authService.setAccessToken(resp.access_token);
              this.authService.setRefreshToken(resp.refresh_token);
              this.localService.set("UserEmail", this.customerdata.email);
              this.localService.set("UserId", this.customerdata.id);
              this.localService.set("Password", this.passwordForm.value.new_password);
              this.localService.set("CustomerType", "Customer");
              this.localService.set("domainName", DOMAIN_NAME);
              try {
                this.localStorageService.remove("loggedOut");
              } catch (e) {
                try {
                  this.localService.remove("loggedOut");
                } catch (err) {
                }
              }
              try {
                const userId = this.localService.get("UserId");
                const token = yield this.pushService.requestPermissionAndGetToken(userId);
                if (!Array.isArray(this.customerdata.fcm_token)) {
                  this.customerdata.fcm_token = [];
                }
                if (token !== null && token !== void 0 && token.trim() !== "") {
                  this.customerdata.fcm_token.push(token);
                }
                const updateBody = {
                  domain_name: DOMAIN_NAME,
                  user_id: USER_ID,
                  payload: {
                    customer_update: {
                      fcm_token: this.customerdata.fcm_token,
                      property_details: {
                        property_address: {
                          property_address: "",
                          property_city: "Chennai",
                          property_country: "India",
                          property_doorno: "",
                          property_gst: "",
                          property_location: "",
                          property_pan: "",
                          property_size: "01-50 Rooms",
                          property_state: "Tamil Nadu"
                        }
                      },
                      organization_id: this.customerdata.organization_id,
                      store_id: this.customerdata.store_id,
                      id: this.customerdata.id
                    }
                  },
                  extras: {
                    find: { id: this.customerdata.id }
                  }
                };
                const fcmUpdated = yield new Promise((resolve2) => {
                  this.hotelenrollmenttabviewService.updateCustomercFcmToken(updateBody).subscribe((updateResp) => {
                    if (updateResp.success === 1 && updateResp.status_code === 200) {
                      resolve2(true);
                    } else {
                      console.error("Failed to save FCM token:", updateResp?.message);
                      resolve2(false);
                    }
                  }, (err) => {
                    console.error("Error updating customer FCM token:", err);
                    resolve2(false);
                  });
                });
                if (fcmUpdated) {
                  yield this.getCustomerById(this.customerdata.id);
                  const memberId = this.customerdata.customer_member_id && this.customerdata.customer_member_id.trim() !== "" ? this.customerdata.customer_member_id.trim() : this.customerdata.member_id ? this.customerdata.member_id.trim() : null;
                  if (!memberId || memberId === "undefined" || memberId === "null") {
                    this.isLoggingIn = false;
                    this.loaderService.emitComplete();
                    this.alertService.error("Member ID is required", this.options);
                    this.alertClear();
                    return;
                  }
                  const createdRole = yield this.createAdminRole(this.customerdata);
                  const role_id = createdRole.id;
                  const role_name = createdRole.name;
                  yield this.updateCustomerRole(this.customerdata.id, role_id, role_name);
                  const customerRoleId = role_id;
                  this.localService.set("roleId", customerRoleId);
                  this.localService.set("roleName", role_name);
                  if (customerRoleId !== null && customerRoleId !== void 0 && customerRoleId !== "" && customerRoleId !== "undefined" && customerRoleId !== "null") {
                    yield this.getRoleById(role_id);
                  }
                  this.sendEmail(this.customerdata);
                  this.sendMessage(this.customerdata);
                }
              } catch (err) {
                console.error("FCM token request failed:", err);
              }
              this.hotelenrollmenttabviewService.clearAdminFormEvent();
              this.alertService.success(resp.message, this.options);
              this.alertClear();
              this.isLoggingIn = false;
              this.router.navigate([`/edit-new-hotel/${this.customerdata.id}`]);
            } else if (resp.success === 0) {
              this.isLoggingIn = false;
              if (resp.message) {
                this.alertService.error(resp.message, this.options);
                this.alertClear();
              }
            } else if (resp.message && resp.status_code !== 200) {
              this.isLoggingIn = false;
              this.alertService.error(resp.message, this.options);
              this.alertClear();
            } else {
              this.isLoggingIn = false;
              this.alertService.error("Something bad happened. Please try again!", this.options);
              this.alertClear();
            }
          }
        }), (err) => {
          this.isLoggingIn = false;
          this.loaderService.emitComplete();
          if (err.error.statusCode === 403) {
            this.alertService.error("Session Time Out! Please login Again", this.options);
            this.alertClear();
            this.router.navigate([`/login`], { skipLocationChange: false });
          } else if (err.error.message) {
            this.alertService.error(err.error.message, this.options);
            this.alertClear();
          } else {
            this.alertService.error("Something bad happened. Please try again!", this.options);
            this.alertClear();
          }
        });
      });
    });
  }
  alertClear() {
    setTimeout(() => {
      this.alertService.clear();
    }, 6e3);
  }
  // Newly added for processing / delivered
  getAllStaffIds(staffId, department, memberId) {
    const find = (Array.isArray(department) ? !department.includes("Default") : department !== "Default" && !!department) ? { member_id: memberId, "hierarchy.department": department } : { member_id: memberId };
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      "extras": {
        "find": find
      }
    };
    this.taskManagementService.getAllStaves(requestBody).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp?.success === 1 && resp.status_code === 200) {
        const allStaff = resp.result.data;
        const collectedIds = [];
        const allLowerIds = [];
        const traverse = (currentId) => {
          const children = allStaff.filter((s) => Array.isArray(s.higher_level_officer) && s.higher_level_officer.some((officer) => officer?.id === currentId));
          if (children.length === 0) {
            const currentStaff = allStaff.find((s) => s.id === currentId);
            if (currentStaff && currentStaff.at_desk === false && !collectedIds.includes(currentStaff.id)) {
              collectedIds.push(currentStaff.id);
            }
            return;
          }
          children.forEach((child) => {
            if (!allLowerIds.includes(child.id)) {
              allLowerIds.push(child.id);
            }
            traverse(child.id);
          });
        };
        traverse(staffId);
        this.localService.set("baseStaffIds", JSON.stringify(collectedIds));
        this.localService.set("allLowerStaffIds", JSON.stringify(allLowerIds));
      } else {
        const message = resp?.message || "Something bad happened. Please try again!";
        this.alertService.error(message, this.options);
      }
    }, (err) => {
      this.loaderService.emitComplete();
      const errorMsg = err?.error?.message || "Something bad happened. Please try again!";
      this.alertService.error(errorMsg, this.options);
      if (err?.error?.statusCode === 403) {
        this.router.navigate(["/login"], { skipLocationChange: false });
      }
    });
  }
  /* sendEmail(customerData: any) {
    const payload = {
      username: customerData.first_name,
      email: customerData.email,
      name: customerData.first_name,
      domain_name: 'https://www.guestezee.com'
    };
    this.loginService.sendWelcomeEmail(payload).subscribe({
      next: (res) => {
        console.log('Email API response:', res);
        // Newly added for email updation
        if (res && (res.success === 1)) {
          const updateBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            extras: {
              find: {
                id: customerData.id
              }
            },
            payload: {
              customer_update: {
                send_welcome_email: true
              }
            }
          };
          this.hotelenrollmenttabviewService.updateCustomercFcmToken(updateBody).subscribe({
            next: (updateResp: any) => {
              if (updateResp.success === 1 && updateResp.status_code === 200) {
                console.log('Successfully updated send_welcome_email to true');
              } else {
                console.error('Failed to update send_welcome_email:', updateResp?.message);
              }
            },
            error: (err: any) => {
              console.error('Error updating send_welcome_email:', err);
            }
          });
        }
        else {
          console.error('Failed to send email:', res?.message);
        }
        // End of newly added code for email updation
      },
      error: (err) => {
        console.error('Email API error:', err);
      }
    });
  } */
  sendEmail(customerData) {
    const payload = {
      "domain_name": "https://www.guestezee.com",
      "user_id": USER_ID,
      "payload": {
        // "to": customerData.email,
        "customer_member_id": customerData.customer_member_id,
        "template_code": "admin_welcome_email"
      }
    };
    this.loginService.sendWelcomeEmail(payload).subscribe({
      next: (res) => {
        if (res && res.success === 1) {
          const updateBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            extras: {
              find: {
                id: customerData.id
              }
            },
            payload: {
              customer_update: {
                send_welcome_email: true
              }
            }
          };
          this.hotelenrollmenttabviewService.updateCustomercFcmToken(updateBody).subscribe({
            next: (updateResp) => {
              if (updateResp.success === 1 && updateResp.status_code === 200) {
              } else {
                console.error("Failed to update send_welcome_email:", updateResp?.message);
              }
            },
            error: (err) => {
              console.error("Error updating send_welcome_email:", err);
            }
          });
        } else {
          console.error("Failed to send email:", res?.message);
        }
      },
      error: (err) => {
        console.error("Email API error:", err);
      }
    });
  }
  sendMessage(customerData) {
    const payload = {
      // username: customerData.first_name,
      // email: customerData.email,
      // name: customerData.first_name,
      "domain_name": "https://www.guestezee.com",
      "customer_member_id": customerData.customer_member_id,
      "templateCode": "enrollment",
      "user_id": 1
    };
    this.loginService.sendWelcomeSMS(payload).subscribe({
      next: (res) => {
        if (res && res.success === 1) {
          const updateBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            extras: {
              find: {
                id: customerData.id
              }
            },
            payload: {
              customer_update: {
                send_welcome_sms: true
              }
            }
          };
          this.hotelenrollmenttabviewService.updateCustomercFcmToken(updateBody).subscribe({
            next: (updateResp) => {
              if (updateResp.success === 1 && updateResp.status_code === 200) {
              } else {
                console.error("Failed to update send_welcome_sms:", updateResp?.message);
              }
            },
            error: (err) => {
              console.error("Error updating send_welcome_sms:", err);
            }
          });
        } else {
          console.error("Failed to send sms:", res?.message);
        }
      },
      error: (err) => {
        console.error("Email API error:", err);
      }
    });
  }
  // Newly added for role access
  getRoleById(id) {
    return new Promise((resolve) => {
      const memberId = this.localStorageService.get("MemberId");
      const find = { id: Number(id) };
      if (memberId && memberId !== "null" && memberId !== "undefined") {
        find.member_id = memberId;
      }
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: { find }
      };
      this.roleListingService.getAllRoles(requestBody).subscribe({
        next: (response) => {
          if (response?.success === 1 && response?.result?.data?.length > 0) {
            const role = response.result.data[0];
            this.localStorageService.set("roleModules", JSON.stringify(role.modules || []));
            resolve();
            return;
          }
          if (find.member_id) {
            const fallbackBody = {
              domain_name: DOMAIN_NAME,
              user_id: USER_ID,
              extras: { find: { id: Number(id) } }
            };
            this.roleListingService.getAllRoles(fallbackBody).subscribe({
              next: (fallbackResp) => {
                if (fallbackResp?.success === 1 && fallbackResp?.result?.data?.length > 0) {
                  const role = fallbackResp.result.data[0];
                  this.localStorageService.set("roleModules", JSON.stringify(role.modules || []));
                } else {
                  console.error("No roles found:", fallbackResp?.message);
                }
                resolve();
              },
              error: () => resolve()
            });
          } else {
            console.error("No roles found:", response?.message);
            resolve();
          }
        },
        error: () => {
          resolve();
        }
      });
    });
  }
  /** First sidebar route Staff is allowed to open based on roleModules. */
  getStaffLandingRoute() {
    try {
      const stored = this.localStorageService.get("roleModules");
      const modules = stored ? typeof stored === "string" ? JSON.parse(stored) : stored : [];
      const hasPerm = (name) => {
        const mod = (modules || []).find((m) => (m.module_name || "").toUpperCase() === name);
        const p = mod?.permission;
        return !!(p && (p.has_read_permission || p.has_add_permission || p.has_edit_permission || p.has_delete_permission));
      };
      if (hasPerm("DASHBOARD"))
        return "/dashboard";
      if (hasPerm("HOTELS"))
        return "/hotel-list";
      if (hasPerm("TASK MANAGEMENT"))
        return "/task-management";
      if (hasPerm("BOOKINGS"))
        return "/bookings";
      if (hasPerm("GUESTS"))
        return "/guests-list";
      if (hasPerm("USER ACCESS"))
        return "/role-list";
      if (hasPerm("SYSTEM SETTINGS"))
        return "/settings";
      if (hasPerm("PAYMENT"))
        return "/payment-details";
      if (hasPerm("OUTLETS"))
        return "/outlet-list";
      if (hasPerm("FEATURES"))
        return "/features";
    } catch {
    }
    return "/profile";
  }
  getCustomerById(hotelId) {
    return new Promise((resolve, reject) => {
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            id: hotelId
          }
        }
      };
      this.hotelenrollmenttabviewService.getLoginCustomerById(requestBody).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp) {
          this.customerdata = resp.result.data[0];
          const memberId = this.customerdata.customer_member_id && this.customerdata.customer_member_id.trim() !== "" ? this.customerdata.customer_member_id.trim() : this.customerdata.member_id ? this.customerdata.member_id.trim() : null;
          this.localService.set("MemberId", memberId);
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
  createAdminRole(customer) {
    return __async(this, null, function* () {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        payload: {
          role_creation: {
            name: "Admin",
            is_standard: true,
            is_active: true,
            member_id: customer.customer_member_id,
            modules: this.getAllAccessModules()
          }
        }
      };
      return yield new Promise((resolve, reject) => {
        this.roleService.postApiCall(requestBody, ENDPOINTS.CREATE_ROLES).subscribe((resp) => {
          this.loaderService.emitComplete();
          if (resp) {
            if (resp.success === 1 && resp.status_code === 200) {
              resolve(resp.result.data[0]);
            } else if (resp.success === 0) {
              if (resp.message) {
                this.alertService.error(resp.message, this.options);
              }
              resolve(false);
            } else if (resp.message && resp.status_code !== 200) {
              this.alertService.error(resp.message, this.options);
              resolve(false);
            } else {
              this.alertService.error("Something bad happened. Please try again!", this.options);
              resolve(false);
            }
          } else {
            this.alertService.error("Something bad happened. Please try again!", this.options);
            resolve(false);
          }
        }, (err) => {
          this.loaderService.emitComplete();
          if (err?.error?.statusCode === 403) {
            this.alertService.error("Session Time Out! Please login Again", this.options);
          } else if (err?.error?.message) {
            this.alertService.error(err.error.message, this.options);
          } else {
            this.alertService.error("Something bad happened. Please try again!", this.options);
          }
          resolve(false);
        });
      });
    });
  }
  getAllAccessModules() {
    const moduleNames = [
      "DASHBOARD",
      "PAYMENT",
      "SYSTEM SETTINGS",
      "USER ACCESS",
      "HOTELS",
      "TASK MANAGEMENT",
      "BOOKINGS",
      "GUESTS",
      "OUTLETS",
      // 'RESTAURANTS',
      "FEATURES",
      "DUE PAYMENTS"
    ];
    return moduleNames.map((name) => {
      const isDuePayments = name === "DUE PAYMENTS";
      return {
        module_name: name,
        permission: {
          has_add_permission: isDuePayments ? false : true,
          has_edit_permission: isDuePayments ? false : true,
          has_read_permission: true,
          has_delete_permission: isDuePayments ? false : true
        }
      };
    });
  }
  updateCustomerRole(customerId, roleId, roleName) {
    return __async(this, null, function* () {
      const updateBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            id: customerId
          }
        },
        payload: {
          customer_update: {
            role_id: roleId,
            role_name: roleName
          }
        }
      };
      return yield new Promise((resolve) => {
        this.hotelenrollmenttabviewService.updateCustomercFcmToken(updateBody).subscribe((resp) => {
          if (resp.success === 1 && resp.status_code === 200) {
            resolve(true);
          } else {
            console.error("Failed to update customer role:", resp?.message);
            resolve(false);
          }
        }, (err) => {
          console.error("Error updating customer role:", err);
          resolve(false);
        });
      });
    });
  }
  // Newly added & commented for updating fcm toke, few values in local, getting member id, get role acces after setting new password
  /*  resetNewPassword() {
     this.localService.set('UserId', this.hotelId);
     const resetRequest = {
       domain_name: DOMAIN_NAME,
       user_id: USER_ID,
       extras: {
         find: {
           username: String(this.forgot_phone_number)
         }
       },
       payload: {
         update: {
           password: this.passwordForm.value.new_password
         }
       }
     };
     this.loginService.checkoutAPICall(ENDPOINTS.RESET_PASSWORD, resetRequest).then(resetResp => {
       const resetRes: any = resetResp;
       if (resetRes.success === 1 && resetRes.status_code === 200) {
         this.alertService.success("Password reset successfully!", this.options);
         this.alertClear();
         this.localService.set('Password', this.passwordForm.value.new_password);
         // Newly added for email/staff employee number
         // this.router.navigate([`/edit-new-hotel/${this.hotelId}`], { skipLocationChange: false });
         // checking whether it's staff or customer
         const enteredValue = this.navigatingValue || '';
         const empIdPattern = /^[A-Z]{4}\d{8}$/; // Staff ID format (INTN00235123)
         if (empIdPattern.test(enteredValue)) {
           // Staff → Go to task-management
           this.router.navigate([`/task-management`], { skipLocationChange: false });
         } else {
           // Customer → Go to edit-new-hotel
           this.router.navigate([`/edit-new-hotel/${this.hotelId}`], { skipLocationChange: false });
         }
       } else {
         this.alertService.error(resetRes.message || "Failed to reset password.");
         this.alertClear();
       }
     }).catch(err => {
       this.alertService.error("Something went wrong during password reset.", this.options);
       this.alertClear();
     });
   } */
  // async resetNewPassword(): Promise<void> {
  //   this.localService.set('UserId', this.hotelId);
  //   const resetRequest = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: {
  //       find: {
  //         username: String(this.forgot_phone_number)
  //       }
  //     },
  //     payload: {
  //       update: {
  //         password: this.passwordForm.value.new_password,
  //         password_to_customer: this.passwordForm.value.new_password
  //       }
  //     }
  //   };
  //   this.loginService.checkoutAPICall(ENDPOINTS.RESET_PASSWORD, resetRequest).then(async resetResp => {
  //     const resetRes: any = resetResp;
  //     if (resetRes.success === 1 && resetRes.status_code === 200) {
  //       this.alertService.success("Password reset successfully!", this.options);
  //       this.alertClear();
  //       this.localService.set('Password', this.passwordForm.value.new_password);
  //       // Determine if staff or customer based on navigatingValue
  //       const enteredValue = this.navigatingValue || '';
  //       const isEmailLogin = enteredValue.includes('@');
  //       const empIdPattern = /^[A-Z]{4}\d{8}$/;
  //       const isStaff = empIdPattern.test(enteredValue);
  //       // Re-fetch user data to get fresh details (same as signIn does)
  //       const fetchBody = {
  //         domain_name: DOMAIN_NAME,
  //         user_id: USER_ID,
  //         extras: {
  //           find: isEmailLogin
  //             ? { email: enteredValue }
  //             : { staff_employee_number: enteredValue }
  //         }
  //       };
  //       this.hotellistService.getSignupAllCustomers(fetchBody).subscribe(
  //         async (resp: any) => {
  //           if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
  //             const userData = resp.result.data[0];
  //             if (isStaff) {
  //               // ── Staff post-reset logic ──
  //               this.notificationService.clearAll();
  //               this.localService.set('CustomerType', 'Staff');
  //               this.localService.set('StaffData', JSON.stringify(userData));
  //               this.localService.set('hierarchy', JSON.stringify(userData.hierarchy));
  //               this.localService.set('UserId', Number(userData.staff_id));
  //               this.localService.set('CustomerId', Number(userData.id));
  //               this.localService.set('MemberId', userData.member_id);
  //               // Newly commented because no need of fo desk 
  //               // this.localService.set('frontOfficeDeskStaff', userData.front_office_desk);
  //               // End of newly commented code
  //               this.localService.set('domainName', DOMAIN_NAME);
  //               this.localService.set('Name', userData.first_name);
  //               // Staff hierarchy-based IDs
  //               const member = userData.member_id;
  //               const department = userData?.hierarchy?.map((item: any) => item.department);
  //               this.getAllStaffIds(userData.staff_id, department, member);
  //               // Update FCM token for staff
  //               try {
  //                 const userId: any = this.localService.get('UserId');
  //                 const token = await this.pushService.requestPermissionAndGetToken(userId);
  //                 const staffFetchBody = {
  //                   domain_name: DOMAIN_NAME,
  //                   user_id: USER_ID,
  //                   extras: { find: { id: userData.staff_id } }
  //                 };
  //                 this.taskManagementService.getAllStaves(staffFetchBody).subscribe(
  //                   (staffResp: any) => {
  //                     if (staffResp.success === 1 && staffResp.status_code === 200 && staffResp.result.data.length > 0) {
  //                       const staff = staffResp.result.data[0];
  //                       if (!Array.isArray(staff.fcm_token)) { staff.fcm_token = []; }
  //                       staff.fcm_token.push(token);
  //                       const updateBody = {
  //                         domain_name: DOMAIN_NAME,
  //                         user_id: USER_ID,
  //                         payload: { staff_updation: { fcm_token: staff.fcm_token } },
  //                         extras: { find: { id: userData.staff_id } }
  //                       };
  //                       this.staffService.updateStaff(updateBody).subscribe(
  //                         (updateResp: any) => {
  //                           if (!(updateResp.success === 1 && updateResp.status_code === 200)) {
  //                             console.error('Failed to update staff FCM token:', updateResp?.message);
  //                           }
  //                         },
  //                         (err: any) => { console.error('Error updating staff FCM token:', err); }
  //                       );
  //                     }
  //                   },
  //                   (err: any) => { console.error('Error fetching staff for FCM update:', err); }
  //                 );
  //               } catch (err) {
  //                 console.error('Failed to get FCM token for staff:', err);
  //               }
  //               // Navigate staff to task-management
  //               this.router.navigate(['/task-management'], { skipLocationChange: false });
  //             }
  //             else {
  //               // ── Customer post-reset logic ──
  //               this.localService.set('CustomerType', 'Customer');
  //               this.localService.set('UserId', Number(userData.id));
  //               const memberId = userData.customer_member_id ? userData.customer_member_id : userData.member_id;
  //               this.localService.set('MemberId', memberId);
  //               this.localService.set('domainName', DOMAIN_NAME);
  //               this.localService.set('Name', userData.first_name);
  //               this.localService.set('UserEmail', userData.email);
  //               this.localService.set('db_schema', userData.db_schema);
  //               this.dbSchema = userData.db_schema;
  //               // Role details
  //               const role_id = userData.role_id;
  //               const role_name = userData.role_name;
  //               this.localService.set('roleId', role_id);
  //               this.localService.set('roleName', role_name);
  //               if (role_id) {
  //                 this.getRoleById(role_id);
  //               }
  //               // Update FCM token for customer
  //               try {
  //                 const userId: any = this.localService.get('UserId');
  //                 const token = await this.pushService.requestPermissionAndGetToken(userId);
  //                 const customerFetchBody = {
  //                   domain_name: DOMAIN_NAME,
  //                   user_id: USER_ID,
  //                   extras: {
  //                     find: isEmailLogin
  //                       ? { email: enteredValue }
  //                       : { staff_employee_number: enteredValue }
  //                   }
  //                 };
  //                 this.hotellistService.getSignupAllCustomers(customerFetchBody).subscribe(
  //                   (fcmResp: any) => {
  //                     if (fcmResp.success === 1 && fcmResp.status_code === 200 && fcmResp.result.data.length > 0) {
  //                       const customer = fcmResp.result.data[0];
  //                       if (!Array.isArray(customer.fcm_token)) { customer.fcm_token = []; }
  //                       customer.fcm_token.push(token);
  //                       const updateBody = {
  //                         domain_name: DOMAIN_NAME,
  //                         user_id: USER_ID,
  //                         payload: { customer_update: { fcm_token: customer.fcm_token } },
  //                         extras: {
  //                           find: isEmailLogin
  //                             ? { email: enteredValue }
  //                             : { staff_employee_number: enteredValue }
  //                         }
  //                       };
  //                       this.hotelenrollmenttabviewService.updateCustomerFcm(updateBody).subscribe(
  //                         (updateResp: any) => {
  //                           if (!(updateResp.success === 1 && updateResp.status_code === 200)) {
  //                             console.error('Failed to update FCM token:', updateResp?.message);
  //                           }
  //                         },
  //                         (err: any) => { console.error('Error updating customer FCM token:', err); }
  //                       );
  //                     }
  //                   },
  //                   (err: any) => { console.error('Error fetching customer for FCM update:', err); }
  //                 );
  //               } catch (err) {
  //                 console.error('Failed to get FCM token for customer:', err);
  //               }
  //               // Navigate customer based on customer_member_id
  //               if (userData.customer_member_id) {
  //                 this.router.navigate([`/edit-new-hotel/${userData.id}`], { skipLocationChange: false });
  //               } else {
  //                 this.router.navigate(['/profile'], { skipLocationChange: false });
  //               }
  //             }
  //           }
  //         },
  //         (err: any) => {
  //           console.error('Error re-fetching user after password reset:', err);
  //         }
  //       );
  //     } else {
  //       this.alertService.error(resetRes.message || "Failed to reset password.");
  //       this.alertClear();
  //     }
  //   }).catch(err => {
  //     this.alertService.error("Something went wrong during password reset.", this.options);
  //     this.alertClear();
  //   });
  // }
  // Newly commanding & updating for port change
  /*   getAllCustomers() {
      const email = String(this.signupForm.value.email);
      const phoneNumber = String(this.signupForm.value.phone_number);
      // First check for email
      const emailRequestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: { email: email }
        }
      };
      this.hotellistService.getSignupAllCustomers(emailRequestBody).subscribe(
        (emailResp: any) => {
          const emailExists = emailResp.success === 1 && emailResp.status_code === 200 && emailResp.result.data.length > 0;
          // Now check for phone number
          const phoneRequestBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            extras: {
              find: { phone_number: phoneNumber }
            }
          }
          this.hotellistService.getSignupAllCustomers(phoneRequestBody).subscribe(
            (phoneResp: any) => {
              this.loaderService.emitComplete();
              const phoneExists = phoneResp.success === 1 && phoneResp.status_code === 200 && phoneResp.result.data.length > 0;
              if (emailExists || phoneExists) {
                this.alertService.error("User with this email or phone number already exists. Please login.", this.options);
                this.alertClear();
                this.signup = false;
                this.login = true;
              } else {
                this.signup = false;
                this.hasEmailAndPhone = true;
                this.sendOTP(Number(phoneNumber));
                this.localStorageService.set('UserEmail', email);
                this.localStorageService.set('UserPhoneNumber', phoneNumber);
                this.phoneNumber = phoneNumber;
                this.email = email;
                // this.alertService.success("OTP has been sent to your mobile number.", this.options);
                this.alertClear();
                this.otp = true;
                // Newly added for browser back button
                history.pushState(null, '', location.href);
              }
            },
            (err: any) => this.handleSignupError(err)
          );
        },
        (err: any) => this.handleSignupError(err)
      );
    } */
  getAllCustomers() {
    const email = String(this.signupForm.value.email);
    const phoneNumber = String(this.signupForm.value.phone_number);
    const countryCode = String(this.signupForm.value.country_code || "+91");
    const emailRequestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: { email }
      }
    };
    this.hotellistService.getSignupAllCustomers(emailRequestBody).subscribe((emailResp) => {
      const emailExists = emailResp.success === 1 && emailResp.status_code === 200 && emailResp.result.data.length > 0;
      if (emailExists) {
        this.alertService.error("User with this email already exists. Please login.", this.options);
        this.alertClear();
        this.signup = false;
        this.login = true;
        this.signupForm.reset({ country_code: "+91" });
        this.otpForm.reset();
      } else {
        this.signup = false;
        this.hasEmailAndPhone = true;
        this.countryCode = countryCode;
        this.sendOTP(email, phoneNumber);
        this.localStorageService.set("UserEmail", email);
        this.localStorageService.set("UserPhoneNumber", phoneNumber);
        this.localStorageService.set("UserCountryCode", countryCode);
        this.phoneNumber = phoneNumber;
        this.email = email;
        this.alertClear();
        this.otp = true;
        history.pushState(null, "", location.href);
      }
    }, (err) => this.handleSignupError(err));
  }
  /*   login1() {
    this.signup = false;
    this.login = true;
    this.otp = false;
  } */
  login1() {
    this.signup = false;
    this.login = true;
    this.otp = false;
    this.password = false;
    this.forgotPassword = false;
    this.signupForm.reset({ country_code: "+91" });
    this.otpForm.reset();
    if (this.passwordForm) {
      this.passwordForm.reset();
    }
    this.alertService.clear();
  }
  /*  signUp() {
     this.login = false;
     this.signup = true;
     this.otp = false;
     // Newly added for browser back button
     history.pushState(null, '', location.href);
   } */
  signUp() {
    this.login = false;
    this.signup = true;
    this.otp = false;
    this.loginForm.reset();
    this.loginErrorMessage = "";
    this.alertService.clear();
    history.pushState(null, "", location.href);
  }
  //newly added for automatic login after password reset and ensuring tokens are set before calling protected APIs
  // async resetNewPassword(): Promise<void> {
  //   this.localService.set('UserId', this.hotelId);
  //   const resetRequest = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: {
  //       find: {
  //         username: String(this.forgot_phone_number)
  //       }
  //     },
  //     payload: {
  //       update: {
  //         password: this.passwordForm.value.new_password,
  //         password_to_customer: this.passwordForm.value.new_password
  //       }
  //     }
  //   };
  //   try {
  //     const resetResp: any = await this.loginService.checkoutAPICall(ENDPOINTS.RESET_PASSWORD, resetRequest);
  //     if (!(resetResp && resetResp.success === 1 && resetResp.status_code === 200)) {
  //       this.alertService.error(resetResp?.message || "Failed to reset password.", this.options);
  //       this.alertClear();
  //       return;
  //     }
  //     this.alertService.success("Password reset successfully!", this.options);
  //     this.alertClear();
  //     this.localService.set('Password', this.passwordForm.value.new_password);
  //     // Identify login type
  //     const enteredValue = this.navigatingValue || '';
  //     const isEmailLogin = enteredValue.includes('@');
  //     const empIdPattern = /^[a-zA-Z]{2}[a-zA-Z0-9]*\d{8}$/;
  //     const isStaff = empIdPattern.test(enteredValue);
  //     const password = this.passwordForm.value.new_password;
  //     // Build username according to login type (do not always append -DOMAIN_NAME for staff)
  //     const loginUsername = isEmailLogin ? `${enteredValue}-${DOMAIN_NAME}` : enteredValue;
  //     const loginPayload = {
  //       domain_name: DOMAIN_NAME,
  //       username: loginUsername,
  //       password: password
  //     };
  //     const loginObservable = isEmailLogin ? this.appService.login(loginPayload) : this.appService.staffLogin(loginPayload);
  //     // Attempt automatic login and require tokens before calling protected APIs
  //     loginObservable.subscribe(
  //       (loginResp: any) => {
  //         if (!(loginResp && loginResp.success === 1 && loginResp.access_token)) {
  //           // Inform user and stop — password changed but automatic login failed
  //           this.alertService.success("Password reset succeeded. Please sign in with your new password.", this.options);
  //           this.alertClear();
  //           return;
  //         }
  //         // Set tokens and expiry
  //         this.authService.setExpiryTime(new Date().getTime() + (loginResp.access_token_expires_in * 1000));
  //         this.authService.setRTokenExpireTime(new Date().getTime() + (loginResp.refresh_token_expires_in * 1000));
  //         this.authService.setAccessToken(loginResp.access_token);
  //         this.authService.setRefreshToken(loginResp.refresh_token);
  //         // Clear global loggedOut flag so app.component guard won't auto-redirect to /login
  //         try {
  //           this.localStorageService.remove('loggedOut');
  //         } catch (e) {
  //           // fallback if different service instance used
  //           try { this.localService.remove('loggedOut'); } catch (err) { /* ignore */ }
  //         }
  //         // Now re-fetch user data and continue with existing protected calls
  //         const fetchBody = {
  //           domain_name: DOMAIN_NAME,
  //           user_id: USER_ID,
  //           extras: {
  //             find: isEmailLogin ? { email: enteredValue } : { staff_employee_number: enteredValue }
  //           }
  //         };
  //         this.hotellistService.getSignupAllCustomers(fetchBody).subscribe(
  //           async (resp: any) => {
  //             if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
  //               const userData = resp.result.data[0];
  //               if (isStaff) {
  //                 // Staff post-reset logic (unchanged)
  //                 this.notificationService.clearAll();
  //                 this.localService.set('CustomerType', 'Staff');
  //                 this.localService.set('StaffData', JSON.stringify(userData));
  //                 this.localService.set('hierarchy', JSON.stringify(userData.hierarchy));
  //                 this.localService.set('UserId', Number(userData.staff_id));
  //                 this.localService.set('CustomerId', Number(userData.id));
  //                 this.localService.set('MemberId', userData.member_id);
  //                 this.localService.set('domainName', DOMAIN_NAME);
  //                 this.localService.set('Name', userData.first_name);
  //                 const member = userData.member_id;
  //                 const department = userData?.hierarchy?.map((item: any) => item.department);
  //                 this.getAllStaffIds(userData.staff_id, department, member);
  //                 // Update staff FCM token (existing)
  //                 try {
  //                   const userId: any = this.localService.get('UserId');
  //                   const token = await this.pushService.requestPermissionAndGetToken(userId);
  //                   const staffFetchBody = {
  //                     domain_name: DOMAIN_NAME,
  //                     user_id: USER_ID,
  //                     extras: { find: { id: userData.staff_id } }
  //                   };
  //                   this.taskManagementService.getAllStaves(staffFetchBody).subscribe(
  //                     (staffResp: any) => {
  //                       if (staffResp.success === 1 && staffResp.status_code === 200 && staffResp.result.data.length > 0) {
  //                         const staff = staffResp.result.data[0];
  //                         if (!Array.isArray(staff.fcm_token)) { staff.fcm_token = []; }
  //                         staff.fcm_token.push(token);
  //                         const updateBody = {
  //                           domain_name: DOMAIN_NAME,
  //                           user_id: USER_ID,
  //                           payload: { staff_updation: { fcm_token: staff.fcm_token } },
  //                           extras: { find: { id: userData.staff_id } }
  //                         };
  //                         this.staffService.updateStaff(updateBody).subscribe(() => { }, (err: any) => { console.error('Error updating staff FCM token:', err); });
  //                       }
  //                     },
  //                     (err: any) => { console.error('Error fetching staff for FCM update:', err); }
  //                   );
  //                 } catch (err) {
  //                   console.error('Failed to get FCM token for staff:', err);
  //                 }
  //                 this.router.navigate(['/task-management'], { skipLocationChange: false });
  //               } else {
  //                 // Customer post-reset logic (unchanged)
  //                 this.localService.set('CustomerType', 'Customer');
  //                 this.localService.set('UserId', Number(userData.id));
  //                 const memberId = userData.customer_member_id ? userData.customer_member_id : userData.member_id;
  //                 this.localService.set('MemberId', memberId);
  //                 this.localService.set('domainName', DOMAIN_NAME);
  //                 this.localService.set('Name', userData.first_name);
  //                 this.localService.set('UserEmail', userData.email);
  //                 this.localService.set('db_schema', userData.db_schema);
  //                 this.dbSchema = userData.db_schema;
  //                 const role_id = userData.role_id;
  //                 const role_name = userData.role_name;
  //                 this.localService.set('roleId', role_id);
  //                 this.localService.set('roleName', role_name);
  //                 if (role_id) { await this.getRoleById(role_id); }
  //                 // Update customer FCM (existing)
  //                 try {
  //                   const userId: any = this.localService.get('UserId');
  //                   const token = await this.pushService.requestPermissionAndGetToken(userId);
  //                   const customerFetchBody = {
  //                     domain_name: DOMAIN_NAME,
  //                     user_id: USER_ID,
  //                     extras: { find: isEmailLogin ? { email: enteredValue } : { staff_employee_number: enteredValue } }
  //                   };
  //                   this.hotellistService.getSignupAllCustomers(customerFetchBody).subscribe(
  //                     (fcmResp: any) => {
  //                       if (fcmResp.success === 1 && fcmResp.status_code === 200 && fcmResp.result.data.length > 0) {
  //                         const customer = fcmResp.result.data[0];
  //                         if (!Array.isArray(customer.fcm_token)) { customer.fcm_token = []; }
  //                         customer.fcm_token.push(token);
  //                         const updateBody = {
  //                           domain_name: DOMAIN_NAME,
  //                           user_id: USER_ID,
  //                           payload: { customer_update: { fcm_token: customer.fcm_token } },
  //                           extras: { find: isEmailLogin ? { email: enteredValue } : { staff_employee_number: enteredValue } }
  //                         };
  //                         this.hotelenrollmenttabviewService.updateCustomerFcm(updateBody).subscribe(() => { }, (err: any) => { console.error('Error updating customer FCM token:', err); });
  //                       }
  //                     },
  //                     (err: any) => { console.error('Error fetching customer for FCM update:', err); }
  //                   );
  //                 } catch (err) {
  //                   console.error('Failed to get FCM token for customer:', err);
  //                 }
  //                 // Navigate based on member id
  //                 if (userData.customer_member_id) {
  //                   this.router.navigate([`/edit-new-hotel/${userData.id}`], { skipLocationChange: false });
  //                 } else {
  //                   this.router.navigate(['/profile'], { skipLocationChange: false });
  //                 }
  //               }
  //             } else {
  //               console.error('User not found after reset when re-fetching:', resp);
  //             }
  //           },
  //           (err: any) => {
  //             console.error('Error re-fetching user after password reset:', err);
  //           }
  //         );
  //       },
  //       (err: any) => {
  //         this.alertService.error('Automatic login failed after password reset. Please login manually.', this.options);
  //         this.alertClear();
  //       }
  //     );
  //   } catch (err) {
  //     this.alertService.error("Something went wrong during password reset.", this.options);
  //     this.alertClear();
  //   }
  // }
  resetNewPassword() {
    return __async(this, null, function* () {
      const enteredValue = this.navigatingValue || "";
      const isEmailLogin = enteredValue.includes("@");
      const fetchBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: isEmailLogin ? { email: enteredValue } : { staff_employee_number: enteredValue }
        }
      };
      this.hotellistService.getSignupAllCustomers(fetchBody).subscribe((resp) => __async(this, null, function* () {
        if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
          const userData = resp.result.data[0];
          const isStaffUser = userData.staff_employee_number != void 0;
          const isHotelDisabled = userData.hotel_enabled === false || userData.hotel_enabled === "false";
          const isStatusApproved = (userData.status || "").toLowerCase() === "approved";
          if (isHotelDisabled && (isStaffUser || isStatusApproved)) {
            this.loaderService.emitComplete();
            this.isHotelOwner = !!userData.customer_member_id && userData.staff_employee_number == void 0;
            this.isHotelOwnerLogin = this.isHotelOwner && userData.inactive_type === "Subscription Expiry";
            this.deactivatedUserData = userData;
            this.showDeactivatedModal = true;
            this.alertService.error("Cannot reset password: account is deactivated.", this.options);
            this.alertClear();
            return;
          }
          const isInactive = isStaffUser ? userData.is_staff_active === false || userData.is_staff_active === "false" : userData.is_active === false || userData.is_active === "false";
          if (isInactive) {
            this.loaderService.emitComplete();
            let accountType = "user account";
            if (userData.staff_employee_number) {
              accountType = "staff profile";
            } else if (userData.customer_member_id) {
              accountType = "hotel account";
            }
            this.inactiveUserModalMessage = `Your ${accountType} is currently inactive. Please contact the administrator for assistance.`;
            this.showInactiveUserModal = true;
            this.alertService.error("Cannot reset password: account is inactive.", this.options);
            this.alertClear();
            return;
          }
          this.localService.set("UserId", this.hotelId);
          const resetRequest = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            extras: {
              find: {
                username: String(this.mail)
              }
            },
            payload: {
              update: {
                password: this.passwordForm.value.new_password,
                password_to_customer: this.passwordForm.value.new_password
              }
            }
          };
          try {
            const resetResp = yield this.loginService.checkoutAPICall(ENDPOINTS.RESET_PASSWORD, resetRequest);
            if (!(resetResp && resetResp.success === 1 && resetResp.status_code === 200)) {
              this.alertService.error(resetResp?.message || "Failed to reset password.", this.options);
              this.alertClear();
              return;
            }
            this.login1();
            this.alertService.success("Password reset successfully! Please sign in with your new password.", this.options);
            this.alertClear();
          } catch (err) {
            this.alertService.error("Something went wrong during password reset.", this.options);
            this.alertClear();
          }
        } else {
          this.alertService.error("User not found.", this.options);
          this.alertClear();
        }
      }), (err) => {
        this.alertService.error("Failed to verify user status.", this.options);
        this.alertClear();
      });
    });
  }
  // Newly added for is_active check purpose
  closeInactiveUserModal() {
    this.showInactiveUserModal = false;
    this.inactiveUserModalMessage = "";
    localStorage.clear();
    this.login1();
  }
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(LoginService), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(UserAccessService), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(HotelListService), \u0275\u0275directiveInject(LoginService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(ServiceDetailService), \u0275\u0275directiveInject(HierarchyDetailService), \u0275\u0275directiveInject(TechnicalInfoService), \u0275\u0275directiveInject(PushService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(StaffService), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(RoleListingService), \u0275\u0275directiveInject(RoleService), \u0275\u0275directiveInject(PaymentHelperService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], hostBindings: function LoginComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("popstate", function LoginComponent_popstate_HostBindingHandler($event) {
        return ctx.onBrowserBack($event);
      }, false, \u0275\u0275resolveWindow);
    }
  }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 18, vars: 10, consts: [["mainModal", ""], ["standardBtn", ""], [1, "container-fluid", 2, "background-color", "#FFFEFA", "backdrop-filter", "blur(638.83px)"], [1, "row"], ["class", "col-xs-5 col-sm-5 col-md-5 col-lg-5  p-0", 4, "ngIf"], ["class", "col-xs-5 col-sm-5 col-md-5 col-lg-5  p-5", 4, "ngIf"], [1, "col-xs-7", "col-sm-7", "col-md-7", "col-lg-7", "justify-content-center", 2, "text-align", "center"], ["src", "assets/images/guestezee/logo.png", "fetchpriority", "high", "loading", "eager", 1, "img-fluid", "login_logo_img"], [2, "font-weight", "700", "margin-top", "3%"], [1, "login_content_container"], [2, "width", "70%", "color", "#878E96", "font-size", "15px"], ["class", "login_form_container", 4, "ngIf"], ["class", "signup_form_container", 4, "ngIf"], ["class", "otp_form_container", 4, "ngIf"], ["class", "password_form_container", 4, "ngIf"], ["class", "deactivated-modal-backdrop", 4, "ngIf"], [1, "col-xs-5", "col-sm-5", "col-md-5", "col-lg-5", "p-0"], ["src", "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/login-img.webp", "fetchpriority", "high", "loading", "eager", 1, "img-fluid", "login-page_img"], [1, "col-xs-5", "col-sm-5", "col-md-5", "col-lg-5", "p-5"], ["src", "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/1749548341599+-+login.webp", "fetchpriority", "high", "loading", "eager", 1, "img-fluid", "login-page_img"], [1, "login_form_container"], [2, "width", "80%", "margin-top", "4%", 3, "formGroup"], [1, "form-group"], ["type", "text", "id", "usr", "name", "username", "placeholder", "Email or Employee ID Number", "formControlName", "email", 1, "form-control", "login_content_color"], ["class", "mt-1", "style", "color: red; text-align: start", 4, "ngIf"], [1, "form-group", "mb-0"], [1, "input-wrapper", 2, "position", "relative"], ["formControlName", "password", "placeholder", "******", "required", "", 1, "form-control", 3, "type"], [2, "color", "#878E96", 3, "click"], ["style", "color: red; text-align: start", 4, "ngIf"], [1, "d-flex", "fd-row", "mb-3", 2, "justify-content", "space-between", "align-items", "center"], ["style", "color: red; text-align: start; font-size: 15px;", 4, "ngIf"], [1, "ms-auto"], [1, "fw-bold", 2, "color", "#800020", "cursor", "pointer", "font-size", "14px", 3, "click"], ["type", "submit", 1, "btn", "btn-primary", "login_button", 2, "width", "100%", 3, "click"], [1, "d-flex", "justify-content-center", "mt-3"], [1, "fw-bold"], [2, "color", "#800020", "cursor", "pointer", 3, "click"], [1, "mt-1", 2, "color", "red", "text-align", "start"], [4, "ngIf"], [2, "color", "red", "text-align", "start"], [2, "color", "red", "text-align", "start", "font-size", "15px"], [1, "signup_form_container"], ["type", "text", "id", "usr", "name", "username", "placeholder", "Email", "formControlName", "email", 1, "form-control", "login_content_color"], ["class", "error-message", "style", "color: red; text-align: start", 4, "ngIf"], [1, "form-group", 2, "position", "relative"], [1, "signup-phone-row"], ["formControlName", "country_code", 1, "form-control", "signup-country-code"], [3, "ngValue", 4, "ngFor", "ngForOf"], ["type", "tel", "id", "phone_number", "name", "phone_number", "placeholder", "Phone Number", "formControlName", "phone_number", "maxlength", "20", 1, "form-control", "login_content_color", 3, "input"], [1, "error-message", 2, "color", "red", "text-align", "start"], [3, "ngValue"], [1, "otp_form_container"], [1, "d-flex", "justify-content-center", 2, "gap", "3%"], ["type", "tel", "maxlength", "1", "class", "form-control text-center", "style", "width: 45px; height: 45px; border-radius: 8px; border: 1px solid #ddd;", 3, "formControlName", "keyup", "keydown", "input", 4, "ngFor", "ngForOf"], [1, "d-flex", "justify-content-between", "mt-3"], [1, "fw-medium"], ["type", "submit", "class", "btn btn-primary login_button mt-2", "style", "width: 100%;", 3, "disabled", "click", 4, "ngIf"], ["type", "tel", "maxlength", "1", 1, "form-control", "text-center", 2, "width", "45px", "height", "45px", "border-radius", "8px", "border", "1px solid #ddd", 3, "keyup", "keydown", "input", "formControlName"], ["type", "submit", 1, "btn", "btn-primary", "login_button", "mt-2", 2, "width", "100%", 3, "click", "disabled"], [1, "password_form_container"], ["for", "password", 1, "form-label"], ["formControlName", "new_password", "placeholder", "******", "required", "", 1, "form-control", 3, "type"], ["for", "confirm_password", 1, "form-label"], ["formControlName", "confirm_password", "placeholder", "******", "required", "", 1, "form-control", 3, "type"], ["type", "submit", "class", "btn btn-primary login_button", "style", "width: 100%;", 3, "disabled", "click", 4, "ngIf"], ["type", "submit", "class", "btn btn-primary login_button", "style", "width: 100%;", 3, "click", 4, "ngIf"], ["type", "submit", 1, "btn", "btn-primary", "login_button", 2, "width", "100%", 3, "click", "disabled"], [1, "deactivated-modal-backdrop"], ["class", "deactivated-modal-card", 4, "ngIf", "ngIfElse"], [1, "deactivated-modal-card"], [1, "modal-icon-container", 2, "color", "#800020"], [1, "fa", "fa-credit-card"], [1, "payment-options-list", 2, "margin-bottom", "2rem", "text-align", "left", "padding", "0 1rem"], ["style", "padding: 8px 0; display: flex; align-items: center; gap: 10px; cursor: pointer;", 3, "click", 4, "ngFor", "ngForOf"], [2, "display", "flex", "gap", "10px"], [1, "btn-modal-ok", 2, "background", "white", "color", "#800020", "border", "2px solid #800020", 3, "click"], [1, "btn-modal-ok", 3, "click"], [2, "padding", "8px 0", "display", "flex", "align-items", "center", "gap", "10px", "cursor", "pointer", 3, "click"], ["type", "radio", "name", "paymentOption", 2, "accent-color", "#800020", "cursor", "pointer", 3, "value", "checked"], [2, "margin", "0", "cursor", "pointer", "font-weight", "500", "color", "#333"], [1, "modal-icon-container"], [1, "fa", "fa-exclamation-triangle"], ["style", "margin-top: 0.5rem; font-weight: bold;", 4, "ngIf"], ["style", "display: flex; gap: 10px; width: 100%;", 4, "ngIf", "ngIfElse"], [2, "margin-top", "0.5rem", "font-weight", "bold"], [2, "color", "brown"], [2, "color", "#000000"], [2, "display", "flex", "gap", "10px", "width", "100%"], [1, "fa", "fa-lock"], [2, "margin-bottom", "2rem"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-alerts");
      \u0275\u0275elementStart(1, "div", 2)(2, "div", 3);
      \u0275\u0275template(3, LoginComponent_div_3_Template, 2, 0, "div", 4)(4, LoginComponent_div_4_Template, 2, 0, "div", 5);
      \u0275\u0275elementStart(5, "div", 6);
      \u0275\u0275element(6, "img", 7);
      \u0275\u0275elementStart(7, "h4", 8);
      \u0275\u0275text(8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 9)(10, "p", 10);
      \u0275\u0275text(11);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(12, LoginComponent_div_12_Template, 22, 7, "div", 11)(13, LoginComponent_div_13_Template, 19, 5, "div", 12)(14, LoginComponent_div_14_Template, 12, 4, "div", 13)(15, LoginComponent_div_15_Template, 18, 11, "div", 14);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(16, LoginComponent_div_16_Template, 4, 2, "div", 15)(17, LoginComponent_div_17_Template, 10, 1, "div", 15);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", !ctx.login);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.login);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.login ? "Welcome back !" : ctx.signup ? "Sign Up" : ctx.otp ? "Enter OTP" : "Create New Password");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", ctx.login ? "We kindly request that you provide your Email address / Employee ID and password in order to gain access to our incredible platform" : ctx.signup ? "We kindly request that you provide your Email address and Phone Number in order to create an access to our incredible platform" : ctx.otp ? "We kindly request that you provide your OTP which you received via Email & SMS in order to create an access to our incredible platform" : "We kindly request that you to enter your new Password in order to create an access to our incredible platform", " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.login);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.signup);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.otp && !ctx.login);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.password);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showDeactivatedModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showInactiveUserModal);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MaxLengthValidator, FormGroupDirective, FormControlName, AlertsComponent], styles: ['\n\nbody[_ngcontent-%COMP%] {\n  font-family: "Urbanist", sans-serif !important;\n}\n.login_content_color[_ngcontent-%COMP%] {\n  color: #878E96;\n}\n.form-control[_ngcontent-%COMP%] {\n  padding: 1.25rem 0.75rem !important;\n  border: 2px solid #DFDFDF;\n  background-color: #FDFDFD;\n}\n.login-page_img[_ngcontent-%COMP%] {\n  object-fit: contain;\n  width: 100%;\n  height: auto;\n}\n.login_logo_img[_ngcontent-%COMP%] {\n  object-fit: contain;\n  width: 40%;\n  height: auto;\n  margin-top: 5%;\n}\n.login_content_container[_ngcontent-%COMP%] {\n  text-align: center;\n  display: flex;\n  justify-content: center;\n}\n.login_form_container[_ngcontent-%COMP%], \n.signup_form_container[_ngcontent-%COMP%], \n.otp_form_container[_ngcontent-%COMP%], \n.password_form_container[_ngcontent-%COMP%] {\n  text-align: center;\n  display: flex;\n  justify-content: center;\n}\n.password_form_container[_ngcontent-%COMP%] {\n  text-align: start !important;\n}\n.signup-phone-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: stretch;\n  text-align: left;\n}\n.signup-country-code[_ngcontent-%COMP%] {\n  width: 46%;\n  flex: 0 0 46%;\n  min-width: 0;\n  height: auto;\n  padding: 0.7rem 1.75rem 0.7rem 0.65rem !important;\n  line-height: 1.4;\n  color: #333333 !important;\n  text-align: left;\n  background-color: #FDFDFD;\n}\n.signup-phone-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1 1 0;\n  min-width: 0;\n  width: auto;\n}\n.login_button[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: white;\n  padding: 0.5rem 0.75rem !important;\n}\n.login_button[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed !important;\n  opacity: 0.6;\n  pointer-events: all;\n}\ninput[_ngcontent-%COMP%]::placeholder {\n  color: #878E96;\n  background-color: #FDFDFD;\n}\n.form-control[_ngcontent-%COMP%] {\n  padding-right: 40px;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #800020 !important;\n  --bs-btn-color: #ffffff;\n  --bs-btn-bg: #800020;\n  --bs-btn-border-color: #800020;\n  --bs-btn-hover-color: #ffffff;\n  --bs-btn-hover-bg: #800020;\n  --bs-btn-hover-border-color: #800020;\n  --bs-btn-focus-shadow-rgb:\n    77,\n    129,\n    234;\n  --bs-btn-active-color: #ffffff;\n  --bs-btn-active-bg: #800020;\n  --bs-btn-active-border-color: #800020;\n  --bs-btn-active-shadow: inset 0 3px 5px rgba(0, 0, 0, 0.125);\n  --bs-btn-disabled-color: #ffffff;\n  --bs-btn-disabled-bg: #800020;\n  --bs-btn-disabled-border-color: #800020;\n}\n.eye-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  width: 20px;\n  height: 20px;\n  line-height: 1;\n}\napp-alerts[_ngcontent-%COMP%] {\n  position: absolute !important;\n  z-index: 1000 !important;\n  width: 100%;\n}\ninput[type=number][_ngcontent-%COMP%]::-webkit-inner-spin-button, \ninput[type=number][_ngcontent-%COMP%]::-webkit-outer-spin-button {\n  -webkit-appearance: none;\n  margin: 0;\n}\ninput[type=number][_ngcontent-%COMP%] {\n  -moz-appearance: textfield;\n}\n.input-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n}\n.input-wrapper[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n  height: 48px;\n  padding: 0.75rem 2.75rem 0.75rem 0.75rem !important;\n  line-height: 1.5;\n}\n.input-wrapper[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]::placeholder {\n  line-height: 1.5;\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.6);\n  -webkit-backdrop-filter: blur(8px);\n  backdrop-filter: blur(8px);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 99999;\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%]   .deactivated-modal-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  padding: 3rem 2.5rem;\n  border-radius: 12px;\n  width: 90%;\n  max-width: 420px;\n  text-align: center;\n  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.25);\n  animation: _ngcontent-%COMP%_modalScaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);\n  font-family: "Urbanist", sans-serif;\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%]   .deactivated-modal-card[_ngcontent-%COMP%]   .modal-icon-container[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  color: #dc3545;\n  margin-bottom: 1.5rem;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%]   .deactivated-modal-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.65rem;\n  font-weight: 700;\n  color: #333333;\n  margin-bottom: 0.75rem;\n  letter-spacing: -0.2px;\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%]   .deactivated-modal-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #6D575C;\n  font-size: 0.95rem;\n  line-height: 1.5;\n  margin-bottom: 2rem;\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%]   .deactivated-modal-card[_ngcontent-%COMP%]   .btn-modal-ok[_ngcontent-%COMP%] {\n  background: #800020;\n  color: #ffffff;\n  border: none;\n  padding: 0.75rem 1.75rem;\n  font-size: 0.95rem;\n  font-weight: 600;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  box-shadow: 0 4px 8px rgba(128, 0, 32, 0.15);\n  width: 100%;\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%]   .deactivated-modal-card[_ngcontent-%COMP%]   .btn-modal-ok[_ngcontent-%COMP%]:hover {\n  background: #6a001a;\n  transform: translateY(-1px);\n  box-shadow: 0 6px 12px rgba(128, 0, 32, 0.25);\n}\n.deactivated-modal-backdrop[_ngcontent-%COMP%]   .deactivated-modal-card[_ngcontent-%COMP%]   .btn-modal-ok[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n  box-shadow: 0 3px 6px rgba(128, 0, 32, 0.15);\n}\n@keyframes _ngcontent-%COMP%_modalScaleIn {\n  from {\n    transform: scale(0.9);\n    opacity: 0;\n  }\n  to {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=login.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src\\app\\login\\login.component.ts", lineNumber: 43 });
})();

export {
  LoginComponent
};
//# sourceMappingURL=chunk-SRDLTTSU.js.map
