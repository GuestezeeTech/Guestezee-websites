import {
  CustomValidators,
  PINCODE_RULES
} from "./chunk-TAGFDBH3.js";
import "./chunk-DGUAM56Z.js";
import "./chunk-CMEPVKXO.js";
import {
  SharedDataService
} from "./chunk-JZMI5X6J.js";
import "./chunk-47NQA2XZ.js";
import "./chunk-FLXFRSRE.js";
import {
  COUNTRY_CODES,
  COUNTRY_STATES,
  LoginService
} from "./chunk-MMZIBQRU.js";
import {
  TechnicalInfoService
} from "./chunk-5JLE2NW6.js";
import {
  CheckoutApiService,
  PaymentHelperService
} from "./chunk-SOZZN2I5.js";
import "./chunk-HAZ6CRN2.js";
import "./chunk-GFA2OBYL.js";
import {
  PushService
} from "./chunk-IFAU6ZM2.js";
import {
  StaffService
} from "./chunk-EHD75IIW.js";
import {
  UserAccessService
} from "./chunk-HHE75IAW.js";
import {
  HierarchyService
} from "./chunk-FHYLZMO2.js";
import "./chunk-ZSFAFRC2.js";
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
  FormArrayName,
  FormBuilder,
  FormControl,
  FormControlDirective,
  FormControlName,
  FormGroup,
  FormGroupDirective,
  FormGroupName,
  FormsModule,
  MaxLengthValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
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
  ActivatedRoute,
  BehaviorSubject,
  ChangeDetectorRef,
  CommonModule,
  DecimalPipe,
  EventEmitter,
  HttpHeaders,
  NavigationEnd,
  NgClass,
  NgForOf,
  NgIf,
  NgStyle,
  Router,
  RouterModule,
  filter,
  firstValueFrom,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵStandaloneFeature,
  ɵɵadvance,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpropertyInterpolate,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-RCNFPG3S.js";
import {
  __async,
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/hotel-enrollment-tabview/office-details/office-details.component.ts
function OfficeDetailsComponent_span_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " First name is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Second name is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Designation is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_option_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275property("value", item_r1.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", item_r1.country, " (", item_r1.code, ")");
  }
}
function OfficeDetailsComponent_span_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Country code is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Phone Number is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_div_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "small", 39);
    \u0275\u0275text(2, "Only numbers, +, -, spaces, and brackets ( ) are allowed.");
    \u0275\u0275elementEnd()();
  }
}
function OfficeDetailsComponent_span_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Email is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Enter a valid email ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Gender is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " First name is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Second name is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_77_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Designation is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_83_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_option_88_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275property("value", item_r2.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", item_r2.country, " (", item_r2.code, ")");
  }
}
function OfficeDetailsComponent_span_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Country code is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_94_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Phone Number is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_95_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_div_96_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "small", 39);
    \u0275\u0275text(2, "Only numbers, +, -, spaces, and brackets ( ) are allowed.");
    \u0275\u0275elementEnd()();
  }
}
function OfficeDetailsComponent_span_101_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Email is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_102_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Enter a valid email ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_113_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Gender is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_124_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Company name is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_125_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_126_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Company name cannot exceed 300 characters. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_131_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Door no is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_132_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_137_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Address is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_138_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_option_143_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const country_r3 = ctx.$implicit;
    \u0275\u0275property("value", country_r3.country);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", country_r3.country, " ");
  }
}
function OfficeDetailsComponent_span_144_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Country is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_option_149_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const states_r4 = ctx.$implicit;
    \u0275\u0275property("value", states_r4.state);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(states_r4.state);
  }
}
function OfficeDetailsComponent_span_150_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " State is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_155_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " City is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_156_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_span_161_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Pincode is required. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_div_162_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_1_0 = ctx_r4.customerForm.controls["pincode"].getError("invalidPincode")) == null ? null : tmp_1_0.message, " ");
  }
}
function OfficeDetailsComponent_div_163_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r4.taxField1Label, " is required. ");
  }
}
function OfficeDetailsComponent_div_163_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_div_163_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_2_0 = ctx_r4.taxControl1.getError("invalidTaxId")) == null ? null : tmp_2_0.message, " ");
  }
}
function OfficeDetailsComponent_div_163_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r4.taxField2Label, " is required. ");
  }
}
function OfficeDetailsComponent_div_163_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function OfficeDetailsComponent_div_163_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_2_0 = ctx_r4.taxControl2.getError("invalidTaxId")) == null ? null : tmp_2_0.message, " ");
  }
}
function OfficeDetailsComponent_div_163_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1)(1, "h3", 2);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "a", 4);
    \u0275\u0275text(4, " - All fields are required ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 5)(6, "div", 6)(7, "label");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 41);
    \u0275\u0275listener("keypress", function OfficeDetailsComponent_div_163_Template_input_keypress_9_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onlyAllowAlphaNumeric($event));
    })("paste", function OfficeDetailsComponent_div_163_Template_input_paste_9_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.handleAlphaNumericPaste($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, OfficeDetailsComponent_div_163_div_10_Template, 2, 1, "div", 33)(11, OfficeDetailsComponent_div_163_div_11_Template, 2, 0, "div", 33)(12, OfficeDetailsComponent_div_163_div_12_Template, 2, 1, "div", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 6)(14, "label");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 41);
    \u0275\u0275listener("keypress", function OfficeDetailsComponent_div_163_Template_input_keypress_16_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onlyAllowAlphaNumeric($event));
    })("paste", function OfficeDetailsComponent_div_163_Template_input_paste_16_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.handleAlphaNumericPaste($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, OfficeDetailsComponent_div_163_div_17_Template, 2, 1, "div", 33)(18, OfficeDetailsComponent_div_163_div_18_Template, 2, 0, "div", 33)(19, OfficeDetailsComponent_div_163_div_19_Template, 2, 1, "div", 33);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r4.taxSectionTitle);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r4.taxField1Label);
    \u0275\u0275advance();
    \u0275\u0275property("formControl", ctx_r4.taxControl1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.taxControl1.hasError("required") && ctx_r4.taxControl1.touched);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.taxControl1.hasError("whitespace") && ctx_r4.taxControl1.touched);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.taxControl1.hasError("invalidTaxId") && ctx_r4.taxControl1.touched);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r4.taxField2Label);
    \u0275\u0275advance();
    \u0275\u0275property("formControl", ctx_r4.taxControl2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.taxControl2.hasError("required") && ctx_r4.taxControl2.touched);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.taxControl2.hasError("whitespace") && ctx_r4.taxControl2.touched);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.taxControl2.hasError("invalidTaxId") && ctx_r4.taxControl2.touched);
  }
}
function OfficeDetailsComponent_button_165_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 42);
    \u0275\u0275listener("click", function OfficeDetailsComponent_button_165_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.save());
    });
    \u0275\u0275text(1, "Save & Continue");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r4.customerForm.invalid);
  }
}
function OfficeDetailsComponent_div_166_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 43)(1, "div", 44)(2, "h2", 45);
    \u0275\u0275text(3, "Are you sure you want to logout?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 46)(5, "button", 47);
    \u0275\u0275listener("click", function OfficeDetailsComponent_div_166_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.logout());
    });
    \u0275\u0275text(6, " Yes ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 48);
    \u0275\u0275listener("click", function OfficeDetailsComponent_div_166_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.closeExitModal());
    });
    \u0275\u0275text(8, " No ");
    \u0275\u0275elementEnd()()()();
  }
}
var OfficeDetailsComponent = class _OfficeDetailsComponent {
  authTokenService;
  hotelenrollmenttabviewService;
  loaderService;
  alertService;
  localService;
  router;
  profileService;
  activatedRoute;
  hotelListService;
  taskManagementService;
  pushService;
  staffService;
  userAccessService;
  customerForm = new FormGroup({});
  hotelId = null;
  countryDropdownList = [];
  countryCodeList = COUNTRY_CODES;
  states;
  statesDropdownList = [];
  customerdata = {};
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  isExitModalOpen = false;
  // Newly added
  continue = new EventEmitter();
  // Newly added for disabling form on payment done
  paymentDone;
  customerType;
  customerStatus = "";
  memberId;
  taxSectionTitle = "";
  taxField1Label = "";
  taxField2Label = "";
  taxField1Key = "";
  taxField2Key = "";
  showTaxSection = false;
  maxPincodeLength = 10;
  isInitialLoad = false;
  get taxControl1() {
    return this.customerForm.get(this.taxField1Key);
  }
  get taxControl2() {
    return this.customerForm.get(this.taxField2Key);
  }
  constructor(authTokenService, hotelenrollmenttabviewService, loaderService, alertService, localService, router, profileService, activatedRoute, hotelListService, taskManagementService, pushService, staffService, userAccessService) {
    this.authTokenService = authTokenService;
    this.hotelenrollmenttabviewService = hotelenrollmenttabviewService;
    this.loaderService = loaderService;
    this.alertService = alertService;
    this.localService = localService;
    this.router = router;
    this.profileService = profileService;
    this.activatedRoute = activatedRoute;
    this.hotelListService = hotelListService;
    this.taskManagementService = taskManagementService;
    this.pushService = pushService;
    this.staffService = staffService;
    this.userAccessService = userAccessService;
  }
  ngOnInit() {
    this.customerType = this.localService.get("CustomerType");
    this.customerForm = new FormGroup({
      first_name: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      last_name: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      designation: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      primary_contact_countycode: new FormControl("+91", Validators.required),
      phone_number: new FormControl("", [Validators.required, Validators.pattern(/^[0-9\s\-+()]+$/), CustomValidators.noWhitespaceValidator]),
      // Newly added & commented for consective dots
      // email: new FormControl('', [Validators.required, Validators.pattern(/^[a-zA-Z0-9_%+-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/)]),
      email: new FormControl("", [Validators.required, Validators.pattern(/^[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/)]),
      // End of newly added & commented for consective dots
      gender: new FormControl("", Validators.required),
      sec_first_name: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      sec_last_name: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      sec_designation: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      sec_contact_countrycode: new FormControl("+91", Validators.required),
      sec_phone_number: new FormControl("", [Validators.required, Validators.pattern(/^[0-9\s\-+()]+$/), CustomValidators.noWhitespaceValidator]),
      // Newly added & commented for consective dots
      // sec_email: new FormControl('', [Validators.required, Validators.pattern(/^[a-zA-Z0-9_%+-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/)]),
      sec_email: new FormControl("", [Validators.required, Validators.pattern(/^[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/)]),
      // End of newly added & commented for consective dots
      sec_gender: new FormControl("", Validators.required),
      // company_name: new FormControl('', [Validators.required, CustomValidators.noWhitespaceValidator]),
      company_name: new FormControl("", [Validators.required, Validators.maxLength(300), CustomValidators.noWhitespaceValidator]),
      door_no: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      address: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      city: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      state: new FormControl("", Validators.required),
      country: new FormControl("", Validators.required),
      pincode: new FormControl("", [Validators.required, CustomValidators.dynamicPincodeValidator()]),
      is_review_emails: new FormControl(false),
      is_password_reset_next_login: new FormControl(false),
      store_credit: new FormControl(0),
      notes: new FormControl(""),
      has_also_subscribed: new FormControl(false),
      subscription_source: new FormControl(""),
      language_code: new FormControl(""),
      token: new FormControl(""),
      is_safe: new FormControl(false),
      is_active: new FormControl(false)
    });
    this.memberId = this.localService.get("MemberId");
    if (this.memberId !== void 0 && this.memberId !== null && this.memberId !== "" && this.memberId !== "undefined" && this.memberId !== "null") {
      this.executeFunctions();
    }
    this.countryDropdownList = COUNTRY_STATES;
    this.statesDropdownList = [];
    this.customerForm.get("state")?.disable();
    this.customerForm.get("country")?.valueChanges.subscribe((selectedCountryName) => {
      if (selectedCountryName) {
        const selectedCountry = COUNTRY_STATES.find((c) => c.country === selectedCountryName);
        if (selectedCountry) {
          this.statesDropdownList = selectedCountry.states.map((s) => ({ state: s, code: "", flag: "" }));
          if (this.customerForm.disabled || this.customerStatus === "approved") {
            this.customerForm.get("state")?.disable({ emitEvent: false });
          } else {
            this.customerForm.get("state")?.enable({ emitEvent: false });
          }
          if (!this.isInitialLoad) {
            const stateCtrl = this.customerForm.get("state");
            if (stateCtrl) {
              stateCtrl.setValue("", { emitEvent: false });
              const selectedCountryObj = COUNTRY_STATES.find((c) => c.country === selectedCountryName);
              if (selectedCountryObj && !stateCtrl.disabled) {
                stateCtrl.markAsTouched();
              }
            }
          }
        } else {
          this.statesDropdownList = [];
          this.customerForm.get("state")?.disable({ emitEvent: false });
          if (!this.isInitialLoad) {
            this.customerForm.get("state")?.setValue("", { emitEvent: false });
          }
        }
      } else {
        this.statesDropdownList = [];
        this.customerForm.get("state")?.disable({ emitEvent: false });
        if (!this.isInitialLoad) {
          this.customerForm.get("state")?.setValue("", { emitEvent: false });
        }
      }
      const pincodeCtrl = this.customerForm.get("pincode");
      const rule = PINCODE_RULES[selectedCountryName || "default"] || PINCODE_RULES["default"];
      this.maxPincodeLength = rule.maxLength;
      if (pincodeCtrl) {
        pincodeCtrl.updateValueAndValidity();
        if (!this.isInitialLoad && pincodeCtrl.value) {
          pincodeCtrl.markAsTouched();
        }
      }
      if (!this.isInitialLoad) {
        this.onCountryOrStateChange(selectedCountryName, this.customerForm.get("state")?.value);
      }
    });
    this.customerForm.get("state")?.valueChanges.subscribe((selectedStateName) => {
      if (!this.isInitialLoad) {
        this.onCountryOrStateChange(this.customerForm.get("country")?.value, selectedStateName);
      }
    });
  }
  // Newly added for disabling form on payment done
  ngOnChanges(changes) {
  }
  isFormValid() {
    return this.customerForm?.valid ?? false;
  }
  readFormData() {
    return {
      name: this.customerForm.value?.name || "",
      last_name: this.customerForm.value?.last_name || "",
      company_name: this.customerForm.value?.company_name || "",
      outlet_id: this.customerForm.value?.outlet_id || "",
      outlet_name: this.customerForm.value?.outlet_name || "",
      email: this.customerForm.value?.email || "",
      primary_contact_countycode: this.customerForm.value?.primary_contact_countycode || "",
      phone_number: this.customerForm.value?.phone_number || "",
      sec_contact_countrycode: this.customerForm.value?.sec_contact_countrycode || "",
      mobile_number: this.customerForm.value?.mobile_number || "",
      customer_group: this.customerForm.value?.customer_group || "",
      customer_type: this.customerForm.value?.customer_type || "",
      ie_code: this.customerForm.value?.ie_code || "",
      joined_date: this.customerForm.value?.joined_date || "",
      fob_value: this.customerForm.value?.fob_value || "",
      status: this.customerForm.value?.status || "",
      vat_number: this.customerForm.value?.vat_number || "",
      gst: this.customerForm.value?.gst || "",
      cin: this.customerForm.value?.cin || "",
      tin: this.customerForm.value?.tin || "",
      is_review_emails: this.customerForm.value?.is_review_emails || false,
      is_password_reset_next_login: this.customerForm.value?.is_password_reset_next_login || false,
      store_credit: Number(this.customerForm.value?.store_credit) || 0,
      notes: this.customerForm.value?.notes || "",
      has_also_subscribed: this.customerForm.value?.has_also_subscribed || false,
      subscription_source: this.customerForm.value?.subscription_source || "",
      language_code: this.customerForm.value?.language_code || "",
      token: this.customerForm.value?.token || "",
      is_safe: this.customerForm.value?.is_safe || false,
      is_active: this.customerForm.value?.is_active || false
    };
  }
  save() {
    return __async(this, null, function* () {
      if (this.customerForm.valid) {
        {
          try {
            yield this.customerUpdate().then(() => {
              this.afterCustomerCreate();
            });
          } catch (err) {
          }
        }
      } else {
      }
    });
  }
  customerCreate() {
    return __async(this, null, function* () {
      return new Promise((resolve, reject) => {
        let customerObject = {
          first_name: this.customerForm.value.first_name,
          last_name: this.customerForm.value.last_name,
          designation: this.customerForm.value.designation,
          primary_contact_countycode: this.customerForm.value.primary_contact_countycode,
          phone_number: this.customerForm.value.phone_number,
          email: this.customerForm.value.email,
          gender: this.customerForm.value.gender,
          sec_first_name: this.customerForm.value.sec_first_name,
          sec_last_name: this.customerForm.value.sec_last_name,
          sec_designation: this.customerForm.value.sec_designation,
          sec_contact_countrycode: this.customerForm.value.sec_contact_countrycode,
          sec_phone_number: this.customerForm.value.sec_phone_number,
          sec_email: this.customerForm.value.sec_email,
          sec_gender: this.customerForm.value.sec_gender,
          status: "Pending",
          is_active: true,
          registered_address: __spreadValues({
            company_name: this.customerForm.value.company_name,
            door_no: this.customerForm.value.door_no,
            address: this.customerForm.value.address,
            city: this.customerForm.value.city,
            state: this.customerForm.value.state,
            country: this.customerForm.value.country,
            pincode: this.customerForm.value.pincode
          }, this.customerForm.value.country === "India" ? {
            pan_no: this.customerForm.value.pan_no,
            gst_no: this.customerForm.value.gst_no
          } : {
            vat_no: this.customerForm.value.vat_no,
            tin_no: this.customerForm.value.tin_no
          }),
          is_office_details_exists: true
        };
        let requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            customer_update: customerObject
          }
        };
        this.hotelenrollmenttabviewService.addCustomer(requestBody).subscribe((resp) => {
          this.loaderService.emitComplete();
          if (resp) {
            if (resp.success === 1 && resp.status_code === 200) {
              this.hotelenrollmenttabviewService.clearAdminFormEvent();
              this.alertService.success(resp.message, this.options);
              this.customerdata = resp.result.data[0];
              this.router.navigate(["/edit-new-hotel", this.customerdata.id]).then(() => {
                let nextTab = document.getElementById("profile-tab");
                if (nextTab) {
                  nextTab.click();
                }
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
          this.loaderService.emitComplete();
          if (err.error.statusCode === 403) {
            this.alertService.error("Session Time Out! Please login Again", this.options);
            this.router.navigate([`/login`], { skipLocationChange: false });
          } else if (err.error.message) {
            this.alertService.error(err.error.message, this.options);
          } else {
            this.alertService.error("Something bad happened. Please try again!", this.options);
          }
        });
      });
    });
  }
  customerUpdate() {
    return __async(this, null, function* () {
      if (!this.customerdata) {
        this.customerdata = {};
      }
      this.customerdata.is_office_details_exists = true;
      this.customerdata.first_name = this.customerForm.value.first_name, this.customerdata.last_name = this.customerForm.value.last_name, this.customerdata.designation = this.customerForm.value.designation, this.customerdata.primary_contact_countycode = this.customerForm.value.primary_contact_countycode, delete this.customerdata.country_code;
      this.customerdata.phone_number = this.customerForm.value.phone_number, this.customerdata.primary_email = this.customerForm.value.email, this.customerdata.gender = this.customerForm.value.gender, this.customerdata.sec_first_name = this.customerForm.value.sec_first_name, this.customerdata.sec_last_name = this.customerForm.value.sec_last_name, this.customerdata.sec_designation = this.customerForm.value.sec_designation, this.customerdata.sec_contact_countrycode = this.customerForm.value.sec_contact_countrycode, this.customerdata.sec_phone_number = this.customerForm.value.sec_phone_number, this.customerdata.sec_email = this.customerForm.value.sec_email, this.customerdata.sec_gender = this.customerForm.value.sec_gender, this.customerdata.is_active = true;
      if (!this.customerdata.registered_address) {
        this.customerdata.registered_address = {};
      }
      this.customerdata.registered_address.company_name = this.customerForm.value.company_name, this.customerdata.registered_address.door_no = this.customerForm.value.door_no, this.customerdata.registered_address.address = this.customerForm.value.address, this.customerdata.registered_address.city = this.customerForm.value.city, this.customerdata.registered_address.state = this.customerForm.value.state, this.customerdata.registered_address.country = this.customerForm.value.country, delete this.customerdata.registered_address.reg_add_countrycode;
      this.customerdata.registered_address.pincode = this.customerForm.value.pincode;
      if (this.customerForm.value.country === "India") {
        this.customerdata.registered_address.pan_no = this.customerForm.value.pan_no;
        this.customerdata.registered_address.gst_no = this.customerForm.value.gst_no;
        delete this.customerdata.registered_address.vat_no;
        delete this.customerdata.registered_address.tin_no;
      } else {
        this.customerdata.registered_address.vat_no = this.customerForm.value.vat_no;
        this.customerdata.registered_address.tin_no = this.customerForm.value.tin_no;
        delete this.customerdata.registered_address.pan_no;
        delete this.customerdata.registered_address.gst_no;
      }
      delete this.customerdata._id;
      delete this.customerdata.password;
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        payload: {
          customer_update: this.customerdata
        },
        extras: {
          find: {
            // id: this.hotelId
            customer_member_id: this.memberId
          }
        }
      };
      this.hotelenrollmenttabviewService.updateCustomer(requestBody).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp) {
          if (resp.success === 1 && resp.status_code === 200) {
            this.hotelenrollmenttabviewService.clearAdminFormEvent();
            this.alertService.success(resp.message, this.options);
            this.profileService.getAdminProfileDetails(Number(this.localService.get("UserId")), this.customerType).subscribe((profileResp) => {
              if (profileResp.success === 1 && profileResp.status_code === 200) {
                const data = profileResp.result.data[0];
                const profileImage = data?.profile_image?.trim() || "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/ChatGPT_Image_Jun_19__2026__01_25_37_PM.webp";
                const profileName = data?.first_name || data?.last_name ? `${data.first_name || ""} ${data.last_name || ""}`.trim() : data.phone_number;
                this.profileService.updateProfileImage(profileImage);
                this.profileService.updateProfileName(profileName);
              }
            });
          } else if (resp.message.toLowerCase().includes("input parameters missing")) {
            this.alertService.error("Please fill all the required fields.", this.options);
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
        this.loaderService.emitComplete();
        if (err.error.statusCode === 403) {
          this.alertService.error("Session Time Out! Please login Again", this.options);
          this.router.navigate([`/login`], { skipLocationChange: false });
        } else if (err.error.message) {
          this.alertService.error(err.error.message, this.options);
        } else {
          this.alertService.error("Something bad happened. Please try again!", this.options);
        }
      });
    });
  }
  getCustomerById() {
    return new Promise((resolve, reject) => {
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // id: this.hotelId
            customer_member_id: this.memberId
          }
        }
      };
      this.hotelenrollmenttabviewService.getLoginCustomerById(requestBody).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp?.result?.data?.[0]) {
          this.customerdata = resp.result.data[0];
          this.customerStatus = this.customerdata.status;
          if (this.customerStatus == "approved") {
            this.customerForm.disable({ emitEvent: false });
          }
          resolve();
        } else {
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
  setFormValues() {
    if (!this.customerdata) {
      return;
    }
    this.isInitialLoad = true;
    const isFirstTime = !this.customerdata.is_office_details_exists;
    const loginEmail = isFirstTime ? this.localService.get("UserEmail") || "" : "";
    const country = this.customerdata.registered_address?.country || "";
    const state = this.customerdata.registered_address?.state || "";
    this.onCountryOrStateChange(country, state, this.isInitialLoad);
    const patchData = {
      first_name: this.customerdata.first_name,
      last_name: this.customerdata.last_name,
      designation: this.customerdata.designation,
      primary_contact_countycode: this.customerdata.primary_contact_countycode || this.customerdata.country_code || "+91",
      phone_number: this.customerdata.phone_number,
      email: isFirstTime ? loginEmail : this.customerdata.primary_email,
      gender: this.customerdata.gender,
      sec_first_name: this.customerdata.sec_first_name,
      sec_last_name: this.customerdata.sec_last_name,
      sec_designation: this.customerdata.sec_designation,
      sec_contact_countrycode: this.customerdata.sec_contact_countrycode || "+91",
      sec_phone_number: this.customerdata.sec_phone_number,
      sec_email: isFirstTime ? loginEmail : this.customerdata.sec_email,
      sec_gender: this.customerdata.sec_gender,
      company_name: this.customerdata.registered_address?.company_name,
      door_no: this.customerdata.registered_address?.door_no,
      address: this.customerdata.registered_address?.address,
      city: this.customerdata.registered_address?.city,
      state: this.customerdata.registered_address?.state,
      country: this.customerdata.registered_address?.country,
      pincode: this.customerdata.registered_address?.pincode
    };
    if (this.taxField1Key) {
      patchData[this.taxField1Key] = this.taxField1Key === "pan_no" ? this.customerdata.registered_address?.pan_no : this.customerdata.registered_address?.vat_no;
    }
    if (this.taxField2Key) {
      patchData[this.taxField2Key] = this.taxField2Key === "gst_no" ? this.customerdata.registered_address?.gst_no : this.customerdata.registered_address?.tin_no;
    }
    this.customerForm.patchValue(patchData);
    this.isInitialLoad = false;
  }
  executeFunctions() {
    this.getCustomerById().then(() => {
      this.setFormValues();
    }).catch((error) => {
    });
  }
  // getCountries() {
  //   // get country list
  //   this.hotelenrollmenttabviewService.getCountries().subscribe(
  //     resp => {
  //       this.countryDropdownList = resp.result;
  //       ////console.log(this.countryDropdownList, "countryDropdownList");
  //       if (this.customerdata?.registered_address?.country != undefined && this.customerdata.registered_address?.country != null) {
  //         this.getStateData()
  //       }
  //       // ////console.log(this.countryList);
  //     },
  //     err => {
  //       if (err.error.statusCode === 403) {
  //         this.alertService.error('Session Time Out! Please login Again', this.options)
  //         this.router.navigate([`/login`], { skipLocationChange: false });
  //       }
  //       else if (err.error.message) {
  //         this.alertService.error(err.error.message, this.options)
  //       }
  //       else {
  //         this.alertService.error('Something bad happened while loading countries. Please try again!', this.options);
  //       }
  //     }
  //   )
  // }
  // getStates(country_id: number) {
  //   let statesRequest = {
  //     "domain_name": "https://www.guestezee.com",
  //     "user_id": 16,
  //     "extras": {
  //       "find": {},
  //       "pagination": false,
  //       "paginationDetails": {
  //         "limit": 10000000,
  //         "pageSize": 2
  //       },
  //       "sorting": true,
  //       "sortingDetails": {
  //         "sortfield": "",
  //         "sortorder": -1
  //       }
  //     }
  //     // "domain_name": "https://www.beaubelle.in",
  //     // "user_id": USER_ID,
  //     // "extras": {
  //     //   "find": {
  //     //     "countryid": country_id
  //     //   },
  //     //   "pagination": false,
  //     //   "paginationDetails": {
  //     //     "limit": 0,
  //     //     "pageSize": 2
  //     //   },
  //     //   "sorting": true,
  //     //   "sortingDetails": {
  //     //     "sortfield": "",
  //     //     "sortorder": -1
  //     //   }
  //     // }
  //   }
  //   this.hotelenrollmenttabviewService.getStatesById(statesRequest).subscribe(resp => {
  //     if (resp.success === 1) {
  //       this.states = resp.result
  //       let temArray: any = []
  //       //iterate through object
  //       Object.entries(this.states).forEach(([key, value]) => {
  //         temArray.push(value)
  //       })
  //       //flatten array
  //       this.statesDropdownList = Array.prototype.concat.apply([], temArray)
  //       ////console.log(this.statesDropdownList, " this.statesDropdownList")
  //       // ////console.log(this.statesDropdownList)
  //     }
  //     else {
  //       this.states = []
  //     }
  //   }, err => {
  //     if (err.error.statusCode === 403) {
  //       this.alertService.error('Session Time Out! Please login Again', this.options)
  //       this.router.navigate([`/login`], { skipLocationChange: false });
  //     }
  //     else if (err.error.message) {
  //       this.alertService.error(err.error.message, this.options)
  //     }
  //     else {
  //       // this.alertService.error('Something bad happened while loading customer group. Please try again!', this.options);
  //     }
  //     this.states = []
  //   })
  // }
  onItemsSelect(item) {
    const selectedCountry = this.countryDropdownList.find((c) => c.country === item.target.value);
    if (selectedCountry) {
    } else {
    }
  }
  onCountryOrStateChange(country, state, isInitialLoad = false) {
    if (!country) {
      this.showTaxSection = false;
      if (this.taxField1Key)
        this.customerForm.removeControl(this.taxField1Key);
      if (this.taxField2Key)
        this.customerForm.removeControl(this.taxField2Key);
      this.taxField1Key = "";
      this.taxField2Key = "";
      return;
    }
    this.showTaxSection = true;
    const isIndia = country === "India";
    const newField1Key = isIndia ? "pan_no" : "vat_no";
    const newField2Key = isIndia ? "gst_no" : "tin_no";
    let newTaxSectionTitle = "";
    let newTaxField1Label = "";
    let newTaxField2Label = "";
    if (isIndia) {
      newTaxSectionTitle = "PAN & GST Details";
      newTaxField1Label = "PAN Number";
      newTaxField2Label = "GST";
    } else {
      newTaxSectionTitle = "VAT & TIN Details";
      newTaxField1Label = "VAT Number";
      newTaxField2Label = "Tax Identification Number (TIN)";
      if (country === "Spain") {
        newTaxField2Label = "Tax ID (NIF / NIE)";
        if (state === "Canary Islands") {
          newTaxSectionTitle = "IGIC & Tax ID Details";
          newTaxField1Label = "IGIC Number";
        } else {
          newTaxSectionTitle = "VAT & Tax ID Details";
          newTaxField1Label = "VAT Number (IVA)";
        }
      } else if (country === "Switzerland") {
        newTaxSectionTitle = "VAT & Business ID Details";
        newTaxField1Label = "VAT Number (MWST/TVA/IVA)";
        newTaxField2Label = "Business ID (UID)";
      } else if (country === "Germany") {
        newTaxSectionTitle = "VAT & Tax Number Details";
        newTaxField1Label = "VAT Number (USt-IdNr.)";
        newTaxField2Label = "Tax Number (Steuernummer)";
      } else if (country === "Austria") {
        newTaxSectionTitle = "VAT & Tax Number Details";
        newTaxField1Label = "VAT Number (UID)";
        newTaxField2Label = "Tax Number (Steuernummer)";
      } else if (country === "Poland") {
        newTaxSectionTitle = "VAT & Tax ID Details";
        newTaxField1Label = "VAT Number (NIP)";
        newTaxField2Label = "Tax ID (NIP / PESEL)";
      } else if (country === "Romania") {
        newTaxSectionTitle = "VAT & Tax ID Details";
        newTaxField1Label = "VAT Number (CIF)";
        newTaxField2Label = "Tax ID (CIF / CNP)";
      } else if (country === "United Kingdom") {
        newTaxSectionTitle = "VAT & Tax Reference Details";
        newTaxField1Label = "VAT Number";
        newTaxField2Label = "Unique Taxpayer Reference (UTR)";
      }
    }
    const taxSystemChanged = this.taxField1Key !== newField1Key || this.taxField2Key !== newField2Key || this.taxSectionTitle !== newTaxSectionTitle || this.taxField1Label !== newTaxField1Label || this.taxField2Label !== newTaxField2Label;
    if (this.taxField1Key && this.taxField1Key !== newField1Key) {
      this.customerForm.removeControl(this.taxField1Key);
    }
    if (this.taxField2Key && this.taxField2Key !== newField2Key) {
      this.customerForm.removeControl(this.taxField2Key);
    }
    this.taxField1Key = newField1Key;
    this.taxField2Key = newField2Key;
    this.taxSectionTitle = newTaxSectionTitle;
    this.taxField1Label = newTaxField1Label;
    this.taxField2Label = newTaxField2Label;
    if (!this.customerForm.contains(newField1Key)) {
      const existingVal1 = isInitialLoad ? isIndia ? this.customerdata?.registered_address?.pan_no || "" : this.customerdata?.registered_address?.vat_no || "" : "";
      const ctrl12 = new FormControl(existingVal1, [
        Validators.required,
        CustomValidators.noWhitespaceValidator,
        CustomValidators.dynamicTaxValidator("VAT")
      ]);
      this.customerForm.addControl(newField1Key, ctrl12);
    } else {
      const ctrl12 = this.customerForm.get(newField1Key);
      if (ctrl12) {
        ctrl12.setValidators([
          Validators.required,
          CustomValidators.noWhitespaceValidator,
          CustomValidators.dynamicTaxValidator("VAT")
        ]);
        if (!isInitialLoad && taxSystemChanged) {
          ctrl12.setValue("");
        }
        ctrl12.updateValueAndValidity();
      }
    }
    if (!this.customerForm.contains(newField2Key)) {
      const existingVal2 = isInitialLoad ? isIndia ? this.customerdata?.registered_address?.gst_no || "" : this.customerdata?.registered_address?.tin_no || "" : "";
      const ctrl22 = new FormControl(existingVal2, [
        Validators.required,
        CustomValidators.noWhitespaceValidator,
        CustomValidators.dynamicTaxValidator("TIN")
      ]);
      this.customerForm.addControl(newField2Key, ctrl22);
    } else {
      const ctrl22 = this.customerForm.get(newField2Key);
      if (ctrl22) {
        ctrl22.setValidators([
          Validators.required,
          CustomValidators.noWhitespaceValidator,
          CustomValidators.dynamicTaxValidator("TIN")
        ]);
        if (!isInitialLoad && taxSystemChanged) {
          ctrl22.setValue("");
        }
        ctrl22.updateValueAndValidity();
      }
    }
    if (this.customerForm.disabled || this.customerStatus === "approved") {
      this.customerForm.get(newField1Key)?.disable();
      this.customerForm.get(newField2Key)?.disable();
    }
    const ctrl1 = this.customerForm.get(newField1Key);
    if (ctrl1) {
      if (!isInitialLoad && taxSystemChanged || isInitialLoad && ctrl1.value) {
        ctrl1.markAsTouched();
      }
    }
    const ctrl2 = this.customerForm.get(newField2Key);
    if (ctrl2) {
      if (!isInitialLoad && taxSystemChanged || isInitialLoad && ctrl2.value) {
        ctrl2.markAsTouched();
      }
    }
  }
  // getStateData() {
  //   const selectedCountry = this.countryDropdownList.find((c: { country: string; id: number }) => c.country === this.customerdata.registered_address?.country); if (selectedCountry) {
  //     ////console.log('Selected Country ID:', selectedCountry.id);
  //     this.getStates(selectedCountry.id);
  //   } else {
  //     ////console.log('Country not found');
  //   }
  // }
  saveAndContinue() {
    this.continue.emit();
    if (this.customerForm.invalid) {
      this.executeFunctions();
    }
  }
  cancel() {
    this.customerForm.reset();
  }
  afterCustomerCreate() {
    return __async(this, null, function* () {
      this.continue.emit();
    });
  }
  // Allow pincode characters dynamically
  allowPincodeInput(event) {
    const country = this.customerForm.get("country")?.value || "default";
    const rule = PINCODE_RULES[country] || PINCODE_RULES["default"];
    if (rule.digitsOnly && (event.key < "0" || event.key > "9")) {
      event.preventDefault();
      return;
    }
    if (!rule.digitsOnly) {
      const allowedChars = /^[a-zA-Z0-9\s\-]$/;
      if (event.key.length === 1 && !allowedChars.test(event.key)) {
        event.preventDefault();
        return;
      }
    }
  }
  handlePaste(event) {
    const pasted = event.clipboardData?.getData("text") ?? "";
    const country = this.customerForm.get("country")?.value || "default";
    const rule = PINCODE_RULES[country] || PINCODE_RULES["default"];
    let regex = /^[a-zA-Z0-9\s\-]+$/;
    if (rule.digitsOnly) {
      regex = /^\d+$/;
    }
    if (!regex.test(pasted) || pasted.length > rule.maxLength) {
      event.preventDefault();
    }
  }
  // Allow alphanumeric characters, spaces, hyphens, and dots for tax fields
  onlyAllowAlphaNumeric(event) {
    const charCode = event.key;
    if (!/^[a-zA-Z0-9\s.\-]$/.test(charCode)) {
      event.preventDefault();
    }
  }
  handleAlphaNumericPaste(event) {
    const pasted = event.clipboardData?.getData("text") ?? "";
    if (!/^[a-zA-Z0-9\s.\-]*$/.test(pasted)) {
      event.preventDefault();
    }
  }
  openExiteModal() {
    this.isExitModalOpen = true;
  }
  closeExitModal() {
    this.isExitModalOpen = false;
  }
  logout() {
    return __async(this, null, function* () {
      try {
        const userId = Number(this.localService.get("UserId"));
        const customerType = this.localService.get("CustomerType");
        if (userId) {
          yield Promise.race([
            (() => __async(this, null, function* () {
              const currentToken = yield this.pushService.getCurrentToken();
              const customerFindKey = customerType === "Staff" ? "staff_id" : "id";
              const customerFetchBody = {
                domain_name: DOMAIN_NAME,
                user_id: USER_ID,
                extras: { find: { [customerFindKey]: userId } }
              };
              const customerResp = yield this.hotelListService.getSignupAllCustomers(customerFetchBody).toPromise();
              if (customerResp.success === 1 && customerResp.result.data.length > 0) {
                const customer = customerResp.result.data[0];
                let hasTokenChanged = false;
                let updatedTokens = customer.fcm_token || [];
                if (currentToken && Array.isArray(customer.fcm_token)) {
                  const initialLength = customer.fcm_token.length;
                  updatedTokens = customer.fcm_token.filter((t) => t !== currentToken);
                  if (updatedTokens.length !== initialLength) {
                    hasTokenChanged = true;
                  }
                }
                const remainingCount = updatedTokens.length;
                const isAvailableValue = remainingCount >= 1;
                const isFcmUnavailable = this.localService.get("isFcmUnavailable") === "true";
                const customerUpdatePayload = {
                  fcm_token: updatedTokens
                };
                if (customerType === "Staff" && !isFcmUnavailable) {
                  customerUpdatePayload.is_available = isAvailableValue;
                }
                if (hasTokenChanged) {
                  const updateBody = {
                    domain_name: DOMAIN_NAME,
                    user_id: USER_ID,
                    payload: { customer_update: customerUpdatePayload },
                    extras: { find: { [customerFindKey]: userId } }
                  };
                  yield this.hotelenrollmenttabviewService.updateCustomerFcm(updateBody).toPromise();
                } else if (customerType === "Staff" && !isFcmUnavailable) {
                  const availBody = {
                    domain_name: DOMAIN_NAME,
                    user_id: USER_ID,
                    payload: { customer_update: { is_available: isAvailableValue } },
                    extras: { find: { [customerFindKey]: userId } }
                  };
                  yield this.hotelenrollmenttabviewService.updateCustomerFcm(availBody).toPromise();
                }
              }
              if (customerType === "Staff") {
                const staffFetchBody = {
                  domain_name: DOMAIN_NAME,
                  user_id: USER_ID,
                  extras: { find: { id: userId } }
                };
                const staffResp = yield this.taskManagementService.getAllStaves(staffFetchBody).toPromise();
                if (staffResp.success === 1 && staffResp.result.data.length > 0) {
                  const staff = staffResp.result.data[0];
                  let hasTokenChanged = false;
                  let updatedTokens = staff.fcm_token || [];
                  if (currentToken && Array.isArray(staff.fcm_token)) {
                    const initialLength = staff.fcm_token.length;
                    updatedTokens = staff.fcm_token.filter((t) => t !== currentToken);
                    if (updatedTokens.length !== initialLength) {
                      hasTokenChanged = true;
                    }
                  }
                  const isFcmUnavailable = this.localService.get("isFcmUnavailable") === "true";
                  const remainingCount = updatedTokens.length;
                  const isAvailableValue = remainingCount >= 1;
                  const staffUpdationPayload = {
                    fcm_token: updatedTokens
                  };
                  if (!isFcmUnavailable) {
                    staffUpdationPayload.is_available = isAvailableValue;
                  }
                  if (hasTokenChanged) {
                    const updateBody = {
                      domain_name: DOMAIN_NAME,
                      user_id: USER_ID,
                      payload: {
                        staff_updation: staffUpdationPayload
                      },
                      extras: { find: { id: userId } }
                    };
                    yield this.staffService.updateStaff(updateBody).toPromise();
                  } else if (!isFcmUnavailable) {
                    const availableUpdateBody = {
                      domain_name: DOMAIN_NAME,
                      user_id: USER_ID,
                      payload: { staff_updation: { is_available: isAvailableValue } },
                      extras: { find: { id: userId } }
                    };
                    yield this.staffService.updateStaff(availableUpdateBody).toPromise();
                  }
                }
              }
            }))(),
            new Promise((resolve) => setTimeout(resolve, 1e3))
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
      this.localService.set("loggedOut", "true");
      this.router.navigate([""], { skipLocationChange: false, replaceUrl: true });
      this.userAccessService.removeUserAccess();
    });
  }
  static \u0275fac = function OfficeDetailsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OfficeDetailsComponent)(\u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(HotelListService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(PushService), \u0275\u0275directiveInject(StaffService), \u0275\u0275directiveInject(UserAccessService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OfficeDetailsComponent, selectors: [["app-office-details"]], inputs: { paymentDone: "paymentDone" }, outputs: { continue: "continue" }, standalone: true, features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature], decls: 167, vars: 48, consts: [[3, "formGroup"], [1, "section"], [2, "font-size", "20px", "font-weight", "600"], [2, "font-size", "14px", "color", "#A0A0A0"], [2, "font-size", "13px", "color", "#A0A0A0"], [2, "display", "grid", "grid-template-columns", "repeat(3, 1fr)", "row-gap", "3%"], [1, "form-group", "form1_div"], ["type", "text", "formControlName", "first_name", 1, "input_box"], [4, "ngIf"], ["type", "text", "formControlName", "last_name", 1, "input_box"], ["type", "text", "formControlName", "designation", 1, "input_box"], ["formControlName", "primary_contact_countycode", 1, "input_box"], [3, "value", 4, "ngFor", "ngForOf"], ["type", "text", "formControlName", "phone_number", 1, "input_box"], ["type", "text", "formControlName", "email", 1, "input_box"], ["formControlName", "gender", 1, "input_box"], ["value", "Female"], ["value", "Male"], ["value", "Other"], ["type", "text", "formControlName", "sec_first_name", 1, "input_box"], ["type", "text", "formControlName", "sec_last_name", 1, "input_box"], ["type", "text", "formControlName", "sec_designation", 1, "input_box"], ["formControlName", "sec_contact_countrycode", 1, "input_box"], ["type", "text", "formControlName", "sec_phone_number", 1, "input_box"], ["type", "text", "formControlName", "sec_email", 1, "input_box"], ["formControlName", "sec_gender", 1, "input_box"], ["type", "text", "formControlName", "company_name", 1, "input_box"], ["type", "text", "formControlName", "door_no", 1, "input_box"], ["type", "text", "formControlName", "address", 1, "input_box"], ["formControlName", "country", 1, "input_box", 3, "change"], ["formControlName", "state", 1, "input_box"], ["type", "text", "formControlName", "city", 1, "input_box"], ["type", "text", "formControlName", "pincode", 1, "input_box", 3, "keypress", "paste", "maxlength"], ["class", "error", 4, "ngIf"], ["class", "section", 4, "ngIf"], [2, "display", "flex", "justify-content", "flex-end"], ["type", "submit", "class", "save_bt", 3, "disabled", "click", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center;", 4, "ngIf"], [3, "value"], [1, "text-danger"], [1, "error"], ["type", "text", 1, "input_box", 3, "keypress", "paste", "formControl"], ["type", "submit", 1, "save_bt", 3, "click", "disabled"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center"], [2, "background", "white", "padding", "30px", "border-radius", "15px", "width", "450px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [2, "margin-bottom", "10px", "font-size", "20px", "font-weight", "bold"], [2, "display", "flex", "justify-content", "space-around"], [2, "padding", "12px", "background", "#E1E2EB", "color", "black", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"], [2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"]], template: function OfficeDetailsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-alerts");
      \u0275\u0275elementStart(1, "form", 0)(2, "div", 1)(3, "h3", 2);
      \u0275\u0275text(4, "Contact Details ");
      \u0275\u0275elementStart(5, "a", 3);
      \u0275\u0275text(6, "(Primary) - ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "a", 4);
      \u0275\u0275text(8, "All fields are required ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 5)(10, "div", 6)(11, "label");
      \u0275\u0275text(12, "First Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(13, "input", 7);
      \u0275\u0275template(14, OfficeDetailsComponent_span_14_Template, 2, 0, "span", 8)(15, OfficeDetailsComponent_span_15_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 6)(17, "label");
      \u0275\u0275text(18, "Second Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(19, "input", 9);
      \u0275\u0275template(20, OfficeDetailsComponent_span_20_Template, 2, 0, "span", 8)(21, OfficeDetailsComponent_span_21_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "div", 6)(23, "label");
      \u0275\u0275text(24, "Designation");
      \u0275\u0275elementEnd();
      \u0275\u0275element(25, "input", 10);
      \u0275\u0275template(26, OfficeDetailsComponent_span_26_Template, 2, 0, "span", 8)(27, OfficeDetailsComponent_span_27_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 6)(29, "label");
      \u0275\u0275text(30, "Country Code");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "select", 11);
      \u0275\u0275template(32, OfficeDetailsComponent_option_32_Template, 2, 3, "option", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275template(33, OfficeDetailsComponent_span_33_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "div", 6)(35, "label");
      \u0275\u0275text(36, "Phone Number");
      \u0275\u0275elementEnd();
      \u0275\u0275element(37, "input", 13);
      \u0275\u0275template(38, OfficeDetailsComponent_span_38_Template, 2, 0, "span", 8)(39, OfficeDetailsComponent_span_39_Template, 2, 0, "span", 8)(40, OfficeDetailsComponent_div_40_Template, 3, 0, "div", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "div", 6)(42, "label");
      \u0275\u0275text(43, "Email Id");
      \u0275\u0275elementEnd();
      \u0275\u0275element(44, "input", 14);
      \u0275\u0275template(45, OfficeDetailsComponent_span_45_Template, 2, 0, "span", 8)(46, OfficeDetailsComponent_span_46_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "div", 6)(48, "label");
      \u0275\u0275text(49, "Gender");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(50, "select", 15)(51, "option", 16);
      \u0275\u0275text(52, "Female");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "option", 17);
      \u0275\u0275text(54, "Male");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "option", 18);
      \u0275\u0275text(56, "Other");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(57, OfficeDetailsComponent_span_57_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(58, "div", 1)(59, "h3", 2);
      \u0275\u0275text(60, "Contact Details ");
      \u0275\u0275elementStart(61, "a", 3);
      \u0275\u0275text(62, "(secondary) - ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "a", 4);
      \u0275\u0275text(64, "All fields are required ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(65, "div", 5)(66, "div", 6)(67, "label");
      \u0275\u0275text(68, "First Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(69, "input", 19);
      \u0275\u0275template(70, OfficeDetailsComponent_span_70_Template, 2, 0, "span", 8)(71, OfficeDetailsComponent_span_71_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "div", 6)(73, "label");
      \u0275\u0275text(74, "Second Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(75, "input", 20);
      \u0275\u0275template(76, OfficeDetailsComponent_span_76_Template, 2, 0, "span", 8)(77, OfficeDetailsComponent_span_77_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(78, "div", 6)(79, "label");
      \u0275\u0275text(80, "Designation");
      \u0275\u0275elementEnd();
      \u0275\u0275element(81, "input", 21);
      \u0275\u0275template(82, OfficeDetailsComponent_span_82_Template, 2, 0, "span", 8)(83, OfficeDetailsComponent_span_83_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(84, "div", 6)(85, "label");
      \u0275\u0275text(86, "Country Code");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "select", 22);
      \u0275\u0275template(88, OfficeDetailsComponent_option_88_Template, 2, 3, "option", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275template(89, OfficeDetailsComponent_span_89_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(90, "div", 6)(91, "label");
      \u0275\u0275text(92, "Phone Number");
      \u0275\u0275elementEnd();
      \u0275\u0275element(93, "input", 23);
      \u0275\u0275template(94, OfficeDetailsComponent_span_94_Template, 2, 0, "span", 8)(95, OfficeDetailsComponent_span_95_Template, 2, 0, "span", 8)(96, OfficeDetailsComponent_div_96_Template, 3, 0, "div", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(97, "div", 6)(98, "label");
      \u0275\u0275text(99, "Email Id");
      \u0275\u0275elementEnd();
      \u0275\u0275element(100, "input", 24);
      \u0275\u0275template(101, OfficeDetailsComponent_span_101_Template, 2, 0, "span", 8)(102, OfficeDetailsComponent_span_102_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(103, "div", 6)(104, "label");
      \u0275\u0275text(105, "Gender");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(106, "select", 25)(107, "option", 16);
      \u0275\u0275text(108, "Female");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(109, "option", 17);
      \u0275\u0275text(110, "Male");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(111, "option", 18);
      \u0275\u0275text(112, "Other");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(113, OfficeDetailsComponent_span_113_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(114, "div", 1)(115, "h3", 2);
      \u0275\u0275text(116, "Registered Address");
      \u0275\u0275elementStart(117, "a", 4);
      \u0275\u0275text(118, " - All fields are required ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(119, "div", 5)(120, "div", 6)(121, "label");
      \u0275\u0275text(122, "Company Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(123, "input", 26);
      \u0275\u0275template(124, OfficeDetailsComponent_span_124_Template, 2, 0, "span", 8)(125, OfficeDetailsComponent_span_125_Template, 2, 0, "span", 8)(126, OfficeDetailsComponent_span_126_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(127, "div", 6)(128, "label");
      \u0275\u0275text(129, "Door No");
      \u0275\u0275elementEnd();
      \u0275\u0275element(130, "input", 27);
      \u0275\u0275template(131, OfficeDetailsComponent_span_131_Template, 2, 0, "span", 8)(132, OfficeDetailsComponent_span_132_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(133, "div", 6)(134, "label");
      \u0275\u0275text(135, "Address");
      \u0275\u0275elementEnd();
      \u0275\u0275element(136, "input", 28);
      \u0275\u0275template(137, OfficeDetailsComponent_span_137_Template, 2, 0, "span", 8)(138, OfficeDetailsComponent_span_138_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(139, "div", 6)(140, "label");
      \u0275\u0275text(141, "Country");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(142, "select", 29);
      \u0275\u0275listener("change", function OfficeDetailsComponent_Template_select_change_142_listener($event) {
        return ctx.onItemsSelect($event);
      });
      \u0275\u0275template(143, OfficeDetailsComponent_option_143_Template, 2, 2, "option", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275template(144, OfficeDetailsComponent_span_144_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(145, "div", 6)(146, "label");
      \u0275\u0275text(147, "State");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(148, "select", 30);
      \u0275\u0275template(149, OfficeDetailsComponent_option_149_Template, 2, 2, "option", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275template(150, OfficeDetailsComponent_span_150_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(151, "div", 6)(152, "label");
      \u0275\u0275text(153, "City");
      \u0275\u0275elementEnd();
      \u0275\u0275element(154, "input", 31);
      \u0275\u0275template(155, OfficeDetailsComponent_span_155_Template, 2, 0, "span", 8)(156, OfficeDetailsComponent_span_156_Template, 2, 0, "span", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(157, "div", 6)(158, "label");
      \u0275\u0275text(159, "Pincode");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(160, "input", 32);
      \u0275\u0275listener("keypress", function OfficeDetailsComponent_Template_input_keypress_160_listener($event) {
        return ctx.allowPincodeInput($event);
      })("paste", function OfficeDetailsComponent_Template_input_paste_160_listener($event) {
        return ctx.handlePaste($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(161, OfficeDetailsComponent_span_161_Template, 2, 0, "span", 8)(162, OfficeDetailsComponent_div_162_Template, 2, 1, "div", 33);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(163, OfficeDetailsComponent_div_163_Template, 20, 11, "div", 34);
      \u0275\u0275elementStart(164, "div", 35);
      \u0275\u0275template(165, OfficeDetailsComponent_button_165_Template, 2, 1, "button", 36);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(166, OfficeDetailsComponent_div_166_Template, 9, 0, "div", 37);
    }
    if (rf & 2) {
      let tmp_1_0;
      let tmp_2_0;
      let tmp_10_0;
      let tmp_11_0;
      let tmp_24_0;
      let tmp_25_0;
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.customerForm);
      \u0275\u0275advance(13);
      \u0275\u0275property("ngIf", ((tmp_1_0 = ctx.customerForm.get("first_name")) == null ? null : tmp_1_0.hasError("required")) && ((tmp_1_0 = ctx.customerForm.get("first_name")) == null ? null : tmp_1_0.touched));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_2_0 = ctx.customerForm.get("first_name")) == null ? null : tmp_2_0.hasError("whitespace")) && ((tmp_2_0 = ctx.customerForm.get("first_name")) == null ? null : tmp_2_0.touched));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["last_name"].hasError("required") && ctx.customerForm.controls["last_name"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["last_name"].hasError("whitespace") && ctx.customerForm.controls["last_name"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["designation"].hasError("required") && ctx.customerForm.controls["designation"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["designation"].hasError("whitespace") && ctx.customerForm.controls["designation"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.countryCodeList);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["primary_contact_countycode"].hasError("required") && ctx.customerForm.controls["primary_contact_countycode"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["phone_number"].hasError("required") && ctx.customerForm.controls["phone_number"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_10_0 = ctx.customerForm.get("phone_number")) == null ? null : tmp_10_0.hasError("whitespace")) && ((tmp_10_0 = ctx.customerForm.get("phone_number")) == null ? null : tmp_10_0.touched));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_11_0 = ctx.customerForm.get("phone_number")) == null ? null : tmp_11_0.hasError("pattern")) && ((tmp_11_0 = ctx.customerForm.get("phone_number")) == null ? null : tmp_11_0.touched));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["email"].hasError("required") && ctx.customerForm.controls["email"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.customerForm.controls["email"].hasError("required") && ctx.customerForm.controls["email"].hasError("pattern") && ctx.customerForm.controls["email"].touched);
      \u0275\u0275advance(11);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["gender"].invalid && ctx.customerForm.controls["gender"].touched);
      \u0275\u0275advance(13);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["sec_first_name"].hasError("required") && ctx.customerForm.controls["sec_first_name"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["sec_first_name"].hasError("whitespace") && ctx.customerForm.controls["sec_first_name"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["sec_last_name"].hasError("required") && ctx.customerForm.controls["sec_last_name"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["sec_last_name"].hasError("whitespace") && ctx.customerForm.controls["sec_last_name"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["sec_designation"].hasError("required") && ctx.customerForm.controls["sec_designation"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["sec_designation"].hasError("whitespace") && ctx.customerForm.controls["sec_designation"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.countryCodeList);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["sec_contact_countrycode"].hasError("required") && ctx.customerForm.controls["sec_contact_countrycode"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["sec_phone_number"].hasError("required") && ctx.customerForm.controls["sec_phone_number"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_24_0 = ctx.customerForm.get("sec_phone_number")) == null ? null : tmp_24_0.hasError("whitespace")) && ((tmp_24_0 = ctx.customerForm.get("sec_phone_number")) == null ? null : tmp_24_0.touched));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_25_0 = ctx.customerForm.get("sec_phone_number")) == null ? null : tmp_25_0.hasError("pattern")) && ((tmp_25_0 = ctx.customerForm.get("sec_phone_number")) == null ? null : tmp_25_0.touched));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["sec_email"].hasError("required") && ctx.customerForm.controls["sec_email"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.customerForm.controls["sec_email"].hasError("required") && ctx.customerForm.controls["sec_email"].hasError("pattern") && ctx.customerForm.controls["sec_email"].touched);
      \u0275\u0275advance(11);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["sec_gender"].invalid && ctx.customerForm.controls["sec_gender"].touched);
      \u0275\u0275advance(11);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["company_name"].hasError("required") && ctx.customerForm.controls["company_name"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["company_name"].hasError("whitespace") && ctx.customerForm.controls["company_name"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["company_name"].hasError("maxlength") && ctx.customerForm.controls["company_name"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["door_no"].hasError("required") && ctx.customerForm.controls["door_no"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["door_no"].hasError("whitespace") && ctx.customerForm.controls["door_no"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["address"].hasError("required") && ctx.customerForm.controls["address"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["address"].hasError("whitespace") && ctx.customerForm.controls["address"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.countryDropdownList);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["country"].invalid && ctx.customerForm.controls["country"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.statesDropdownList);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["state"].invalid && ctx.customerForm.controls["state"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerForm.controls["city"].hasError("required") && ctx.customerForm.controls["city"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["city"].hasError("whitespace") && ctx.customerForm.controls["city"].touched);
      \u0275\u0275advance(4);
      \u0275\u0275property("maxlength", ctx.maxPincodeLength);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["pincode"].hasError("required") && ctx.customerForm.controls["pincode"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerForm.controls["pincode"].hasError("invalidPincode") && ctx.customerForm.controls["pincode"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showTaxSection && ctx.taxControl1 && ctx.taxControl2);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.customerStatus != "approved");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isExitModalOpen);
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, FormControlDirective, FormGroupDirective, FormControlName, CommonModule, NgForOf, NgIf, AlertsComponent], styles: ["\n\n.form1_div[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.inputwidth[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.section[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 20px;\n  border-radius: 5px;\n  margin-bottom: 10px;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: bold;\n  margin-bottom: 15px;\n}\n.form1_div[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.input_box[_ngcontent-%COMP%] {\n  width: 95%;\n  border: 2px solid #DBDBDB;\n  border-radius: 5px;\n  padding: 5px 5px;\n}\n.body[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.label[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 600;\n  font-size: 14px;\n}\n.cancel_bt[_ngcontent-%COMP%] {\n  padding: 8px 50px;\n  border: none;\n  border-radius: 5px;\n  background: #C6C6C6;\n  color: #4E4E4E;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%] {\n  padding: 8px 15px;\n  border: none;\n  border-radius: 5px;\n  background: #800020;\n  color: white;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%]:disabled {\n  background: #b35a78;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\nlabel[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 600;\n  font-size: 14px;\n}\nh3[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\ninput[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 400;\n  font-size: 13px;\n}\nselect[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 400;\n  font-size: 13px;\n}\n.error[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 13px;\n  font-family: urbanist;\n}\nspan[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 13px;\n  font-family: urbanist;\n}\n/*# sourceMappingURL=office-details.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OfficeDetailsComponent, { className: "OfficeDetailsComponent", filePath: "src\\app\\hotel-enrollment-tabview\\office-details\\office-details.component.ts", lineNumber: 33 });
})();

// src/app/hotel-enrollment-tabview/property-details1/property-details1.component.ts
function PropertyDetails1Component_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Hotel name is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Contact person is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Name should not contain numbers. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Designation is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_option_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 81);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275property("value", item_r2.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", item_r2.country, " (", item_r2.code, ")");
  }
}
function PropertyDetails1Component_span_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Country code is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Phone Number is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "small", 82);
    \u0275\u0275text(2, "Only numbers, +, -, spaces, and brackets ( ) are allowed.");
    \u0275\u0275elementEnd()();
  }
}
function PropertyDetails1Component_span_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Phone Number is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "small", 82);
    \u0275\u0275text(2, "Only numbers, +, -, spaces, and brackets ( ) are allowed.");
    \u0275\u0275elementEnd()();
  }
}
function PropertyDetails1Component_span_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Email is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Valid email is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Brand / Franchise is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_74_span_4_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Other brand name is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function PropertyDetails1Component_div_74_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275template(1, PropertyDetails1Component_div_74_span_4_ng_container_1_Template, 2, 0, "ng-container", 70);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const whitespaceError_r3 = \u0275\u0275reference(6);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.customerProprtyDetailsForm.controls["other_brand_name"].hasError("required"))("ngIfElse", whitespaceError_r3);
  }
}
function PropertyDetails1Component_div_74_ng_template_5_span_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Only whitespace is not allowed. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_74_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PropertyDetails1Component_div_74_ng_template_5_span_0_Template, 2, 0, "span", 12);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngIf", ctx_r3.customerProprtyDetailsForm.controls["other_brand_name"].hasError("whitespace"));
  }
}
function PropertyDetails1Component_div_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "label");
    \u0275\u0275text(2, "Enter your brand name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "input", 83);
    \u0275\u0275template(4, PropertyDetails1Component_div_74_span_4_Template, 2, 2, "span", 12)(5, PropertyDetails1Component_div_74_ng_template_5_Template, 1, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r3.customerProprtyDetailsForm.controls["other_brand_name"].invalid && (ctx_r3.customerProprtyDetailsForm.controls["other_brand_name"].touched || ctx_r3.customerProprtyDetailsForm.controls["other_brand_name"].dirty));
  }
}
function PropertyDetails1Component_span_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Door No is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_91_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Address is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_92_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_option_97_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 81);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const country_r5 = ctx.$implicit;
    \u0275\u0275property("value", country_r5.country);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(country_r5.country);
  }
}
function PropertyDetails1Component_span_98_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Country is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_option_103_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 81);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const states_r6 = ctx.$implicit;
    \u0275\u0275property("value", states_r6.state);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(states_r6.state);
  }
}
function PropertyDetails1Component_span_104_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " State is required ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_109_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " City is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_110_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_111_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " \u274C Special characters are not allowed. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_116_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Location is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_117_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_122_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Pincode is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_span_123_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 84);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_3_0 = ctx_r3.customerProprtyDetailsForm.controls["property_pincode"].getError("invalidPincode")) == null ? null : tmp_3_0.message, " ");
  }
}
function PropertyDetails1Component_div_124_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.taxField1Label, " is required. ");
  }
}
function PropertyDetails1Component_div_124_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87);
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_124_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_4_0 = ctx_r3.taxControl1.getError("invalidTaxId")) == null ? null : tmp_4_0.message, " ");
  }
}
function PropertyDetails1Component_div_124_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.taxField2Label, " is required. ");
  }
}
function PropertyDetails1Component_div_124_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87);
    \u0275\u0275text(1, " Cannot be empty or only spaces. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_124_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_4_0 = ctx_r3.taxControl2.getError("invalidTaxId")) == null ? null : tmp_4_0.message, " ");
  }
}
function PropertyDetails1Component_div_124_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "h3", 7);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "a", 8);
    \u0275\u0275text(4, " - All fields are required ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 9)(6, "div", 10)(7, "label");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 85);
    \u0275\u0275listener("keypress", function PropertyDetails1Component_div_124_Template_input_keypress_9_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onlyAllowAlphaNumeric($event));
    })("paste", function PropertyDetails1Component_div_124_Template_input_paste_9_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.handleAlphaNumericPaste($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, PropertyDetails1Component_div_124_div_10_Template, 2, 1, "div", 86)(11, PropertyDetails1Component_div_124_div_11_Template, 2, 0, "div", 86)(12, PropertyDetails1Component_div_124_div_12_Template, 2, 1, "div", 86);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 10)(14, "label");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 85);
    \u0275\u0275listener("keypress", function PropertyDetails1Component_div_124_Template_input_keypress_16_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onlyAllowAlphaNumeric($event));
    })("paste", function PropertyDetails1Component_div_124_Template_input_paste_16_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.handleAlphaNumericPaste($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, PropertyDetails1Component_div_124_div_17_Template, 2, 1, "div", 86)(18, PropertyDetails1Component_div_124_div_18_Template, 2, 0, "div", 86)(19, PropertyDetails1Component_div_124_div_19_Template, 2, 1, "div", 86);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.taxSectionTitle);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r3.taxField1Label);
    \u0275\u0275advance();
    \u0275\u0275property("formControl", ctx_r3.taxControl1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.taxControl1.hasError("required") && ctx_r3.taxControl1.touched);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.taxControl1.hasError("whitespace") && ctx_r3.taxControl1.touched);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.taxControl1.hasError("invalidTaxId") && ctx_r3.taxControl1.touched);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.taxField2Label);
    \u0275\u0275advance();
    \u0275\u0275property("formControl", ctx_r3.taxControl2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.taxControl2.hasError("required") && ctx_r3.taxControl2.touched);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.taxControl2.hasError("whitespace") && ctx_r3.taxControl2.touched);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.taxControl2.hasError("invalidTaxId") && ctx_r3.taxControl2.touched);
  }
}
function PropertyDetails1Component_a_129_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u2013 Each room is charged \u20B9", ctx_r3.propertyPricingMap[ctx_r3.selectedPropertySize], " per month ");
  }
}
function PropertyDetails1Component_div_160_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r3.customerdata.subscription_detail.discountValue, "%");
  }
}
function PropertyDetails1Component_div_160_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u20B9", ctx_r3.customerdata.subscription_detail.discountValue, "");
  }
}
function PropertyDetails1Component_div_160_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 88)(1, "div", 89);
    \u0275\u0275element(2, "i", 90);
    \u0275\u0275elementStart(3, "span", 91);
    \u0275\u0275text(4, " Special Discount Applied: ");
    \u0275\u0275elementStart(5, "strong", 92);
    \u0275\u0275template(6, PropertyDetails1Component_div_160_span_6_Template, 2, 1, "span", 12)(7, PropertyDetails1Component_div_160_span_7_Template, 2, 1, "span", 12);
    \u0275\u0275text(8, " OFF ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r3.customerdata.subscription_detail.discountType === "percentage");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.customerdata.subscription_detail.discountType !== "percentage");
  }
}
function PropertyDetails1Component_div_170_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Number of rooms is required. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_170_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Must be greater than 0. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_170_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Number of rooms exceeds the limit for the selected property size (Max: ", ctx_r3.propertySizeLimits[ctx_r3.selectedPropertySize], " rooms). Please enter a value within the range or select a larger property size. ");
  }
}
function PropertyDetails1Component_div_170_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Number of rooms is too low for the selected property size ");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" (Min: ", ctx_r3.propertySizeRanges[ctx_r3.selectedPropertySize] ? ctx_r3.propertySizeRanges[ctx_r3.selectedPropertySize].min : "", " rooms). Please enter a higher value or select a smaller property size. ");
  }
}
function PropertyDetails1Component_div_170_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 93);
    \u0275\u0275template(1, PropertyDetails1Component_div_170_span_1_Template, 2, 0, "span", 12)(2, PropertyDetails1Component_div_170_span_2_Template, 2, 0, "span", 12)(3, PropertyDetails1Component_div_170_span_3_Template, 2, 1, "span", 12)(4, PropertyDetails1Component_div_170_span_4_Template, 3, 1, "span", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_3_0 = ctx_r3.customerProprtyDetailsForm.get("number_of_rooms")) == null ? null : tmp_3_0.errors == null ? null : tmp_3_0.errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_4_0 = ctx_r3.customerProprtyDetailsForm.get("number_of_rooms")) == null ? null : tmp_4_0.errors == null ? null : tmp_4_0.errors["min"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_5_0 = ctx_r3.customerProprtyDetailsForm.get("number_of_rooms")) == null ? null : tmp_5_0.errors == null ? null : tmp_5_0.errors["maxExceeded"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_6_0 = ctx_r3.customerProprtyDetailsForm.get("number_of_rooms")) == null ? null : tmp_6_0.errors == null ? null : tmp_6_0.errors["belowMin"]);
  }
}
function PropertyDetails1Component_ng_container_197_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "img", 94);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r3.hotelLogoUrl, \u0275\u0275sanitizeUrl);
  }
}
function PropertyDetails1Component_ng_template_198_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 95);
    \u0275\u0275text(1, " No Logo Uploaded ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_211_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 41);
    \u0275\u0275element(2, "input", 96);
    \u0275\u0275elementStart(3, "small");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const option_r9 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("id", option_r9.id)("value", option_r9.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r9.label);
  }
}
function PropertyDetails1Component_div_212_ul_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul")(1, "li");
    \u0275\u0275text(2, "Copy of Company PAN card\xA0(Entity Pan card).");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "li");
    \u0275\u0275text(4, "Copy of Signing authority PAN card and Aadhar card.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "li");
    \u0275\u0275text(6, "Copy of 1st\xA0three and last three pages of Memorandum of Association\xA0along with the Certificate of Incorporation.\xA0");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "li");
    \u0275\u0275text(8, "Office Address proof (In Company\u2019s Name): Copy of your Landline Telephone Bill (or) Bank Account Statement. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "li");
    \u0275\u0275text(10, "GST Certificate.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "li");
    \u0275\u0275text(12, "Cancelled cheque.");
    \u0275\u0275elementEnd()();
  }
}
function PropertyDetails1Component_div_212_ul_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul")(1, "li");
    \u0275\u0275text(2, "Copy of Signing authority PAN card and Aadhaar card copy(Scan Copy)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "li");
    \u0275\u0275text(4, "Office Address proof (In Company\u2019s Name): Copy of your Landline Telephone Bill (or) Bank Account Statement (Scan Copy)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "li");
    \u0275\u0275text(6, "Shop and Establishment certificate OR Any other Govt. issued registration proof. (Scan Copy)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "li");
    \u0275\u0275text(8, "GST Certificate (Scan Copy) ( If merchant is not eligible for GST, this won\u2019t be applicable). ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "li");
    \u0275\u0275text(10, "Cancelled cheque copy (Scan Copy)");
    \u0275\u0275elementEnd()();
  }
}
function PropertyDetails1Component_div_212_ul_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul")(1, "li");
    \u0275\u0275text(2, "Copy of PAN card (Entity Pan card) (Scan Copy)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "li");
    \u0275\u0275text(4, "Copy of Signing authority PAN card and Aadhar card.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "li");
    \u0275\u0275text(6, "Copy Partnership Deed / LLP Agreement (Scan Copy)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "li");
    \u0275\u0275text(8, "Office Address proof (In Company\u2019s Name): Copy of your Landline Telephone Bill (or) Bank Account Statement (Scan Copy) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "li");
    \u0275\u0275text(10, "GST Certificate. (Scan Copy)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "li");
    \u0275\u0275text(12, "Cancelled cheque. (Scan Copy)");
    \u0275\u0275elementEnd()();
  }
}
function PropertyDetails1Component_div_212_ul_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul")(1, "li");
    \u0275\u0275text(2, "Copy of Signing authority PAN card and Aadhar card.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "li");
    \u0275\u0275text(4, "Cancelled cheque.");
    \u0275\u0275elementEnd()();
  }
}
function PropertyDetails1Component_div_212_ul_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul")(1, "li");
    \u0275\u0275text(2, "Copy of PAN card (Entity Pan card) (Scan Copy)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "li");
    \u0275\u0275text(4, "Copy of Signing authority PAN card and Aadhar card.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "li");
    \u0275\u0275text(6, "Cancelled cheque copy. (Scan Copy)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "li");
    \u0275\u0275text(8, "Trust Deed (Scan Copy)");
    \u0275\u0275elementEnd()();
  }
}
function PropertyDetails1Component_div_212_div_13_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Upload is required ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_212_div_13_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 108);
    \u0275\u0275text(1, " Please upload all mandatory documents before submitting the form. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_212_div_13_div_15_i_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "i", 117);
    \u0275\u0275listener("click", function PropertyDetails1Component_div_212_div_13_div_15_i_13_Template_i_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const doc_r13 = \u0275\u0275nextContext().$implicit;
      const rowFileInput_r15 = \u0275\u0275reference(2);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.triggerUpload(doc_r13.name, rowFileInput_r15));
    });
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_212_div_13_div_15_span_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 118);
    \u0275\u0275text(1, "Uploaded");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_212_div_13_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 109)(1, "input", 103, 4);
    \u0275\u0275listener("change", function PropertyDetails1Component_div_212_div_13_div_15_Template_input_change_1_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onFileChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 110);
    \u0275\u0275element(4, "img", 111);
    \u0275\u0275elementStart(5, "div")(6, "div", 112);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 113);
    \u0275\u0275text(9, "Maximum File size \u2022 2MB");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 114)(11, "i", 73);
    \u0275\u0275listener("click", function PropertyDetails1Component_div_212_div_13_div_15_Template_i_click_11_listener() {
      const doc_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.removeDocument(doc_r13.name));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "i", 72);
    \u0275\u0275listener("click", function PropertyDetails1Component_div_212_div_13_div_15_Template_i_click_12_listener() {
      const doc_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.previewDocument(doc_r13.name));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, PropertyDetails1Component_div_212_div_13_div_15_i_13_Template, 1, 0, "i", 115)(14, PropertyDetails1Component_div_212_div_13_div_15_span_14_Template, 2, 0, "span", 116);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const doc_r13 = ctx.$implicit;
    const status_r16 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(doc_r13.name);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("disabled-icon", status_r16 == "approved");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !ctx_r3.uploadedDocuments[doc_r13.name]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.uploadedDocuments[doc_r13.name] || status_r16 == "approved");
  }
}
function PropertyDetails1Component_div_212_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 101)(1, "div", 58)(2, "div", 59)(3, "div", 60)(4, "div", 102);
    \u0275\u0275element(5, "i", 62);
    \u0275\u0275elementStart(6, "input", 103, 3);
    \u0275\u0275listener("change", function PropertyDetails1Component_div_212_div_13_Template_input_change_6_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onFileChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, PropertyDetails1Component_div_212_div_13_div_8_Template, 2, 0, "div", 12);
    \u0275\u0275elementStart(9, "button", 104);
    \u0275\u0275listener("click", function PropertyDetails1Component_div_212_div_13_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r10);
      const fileInput_r11 = \u0275\u0275reference(7);
      return \u0275\u0275resetView(fileInput_r11.click());
    });
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "p", 65);
    \u0275\u0275text(12, "Maximum file size 2MB");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(13, PropertyDetails1Component_div_212_div_13_div_13_Template, 2, 0, "div", 105);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 106);
    \u0275\u0275template(15, PropertyDetails1Component_div_212_div_13_div_15_Template, 15, 5, "div", 107);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const status_r16 = \u0275\u0275nextContext().ngIf;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275property("ngIf", ((tmp_6_0 = ctx_r3.customerProprtyDetailsForm.get("uploaded_documents")) == null ? null : tmp_6_0.invalid) && ((tmp_6_0 = ctx_r3.customerProprtyDetailsForm.get("uploaded_documents")) == null ? null : tmp_6_0.touched));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r3.nextPendingDocument || status_r16 == "approved");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.nextPendingDocument ? "Upload " + ctx_r3.nextPendingDocument : "All Documents Uploaded", " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", !ctx_r3.isAllDocumentsUploaded());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r3.selectedDocumentList);
  }
}
function PropertyDetails1Component_div_212_div_14_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Upload is required ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_212_div_14_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 108);
    \u0275\u0275text(1, " Please upload all mandatory documents before submitting the form. ");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_212_div_14_div_15_i_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "i", 117);
    \u0275\u0275listener("click", function PropertyDetails1Component_div_212_div_14_div_15_i_13_Template_i_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const doc_r20 = \u0275\u0275nextContext().$implicit;
      const rowFileInput_r22 = \u0275\u0275reference(2);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.triggerApiUpload(doc_r20.document_name, rowFileInput_r22));
    });
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_212_div_14_div_15_span_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 118);
    \u0275\u0275text(1, "Uploaded");
    \u0275\u0275elementEnd();
  }
}
function PropertyDetails1Component_div_212_div_14_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 109)(1, "input", 103, 4);
    \u0275\u0275listener("change", function PropertyDetails1Component_div_212_div_14_div_15_Template_input_change_1_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onFileChangeApi($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 110);
    \u0275\u0275element(4, "img", 111);
    \u0275\u0275elementStart(5, "div")(6, "div", 112);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 113);
    \u0275\u0275text(9, "Maximum File size \u2022 2MB");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 114)(11, "i", 73);
    \u0275\u0275listener("click", function PropertyDetails1Component_div_212_div_14_div_15_Template_i_click_11_listener() {
      const doc_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.removeDocumentApi(doc_r20));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "i", 72);
    \u0275\u0275listener("click", function PropertyDetails1Component_div_212_div_14_div_15_Template_i_click_12_listener() {
      const doc_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.previewApiDocument(doc_r20.document_url));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, PropertyDetails1Component_div_212_div_14_div_15_i_13_Template, 1, 0, "i", 115)(14, PropertyDetails1Component_div_212_div_14_div_15_span_14_Template, 2, 0, "span", 116);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const doc_r20 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(doc_r20.document_name);
    \u0275\u0275advance(4);
    \u0275\u0275classProp("disabled-icon", ctx_r3.customerStatus == "approved");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", doc_r20.document_url == "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", doc_r20.document_url);
  }
}
function PropertyDetails1Component_div_212_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 101)(1, "div", 58)(2, "div", 59)(3, "div", 60)(4, "div", 102);
    \u0275\u0275element(5, "i", 62);
    \u0275\u0275elementStart(6, "input", 103, 3);
    \u0275\u0275listener("change", function PropertyDetails1Component_div_212_div_14_Template_input_change_6_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onFileChangeApi($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, PropertyDetails1Component_div_212_div_14_div_8_Template, 2, 0, "div", 12);
    \u0275\u0275elementStart(9, "button", 104);
    \u0275\u0275listener("click", function PropertyDetails1Component_div_212_div_14_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r17);
      const fileInput_r18 = \u0275\u0275reference(7);
      return \u0275\u0275resetView(fileInput_r18.click());
    });
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "p", 65);
    \u0275\u0275text(12, "Maximum file size 2MB");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(13, PropertyDetails1Component_div_212_div_14_div_13_Template, 2, 0, "div", 105);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 106);
    \u0275\u0275template(15, PropertyDetails1Component_div_212_div_14_div_15_Template, 15, 5, "div", 107);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const status_r16 = \u0275\u0275nextContext().ngIf;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275property("ngIf", ((tmp_6_0 = ctx_r3.customerProprtyDetailsForm.get("uploaded_documents")) == null ? null : tmp_6_0.invalid) && ((tmp_6_0 = ctx_r3.customerProprtyDetailsForm.get("uploaded_documents")) == null ? null : tmp_6_0.touched));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r3.hasPendingDocument || status_r16 == "approved");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.hasPendingDocument ? "Upload " + ctx_r3.nextApiPendingDocument : "All Documents Uploaded", " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", !ctx_r3.isAllApiDocumentsUploaded());
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r3.uploadedDocumentsApi);
  }
}
function PropertyDetails1Component_div_212_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97)(1, "h3", 98);
    \u0275\u0275text(2, "Upload Document");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "small", 99)(4, "span", 52);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, "We require the following mandatory documents");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div");
    \u0275\u0275template(8, PropertyDetails1Component_div_212_ul_8_Template, 13, 0, "ul", 12)(9, PropertyDetails1Component_div_212_ul_9_Template, 11, 0, "ul", 12)(10, PropertyDetails1Component_div_212_ul_10_Template, 13, 0, "ul", 12)(11, PropertyDetails1Component_div_212_ul_11_Template, 5, 0, "ul", 12)(12, PropertyDetails1Component_div_212_ul_12_Template, 9, 0, "ul", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, PropertyDetails1Component_div_212_div_13_Template, 16, 5, "div", 100)(14, PropertyDetails1Component_div_212_div_14_Template, 16, 5, "div", 100);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const status_r16 = ctx.ngIf;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275property("ngIf", status_r16 === "Private Limited / Public Limited Company");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", status_r16 === "Sole Proprietor");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", status_r16 === "Partnership Firm / LLP");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", status_r16 === "Individual");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", status_r16 === "NGO or Other (Business Filing Status)");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r3.customerdata.property_details == null ? null : ctx_r3.customerdata.property_details.kyc_documents) == void 0 || (ctx_r3.customerdata.property_details == null ? null : ctx_r3.customerdata.property_details.kyc_documents == null ? null : ctx_r3.customerdata.property_details.kyc_documents.uploaded_documents) == void 0 || (ctx_r3.customerdata.property_details == null ? null : ctx_r3.customerdata.property_details.kyc_documents == null ? null : ctx_r3.customerdata.property_details.kyc_documents.uploaded_documents == null ? null : ctx_r3.customerdata.property_details.kyc_documents.uploaded_documents.length) == 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r3.customerdata.property_details == null ? null : ctx_r3.customerdata.property_details.kyc_documents == null ? null : ctx_r3.customerdata.property_details.kyc_documents.uploaded_documents == null ? null : ctx_r3.customerdata.property_details.kyc_documents.uploaded_documents.length) > 0 && ctx_r3.uploadedDocumentsApi.length > 0);
  }
}
function PropertyDetails1Component_button_217_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 119);
    \u0275\u0275listener("click", function PropertyDetails1Component_button_217_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onSubmit());
    });
    \u0275\u0275text(1, "Save & Continue");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r3.customerProprtyDetailsForm.invalid || !ctx_r3.isAllDocumentsUploaded() || !ctx_r3.hotelLogoUrl);
  }
}
function PropertyDetails1Component_button_218_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 119);
    \u0275\u0275listener("click", function PropertyDetails1Component_button_218_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r24);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onSubmit());
    });
    \u0275\u0275text(1, "Save & Continue");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r3.customerProprtyDetailsForm.invalid || !ctx_r3.isAllApiDocumentsUploaded() || !ctx_r3.hotelLogoUrl);
  }
}
var PropertyDetails1Component = class _PropertyDetails1Component {
  authTokenService;
  hotelenrollmenttabviewService;
  loaderService;
  alertService;
  router;
  activatedRoute;
  checkoutApiService;
  localStorageService;
  hotelenrollmentservice;
  profileService;
  hierarchyService;
  sharedDataService;
  isVisible = false;
  close = new EventEmitter();
  customerProprtyDetailsForm = new FormGroup({});
  hotelId = null;
  countryDropdownList = [];
  countryCodeList = COUNTRY_CODES;
  customerId = null;
  orderData;
  memberId = null;
  isOtherBrand = false;
  customerdata = {};
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  states;
  statesDropdownList = [];
  upsertData;
  // Newly added
  continue = new EventEmitter();
  taxSectionTitle = "";
  taxField1Label = "";
  taxField2Label = "";
  taxField1Key = "";
  taxField2Key = "";
  showTaxSection = false;
  maxPincodeLength = 10;
  isInitialLoad = false;
  get taxControl1() {
    return this.customerProprtyDetailsForm.get(this.taxField1Key);
  }
  get taxControl2() {
    return this.customerProprtyDetailsForm.get(this.taxField2Key);
  }
  companyStatusOptions = [
    { id: "radio1", label: "Private Limited / Public Limited Company" },
    { id: "radio2", label: "Sole Proprietor" },
    { id: "radio3", label: "Partnership Firm / LLP" },
    { id: "radio4", label: "Individual" },
    { id: "radio5", label: "NGO or Other (Business Filing Status)" }
  ];
  companyStatusDocuments = {
    "Private Limited / Public Limited Company": [
      { name: "Company PAN card" },
      { name: "Signing authority PAN card" },
      { name: "Signing authority Aadhar card" },
      { name: "MOA & Certificate of Incorporation" },
      { name: "Office Address Proof (Landline/BanK Statement)" },
      { name: "GST Certificate" },
      { name: "Cancelled Cheque" }
    ],
    "Sole Proprietor": [
      { name: "Signing authority PAN card" },
      { name: "Signing authority Aadhar card" },
      { name: "Office Address Proof (Landline/BanK Statement)" },
      { name: "Shop and Establishment Certificate" },
      { name: "GST Certificate (if applicable)" },
      { name: "Cancelled Cheque" }
    ],
    "Partnership Firm / LLP": [
      { name: "Company PAN card" },
      { name: "Signing authority PAN card" },
      { name: "Signing authority Aadhar card" },
      { name: "Partnership Deed / LLP Agreement" },
      { name: "Office Address Proof (Landline/BanK Statement)" },
      { name: "GST Certificate" },
      { name: "Cancelled Cheque" }
    ],
    "Individual": [
      { name: "Signing authority PAN card" },
      { name: "Signing authority Aadhar card" },
      { name: "Cancelled Cheque" }
    ],
    "NGO or Other (Business Filing Status)": [
      { name: "Company PAN card" },
      { name: "Signing authority PAN card" },
      { name: "Signing authority Aadhar card" },
      { name: "Trust Deed" },
      { name: "Cancelled Cheque" }
    ]
  };
  uploadedDocuments = {};
  uploaded_documents = [];
  uploadedDocumentsApi = [];
  // Newly added for payment done
  paymentDone;
  hotelLogo = null;
  hotelLogoUrl = null;
  logoUploading = false;
  // Selected property size
  // selectedPropertySize: string = '01-50 Rooms';
  // plans: any[] = [];
  // selectedPropertySize: string = ''; // <-- no hardcoded default
  // propertyPricingMap: any = {}; // stores mapping of all plan sizes & prices
  // finalPrice: number = 0;
  // totalCost: number = 0;
  selectedPropertySize = "";
  // don't hardcode default here
  plans = [];
  propertyPricingMap = {};
  singleRoomFinalPrice = 0;
  // from "SingleRoomPricing"
  finalPrice = 0;
  // current selected per-room final price
  totalCost = 0;
  // perRoomCost!: number; // default
  // finalPrice!: number;
  // totalCost!: number; // default initial total cost
  // plans: any[] = [];
  propertySizes = [];
  // will be fetched from API
  // Add a map to define max rooms for each property size
  propertySizeLimits = {
    "01-50 Rooms": 50,
    "51-100 Rooms": 100,
    "101-150 Rooms": 150,
    "150 and above Rooms": Infinity
    // no upper limit
  };
  // Min/max range per property size band
  propertySizeRanges = {
    "01-50 Rooms": { min: 1, max: 50 },
    "51-100 Rooms": { min: 51, max: 100 },
    "101-150 Rooms": { min: 101, max: 150 },
    "150 and above Rooms": { min: 151, max: Infinity }
  };
  // dynamicRoomCost: number = 0;
  status = "";
  customerStatus = "";
  // Newly added fo hierarchy member_id update
  hierarchyData;
  // Newly added for documents upload
  originalUploadedDocuments = [];
  // The company_status value that was last saved to the server
  originalCompanyStatus = "";
  // Tracks which specific doc the user clicked upload for
  selectedApiDocName = null;
  selectedUploadDoc = null;
  constructor(authTokenService, hotelenrollmenttabviewService, loaderService, alertService, router, activatedRoute, checkoutApiService, localStorageService, hotelenrollmentservice, profileService, hierarchyService, sharedDataService) {
    this.authTokenService = authTokenService;
    this.hotelenrollmenttabviewService = hotelenrollmenttabviewService;
    this.loaderService = loaderService;
    this.alertService = alertService;
    this.router = router;
    this.activatedRoute = activatedRoute;
    this.checkoutApiService = checkoutApiService;
    this.localStorageService = localStorageService;
    this.hotelenrollmentservice = hotelenrollmentservice;
    this.profileService = profileService;
    this.hierarchyService = hierarchyService;
    this.sharedDataService = sharedDataService;
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const currentUrl = event.url;
        this.isVisible = currentUrl.includes("confirmation");
        if (currentUrl.includes("confirmation")) {
          let nextTab = document.getElementById("profile-tab");
          if (nextTab) {
            nextTab.click();
          }
        }
      }
    });
  }
  ngOnInit() {
    this.memberId = this.localStorageService.get("MemberId");
    this.executeFunctions();
    this.customerProprtyDetailsForm = new FormGroup({
      hotel_name: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      // contact_person: new FormControl('', [Validators.required, CustomValidators.noWhitespaceValidator]),
      contact_person: new FormControl("", [Validators.required, Validators.pattern(/^([^0-9]*)$/), CustomValidators.noWhitespaceValidator]),
      designation: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      country_code: new FormControl("+91", Validators.required),
      primary_phone_number: new FormControl("", [Validators.required, Validators.pattern(/^[0-9\s\-+()]+$/), CustomValidators.noWhitespaceValidator]),
      secondary_phone_number: new FormControl("", [Validators.required, Validators.pattern(/^[0-9\s\-+()]+$/), CustomValidators.noWhitespaceValidator]),
      // email: new FormControl('', [Validators.required, Validators.email]), 
      // Newly added & commented for consective dots
      // email: new FormControl('', [Validators.required, Validators.pattern(/^[a-zA-Z0-9_%+-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/)]),
      email: new FormControl("", [Validators.required, Validators.pattern(/^[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/)]),
      // End of newly added & commented for consective dots
      brand: new FormControl("", Validators.required),
      property_doorno: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      property_address: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      // property_city: new FormControl('', [Validators.required, CustomValidators.noWhitespaceValidator]),
      property_city: new FormControl("", [Validators.required, Validators.pattern(/^[a-zA-Z0-9\s.'-]*$/), CustomValidators.noWhitespaceValidator]),
      property_state: new FormControl("", Validators.required),
      property_location: new FormControl("", [Validators.required, CustomValidators.noWhitespaceValidator]),
      property_country: new FormControl("", Validators.required),
      property_pincode: new FormControl("", [Validators.required, CustomValidators.dynamicPincodeValidator()]),
      property_size: new FormControl("", Validators.required),
      // Newly added
      company_status: new FormControl("", Validators.required),
      // other_brand_name: new FormControl('', Validators.required),
      // Newly added for other brand name
      other_brand_name: new FormControl(""),
      // uploaded_documents: new FormControl('', Validators.required),
      // Newly added for room number 
      number_of_rooms: new FormControl("", [Validators.required])
    });
    const companyStatusControl = this.customerProprtyDetailsForm.get("company_status");
    if (companyStatusControl) {
      companyStatusControl.valueChanges.subscribe((status) => {
        this.onCompanyStatusChange(status);
      });
    }
    if (this.memberId !== void 0 && this.memberId !== null && this.memberId !== "" && this.memberId !== "undefined" && this.memberId !== "null") {
      this.getCustomerById().then(() => {
        if (!this.selectedPropertySize && Object.keys(this.propertyPricingMap).length > 0) {
          const defaultSize = Object.keys(this.propertyPricingMap).find((k) => k !== "SingleRoomPricing") || Object.keys(this.propertyPricingMap)[0];
          this.selectedPropertySize = defaultSize;
          this.customerProprtyDetailsForm.get("property_size")?.setValue(defaultSize);
        }
      });
    }
    this.getCustomerDataAfterConfirmation();
    this.countryDropdownList = COUNTRY_STATES;
    this.statesDropdownList = [];
    this.customerProprtyDetailsForm.get("property_state")?.disable();
    this.customerProprtyDetailsForm.get("property_country")?.valueChanges.subscribe((selectedCountryName) => {
      if (selectedCountryName) {
        const selectedCountry = COUNTRY_STATES.find((c) => c.country === selectedCountryName);
        if (selectedCountry) {
          this.statesDropdownList = selectedCountry.states.map((s) => ({ state: s, code: "", flag: "" }));
          if (this.customerProprtyDetailsForm.disabled || this.customerStatus === "approved") {
            this.customerProprtyDetailsForm.get("property_state")?.disable({ emitEvent: false });
          } else {
            this.customerProprtyDetailsForm.get("property_state")?.enable({ emitEvent: false });
          }
        } else {
          this.statesDropdownList = [];
          this.customerProprtyDetailsForm.get("property_state")?.disable({ emitEvent: false });
        }
      } else {
        this.statesDropdownList = [];
        this.customerProprtyDetailsForm.get("property_state")?.disable({ emitEvent: false });
      }
      if (!this.isInitialLoad) {
        const stateCtrl = this.customerProprtyDetailsForm.get("property_state");
        if (stateCtrl) {
          stateCtrl.setValue("", { emitEvent: false });
          const selectedCountry = COUNTRY_STATES.find((c) => c.country === selectedCountryName);
          if (selectedCountry && !stateCtrl.disabled) {
            stateCtrl.markAsTouched();
          }
        }
      }
      const pincodeCtrl = this.customerProprtyDetailsForm.get("property_pincode");
      const rule = PINCODE_RULES[selectedCountryName || "default"] || PINCODE_RULES["default"];
      this.maxPincodeLength = rule.maxLength;
      if (pincodeCtrl) {
        pincodeCtrl.updateValueAndValidity();
        if (!this.isInitialLoad && pincodeCtrl.value) {
          pincodeCtrl.markAsTouched();
        }
      }
      if (!this.isInitialLoad) {
        this.onCountryOrStateChange(selectedCountryName, this.customerProprtyDetailsForm.get("property_state")?.value, false);
      }
    });
    this.customerProprtyDetailsForm.get("property_state")?.valueChanges.subscribe((selectedStateName) => {
      if (!this.isInitialLoad) {
        this.onCountryOrStateChange(this.customerProprtyDetailsForm.get("property_country")?.value, selectedStateName, false);
      }
    });
  }
  // Newly added for disabling form on payment done
  ngOnChanges(changes) {
    if (changes["paymentDone"] || this.paymentDone) {
      this.customerProprtyDetailsForm.get("property_size")?.disable();
      this.customerProprtyDetailsForm.get("number_of_rooms")?.disable();
    }
  }
  refreshData() {
    this.executeFunctions();
  }
  isFormValid() {
    return this.customerProprtyDetailsForm.valid;
  }
  getCustomerDataAfterConfirmation() {
    return __async(this, null, function* () {
      if (this.router.url.includes("confirmation")) {
        this.customerId = this.activatedRoute.snapshot.queryParamMap.get("customer_id");
        this.memberId = this.localStorageService.get("MemberId");
        this.executeFunctions().then(() => {
          this.getOrderData(this.memberId);
        });
      }
    });
  }
  onSubmit() {
    if (this.customerProprtyDetailsForm.valid) {
      this.customerUpdate();
    } else {
    }
  }
  /*  async customerUpdate() {
      // console.log('Clicked')
      delete this.customerdata._id;
      delete this.customerdata.password;
      //console.log(this.customerdata._id, this.customerdata, "test check ")
      const formValues = this.customerProprtyDetailsForm.getRawValue();
      let tempCustomerObject = {
        "contact_details": {
          hotel_name: formValues.hotel_name,
          contact_person: formValues.contact_person,
          designation: formValues.designation,
          primary_phone_number: formValues.primary_phone_number,
          secondary_phone_number: formValues.secondary_phone_number,
          email: formValues.email,
          brand: formValues.brand,
          other_brand_name: formValues.other_brand_name,
        },
        "property_address": {
          property_doorno: formValues.property_doorno,
          property_address: formValues.property_address,
          property_city: formValues.property_city,
          property_state: formValues.property_state,
          property_location: formValues.property_location,
          property_country: formValues.property_country,
          property_pincode: formValues.property_pincode,
          property_pan: formValues.property_pan,
          property_gst: formValues.property_gst,
          property_size: formValues.property_size,
          number_of_rooms: formValues.number_of_rooms
        },
        // Newly added
        "kyc_documents": {
          company_status: formValues.company_status,
          uploaded_documents: this.uploaded_documents
        },
        "hotel_logo": this.hotelLogoUrl
      }
      this.customerdata["property_details"] = tempCustomerObject;
      this.customerdata["name"] = formValues.hotel_name;
      this.customerdata["is_property_details_exists"] = true;
  
      //  Password key reset value
      // this.customerdata["password"] = this.localStorageService.get('Password');
      //console.log(tempCustomerObject)
      //console.log(this.customerdata, " this.customerdata")
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        payload: {
          customer_update: this.customerdata
        },
        extras: {
          find: {
            // id: this.hotelId
            customer_member_id: this.memberId
          }
        }
      }
      //console.log("123")
      // this.hotelenrollmenttabviewService.updateCustomer(requestBody).subscribe(
      this.hotelenrollmenttabviewService.updateCustomerSettings(requestBody).subscribe(
        resp => {
          this.loaderService.emitComplete();
          if (resp) {
            if (resp.success === 1 && resp.status_code === 200) {
              // this.hotelenrollmenttabviewService.updateCustomer(requestBody).subscribe(
              this.hotelenrollmenttabviewService.updateCustomerSettings(requestBody).subscribe(
                resp1 => {
                  this.loaderService.emitComplete();
                  if (resp1) {
                    // console.log(resp1.success, resp1.status_code, "resp1")
                    if (resp1.success === 1 && resp1.status_code === 200) {
                      let requestBody = {
                        domain_name: DOMAIN_NAME,
                        user_id: USER_ID,
                        extras: {
                          find: {
                            id: this.hotelId
                            // customer_member_id: this.memberId
                          }
                        }
                      };
                      this.hotelenrollmentservice.getLoginCustomerById(requestBody).subscribe(
                        resp2 => {
                          this.loaderService.emitComplete();
                          if (resp2) {
                            // console.log(resp2.result.data[0].customer_member_id, "Member iddddddd");
                            this.localStorageService.set('MemberId', resp2.result.data[0].customer_member_id);
                            // Newly added fo hierarchy member_id update - started
                            const customerMemberId = resp2.result.data[0].customer_member_id;
                            // console.log(customerMemberId, "Member id");
                            // this.getHierarchyById(this.hotelId).then(() => {
                            this.getHierarchyById(this.memberId).then(() => {
                              if (this.hierarchyData) {
                                const hierarchyMemberId = this.hierarchyData.member_id;
                                const hierarchyUpdateData: any = { ...this.hierarchyData };
                                delete hierarchyUpdateData._id;
                                if (hierarchyMemberId !== customerMemberId) {
                                  // Build update request for hierarchy
                                  const updateHierarchyBody = {
                                    domain_name: DOMAIN_NAME,
                                    user_id: USER_ID,
                                    payload: {
                                      hierarchy_update: {
                                        ...hierarchyUpdateData,
                                        member_id: customerMemberId   // update member_id
                                      }
                                    },
                                    extras: {
                                      find: {
                                        // Newly added for getting member id for customer type
                                        // customer_id: this.hierarchyData.customer_id
                                        member_id: this.hierarchyData.member_id
                                      }
                                    }
                                  };
                                  // Call update hierarchy API
                                  this.hierarchyService.apiCall(updateHierarchyBody, ENDPOINTS.UPDATE_HIERARCHY).subscribe(
                                    (resp: any) => {
                                      if (resp) {
                                        if (resp.success === 1 && resp.status_code === 200) {
                                          // Success message – do NOT navigate anywhere here
                                          // console.log("Hierarchy updated due to member_id mismatch");
                                          this.alertService.success('Hierarchy updated successfully', this.options);
  
                                        }
                                        else if (resp.success === 0) {
                                          if (resp.message) {
                                            this.alertService.error(resp.message, this.options);
                                          }
                                        }
                                        else if (resp.message && resp.status_code !== 200) {
                                          this.alertService.error(resp.message, this.options);
                                        }
                                        else {
                                          this.alertService.error('Something bad happened. Please try again!', this.options);
                                        }
                                      }
                                    },
                                    (err: any) => {
                                      if (err.error.statusCode === 403) {
                                        this.alertService.error('Session Time Out! Please login Again', this.options);
                                        this.router.navigate([`/login`], { skipLocationChange: false });
                                      }
                                      else if (err.error.message) {
                                        this.alertService.error(err.error.message, this.options);
                                      }
                                      else {
                                        this.alertService.error('Something bad happened. Please try again!', this.options);
                                      }
                                    }
                                  );
                                }
                              }
                            });
                            // Ended
                            this.hotelenrollmenttabviewService.clearAdminFormEvent();
                            //console.log("alerttttt")
                            this.alertService.success(resp1.message, this.options);
                            this.executeFunctions(); //For storing all values am calling this function
                            this.onContinue();
                            // //console.log(resp);
                          }
                        })
  
  
                    }
                  }
                })
            }
            else if (resp.success === 0) {
              if (resp.message) {
                this.alertService.error(resp.message, this.options);
              }
            }
            else if (resp.message && resp.status_code !== 200) {
              this.alertService.error(resp.message, this.options);
            }
            else {
              this.alertService.error('Something bad happened. Please try again!', this.options);
            }
          }
        },
        err => {
          this.loaderService.emitComplete();
          if (err.error.statusCode === 403) {
            this.alertService.error('Session Time Out! Please login Again', this.options)
            this.router.navigate([`/login`], { skipLocationChange: false });
          }
          else if (err.error.message) {
            this.alertService.error(err.error.message, this.options)
          }
          else {
            this.alertService.error('Something bad happened. Please try again!', this.options);
          }
        }
      )
    } */
  customerUpdate() {
    return __async(this, null, function* () {
      delete this.customerdata._id;
      delete this.customerdata.password;
      const formValues = this.customerProprtyDetailsForm.getRawValue();
      const tempCustomerObject = {
        contact_details: {
          hotel_name: formValues.hotel_name,
          contact_person: formValues.contact_person,
          designation: formValues.designation,
          country_code: formValues.country_code,
          primary_phone_number: formValues.primary_phone_number,
          secondary_phone_number: formValues.secondary_phone_number,
          email: formValues.email,
          brand: formValues.brand,
          other_brand_name: formValues.other_brand_name
        },
        property_address: __spreadValues({
          property_doorno: formValues.property_doorno,
          property_address: formValues.property_address,
          property_city: formValues.property_city,
          property_state: formValues.property_state,
          property_location: formValues.property_location,
          property_country: formValues.property_country,
          property_pincode: formValues.property_pincode,
          property_size: formValues.property_size,
          number_of_rooms: formValues.number_of_rooms
        }, formValues.property_country === "India" ? {
          property_pan: formValues.property_pan,
          property_gst: formValues.property_gst
        } : {
          property_vat: formValues.property_vat,
          property_tin: formValues.property_tin
        }),
        // Newly added
        kyc_documents: {
          company_status: formValues.company_status,
          uploaded_documents: this.uploaded_documents
        },
        hotel_logo: this.hotelLogoUrl
      };
      this.customerdata["property_details"] = tempCustomerObject;
      this.customerdata["name"] = formValues.hotel_name;
      this.customerdata["is_property_details_exists"] = true;
      this.customerdata["old_member_id"] = this.localStorageService.get("MemberId");
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        payload: {
          customer_update: this.customerdata
        },
        extras: {
          find: {
            // id: this.hotelId
            customer_member_id: this.memberId
          }
        }
      };
      this.hotelenrollmenttabviewService.updateCustomerSettings(requestBody).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp) {
          if (resp.success === 1 && resp.status_code === 200) {
            const getCustomerBody = {
              domain_name: DOMAIN_NAME,
              user_id: USER_ID,
              extras: {
                find: {
                  id: this.hotelId
                  // customer_member_id: this.memberId
                }
              }
            };
            this.hotelenrollmentservice.getLoginCustomerById(getCustomerBody).subscribe((resp2) => {
              this.loaderService.emitComplete();
              if (resp2) {
                const customerMemberId = resp2.result.data[0].customer_member_id;
                this.memberId = customerMemberId;
                this.localStorageService.set("MemberId", customerMemberId);
                const checkPayload = {
                  domain_name: DOMAIN_NAME,
                  user_id: USER_ID,
                  payload: {
                    integration_settings: {
                      member_id: customerMemberId
                    }
                  }
                };
                this.hotelenrollmenttabviewService.checkIsTechnicalInfoExist(checkPayload).subscribe({
                  next: (checkResp) => {
                    if (checkResp) {
                      if (checkResp.success === 1 && checkResp.status_code === 200) {
                        this.hotelenrollmenttabviewService.clearAdminFormEvent();
                        this.alertService.success(resp.message, this.options);
                        this.executeFunctions();
                        this.onContinue();
                      } else if (checkResp.success === 0) {
                        if (checkResp.message) {
                          this.alertService.error(checkResp.message, this.options);
                        }
                      } else if (checkResp.message && checkResp.status_code !== 200) {
                        this.alertService.error(checkResp.message, this.options);
                      } else {
                        this.alertService.error("Something bad happened. Please try again!", this.options);
                      }
                    }
                  },
                  error: (err) => {
                    this.loaderService.emitComplete();
                    if (err.error && err.error.statusCode === 403) {
                      this.alertService.error("Session Time Out! Please login Again", this.options);
                      this.router.navigate(["/login"], { skipLocationChange: false });
                    } else if (err.error && err.error.message) {
                      this.alertService.error(err.error.message, this.options);
                    } else {
                      this.alertService.error("Something bad happened. Please try again!", this.options);
                    }
                  }
                });
              }
            }, (err) => {
              this.loaderService.emitComplete();
              if (err.error.statusCode === 403) {
                this.alertService.error("Session Time Out! Please login Again", this.options);
                this.router.navigate(["/login"], { skipLocationChange: false });
              } else if (err.error.message) {
                this.alertService.error(err.error.message, this.options);
              } else {
                this.alertService.error("Something bad happened. Please try again!", this.options);
              }
            });
          } else if (resp.message.toLowerCase().includes("input parameters missing")) {
            this.alertService.error("Please fill all the required fields.", this.options);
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
        this.loaderService.emitComplete();
        if (err.error.statusCode === 403) {
          this.alertService.error("Session Time Out! Please login Again", this.options);
          this.router.navigate(["/login"], { skipLocationChange: false });
        } else if (err.error.message) {
          this.alertService.error(err.error.message, this.options);
        } else {
          this.alertService.error("Something bad happened. Please try again!", this.options);
        }
      });
    });
  }
  onCountryOrStateChange(country, state, isInitialLoad = false) {
    if (!country) {
      this.showTaxSection = false;
      if (this.taxField1Key)
        this.customerProprtyDetailsForm.removeControl(this.taxField1Key);
      if (this.taxField2Key)
        this.customerProprtyDetailsForm.removeControl(this.taxField2Key);
      this.taxField1Key = "";
      this.taxField2Key = "";
      return;
    }
    this.showTaxSection = true;
    const isIndia = country === "India";
    const newField1Key = isIndia ? "property_pan" : "property_vat";
    const newField2Key = isIndia ? "property_gst" : "property_tin";
    let newTaxSectionTitle = "";
    let newTaxField1Label = "";
    let newTaxField2Label = "";
    if (isIndia) {
      newTaxSectionTitle = "PAN & GST Details";
      newTaxField1Label = "PAN Number";
      newTaxField2Label = "GST";
    } else {
      newTaxSectionTitle = "VAT & TIN Details";
      newTaxField1Label = "VAT Number";
      newTaxField2Label = "Tax Identification Number (TIN)";
      if (country === "Spain") {
        newTaxField2Label = "Tax ID (NIF / NIE)";
        if (state === "Canary Islands") {
          newTaxSectionTitle = "IGIC & Tax ID Details";
          newTaxField1Label = "IGIC Number";
        } else {
          newTaxSectionTitle = "VAT & Tax ID Details";
          newTaxField1Label = "VAT Number (IVA)";
        }
      } else if (country === "Switzerland") {
        newTaxSectionTitle = "VAT & Business ID Details";
        newTaxField1Label = "VAT Number (MWST/TVA/IVA)";
        newTaxField2Label = "Business ID (UID)";
      } else if (country === "Germany") {
        newTaxSectionTitle = "VAT & Tax Number Details";
        newTaxField1Label = "VAT Number (USt-IdNr.)";
        newTaxField2Label = "Tax Number (Steuernummer)";
      } else if (country === "Austria") {
        newTaxSectionTitle = "VAT & Tax Number Details";
        newTaxField1Label = "VAT Number (UID)";
        newTaxField2Label = "Tax Number (Steuernummer)";
      } else if (country === "Poland") {
        newTaxSectionTitle = "VAT & Tax ID Details";
        newTaxField1Label = "VAT Number (NIP)";
        newTaxField2Label = "Tax ID (NIP / PESEL)";
      } else if (country === "Romania") {
        newTaxSectionTitle = "VAT & Tax ID Details";
        newTaxField1Label = "VAT Number (CIF)";
        newTaxField2Label = "Tax ID (CIF / CNP)";
      } else if (country === "United Kingdom") {
        newTaxSectionTitle = "VAT & Tax Reference Details";
        newTaxField1Label = "VAT Number";
        newTaxField2Label = "Unique Taxpayer Reference (UTR)";
      }
    }
    const taxSystemChanged = this.taxField1Key !== newField1Key || this.taxField2Key !== newField2Key || this.taxSectionTitle !== newTaxSectionTitle || this.taxField1Label !== newTaxField1Label || this.taxField2Label !== newTaxField2Label;
    if (this.taxField1Key && this.taxField1Key !== newField1Key) {
      this.customerProprtyDetailsForm.removeControl(this.taxField1Key);
    }
    if (this.taxField2Key && this.taxField2Key !== newField2Key) {
      this.customerProprtyDetailsForm.removeControl(this.taxField2Key);
    }
    this.taxField1Key = newField1Key;
    this.taxField2Key = newField2Key;
    this.taxSectionTitle = newTaxSectionTitle;
    this.taxField1Label = newTaxField1Label;
    this.taxField2Label = newTaxField2Label;
    if (!this.customerProprtyDetailsForm.contains(newField1Key)) {
      const existingVal1 = isInitialLoad ? isIndia ? this.customerdata?.property_details?.property_address?.property_pan || "" : this.customerdata?.property_details?.property_address?.property_vat || "" : "";
      const ctrl12 = new FormControl(existingVal1, [
        Validators.required,
        CustomValidators.noWhitespaceValidator,
        CustomValidators.dynamicTaxValidator("VAT")
      ]);
      this.customerProprtyDetailsForm.addControl(newField1Key, ctrl12);
    } else {
      const ctrl12 = this.customerProprtyDetailsForm.get(newField1Key);
      if (ctrl12) {
        ctrl12.setValidators([
          Validators.required,
          CustomValidators.noWhitespaceValidator,
          CustomValidators.dynamicTaxValidator("VAT")
        ]);
        if (!isInitialLoad && taxSystemChanged) {
          ctrl12.setValue("");
        }
        ctrl12.updateValueAndValidity();
      }
    }
    if (!this.customerProprtyDetailsForm.contains(newField2Key)) {
      const existingVal2 = isInitialLoad ? isIndia ? this.customerdata?.property_details?.property_address?.property_gst || "" : this.customerdata?.property_details?.property_address?.property_tin || "" : "";
      const ctrl22 = new FormControl(existingVal2, [
        Validators.required,
        CustomValidators.noWhitespaceValidator,
        CustomValidators.dynamicTaxValidator("TIN")
      ]);
      this.customerProprtyDetailsForm.addControl(newField2Key, ctrl22);
    } else {
      const ctrl22 = this.customerProprtyDetailsForm.get(newField2Key);
      if (ctrl22) {
        ctrl22.setValidators([
          Validators.required,
          CustomValidators.noWhitespaceValidator,
          CustomValidators.dynamicTaxValidator("TIN")
        ]);
        if (!isInitialLoad && taxSystemChanged) {
          ctrl22.setValue("");
        }
        ctrl22.updateValueAndValidity();
      }
    }
    if (this.customerProprtyDetailsForm.disabled || this.customerStatus === "approved") {
      this.customerProprtyDetailsForm.get(newField1Key)?.disable();
      this.customerProprtyDetailsForm.get(newField2Key)?.disable();
    }
    const ctrl1 = this.customerProprtyDetailsForm.get(newField1Key);
    if (ctrl1) {
      if (!isInitialLoad && taxSystemChanged || isInitialLoad && ctrl1.value) {
        ctrl1.markAsTouched();
      }
    }
    const ctrl2 = this.customerProprtyDetailsForm.get(newField2Key);
    if (ctrl2) {
      if (!isInitialLoad && taxSystemChanged || isInitialLoad && ctrl2.value) {
        ctrl2.markAsTouched();
      }
    }
  }
  getCustomerById() {
    return new Promise((resolve, reject) => {
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // id: this.hotelId
            customer_member_id: this.memberId
          }
        }
      };
      this.hotelenrollmenttabviewService.getLoginCustomerById(requestBody).subscribe((resp) => {
        this.loaderService.emitComplete();
        const customer = resp?.result?.data?.[0];
        if (customer) {
          this.customerdata = customer;
          this.hotelId = customer.id;
          if (resp.result.data[0]) {
            if (resp?.result?.data[0]?.property_details?.kyc_documents?.uploaded_documents) {
              const apiDocs = resp.result.data[0].property_details.kyc_documents.uploaded_documents;
              this.originalUploadedDocuments = apiDocs;
              this.uploaded_documents = apiDocs;
              this.uploadedDocumentsApi = [...apiDocs];
              this.uploadedDocuments = {};
            }
            if (resp?.result?.data[0]?.property_details?.kyc_documents?.company_status) {
              this.originalCompanyStatus = resp.result.data[0].property_details.kyc_documents.company_status;
            }
            if (resp?.result?.data[0]?.property_details?.hotel_logo) {
              this.hotelLogoUrl = resp?.result?.data[0]?.property_details?.hotel_logo;
              this.sharedDataService.setHotelLogo(this.hotelLogoUrl);
            } else {
              this.hotelLogoUrl = null;
              this.sharedDataService.setHotelLogo(null);
            }
            this.status = this.customerdata.status;
            this.customerStatus = this.customerdata.status;
            if (this.paymentDone) {
              this.customerProprtyDetailsForm.get("property_size")?.disable();
              this.customerProprtyDetailsForm.get("number_of_rooms")?.disable();
            }
            if (this.status == "approved") {
              this.customerProprtyDetailsForm.disable({ emitEvent: false });
            }
            this.getAllSubscriptionsAndSetGeneral();
          }
          resolve();
        } else {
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
  // Fetch general subscription if customer has no subscription_detail
  // getAllSubscriptionsAndSetGeneral() {
  //   let requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: {
  //       find: { },
  //       pagination: true,
  //       paginationDetails: { limit: 0, pageSize: 10 },
  //       sorting: true,
  //       sortingDetails: { email: -1 }
  //     }
  //   };
  //   this.hotelenrollmenttabviewService.getAllSubscriptionDetails(requestBody).subscribe(
  //     resp => {
  //       if (resp && resp.result?.data?.length) {
  //         // Take the first plan as general fallback
  //         this.plans = resp.result.data;
  //         // console.log('Subscription Plans', this.plans);
  //         // this.perRoomCost = this.plans[0]?.perRoomCost;
  //         // console.log('Per Room Cost Set To:', this.perRoomCost);
  //         this.finalPrice = this.plans[0]?.finalPrice;
  //         // console.log('Final Price Cost Set To:', this.finalPrice);
  //         // Update total cost for current selection
  //         this.totalCost = this.getTotalCostForOption(this.selectedPropertySize);
  //         // console.log('Total Cost Updated To:', this.totalCost);
  //       }
  //     },
  //     (err: any) => {
  //       if (err.error.statusCode === 403) {
  //         this.alertService.error('Session Time Out! Please login Again', this.options);
  //       } else if (err.error.message) {
  //         this.alertService.error(err.error.message, this.options);
  //       } else {
  //         this.alertService.error('Something bad happened. Please try again!', this.options);
  //       }
  //     }
  //   );
  // }
  // Calculate total cost for a given property size
  // getTotalCostForOption(option: string): number {
  //   let roomCount = 50; // default
  //   switch (option) {
  //     case '01-50 Rooms': roomCount = 50; break;
  //     case '51-100 Rooms': roomCount = 100; break;
  //     case '101-150 Rooms': roomCount = 150; break;
  //     case '150 and above Rooms': roomCount = 200; break;
  //   }
  //   // return this.perRoomCost * roomCount * 12; // Annual cost
  //   return this.perRoomCost * roomCount * 12; // Annual cost
  // }
  // Handle user changing property size
  // onPropertySizeChange(option: string) {
  //   this.selectedPropertySize = option;
  //   this.totalCost = this.getTotalCostForOption(option);
  // }
  setFormValues() {
    if (!this.customerdata) {
      return;
    }
    if (this.customerdata?.property_details?.contact_details && this.customerdata?.property_details?.property_address && this.customerdata?.property_details?.kyc_documents) {
      this.isInitialLoad = true;
      const docs = this.customerdata.property_details?.kyc_documents?.uploaded_documents;
      if (Array.isArray(docs)) {
        docs.forEach((doc) => {
          if (doc?.document_name) {
            this.uploadedDocumentsApi[doc.document_name] = doc.document_url;
          }
        });
      }
      if (this.customerdata.property_details.contact_details?.brand == "Others") {
        this.isOtherBrand = true;
      }
      if (this.customerdata?.property_details?.contact_details && this.customerdata?.property_details?.property_address && this.customerdata?.property_details?.kyc_documents && this.customerdata?.property_details?.hotel_logo) {
        this.hotelLogoUrl = this.customerdata.property_details?.hotel_logo;
      }
      const country = this.customerdata?.property_details.property_address?.property_country || "";
      const state = this.customerdata.property_details.property_address?.property_state || "";
      this.onCountryOrStateChange(country, state, this.isInitialLoad);
      const patchData = {
        hotel_name: this.customerdata?.property_details?.contact_details?.hotel_name,
        contact_person: this.customerdata.property_details?.contact_details?.contact_person,
        designation: this.customerdata.property_details?.contact_details?.designation,
        country_code: this.customerdata.property_details?.contact_details?.country_code || "+91",
        primary_phone_number: this.customerdata.property_details?.contact_details?.primary_phone_number,
        secondary_phone_number: this.customerdata.property_details?.contact_details?.secondary_phone_number,
        email: this.customerdata.property_details.contact_details?.email,
        brand: this.customerdata.property_details.contact_details?.brand,
        other_brand_name: this.customerdata.property_details.contact_details?.other_brand_name,
        property_doorno: this.customerdata.property_details.property_address?.property_doorno,
        property_address: this.customerdata.property_details.property_address?.property_address,
        property_city: this.customerdata.property_details.property_address?.property_city,
        property_country: this.customerdata?.property_details.property_address?.property_country,
        property_state: this.customerdata.property_details.property_address?.property_state,
        property_location: this.customerdata.property_details.property_address?.property_location,
        property_pincode: this.customerdata.property_details.property_address?.property_pincode,
        property_size: this.customerdata.property_details.property_address.property_size,
        // Newly added
        company_status: this.customerdata.property_details?.kyc_documents?.company_status,
        uploaded_documents: this.customerdata.property_details?.kyc_documents?.uploaded_documents,
        // Newly added for room no
        number_of_rooms: this.customerdata.property_details?.property_address?.number_of_rooms
      };
      if (this.taxField1Key) {
        patchData[this.taxField1Key] = this.taxField1Key === "property_pan" ? this.customerdata.property_details.property_address?.property_pan : this.customerdata.property_details.property_address?.property_vat;
      }
      if (this.taxField2Key) {
        patchData[this.taxField2Key] = this.taxField2Key === "property_gst" ? this.customerdata.property_details.property_address?.property_gst : this.customerdata.property_details.property_address?.property_tin;
      }
      this.customerProprtyDetailsForm.patchValue(patchData);
      this.isInitialLoad = false;
      const savedSize = this.customerdata.property_details?.property_address?.property_size;
      if (savedSize) {
        this.selectedPropertySize = savedSize;
      }
      this.originalUploadedDocuments = this.customerdata.property_details?.kyc_documents?.uploaded_documents || [];
      this.uploadedDocumentsApi = [...this.originalUploadedDocuments];
    }
  }
  executeFunctions() {
    return __async(this, null, function* () {
      this.getCustomerById().then(() => {
        this.setFormValues();
      }).catch((error) => {
      });
    });
  }
  // getCountries() {
  //   // get country list
  //   this.hotelenrollmenttabviewService.getCountries().subscribe(
  //     resp => {
  //       this.countryDropdownList = resp.result;
  //       //console.log(this.countryDropdownList, "countryDropdownList");
  //       if (this.customerdata?.registered_address?.country != undefined && this.customerdata.registered_address?.country != null) {
  //         this.getStateData()
  //       }
  //       // //console.log(this.countryList);
  //     },
  //     err => {
  //       if (err.error.statusCode === 403) {
  //         this.alertService.error('Session Time Out! Please login Again', this.options)
  //         this.router.navigate([`/login`], { skipLocationChange: false });
  //       }
  //       else if (err.error.message) {
  //         this.alertService.error(err.error.message, this.options)
  //       }
  //       else {
  //         this.alertService.error('Something bad happened while loading countries. Please try again!', this.options);
  //       }
  //     }
  //   )
  // }
  // getStateData() {
  //   const selectedCountry = this.countryDropdownList.find((c: { country: string; id: number }) => c.country === this.customerdata.registered_address?.country); if (selectedCountry) {
  //     //console.log('Selected Country ID:', selectedCountry.id);
  //     this.getStates(selectedCountry.id);
  //   } else {
  //     //console.log('Country not found');
  //   }
  // }
  // getStates(country_id: number) {
  //   let statesRequest = {
  //         "domain_name": "https://www.guestezee.com",
  //   "user_id": 16,
  //   "extras": {
  //       "find": {},
  //       "pagination": false,
  //       "paginationDetails": {
  //           "limit": 10000000,
  //           "pageSize": 2
  //       },
  //       "sorting": true,
  //       "sortingDetails": {
  //           "sortfield": "",
  //           "sortorder": -1
  //       }
  //   }
  //     // "domain_name": DOMAIN_NAME,
  //     // "user_id": USER_ID,
  //     // "extras": {
  //     //   "find": {
  //     //     "countryid": country_id
  //     //   },
  //     //   "pagination": false,
  //     //   "paginationDetails": {
  //     //     "limit": 0,
  //     //     "pageSize": 2
  //     //   },
  //     //   "sorting": true,
  //     //   "sortingDetails": {
  //     //     "sortfield": "",
  //     //     "sortorder": -1
  //     //   }
  //     // }
  //   }
  //   this.hotelenrollmenttabviewService.getStatesById(statesRequest).subscribe(resp => {
  //     if (resp.success === 1) {
  //       this.states = resp.result
  //       let temArray: any = []
  //       //iterate through object
  //       Object.entries(this.states).forEach(([key, value]) => {
  //         temArray.push(value)
  //       })
  //       //flatten array
  //       this.statesDropdownList = Array.prototype.concat.apply([], temArray)
  //       //console.log(this.statesDropdownList, " this.statesDropdownList")
  //       // //console.log(this.statesDropdownList)
  //     }
  //     else {
  //       this.states = []
  //     }
  //   }, err => {
  //     if (err.error.statusCode === 403) {
  //       this.alertService.error('Session Time Out! Please login Again', this.options)
  //       this.router.navigate([`/login`], { skipLocationChange: false });
  //     }
  //     else if (err.error.message) {
  //       this.alertService.error(err.error.message, this.options)
  //     }
  //     // else {
  //     //   this.alertService.error('Something bad happened while loading customer group. Please try again!', this.options);
  //     // }
  //     this.states = []
  //   })
  // }
  // generateMemberID(orderAmount: number) {
  //   const today = new Date();
  //   // Format date as YYYYMMDD
  //   const year = today.getFullYear();
  //   const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  //   const day = String(today.getDate()).padStart(2, '0');
  //   // Generate a random 4-digit number
  //   const randomNum = Math.floor(1000 + Math.random() * 9000);
  //   let start = ''
  //   if (orderAmount == 10000) {
  //     start = 'B'
  //   }
  //   else if (orderAmount == 20000) {
  //     start = 'S'
  //   }
  //   else if (orderAmount == 30000) {
  //     start = 'G'
  //   }
  //   else if (orderAmount == 40000) {
  //     start = 'P'
  //   }
  //   // return `GE-${year}${month}${day}-${randomNum}`;
  //   return `${start}${this.customerdata.property_details.property_address.property_country.substring(0, 2).toUpperCase()}${this.customerdata.property_details.property_address.property_state.split(" ")
  //     .map((word: string) => word[0])
  //     .join("")
  //     .toUpperCase()}${this.customerdata.id.toString().padStart(5, "0")}`;
  // }
  // async payNow() {
  //   let orderAmount = 10000;
  //   if (this.customerProprtyDetailsForm.value.property_size == "01-50 Rooms") {
  //     orderAmount = 10000;
  //   }
  //   if (this.customerProprtyDetailsForm.value.property_size == "51-101 Rooms") {
  //     orderAmount = 20000;
  //   }
  //   if (this.customerProprtyDetailsForm.value.property_size == "101-150 Rooms") {
  //     orderAmount = 30000;
  //   }
  //   if (this.customerProprtyDetailsForm.value.property_size == "50 and above Rooms") {
  //     orderAmount = 40000;
  //   }
  //   //console.log("this.custom data", this.customerdata);
  //   let endDate = new Date();
  //   endDate.setFullYear(endDate.getFullYear() + 1); // Add 1 year
  //   let due_date = `${String(endDate.getDate()).padStart(2, '0')}-${String(endDate.getMonth() + 1).padStart(2, '0')}-${endDate.getFullYear()}`; // Format as YYYY-MM-DD
  //   let orderData = {
  //     "customer_id": this.customerdata.id,
  //     "status": "Awaiting Payment",
  //     "status_id": "1",
  //     "system_label": "Pending",
  //     "orderConfirmDate": new Date(),
  //     "subscription_end_date": due_date,
  //     "customer": {
  //       "customer_id": this.customerdata.id,
  //       "customer_name": this.customerdata.first_name,
  //       "email": this.customerdata.email,
  //       "customer_type": "business customer",
  //       "phone_number": this.customerdata.phone_number,
  //       "address": this.customerdata.property_details.property_address.property_address,
  //       "brand": this.customerdata.property_details.contact_details.brand,
  //       "hotel_name": this.customerdata.property_details.contact_details.hotel_name,
  //       // "member_id": this.generateMemberID(orderAmount),
  //       "property_size": this.customerdata.property_details.property_address.property_size,
  //       "is_email_opt_in": false
  //     },
  //     "delivery": {
  //       "outlet_id": "1",
  //       "outlet_name": "guest ezee",
  //       "email": this.customerdata.property_details.contact_details.email,
  //       "phone_number": this.customerdata.property_details.contact_details.primary_phone_number,
  //       "address": this.customerdata.property_details.property_address.property_address,
  //       "is_email_opt_in": false
  //     },
  //     "order_review": {
  //       "order_summary": {
  //         "sub_total": Number(orderAmount),
  //         "tax": 0.00,
  //         "order_total_amount": Number(orderAmount)
  //       }
  //     },
  //     "organization_id": 46,
  //     "store_id": 1,
  //     "created_by": this.localStorageService.get('UserId'),
  //     "is_deleted": false,
  //     "is_active": true,
  //     "modified_by": 16,
  //   }
  //   let requestData = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     payload: {
  //       order_creation: orderData,
  //     },
  //     extras: {
  //       find: {
  //         id: ""
  //       }
  //     }
  //   }
  //   this.hotelenrollmenttabviewService.orderUpsert(requestData).subscribe(
  //     resp => {
  //       let res: any = resp;
  //       this.upsertData = res.result.data;
  //       //console.log(this.upsertData, 'this.upsertData')
  //       if (res.success) {
  //         let user = {
  //           exist: false,
  //           password: false,
  //           email: false
  //         }
  //         this.getHdfcData();
  //       }
  //     })
  // }
  // getHdfcData() {
  //   //console.log("123")
  //   let hdfcData = {
  //     domain_name: DOMAIN_NAME,
  //     oid: this.upsertData[0].id,
  //     amount: 1500,
  //   }
  //   this.checkoutApiService.getHDFClink(hdfcData).then(
  //     respData3 => {
  //       let res3: any = respData3;
  //       //console.log("123", res3)
  //       if (res3 !== false) {
  //         var form = document.createElement("form");
  //         var element1 = document.createElement("input");
  //         var element2 = document.createElement("input");
  //         form.method = "POST";
  //         form.action = res3.link;
  //         form.target = '_self'
  //         element1.value = res3.encrequest;
  //         element1.name = "encRequest";
  //         form.appendChild(element1);
  //         element2.value = res3.accesscode;
  //         element2.name = "access_code";
  //         form.appendChild(element2);
  //         document.body.appendChild(form);
  //         // this.loaderService.emitComplete();
  //         form.submit();
  //         // this.CheckoutLocalStorageService.removeOrderId();
  //         // window.open("https://secure.ccavenue.com/transaction/transaction.do?command=initiateTransaction&access_code=AVJT16KI07CA37TJAC&encRequest=0ae90ee5da7391dbfa55bccc526d8366460f50701e9fdcafbfee1a7ba1b4c9dffc7d4a40107a85e3e5c51598aa1803cc4eeace4bfb0f5f3730b1e8a908b69dadb7ee1a4666c3e16af8dcd5f51febbfc71a76b84f58735aea84ff54e8c49202a493724321f1172976a76798968d8a289e4534ebfffe0033bd8d3336113b548e47adb6ffc205e4056811ffe0309bb9ebbe2f05cbc0b36c3453a72cbb6ed7198348e40732622ecfc1586ceb0ede38a08e4bce9265b0d21677daeeefe23f1ca2da3a")
  //       }
  //     }
  //   );
  // }
  onBack() {
    this.close.emit();
  }
  onContinue() {
    this.isVisible = false;
    this.continue.emit();
  }
  backtoForm() {
    this.customerId = this.activatedRoute.snapshot.queryParamMap.get("customer_id");
    this.router.navigate(["/edit-new-hotel", this.customerId]);
  }
  cancel() {
    this.customerProprtyDetailsForm.reset();
  }
  onItemsSelect(item) {
    const selectedCountry = this.countryDropdownList.find((c) => c.country === item.target.value);
    if (selectedCountry) {
    } else {
    }
  }
  // getOrderData(customer_id: number) {
  getOrderData(memberId) {
    let formatJson = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          // customer_id: Number(customer_id),
          customer_member_id: memberId,
          status: "Order Confirmed"
        }
      },
      "pagination": false,
      "paginationDetails": {
        "limit": 0,
        "pageSize": 10
      },
      "sorting": true,
      "sortingDetails": {
        "sortfield": "",
        "sortorder": -1
      }
    };
    this.hotelenrollmenttabviewService.orderDetailsGetById(formatJson).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
        let response = resp.result.data;
        let element = resp.result.data[0];
        this.orderData = element;
        this.memberId = element.customer.member_id != null ? element.customer.member_id : "    ";
      }
    });
  }
  get selectedDocumentList() {
    const status = this.customerProprtyDetailsForm.get("company_status")?.value;
    return this.companyStatusDocuments[status] || [];
  }
  get nextPendingDocument() {
    for (let doc of this.selectedDocumentList) {
      if (!this.uploadedDocuments[doc.name]) {
        return doc.name;
      }
    }
    return null;
  }
  // isAllDocumentsUploaded(): boolean {
  //   return this.uploadedDocuments.every((doc: any) => doc.document_url && doc.document_url.trim() !== '');
  // }
  isAllDocumentsUploaded() {
    const result = this.selectedDocumentList.length > 0 && this.selectedDocumentList.every((doc) => !!this.uploadedDocuments[doc.name]);
    return result;
  }
  get hasPendingDocument() {
    return this.uploadedDocumentsApi.some((doc) => doc.document_url.trim() === "");
  }
  get nextApiPendingDocument() {
    const pendingDoc = this.uploadedDocumentsApi.find((doc) => doc.document_url.trim() === "");
    return pendingDoc ? pendingDoc.document_name : null;
  }
  isAllApiDocumentsUploaded() {
    return this.uploadedDocumentsApi.length > 0 && this.uploadedDocumentsApi.every((doc) => !!doc.document_url && doc.document_url.trim() !== "");
  }
  onFileChange(event) {
    var reader = new FileReader();
    const fileInput = event.target;
    if (fileInput.files && fileInput.files.length > 0) {
      const file = fileInput.files[0];
      if (!["application/pdf", "image/jpeg", "image/jpg"].includes(file.type)) {
        this.alertService.error("Only PDF, JPEG, JPG files are allowed.", this.options);
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        this.alertService.error("File size must be less than 2MB.", this.options);
        return;
      }
      const currentDoc = this.selectedUploadDoc ?? this.nextPendingDocument;
      if (currentDoc) {
        this.uploadedDocuments[currentDoc] = file;
        reader.readAsDataURL(file);
        let headers = new HttpHeaders().set("source", "Brand").set("domain_name", DOMAIN_NAME);
        let formData_imageCate = new FormData();
        if (file !== null) {
          formData_imageCate.append("upload", file);
        }
        this.profileService.sendImage(formData_imageCate, headers).subscribe((resp) => {
          if (resp && resp.success === 1 && resp.status_code === 200) {
            let imgVariable = resp.result.data[0];
            const docObject = {
              document_name: currentDoc,
              document_url: imgVariable.location
            };
            this.uploaded_documents = this.uploaded_documents.filter((doc) => doc.document_name !== currentDoc);
            this.uploaded_documents.push(docObject);
            const apiIndex = this.uploadedDocumentsApi.findIndex((doc) => doc.document_name === currentDoc);
            if (apiIndex !== -1) {
              this.uploadedDocumentsApi[apiIndex].document_url = imgVariable.location;
            } else {
              this.uploadedDocumentsApi.push({
                document_name: currentDoc,
                document_url: imgVariable.location
              });
            }
            if (!this.nextPendingDocument) {
              this.alertService.success("All required documents uploaded successfully.", this.options);
            }
          }
        });
      }
      fileInput.value = "";
      this.selectedUploadDoc = null;
    }
  }
  /**
   * Called by each row's upload icon (non-API section). Sets the target
   * document name so onFileChange uploads to the correct doc.
   */
  triggerUpload(docName, input) {
    this.selectedUploadDoc = docName;
    input.value = "";
    input.click();
  }
  onFileChangeApi(event) {
    var reader = new FileReader();
    const fileInput = event.target;
    if (fileInput.files && fileInput.files.length > 0) {
      const file = fileInput.files[0];
      if (!["application/pdf", "image/jpeg", "image/jpg"].includes(file.type)) {
        this.alertService.error("Only PDF, JPEG, JPG files are allowed.", this.options);
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        this.alertService.error("File size must be less than 2MB.", this.options);
        return;
      }
      const currentDoc = this.selectedApiDocName ?? this.nextApiPendingDocument;
      if (currentDoc) {
        this.uploadedDocumentsApi[currentDoc] = file;
        reader.readAsDataURL(file);
        let headers = new HttpHeaders().set("source", "Brand").set("domain_name", DOMAIN_NAME);
        let formData_imageCate = new FormData();
        if (file !== null) {
          formData_imageCate.append("upload", file);
        }
        this.profileService.sendImage(formData_imageCate, headers).subscribe((resp) => {
          if (resp && resp.success === 1 && resp.status_code === 200) {
            let imgVariable = resp.result.data[0];
            const index = this.uploadedDocumentsApi.findIndex((doc) => doc.document_name === currentDoc);
            if (index !== -1) {
              this.uploadedDocumentsApi[index].document_url = imgVariable.location;
            }
            this.uploaded_documents = this.uploadedDocumentsApi;
            if (!this.hasPendingDocument) {
              this.alertService.success("All required documents uploaded successfully.", this.options);
            }
          }
        });
      }
      fileInput.value = "";
      this.selectedApiDocName = null;
    }
  }
  /**
   * Called by each row's upload icon. Sets the target document name so that
   * onFileChangeApi knows which row to update, then opens that row's own
   * hidden file input (rowFileInput) instead of a shared one.
   */
  triggerApiUpload(docName, input) {
    this.selectedApiDocName = docName;
    input.value = "";
    input.click();
  }
  removeDocument(docName) {
    if (this.uploadedDocuments[docName]) {
      delete this.uploadedDocuments[docName];
      this.uploaded_documents = this.uploaded_documents.filter((doc) => doc.document_name !== docName);
      const apiIndex = this.uploadedDocumentsApi.findIndex((doc) => doc.document_name === docName);
      if (apiIndex !== -1) {
        this.uploadedDocumentsApi[apiIndex].document_url = "";
      }
    } else {
      this.alertService.error(`No file uploaded for ${docName}`, this.options);
    }
  }
  removeDocumentApi(document2) {
    const index = this.uploadedDocumentsApi.findIndex((doc) => doc.document_url === document2.document_url);
    if (index !== -1) {
      this.uploaded_documents = this.uploadedDocumentsApi.filter((doc) => doc.document_url !== document2.document_url);
      this.uploadedDocumentsApi = this.uploadedDocumentsApi.map((doc) => {
        if (doc.document_url === document2.document_url) {
          return __spreadProps(__spreadValues({}, doc), { document_url: "" });
        }
        return doc;
      });
    } else {
      this.alertService.error(`No file uploaded for ${document2.document_name}`, this.options);
    }
  }
  previewDocument(docName) {
    const file = this.uploadedDocuments[docName];
    if (file) {
      const fileURL = URL.createObjectURL(file);
      window.open(fileURL, "_blank");
    } else {
      this.alertService.error(`No file uploaded for ${docName}`, this.options);
    }
  }
  previewApiDocument(docUrl) {
    if (docUrl == void 0 || docUrl == "") {
      this.alertService.error(`No file uploaded for this document`, this.options);
    } else {
      window.open(docUrl, "_blank");
    }
  }
  back() {
    var button = document.getElementById("Registered Office Details");
    button?.click();
    window.scroll(0, 0);
  }
  setOtherBrand(data) {
  }
  unsetOtherBrand() {
  }
  // Newly added for other brand name
  onBrandChange(event) {
    const selectedBrand = event.target.value;
    this.isOtherBrand = selectedBrand === "Others";
    const otherBrandControl = this.customerProprtyDetailsForm.controls["other_brand_name"];
    otherBrandControl.setValue("");
    otherBrandControl.markAsPristine();
    otherBrandControl.markAsUntouched();
    if (this.isOtherBrand) {
      otherBrandControl.setValidators([Validators.required, this.noWhitespaceValidator]);
    } else {
      otherBrandControl.clearValidators();
    }
    otherBrandControl.updateValueAndValidity();
  }
  // Custom validator to prevent whitespace-only input
  noWhitespaceValidator(control) {
    const isWhitespace = (control.value || "").trim().length === 0;
    return isWhitespace ? { whitespace: true } : null;
  }
  //   var file;
  // onBrandChange(event: any): void {
  //   //console.log("11")
  //   const selectedBrand = event.target.value;
  //   this.isOtherBrand = selectedBrand === 'Others';
  //   //console.log( this.isOtherBrand," this.isOtherBrand")
  //   if (!this.isOtherBrand) {
  //       //console.log("!isOtherBrand")
  //     this.customerProprtyDetailsForm.controls['other_brand_name'].setValue(' ');
  //   }
  //   else{
  //     this.customerProprtyDetailsForm.get('other_brand_name')?.reset();
  //   }
  // }
  // Allow pincode characters dynamically
  allowPincodeInput(event) {
    const country = this.customerProprtyDetailsForm.get("property_country")?.value || "default";
    const rule = PINCODE_RULES[country] || PINCODE_RULES["default"];
    if (rule.digitsOnly && (event.key < "0" || event.key > "9")) {
      event.preventDefault();
      return;
    }
    if (!rule.digitsOnly) {
      const allowedChars = /^[a-zA-Z0-9\s\-]$/;
      if (event.key.length === 1 && !allowedChars.test(event.key)) {
        event.preventDefault();
        return;
      }
    }
  }
  handlePaste(event) {
    const pasted = event.clipboardData?.getData("text") ?? "";
    const country = this.customerProprtyDetailsForm.get("property_country")?.value || "default";
    const rule = PINCODE_RULES[country] || PINCODE_RULES["default"];
    let regex = /^[a-zA-Z0-9\s\-]+$/;
    if (rule.digitsOnly) {
      regex = /^\d+$/;
    }
    if (!regex.test(pasted) || pasted.length > rule.maxLength) {
      event.preventDefault();
    }
  }
  // Newly added for company logo upload
  onLogoChange(event) {
    const input = event.target;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      if (!["image/jpeg", "image/png", "image/jpg"].includes(file.type)) {
        this.alertService.error("Only JPG, JPEG, or PNG files are allowed.", this.options);
        input.value = "";
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        this.alertService.error("File size must be less than 2MB.", this.options);
        input.value = "";
        return;
      }
      const img = new Image();
      img.src = window.URL.createObjectURL(file);
      img.onload = () => {
        window.URL.revokeObjectURL(img.src);
        this.uploadAndPreviewLogo(file);
      };
      img.onerror = () => {
        window.URL.revokeObjectURL(img.src);
        this.alertService.error("Invalid image file.", this.options);
        input.value = "";
      };
      input.value = "";
    }
  }
  uploadAndPreviewLogo(file) {
    this.logoUploading = true;
    this.hotelLogo = file;
    const reader = new FileReader();
    reader.onload = (e) => {
      this.hotelLogoUrl = e.target.result;
    };
    reader.readAsDataURL(file);
    const headers = new HttpHeaders().set("source", "Brand").set("domain_name", DOMAIN_NAME);
    const formData = new FormData();
    formData.append("upload", file);
    this.profileService.sendImage(formData, headers).subscribe({
      next: (resp) => {
        if (resp && resp.success === 1 && resp.status_code === 200) {
          const imgVariable = resp.result.data[0];
          this.hotelLogoUrl = imgVariable.location;
          this.alertService.success("Logo uploaded successfully.", this.options);
        } else {
          this.alertService.error("Failed to upload logo. Please try again.", this.options);
        }
        this.logoUploading = false;
      },
      error: () => {
        this.alertService.error("Error uploading logo.", this.options);
        this.logoUploading = false;
      }
    });
  }
  previewLogo() {
    if (this.hotelLogoUrl) {
      const newTab = window.open("", "_blank");
      if (newTab) {
        newTab.document.write(`
        <html>
          <head><title>Hotel Logo Preview</title></head>
          <body style="margin:0;display:flex;justify-content:center;align-items:center;height:100vh;background: black;">
            <img src="${this.hotelLogoUrl}" alt="Company Logo" style="max-width:100%;max-height:100%;object-fit:contain;">
          </body>
        </html>
      `);
      }
    } else {
      this.alertService.error("Logo not uploaded yet.", this.options);
    }
  }
  removeLogo() {
    if (this.hotelLogoUrl) {
      this.hotelLogo = null;
      this.hotelLogoUrl = null;
      this.alertService.success("Logo removed.", this.options);
    } else {
      this.alertService.error("No logo to remove.", this.options);
    }
  }
  // Newly added for subscription
  getAllSubscriptionsAndSetGeneral() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: {}, pagination: true, paginationDetails: { limit: 0, pageSize: 10 } }
    };
    this.hotelenrollmenttabviewService.getAllSubscriptionDetails(requestBody).subscribe((resp) => {
      if (resp?.result?.data?.length) {
        this.plans = resp.result.data;
        this.propertyPricingMap = {};
        this.singleRoomFinalPrice = this.singleRoomFinalPrice || 0;
        this.plans.forEach((plan) => {
          if (!plan || !plan.name)
            return;
          this.propertyPricingMap[plan.name] = plan.finalPrice ?? 0;
          if (plan.name === "SingleRoomPricing") {
            this.singleRoomFinalPrice = plan.finalPrice ?? this.singleRoomFinalPrice;
          }
        });
        this.finalPrice = this.propertyPricingMap[this.selectedPropertySize] ?? this.singleRoomFinalPrice ?? 0;
        this.totalCost = this.getTotalCostForOption(this.selectedPropertySize);
      }
    }, (err) => {
      this.alertService.error("Failed to load plans", this.options);
    });
  }
  // onPropertySizeChange(option: string) {
  //   this.selectedPropertySize = option;
  //   // Prefer plan-specific finalPrice, else fallback to SingleRoomPricing
  //   this.finalPrice = this.propertyPricingMap[option] ?? this.singleRoomFinalPrice ?? 0;
  //   this.totalCost = this.getTotalCostForOption(option);
  //   console.log(`Changed to ${option}, finalPrice: ${this.finalPrice}, totalCost: ${this.totalCost}`);
  //   // Validate number of rooms against new selection
  //   this.validateNumberOfRooms();
  // }
  // onPropertySizeChange(option: string) {
  //   this.selectedPropertySize = option;
  //   this.customerProprtyDetailsForm.get('property_size')?.setValue(option);
  //   const numberOfRooms = this.customerProprtyDetailsForm.get('number_of_rooms')?.value || 0;
  //   this.finalPrice = this.propertyPricingMap[option] ?? this.singleRoomFinalPrice ?? 0;
  //   this.totalCost = this.finalPrice * numberOfRooms * 12;
  //   this.validateNumberOfRooms();
  // }
  // getTotalCostForOption(option: string): number {
  //   let roomCount = 50;
  //   switch (option) {
  //     case '01-50 Rooms': roomCount = 50; break;
  //     case '51-100 Rooms': roomCount = 100; break;
  //     case '101-150 Rooms': roomCount = 150; break;
  //     case '150 and above Rooms': roomCount = 200; break;
  //   }
  //   // Use property-specific price if available, otherwise use singleRoomFinalPrice fallback
  //   const pricePerRoom = this.propertyPricingMap[option] ?? this.singleRoomFinalPrice ?? 0;
  //   return pricePerRoom * roomCount * 12; // annual
  // }
  // Newly added for room no
  // allowOnlyNumbers(event: KeyboardEvent): void {
  //   const charCode = event.which ? event.which : event.keyCode;
  //   const input = event.target as HTMLInputElement;
  //   // Allow only digits 0-9
  //   if (charCode < 48 || charCode > 57) {
  //     event.preventDefault();
  //     return;
  //   }
  //   // Prevent 0 as the first character
  //   if (charCode === 48 && input.value.length === 0) {
  //     event.preventDefault();
  //   }
  // }
  // onRoomNumberChange() {
  //   this.validateNumberOfRooms();
  //   // Optionally, recalc totalCost based on entered rooms
  //   const numberOfRooms = this.customerProprtyDetailsForm.get('number_of_rooms')?.value;
  //   if (numberOfRooms > 0) {
  //     this.totalCost = (this.finalPrice ?? 0) * numberOfRooms * 12;
  //   }
  // }
  // onRoomNumberChange() {
  //   const numberOfRooms = this.customerProprtyDetailsForm.get('number_of_rooms')?.value;
  //   if (!numberOfRooms || numberOfRooms < 1) return;
  //   // Determine property size based on number of rooms
  //   if (numberOfRooms <= 50) {
  //     this.selectedPropertySize = '01-50 Rooms';
  //   } else if (numberOfRooms <= 100) {
  //     this.selectedPropertySize = '51-100 Rooms';
  //   } else if (numberOfRooms <= 150) {
  //     this.selectedPropertySize = '101-150 Rooms';
  //   } else {
  //     this.selectedPropertySize = '150 and above Rooms';
  //   }
  //   // Update form control to match selection
  //   this.customerProprtyDetailsForm.get('property_size')?.setValue(this.selectedPropertySize);
  //   // Set finalPrice and totalCost
  //   this.finalPrice = this.propertyPricingMap[this.selectedPropertySize] ?? this.singleRoomFinalPrice ?? 0;
  //   this.totalCost = this.finalPrice * numberOfRooms * 12; // annual
  //   // Validate against property size limit
  //   this.validateNumberOfRooms();
  // }
  // Function to validate number of rooms
  // validateNumberOfRooms() {
  //   const control = this.customerProprtyDetailsForm.get('number_of_rooms');
  //   const numberOfRooms = control?.value;
  //   const maxRooms = this.propertySizeLimits[this.selectedPropertySize] || Infinity;
  //   if (numberOfRooms > maxRooms) {
  //     control?.setErrors({ maxExceeded: true });
  //   } else {
  //     // remove maxExceeded error if it exists
  //     if (control?.errors) {
  //       delete control.errors['maxExceeded'];
  //       if (Object.keys(control.errors).length === 0) {
  //         control.setErrors(null);
  //       }
  //     }
  //   }
  // }
  // --- Update total cost and validate dynamically
  // updatePricingAndValidation(numberOfRooms?: number, selectedSize?: string) {
  //   const control = this.customerProprtyDetailsForm.get('number_of_rooms');
  //   const rooms = numberOfRooms ?? control?.value ?? 0;
  //   let propertySize = selectedSize ?? this.selectedPropertySize;
  //   console.log('propertySize', propertySize);
  //   // --- Auto-set property size if not selected and input exists
  //   if (!selectedSize && rooms > 0) {
  //     if (rooms <= 50) propertySize = '01-50 Rooms';
  //     else if (rooms <= 100) propertySize = '51-100 Rooms';
  //     else if (rooms <= 150) propertySize = '101-150 Rooms';
  //     else propertySize = '150 and above Rooms';
  //     // Update form control for property size when auto-set
  //     this.selectedPropertySize = propertySize;
  //     this.customerProprtyDetailsForm.get('property_size')?.setValue(propertySize, { emitEvent: false });
  //   }
  //   // --- Determine price per room (always from general plan)
  //   let pricePerRoom = this.propertyPricingMap[propertySize] ?? this.singleRoomFinalPrice;
  //   // Use subscription if exists AND matches selected property size
  //   if (
  //     this.customerdata?.subscription_detail &&
  //     this.customerdata.subscription_detail.name === propertySize &&
  //     this.customerdata.subscription_detail.finalPrice != null
  //   ) {
  //     pricePerRoom = this.customerdata.subscription_detail.finalPrice;
  //   }
  //   this.finalPrice = pricePerRoom;
  //   this.totalCost = rooms > 0 ? pricePerRoom * rooms * 12 : 0;
  //   // --- Validate number of rooms against selected property size limits
  //   const maxRooms = this.propertySizeLimits[propertySize] ?? Infinity;
  //   const errors: any = {};
  //   if (!rooms) errors.required = true;
  //   if (rooms < 1) errors.min = true;
  //   if (rooms > maxRooms) errors.maxExceeded = true;
  //   // Additional check: if user manually selected a property size that doesn't match room count
  //   if (selectedSize && rooms > 0) {
  //     let sizeMismatch = false;
  //     if (rooms <= 50 && selectedSize !== '01-50 Rooms') sizeMismatch = true;
  //     else if (rooms <= 100 && selectedSize !== '51-100 Rooms') sizeMismatch = true;
  //     else if (rooms <= 150 && selectedSize !== '101-150 Rooms') sizeMismatch = true;
  //     else if (rooms > 150 && selectedSize !== '150 and above Rooms') sizeMismatch = true;
  //     if (sizeMismatch) errors.sizeMismatch = true;
  //   }
  //   control?.setErrors(Object.keys(errors).length > 0 ? errors : null);
  // }
  // // Input events
  // onRoomNumberChange() {
  //   const rooms = this.customerProprtyDetailsForm.get('number_of_rooms')?.value;
  //   this.updatePricingAndValidation(rooms, undefined);
  //   // const rooms = this.customerProprtyDetailsForm.get('number_of_rooms')?.value ?? 0;
  //   // const selectedSize = this.customerProprtyDetailsForm.get('property_size')?.value;
  //   // this.updatePricingAndValidation(rooms, selectedSize)
  // }
  // onPropertySizeChange(option: string) {
  //   // this.updatePricingAndValidation(undefined, option);
  //   const rooms = this.customerProprtyDetailsForm.get('number_of_rooms')?.value ?? 0;
  //   this.updatePricingAndValidation(rooms, option)
  // }
  // updatePricingAndValidation(numberOfRooms?: number, selectedSize?: string) {
  //   const control = this.customerProprtyDetailsForm.get('number_of_rooms');
  //   const rooms = numberOfRooms ?? control?.value ?? 0;
  //   let propertySize = selectedSize ?? this.selectedPropertySize;
  //
  //   // --- Auto-set property size only if user hasn't manually selected one
  //   if (!selectedSize && rooms > 0) {
  //     if (rooms <= 50) propertySize = '01-50 Rooms';
  //     else if (rooms <= 100) propertySize = '51-100 Rooms';
  //     else if (rooms <= 150) propertySize = '101-150 Rooms';
  //     else propertySize = '150 and above Rooms';
  //     this.selectedPropertySize = propertySize;
  //     this.customerProprtyDetailsForm.get('property_size')?.setValue(propertySize, { emitEvent: false });
  //   }
  //
  //   // --- Determine price per room (from general pricing map)
  //   const pricePerRoom = this.propertyPricingMap[propertySize] ?? this.singleRoomFinalPrice;
  //   this.finalPrice = pricePerRoom;
  //   this.totalCost = rooms > 0 ? pricePerRoom * rooms * 12 : 0;
  //
  //   // --- Validate number of rooms against the min/max range for the selected property size band
  //   const range = this.propertySizeRanges[propertySize];
  //   const errors: any = {};
  //
  //   if (!rooms && rooms !== 0) {
  //     errors.required = true;
  //   } else if (rooms < 1) {
  //     errors.min = true;
  //   } else if (range) {
  //     if (rooms < range.min) {
  //       // Room count too low for selected property size
  //       errors.belowMin = true;
  //     } else if (range.max !== Infinity && rooms > range.max) {
  //       // Room count too high for selected property size
  //       errors.maxExceeded = true;
  //     }
  //   }
  //
  //   control?.setErrors(Object.keys(errors).length > 0 ? errors : null);
  // }
  updatePricingAndValidation(numberOfRooms, selectedSize) {
    const control = this.customerProprtyDetailsForm.get("number_of_rooms");
    const rooms = numberOfRooms ?? control?.value ?? 0;
    const propertySize = selectedSize ?? this.selectedPropertySize;
    const pricePerRoom = this.propertyPricingMap[propertySize] ?? this.singleRoomFinalPrice;
    this.finalPrice = pricePerRoom;
    this.totalCost = rooms > 0 ? pricePerRoom * rooms * 12 : 0;
    const range = this.propertySizeRanges[propertySize];
    const errors = {};
    if (!rooms || rooms === "") {
      errors["required"] = true;
    } else if (Number(rooms) < 1) {
      errors["min"] = true;
    } else if (range) {
      if (Number(rooms) < range.min) {
        errors["belowMin"] = true;
      } else if (range.max !== Infinity && Number(rooms) > range.max) {
        errors["maxExceeded"] = true;
      }
    }
    control?.setErrors(Object.keys(errors).length > 0 ? errors : null);
  }
  // Triggered when number input changes
  onRoomNumberChange() {
    const rooms = this.customerProprtyDetailsForm.get("number_of_rooms")?.value;
    this.updatePricingAndValidation(rooms, void 0);
  }
  // Triggered when property size radio is changed
  onPropertySizeChange(option) {
    this.selectedPropertySize = option;
    const control = this.customerProprtyDetailsForm.get("number_of_rooms");
    let rooms = control?.value ?? 0;
    control?.markAsTouched();
    this.updatePricingAndValidation(rooms, option);
  }
  // Numeric only input
  allowOnlyNumbers(event) {
    const charCode = event.which ? event.which : event.keyCode;
    const input = event.target;
    if (charCode < 48 || charCode > 57)
      event.preventDefault();
    if (charCode === 48 && input.value.length === 0)
      event.preventDefault();
  }
  // Get total cost for radio labels
  getTotalCostForOption(option, rooms) {
    const roomCount = rooms ?? (() => {
      switch (option) {
        case "01-50 Rooms":
          return 50;
        case "51-100 Rooms":
          return 100;
        case "101-150 Rooms":
          return 150;
        case "150 and above Rooms":
          return 200;
        default:
          return 50;
      }
    })();
    let pricePerRoom = this.singleRoomFinalPrice;
    pricePerRoom = this.propertyPricingMap[option];
    return pricePerRoom * roomCount * 12;
  }
  // getHierarchyById(customerId: any): Promise<void> {
  getHierarchyById(memberId) {
    return new Promise((resolve, reject) => {
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // customer_id: customerId
            member_id: this.memberId
          }
        }
      };
      this.hierarchyService.apiCall(requestBody, ENDPOINTS.GETBYID_HIERARCHY).subscribe((resp) => {
        if (resp) {
          this.hierarchyData = resp.result.data[0];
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
  // Newly added for documents upload
  onCompanyStatusChange(status) {
    if (!status) {
      return;
    }
    const templates = this.companyStatusDocuments[status] || [];
    const isSameAsOriginal = status === this.originalCompanyStatus;
    const currentMap = /* @__PURE__ */ new Map();
    if (isSameAsOriginal) {
      this.originalUploadedDocuments.forEach((doc) => {
        if (doc && doc.document_name) {
          currentMap.set(doc.document_name, doc.document_url || "");
        }
      });
    }
    this.uploadedDocumentsApi = templates.map((t) => ({
      document_name: t.name,
      document_url: currentMap.get(t.name) || ""
    }));
    this.uploaded_documents = [...this.uploadedDocumentsApi];
    this.uploadedDocuments = {};
  }
  // Allow only alphabets for contact person (no numbers)
  onlyAllowAlphabets(event) {
    const charCode = event.key;
    if (/^[0-9]$/.test(charCode)) {
      event.preventDefault();
    }
  }
  handleAlphabetsPaste(event) {
    const pasted = event.clipboardData?.getData("text") ?? "";
    if (/[0-9]/.test(pasted)) {
      event.preventDefault();
    }
  }
  // Allow alphanumeric characters, spaces, hyphens, and dots for tax fields
  onlyAllowAlphaNumeric(event) {
    const charCode = event.key;
    if (!/^[a-zA-Z0-9\s.\-]$/.test(charCode)) {
      event.preventDefault();
    }
  }
  handleAlphaNumericPaste(event) {
    const pasted = event.clipboardData?.getData("text") ?? "";
    if (!/^[a-zA-Z0-9\s.\-]*$/.test(pasted)) {
      event.preventDefault();
    }
  }
  static \u0275fac = function PropertyDetails1Component_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PropertyDetails1Component)(\u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(CheckoutApiService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(HierarchyService), \u0275\u0275directiveInject(SharedDataService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PropertyDetails1Component, selectors: [["app-property-details1"]], inputs: { isVisible: "isVisible", paymentDone: "paymentDone" }, outputs: { close: "close", continue: "continue" }, standalone: true, features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature], decls: 219, vars: 72, consts: [["logoInput", ""], ["noLogo", ""], ["whitespaceError", ""], ["fileInput", ""], ["rowFileInput", ""], [3, "formGroup"], [1, "section"], [2, "font-size", "20px", "font-weight", "600"], [2, "font-size", "13px", "color", "#A0A0A0"], [2, "display", "grid", "grid-template-columns", "repeat(3, 1fr)", "row-gap", "3%"], [1, "form-group", "form1_div"], ["type", "text", "formControlName", "hotel_name", 1, "input_box"], [4, "ngIf"], ["type", "text", "formControlName", "contact_person", 1, "input_box", 3, "keypress", "paste"], ["type", "text", "formControlName", "designation", 1, "input_box"], ["formControlName", "country_code", 1, "input_box"], [3, "value", 4, "ngFor", "ngForOf"], ["type", "text", "formControlName", "primary_phone_number", 1, "input_box"], [2, "font-size", "14px", "color", "#A0A0A0"], ["type", "text", "formControlName", "secondary_phone_number", 1, "input_box"], ["type", "text", "formControlName", "email", 1, "input_box"], ["formControlName", "brand", 1, "input_box", 3, "change"], ["value", "Taj Hotels"], ["value", "The Oberoi Group"], ["value", "ITC Hotels"], ["value", "Marriott Hotels"], ["value", "Hyatt Hotels"], ["value", "Radisson Hotels"], ["value", "Others"], ["class", "form-group form1_div", 4, "ngIf"], ["type", "text", "formControlName", "property_doorno", 1, "input_box"], ["type", "text", "formControlName", "property_address", 1, "input_box"], ["formControlName", "property_country", 1, "input_box", 3, "change"], ["formControlName", "property_state", 1, "input_box"], ["type", "text", "formControlName", "property_city", 1, "input_box"], ["type", "text", "formControlName", "property_location", 1, "input_box"], ["type", "text", "formControlName", "property_pincode", 1, "input_box", 3, "keypress", "paste", "maxlength"], ["class", "error", "style", "color: red; font-size: 13px; margin-top: 5px;", 4, "ngIf"], ["class", "section", 4, "ngIf"], [2, "display", "grid", "grid-template-columns", "repeat(4, 1fr)", "row-gap", "3%"], [1, "form-group", "form2_div"], [1, "form-check"], ["type", "radio", "id", "radio1", "name", "property_size", "value", "01-50 Rooms", "formControlName", "property_size", 1, "form-check-input", 3, "change", "checked"], [2, "white-space", "nowrap"], ["for", "radio1", 1, "form-check-label"], ["type", "radio", "id", "radio2", "name", "property_size", "value", "51-100 Rooms", "formControlName", "property_size", 1, "form-check-input", 3, "change", "checked"], ["for", "radio2", 1, "form-check-label"], ["type", "radio", "id", "radio3", "name", "property_size", "value", "101-150 Rooms", "formControlName", "property_size", 1, "form-check-input", 3, "change", "checked"], ["for", "radio3", 1, "form-check-label"], ["type", "radio", "id", "radio4", "name", "property_size", "value", "150 and above Rooms", "formControlName", "property_size", 1, "form-check-input", 3, "change", "checked"], ["for", "radio4", 1, "form-check-label"], ["class", "section pt-0 pb-3", 4, "ngIf"], [2, "color", "red"], [1, "form-group", "form2_div", 2, "max-width", "500px", "display", "flex", "align-items", "center", "gap", "10px"], ["type", "number", "formControlName", "number_of_rooms", "placeholder", "Enter number of rooms", "min", "1", 1, "form-control", 2, "background-color", "white", "width", "250px", 3, "keypress", "input"], ["style", "color: red; font-size: 13px; margin-top: 5px;", 4, "ngIf"], [1, "section", "pt-0"], [1, "row", "align-items-center", "mt-3"], [1, "col-md-6"], [1, "upload-box", "text-center"], [1, "upload-content"], [1, "d-flex", "flex-column", "align-items-center", "w-100"], [1, "bi", "bi-upload", 2, "font-size", "22px", "color", "#8b0000"], ["type", "file", "accept", ".jpg,.jpeg,.png", 1, "d-none", 3, "change"], ["type", "button", 1, "btn", "btn-maroon", "upload-btn", "mt-2", "w-50", 3, "click", "disabled"], [1, "text-muted", "small", "mt-1"], [1, "border", "rounded", "text-center", 2, "background-color", "#fff", "box-shadow", "0 2px 6px rgba(0,0,0,0.1)", "padding", "16px", "transition", "box-shadow 0.3s ease", "display", "flex", "flex-direction", "column", "align-items", "center"], [2, "font-weight", "600", "color", "#555", "margin-bottom", "16px"], [1, "d-flex", "flex-column", "align-items-center", "justify-content-center", 2, "width", "100%"], [1, "d-flex", "align-items-center", "justify-content-center", "rounded", 2, "height", "120px", "width", "120px", "padding", "6px", "background-color", "#fcfcfc", "overflow", "hidden", "box-shadow", "inset 0 1px 3px rgba(0,0,0,0.05)", "margin-bottom", "12px"], [4, "ngIf", "ngIfElse"], [1, "d-flex", "align-items-center", "gap-3", 2, "gap", "16px", "margin-top", "4px"], [1, "bi", "bi-eye", "cursor-pointer", 3, "click"], [1, "bi", "bi-trash3", "cursor-pointer", 3, "click"], [1, "badge", "text-white", 3, "ngClass"], [2, "display", "flex", "flex-wrap", "wrap", "gap", "10%"], ["class", "form-group form2_div", 4, "ngFor", "ngForOf"], ["class", "section document-section", 4, "ngIf"], [2, "display", "flex", "justify-content", "flex-end"], ["type", "button", 1, "cancel_bt", 3, "click"], ["type", "button", "class", "save_bt", 3, "disabled", "click", 4, "ngIf"], [3, "value"], [1, "text-danger"], ["type", "text", "formControlName", "other_brand_name", 1, "input_box"], [1, "error", 2, "color", "red", "font-size", "13px", "margin-top", "5px"], ["type", "text", 1, "input_box", 3, "keypress", "paste", "formControl"], ["class", "error", 4, "ngIf"], [1, "error"], [1, "section", "pt-0", "pb-3"], [2, "display", "inline-flex", "align-items", "center", "background-color", "#fdfafb", "border", "1.5px dashed #8b0000", "border-radius", "6px", "padding", "8px 16px", "box-shadow", "0 1px 3px rgba(0,0,0,0.04)"], [1, "bi", "bi-tags-fill", 2, "color", "#8b0000", "font-size", "18px", "margin-right", "12px"], [2, "font-size", "14px", "font-weight", "500", "color", "#444"], [2, "color", "#8b0000", "font-size", "16px", "margin-left", "4px"], [2, "color", "red", "font-size", "13px", "margin-top", "5px"], ["alt", "Hotel Logo", 2, "max-width", "100%", "max-height", "100%", "object-fit", "cover", "border-radius", "4px", 3, "src"], [1, "d-flex", "align-items-center", "justify-content-center", 2, "width", "100%", "height", "100%", "color", "#888", "font-size", "13px", "text-align", "center"], ["type", "radio", "formControlName", "company_status", "name", "company_status", 1, "form-check-input", 3, "id", "value"], [1, "section", "document-section"], [2, "font-size", "20px", "font-weight", "600", "margin-bottom", "0.5rem"], [2, "color", "#8F9899", "font-weight", "500"], ["class", "row d-flex align-items-center", 4, "ngIf"], [1, "row", "d-flex", "align-items-center"], [1, "d-flex", "flex-column"], ["type", "file", "accept", ".pdf,.jpg,.jpeg", 1, "d-none", 3, "change"], ["type", "button", 1, "btn", "btn-maroon", "upload-btn", "mt-2", 3, "click", "disabled"], ["class", "error mt-2", 4, "ngIf"], [1, "col-md-6", 2, "border-left", "2px solid #E9E9E9"], ["class", "doc-item d-flex align-items-center justify-content-between mb-3 p-2", 4, "ngFor", "ngForOf"], [1, "error", "mt-2"], [1, "doc-item", "d-flex", "align-items-center", "justify-content-between", "mb-3", "p-2"], [1, "d-flex", "align-items-center"], ["src", "assets/images/guestezee/pdf.png", "alt", "PDF", "width", "22", 1, "me-2"], [1, "fw-bold", 2, "font-size", "13px"], [2, "font-size", "12px", "color", "#808091", "font-weight", "400"], [1, "action-icons", "d-flex", "align-items-center", "gap-3"], ["class", "bi bi-upload cursor-pointer", 3, "click", 4, "ngIf"], ["class", "badge bg-success text-white", 4, "ngIf"], [1, "bi", "bi-upload", "cursor-pointer", 3, "click"], [1, "badge", "bg-success", "text-white"], ["type", "button", 1, "save_bt", 3, "click", "disabled"]], template: function PropertyDetails1Component_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275element(0, "app-alerts");
      \u0275\u0275elementStart(1, "form", 5)(2, "div", 6)(3, "h3", 7);
      \u0275\u0275text(4, "Contact Details");
      \u0275\u0275elementStart(5, "a", 8);
      \u0275\u0275text(6, " - All fields are required ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 9)(8, "div", 10)(9, "label");
      \u0275\u0275text(10, "Hotel Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(11, "input", 11);
      \u0275\u0275template(12, PropertyDetails1Component_span_12_Template, 2, 0, "span", 12)(13, PropertyDetails1Component_span_13_Template, 2, 0, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "div", 10)(15, "label");
      \u0275\u0275text(16, "Contact Person");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "input", 13);
      \u0275\u0275listener("keypress", function PropertyDetails1Component_Template_input_keypress_17_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onlyAllowAlphabets($event));
      })("paste", function PropertyDetails1Component_Template_input_paste_17_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.handleAlphabetsPaste($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(18, PropertyDetails1Component_span_18_Template, 2, 0, "span", 12)(19, PropertyDetails1Component_span_19_Template, 2, 0, "span", 12)(20, PropertyDetails1Component_span_20_Template, 2, 0, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div", 10)(22, "label");
      \u0275\u0275text(23, "Designation");
      \u0275\u0275elementEnd();
      \u0275\u0275element(24, "input", 14);
      \u0275\u0275template(25, PropertyDetails1Component_span_25_Template, 2, 0, "span", 12)(26, PropertyDetails1Component_span_26_Template, 2, 0, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "div", 10)(28, "label");
      \u0275\u0275text(29, "Country Code");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "select", 15);
      \u0275\u0275template(31, PropertyDetails1Component_option_31_Template, 2, 3, "option", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275template(32, PropertyDetails1Component_span_32_Template, 2, 0, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "div", 10)(34, "label");
      \u0275\u0275text(35, "Phone Number");
      \u0275\u0275elementEnd();
      \u0275\u0275element(36, "input", 17);
      \u0275\u0275template(37, PropertyDetails1Component_span_37_Template, 2, 0, "span", 12)(38, PropertyDetails1Component_span_38_Template, 2, 0, "span", 12)(39, PropertyDetails1Component_div_39_Template, 3, 0, "div", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "div", 10)(41, "label");
      \u0275\u0275text(42, "Phone Number ");
      \u0275\u0275elementStart(43, "a", 18);
      \u0275\u0275text(44, "(secondary)");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(45, "input", 19);
      \u0275\u0275template(46, PropertyDetails1Component_span_46_Template, 2, 0, "span", 12)(47, PropertyDetails1Component_span_47_Template, 2, 0, "span", 12)(48, PropertyDetails1Component_div_48_Template, 3, 0, "div", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "div", 10)(50, "label");
      \u0275\u0275text(51, "Email Id");
      \u0275\u0275elementEnd();
      \u0275\u0275element(52, "input", 20);
      \u0275\u0275template(53, PropertyDetails1Component_span_53_Template, 2, 0, "span", 12)(54, PropertyDetails1Component_span_54_Template, 2, 0, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "div", 10)(56, "label");
      \u0275\u0275text(57, "Brand / Franchise");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "select", 21);
      \u0275\u0275listener("change", function PropertyDetails1Component_Template_select_change_58_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onBrandChange($event));
      });
      \u0275\u0275elementStart(59, "option", 22);
      \u0275\u0275text(60, "Taj Hotels");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "option", 23);
      \u0275\u0275text(62, "The Oberoi Group");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "option", 24);
      \u0275\u0275text(64, "ITC Hotels");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(65, "option", 25);
      \u0275\u0275text(66, "Marriott Hotels");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "option", 26);
      \u0275\u0275text(68, "Hyatt Hotels");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(69, "option", 27);
      \u0275\u0275text(70, "Radisson Hotels");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(71, "option", 28);
      \u0275\u0275text(72, "Others");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(73, PropertyDetails1Component_span_73_Template, 2, 0, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275template(74, PropertyDetails1Component_div_74_Template, 7, 1, "div", 29);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(75, "div", 6)(76, "h3", 7);
      \u0275\u0275text(77, "Property Address");
      \u0275\u0275elementStart(78, "a", 8);
      \u0275\u0275text(79, " - All fields are required ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(80, "div", 9)(81, "div", 10)(82, "label");
      \u0275\u0275text(83, "Door No");
      \u0275\u0275elementEnd();
      \u0275\u0275element(84, "input", 30);
      \u0275\u0275template(85, PropertyDetails1Component_span_85_Template, 2, 0, "span", 12)(86, PropertyDetails1Component_span_86_Template, 2, 0, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "div", 10)(88, "label");
      \u0275\u0275text(89, "Address");
      \u0275\u0275elementEnd();
      \u0275\u0275element(90, "input", 31);
      \u0275\u0275template(91, PropertyDetails1Component_span_91_Template, 2, 0, "span", 12)(92, PropertyDetails1Component_span_92_Template, 2, 0, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(93, "div", 10)(94, "label");
      \u0275\u0275text(95, "Country");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(96, "select", 32);
      \u0275\u0275listener("change", function PropertyDetails1Component_Template_select_change_96_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onItemsSelect($event));
      });
      \u0275\u0275template(97, PropertyDetails1Component_option_97_Template, 2, 2, "option", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275template(98, PropertyDetails1Component_span_98_Template, 2, 0, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(99, "div", 10)(100, "label");
      \u0275\u0275text(101, "State");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(102, "select", 33);
      \u0275\u0275template(103, PropertyDetails1Component_option_103_Template, 2, 2, "option", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275template(104, PropertyDetails1Component_span_104_Template, 2, 0, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(105, "div", 10)(106, "label");
      \u0275\u0275text(107, "City");
      \u0275\u0275elementEnd();
      \u0275\u0275element(108, "input", 34);
      \u0275\u0275template(109, PropertyDetails1Component_span_109_Template, 2, 0, "span", 12)(110, PropertyDetails1Component_span_110_Template, 2, 0, "span", 12)(111, PropertyDetails1Component_span_111_Template, 2, 0, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(112, "div", 10)(113, "label");
      \u0275\u0275text(114, "Location");
      \u0275\u0275elementEnd();
      \u0275\u0275element(115, "input", 35);
      \u0275\u0275template(116, PropertyDetails1Component_span_116_Template, 2, 0, "span", 12)(117, PropertyDetails1Component_span_117_Template, 2, 0, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(118, "div", 10)(119, "label");
      \u0275\u0275text(120, "Pincode");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(121, "input", 36);
      \u0275\u0275listener("keypress", function PropertyDetails1Component_Template_input_keypress_121_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allowPincodeInput($event));
      })("paste", function PropertyDetails1Component_Template_input_paste_121_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.handlePaste($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(122, PropertyDetails1Component_span_122_Template, 2, 0, "span", 12)(123, PropertyDetails1Component_span_123_Template, 2, 1, "span", 37);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(124, PropertyDetails1Component_div_124_Template, 20, 11, "div", 38);
      \u0275\u0275elementStart(125, "div", 6)(126, "h3", 7);
      \u0275\u0275text(127, " Property Size ");
      \u0275\u0275elementStart(128, "a", 8);
      \u0275\u0275template(129, PropertyDetails1Component_a_129_Template, 2, 1, "a", 12);
      \u0275\u0275text(130, "- All fields are required ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(131, "div", 39)(132, "div", 40)(133, "div", 41)(134, "input", 42);
      \u0275\u0275listener("change", function PropertyDetails1Component_Template_input_change_134_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onPropertySizeChange("01-50 Rooms"));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(135, "small", 43);
      \u0275\u0275text(136);
      \u0275\u0275pipe(137, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275element(138, "label", 44);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(139, "div", 40)(140, "div", 41)(141, "input", 45);
      \u0275\u0275listener("change", function PropertyDetails1Component_Template_input_change_141_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onPropertySizeChange("51-100 Rooms"));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(142, "small", 43);
      \u0275\u0275text(143);
      \u0275\u0275pipe(144, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275element(145, "label", 46);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(146, "div", 40)(147, "div", 41)(148, "input", 47);
      \u0275\u0275listener("change", function PropertyDetails1Component_Template_input_change_148_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onPropertySizeChange("101-150 Rooms"));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(149, "small", 43);
      \u0275\u0275text(150);
      \u0275\u0275pipe(151, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275element(152, "label", 48);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(153, "div", 40)(154, "div", 41)(155, "input", 49);
      \u0275\u0275listener("change", function PropertyDetails1Component_Template_input_change_155_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onPropertySizeChange("150 and above Rooms"));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(156, "small", 43);
      \u0275\u0275text(157);
      \u0275\u0275pipe(158, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275element(159, "label", 50);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(160, PropertyDetails1Component_div_160_Template, 9, 2, "div", 51);
      \u0275\u0275elementStart(161, "div", 6)(162, "h3", 7);
      \u0275\u0275text(163, " Number of Rooms ");
      \u0275\u0275elementStart(164, "a", 8);
      \u0275\u0275text(165, "\u2013 Enter total number of rooms ");
      \u0275\u0275elementStart(166, "span", 52);
      \u0275\u0275text(167, "*");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(168, "div", 53)(169, "input", 54);
      \u0275\u0275listener("keypress", function PropertyDetails1Component_Template_input_keypress_169_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.allowOnlyNumbers($event));
      })("input", function PropertyDetails1Component_Template_input_input_169_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onRoomNumberChange());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(170, PropertyDetails1Component_div_170_Template, 5, 4, "div", 55);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(171, "div", 56)(172, "h3", 7);
      \u0275\u0275text(173, " Company Logo ");
      \u0275\u0275elementStart(174, "span", 8);
      \u0275\u0275text(175, " - Upload one logo image ");
      \u0275\u0275elementStart(176, "span", 52);
      \u0275\u0275text(177, "*");
      \u0275\u0275elementEnd();
      \u0275\u0275text(178, " (This is mandatory. Please upload a logo before submitting) ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(179, "div", 57)(180, "div", 58)(181, "div", 59)(182, "div", 60)(183, "div", 61);
      \u0275\u0275element(184, "i", 62);
      \u0275\u0275elementStart(185, "input", 63, 0);
      \u0275\u0275listener("change", function PropertyDetails1Component_Template_input_change_185_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onLogoChange($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(187, "button", 64);
      \u0275\u0275listener("click", function PropertyDetails1Component_Template_button_click_187_listener() {
        \u0275\u0275restoreView(_r1);
        const logoInput_r8 = \u0275\u0275reference(186);
        return \u0275\u0275resetView(logoInput_r8.click());
      });
      \u0275\u0275text(188);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(189, "p", 65);
      \u0275\u0275text(190, "Allowed formats: JPG, JPEG, PNG \u2022 Max size: 2MB \u2022 Recommended dimensions: 200 \xD7 200 pixels");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(191, "div", 58)(192, "div", 66)(193, "h6", 67);
      \u0275\u0275text(194, "Logo Preview");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(195, "div", 68)(196, "div", 69);
      \u0275\u0275template(197, PropertyDetails1Component_ng_container_197_Template, 2, 1, "ng-container", 70)(198, PropertyDetails1Component_ng_template_198_Template, 2, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(200, "div", 71)(201, "i", 72);
      \u0275\u0275listener("click", function PropertyDetails1Component_Template_i_click_201_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.previewLogo());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(202, "i", 73);
      \u0275\u0275listener("click", function PropertyDetails1Component_Template_i_click_202_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.removeLogo());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(203, "span", 74);
      \u0275\u0275text(204);
      \u0275\u0275elementEnd()()()()()()();
      \u0275\u0275elementStart(205, "div", 6)(206, "h3", 7);
      \u0275\u0275text(207, "Company Status (KYC)");
      \u0275\u0275elementStart(208, "a", 8);
      \u0275\u0275text(209, " - All fields are required ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(210, "div", 75);
      \u0275\u0275template(211, PropertyDetails1Component_div_211_Template, 5, 3, "div", 76);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(212, PropertyDetails1Component_div_212_Template, 15, 7, "div", 77);
      \u0275\u0275elementStart(213, "div", 78)(214, "button", 79);
      \u0275\u0275listener("click", function PropertyDetails1Component_Template_button_click_214_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.back());
      });
      \u0275\u0275text(215, "Back");
      \u0275\u0275elementEnd();
      \u0275\u0275text(216, "\xA0\xA0 ");
      \u0275\u0275template(217, PropertyDetails1Component_button_217_Template, 2, 1, "button", 80)(218, PropertyDetails1Component_button_218_Template, 2, 1, "button", 80);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      let tmp_11_0;
      let tmp_12_0;
      let tmp_13_0;
      let tmp_14_0;
      let tmp_15_0;
      let tmp_16_0;
      let tmp_17_0;
      let tmp_49_0;
      let tmp_58_0;
      const noLogo_r25 = \u0275\u0275reference(199);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.customerProprtyDetailsForm);
      \u0275\u0275advance(11);
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["hotel_name"].hasError("required") && ctx.customerProprtyDetailsForm.controls["hotel_name"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["hotel_name"].hasError("whitespace") && ctx.customerProprtyDetailsForm.controls["hotel_name"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["contact_person"].hasError("required") && ctx.customerProprtyDetailsForm.controls["contact_person"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["contact_person"].hasError("whitespace") && ctx.customerProprtyDetailsForm.controls["contact_person"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["contact_person"].hasError("pattern") && ctx.customerProprtyDetailsForm.controls["contact_person"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["designation"].hasError("required") && ctx.customerProprtyDetailsForm.controls["designation"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["designation"].hasError("whitespace") && ctx.customerProprtyDetailsForm.controls["designation"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.countryCodeList);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_11_0 = ctx.customerProprtyDetailsForm.get("country_code")) == null ? null : tmp_11_0.hasError("required")) && ((tmp_11_0 = ctx.customerProprtyDetailsForm.get("country_code")) == null ? null : tmp_11_0.touched));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ((tmp_12_0 = ctx.customerProprtyDetailsForm.get("primary_phone_number")) == null ? null : tmp_12_0.hasError("required")) && ((tmp_12_0 = ctx.customerProprtyDetailsForm.get("primary_phone_number")) == null ? null : tmp_12_0.touched));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_13_0 = ctx.customerProprtyDetailsForm.get("primary_phone_number")) == null ? null : tmp_13_0.hasError("whitespace")) && ((tmp_13_0 = ctx.customerProprtyDetailsForm.get("primary_phone_number")) == null ? null : tmp_13_0.touched));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_14_0 = ctx.customerProprtyDetailsForm.get("primary_phone_number")) == null ? null : tmp_14_0.hasError("pattern")) && ((tmp_14_0 = ctx.customerProprtyDetailsForm.get("primary_phone_number")) == null ? null : tmp_14_0.touched));
      \u0275\u0275advance(7);
      \u0275\u0275property("ngIf", ((tmp_15_0 = ctx.customerProprtyDetailsForm.get("secondary_phone_number")) == null ? null : tmp_15_0.hasError("required")) && ((tmp_15_0 = ctx.customerProprtyDetailsForm.get("secondary_phone_number")) == null ? null : tmp_15_0.touched));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_16_0 = ctx.customerProprtyDetailsForm.get("secondary_phone_number")) == null ? null : tmp_16_0.hasError("whitespace")) && ((tmp_16_0 = ctx.customerProprtyDetailsForm.get("secondary_phone_number")) == null ? null : tmp_16_0.touched));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ((tmp_17_0 = ctx.customerProprtyDetailsForm.get("secondary_phone_number")) == null ? null : tmp_17_0.hasError("pattern")) && ((tmp_17_0 = ctx.customerProprtyDetailsForm.get("secondary_phone_number")) == null ? null : tmp_17_0.touched));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["email"].hasError("required") && ctx.customerProprtyDetailsForm.controls["email"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.customerProprtyDetailsForm.controls["email"].hasError("required") && ctx.customerProprtyDetailsForm.controls["email"].hasError("pattern") && ctx.customerProprtyDetailsForm.controls["email"].touched);
      \u0275\u0275advance(19);
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["brand"].invalid && ctx.customerProprtyDetailsForm.controls["brand"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isOtherBrand);
      \u0275\u0275advance(11);
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["property_doorno"].hasError("required") && ctx.customerProprtyDetailsForm.controls["property_doorno"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["property_doorno"].hasError("whitespace") && ctx.customerProprtyDetailsForm.controls["property_doorno"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["property_address"].hasError("required") && ctx.customerProprtyDetailsForm.controls["property_address"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["property_address"].hasError("whitespace") && ctx.customerProprtyDetailsForm.controls["property_address"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.countryDropdownList);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["property_country"].invalid && ctx.customerProprtyDetailsForm.controls["property_country"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.statesDropdownList);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["property_state"].invalid && ctx.customerProprtyDetailsForm.controls["property_state"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["property_city"].hasError("required") && ctx.customerProprtyDetailsForm.controls["property_city"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["property_city"].hasError("whitespace") && ctx.customerProprtyDetailsForm.controls["property_city"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["property_city"].hasError("pattern") && ctx.customerProprtyDetailsForm.controls["property_city"].touched);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["property_location"].hasError("required") && ctx.customerProprtyDetailsForm.controls["property_location"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["property_location"].hasError("whitespace") && ctx.customerProprtyDetailsForm.controls["property_location"].touched);
      \u0275\u0275advance(4);
      \u0275\u0275property("maxlength", ctx.maxPincodeLength);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["property_pincode"].hasError("required") && ctx.customerProprtyDetailsForm.controls["property_pincode"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerProprtyDetailsForm.controls["property_pincode"].hasError("invalidPincode") && ctx.customerProprtyDetailsForm.controls["property_pincode"].touched);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showTaxSection && ctx.taxControl1 && ctx.taxControl2);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.selectedPropertySize && ctx.propertyPricingMap[ctx.selectedPropertySize]);
      \u0275\u0275advance(5);
      \u0275\u0275property("checked", ctx.selectedPropertySize === "01-50 Rooms");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("01-50 Rooms (Rs. ", \u0275\u0275pipeBind2(137, 60, ctx.getTotalCostForOption("01-50 Rooms"), "1.0-0"), ")");
      \u0275\u0275advance(5);
      \u0275\u0275property("checked", ctx.selectedPropertySize === "51-100 Rooms");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("51-100 Rooms (Rs. ", \u0275\u0275pipeBind2(144, 63, ctx.getTotalCostForOption("51-100 Rooms"), "1.0-0"), ")");
      \u0275\u0275advance(5);
      \u0275\u0275property("checked", ctx.selectedPropertySize === "101-150 Rooms");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("101-150 Rooms (Rs. ", \u0275\u0275pipeBind2(151, 66, ctx.getTotalCostForOption("101-150 Rooms"), "1.0-0"), ")");
      \u0275\u0275advance(5);
      \u0275\u0275property("checked", ctx.selectedPropertySize === "150 and above Rooms");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("150 and above Rooms (Rs. ", \u0275\u0275pipeBind2(158, 69, ctx.getTotalCostForOption("150 and above Rooms"), "1.0-0"), ")");
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", (ctx.customerdata == null ? null : ctx.customerdata.subscription_detail == null ? null : ctx.customerdata.subscription_detail.discountValue) && (ctx.customerdata == null ? null : ctx.customerdata.subscription_detail == null ? null : ctx.customerdata.subscription_detail.discountValue) > 0);
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", ((tmp_49_0 = ctx.customerProprtyDetailsForm.get("number_of_rooms")) == null ? null : tmp_49_0.errors) && ((tmp_49_0 = ctx.customerProprtyDetailsForm.get("number_of_rooms")) == null ? null : tmp_49_0.touched));
      \u0275\u0275advance(17);
      \u0275\u0275property("disabled", ctx.logoUploading || ctx.status == "approved");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.hotelLogoUrl ? "Replace Logo" : "Upload Logo", " ");
      \u0275\u0275advance(9);
      \u0275\u0275property("ngIf", ctx.hotelLogoUrl)("ngIfElse", noLogo_r25);
      \u0275\u0275advance(5);
      \u0275\u0275classProp("disabled-icon", ctx.status == "approved");
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.hotelLogoUrl ? "bg-success" : "bg-secondary");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.hotelLogoUrl ? "Uploaded" : "No Logo Uploaded", " ");
      \u0275\u0275advance(7);
      \u0275\u0275property("ngForOf", ctx.companyStatusOptions);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (tmp_58_0 = ctx.customerProprtyDetailsForm.get("company_status")) == null ? null : tmp_58_0.value);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", (ctx.customerdata.property_details == null ? null : ctx.customerdata.property_details.kyc_documents) == void 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.customerdata.property_details == null ? null : ctx.customerdata.property_details.kyc_documents == null ? null : ctx.customerdata.property_details.kyc_documents.uploaded_documents == null ? null : ctx.customerdata.property_details.kyc_documents.uploaded_documents.length) > 0 && ctx.status != "approved");
    }
  }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, SelectControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, MinValidator, FormControlDirective, FormGroupDirective, FormControlName, CommonModule, NgClass, NgForOf, NgIf, DecimalPipe, AlertsComponent], styles: ['\n\n.form1_div[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.inputwidth[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.section[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 20px;\n  border-radius: 8px;\n  margin-bottom: 10px;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: bold;\n  margin-bottom: 15px;\n}\n.form1_div[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.input_box[_ngcontent-%COMP%] {\n  width: 95%;\n  border: 2px solid #DBDBDB;\n  border-radius: 5px;\n  padding: 5px 5px;\n}\n.body[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.label[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 600;\n  font-size: 14px;\n}\n.form-check-input[_ngcontent-%COMP%]:checked {\n  background-color: #800020 !important;\n  border-color: #800020 !important;\n}\n.cancel_bt[_ngcontent-%COMP%] {\n  padding: 8px 50px;\n  border: none;\n  border-radius: 5px;\n  background: #C6C6C6;\n  color: #4E4E4E;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%] {\n  padding: 8px 15px;\n  border: none;\n  border-radius: 5px;\n  background: #800020;\n  color: white;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%]:disabled {\n  background: #b35a78;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\nlabel[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 600;\n  font-size: 14px;\n}\nh3[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\ninput[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 400;\n  font-size: 13px;\n}\nselect[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 400;\n  font-size: 13px;\n}\n.error[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 13px;\n  font-family: urbanist;\n}\nspan[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 13px;\n  font-family: urbanist;\n}\n.popup-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.7);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 1000;\n}\n.modal-content[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 10px;\n  padding: 20px;\n}\n.icon[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n}\n.membership-id[_ngcontent-%COMP%] {\n  color: #8b0000;\n  font-weight: bold;\n}\n.modal-content[_ngcontent-%COMP%] {\n  background-image: url("./media/Frame.png");\n  background-size: cover;\n  background-position: center;\n}\n.form-check[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding-left: 18px;\n}\n.document-section[_ngcontent-%COMP%] {\n  color: #4F4F4F;\n}\n.document-section[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  margin-top: 1%;\n}\n.document-section[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 400;\n  margin-bottom: 0.5rem;\n}\n.upload-box[_ngcontent-%COMP%] {\n  border: 2px dashed #ccc;\n  border-radius: 10px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  background-color: #fcfcfc;\n  padding: 3%;\n  height: 30vh;\n}\n.upload-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  color: #8b0000;\n}\n.upload-btn[_ngcontent-%COMP%]:disabled {\n  background: #e2a4a4;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.btn-maroon[_ngcontent-%COMP%] {\n  background-color: #8b0000;\n  color: #fff;\n  border-radius: 6px;\n  padding: 5px 10px;\n  font-weight: 600;\n  font-size: 14px;\n}\n.doc-item[_ngcontent-%COMP%] {\n  background-color: #fff;\n  border-radius: 10px;\n  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.05);\n}\n.bi-trash3[_ngcontent-%COMP%] {\n  color: #808091;\n  font-size: 13px;\n}\n.bi-eye[_ngcontent-%COMP%] {\n  color: #1AA080;\n  font-size: 13px;\n}\n.bi-upload[_ngcontent-%COMP%] {\n  color: #995A0C;\n  font-size: 13px;\n}\n.cursor-pointer[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.disabled-icon[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  pointer-events: none;\n  cursor: not-allowed;\n}\ninput[type=number][_ngcontent-%COMP%]::-webkit-inner-spin-button, \ninput[type=number][_ngcontent-%COMP%]::-webkit-outer-spin-button {\n  -webkit-appearance: none;\n  margin: 0;\n}\ninput[type=number][_ngcontent-%COMP%] {\n  -moz-appearance: textfield;\n}\n/*# sourceMappingURL=property-details1.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PropertyDetails1Component, { className: "PropertyDetails1Component", filePath: "src\\app\\hotel-enrollment-tabview\\property-details1\\property-details1.component.ts", lineNumber: 31 });
})();

// src/app/hotel-enrollment-tabview/service-details/service-details.component.ts
function ServiceDetailsComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275listener("click", function ServiceDetailsComponent_div_21_Template_div_click_0_listener() {
      const service_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.GetSelectedService(service_r2.name));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const service_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r2.isSelected(service_r2.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", service_r2.name, "");
  }
}
function ServiceDetailsComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const service_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r2.isServiceActive(service_r4));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", service_r4.name, "");
  }
}
function ServiceDetailsComponent_div_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275listener("click", function ServiceDetailsComponent_div_29_Template_div_click_0_listener() {
      const service_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.GetSelectedService(service_r6.name));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const service_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r2.isSelected(service_r6.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", service_r6.name, " ");
  }
}
function ServiceDetailsComponent_div_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const service_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r2.isServiceTypeIIActive(service_r7));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", service_r7.name, "");
  }
}
function ServiceDetailsComponent_div_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275listener("click", function ServiceDetailsComponent_div_37_Template_div_click_0_listener() {
      const service_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.GetSelectedService(service_r9.name));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const service_r9 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r2.isSelected(service_r9.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", service_r9.name, "");
  }
}
function ServiceDetailsComponent_div_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const service_r10 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("selected", ctx_r2.isServiceTypeIIIActive(service_r10));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", service_r10.name, "");
  }
}
function ServiceDetailsComponent_button_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function ServiceDetailsComponent_button_47_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextTabService());
    });
    \u0275\u0275text(1, "Next Service");
    \u0275\u0275elementEnd();
  }
}
function ServiceDetailsComponent_button_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function ServiceDetailsComponent_button_48_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.handleSubmit());
    });
    \u0275\u0275text(1, "Save & Continue");
    \u0275\u0275elementEnd();
  }
}
var ServiceDetailsComponent = class _ServiceDetailsComponent {
  authTokenService;
  hotelenrollmenttabviewService;
  loaderService;
  alertService;
  router;
  localService;
  activatedRoute;
  serviceDetailService;
  selectedServices = [];
  apiSelectedServices = [];
  // Stores API-selected services
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  customerdata = {};
  customerdatalength = {};
  hotelId = null;
  activeTab = 1;
  hotelName;
  allServices = [];
  requiredServices = [];
  checkExistingServiceChoosen;
  services;
  allAvailableServices = [];
  isServiceExist = false;
  // Newly added
  continue = new EventEmitter();
  // Newly added for payment done
  paymentDone;
  member_id;
  customerStatus;
  constructor(authTokenService, hotelenrollmenttabviewService, loaderService, alertService, router, localService, activatedRoute, serviceDetailService) {
    this.authTokenService = authTokenService;
    this.hotelenrollmenttabviewService = hotelenrollmenttabviewService;
    this.loaderService = loaderService;
    this.alertService = alertService;
    this.router = router;
    this.localService = localService;
    this.activatedRoute = activatedRoute;
    this.serviceDetailService = serviceDetailService;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.hotelId = Number(this.localService.get("UserId"));
      const memberId = this.localService.get("MemberId");
      if (memberId && memberId !== "undefined" && memberId !== "null" && memberId !== "" && memberId !== void 0 && memberId !== null) {
        this.member_id = memberId;
        this.getCustomerById();
        this.getAllServices();
      }
    });
  }
  getCustomerById() {
    this.selectedServices = [];
    return new Promise((resolve, reject) => {
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // Newly added for getting member id for customer type
            // id: this.hotelId
            customer_member_id: this.member_id
          }
        }
      };
      this.hotelenrollmenttabviewService.getLoginCustomerById(requestBody).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp) {
          this.customerdata = resp.result.data[0];
          this.member_id = this.customerdata.customer_member_id;
          this.hotelName = this.customerdata.property_details?.contact_details?.hotel_name;
          this.customerStatus = this.customerdata.status;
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
  isSelected(serviceId) {
    return this.apiSelectedServices.some((s) => s.id === serviceId);
  }
  isApiSelectedServiceType1(serviceName) {
    return this.apiSelectedServices.some((s) => s.service_type === serviceName);
  }
  isApiSelectedServiceType2(serviceName) {
    return this.apiSelectedServices.some((s) => s.service_type === serviceName);
  }
  isApiSelectedServiceType3(serviceName) {
    return this.apiSelectedServices.some((s) => s.service_type === serviceName);
  }
  isServiceActive(service) {
    return service.service_type === "General Services";
  }
  isServiceTypeIIActive(service) {
    return service.service_type === "In-Room Amenities";
  }
  isServiceTypeIIIActive(service) {
    return service.service_type === "Other Services";
  }
  GetSelectedService(serviceName) {
    return __async(this, null, function* () {
      const selectedService = this.services.find((service) => service.name === serviceName);
      if (!selectedService)
        return;
      const index = this.selectedServices.findIndex((s) => s.id == selectedService.id);
      const index1 = this.apiSelectedServices.findIndex((s) => s.id == selectedService.id);
      if (index > -1) {
        this.selectedServices.splice(index, 1);
      } else {
        this.selectedServices.push(selectedService);
      }
      if (index1 > -1) {
        this.apiSelectedServices.splice(index1, 1);
      } else {
        this.apiSelectedServices.push(selectedService);
      }
    });
  }
  tabCount() {
    this.activeTab = 2;
  }
  thirdTabCount() {
    this.activeTab = 3;
  }
  firstTabCount() {
    this.activeTab = 1;
  }
  handleSubmit() {
    let checkExistingServiceAvailbility = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      //Default user id
      "extras": {
        "find": {
          // Newly added for getting member id for customer type
          // "customer_id": this.hotelId
          "member_id": this.member_id
        }
      }
    };
    this.serviceDetailService.getAllServices(checkExistingServiceAvailbility).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp) {
        this.customerdatalength = resp.result.data.length;
        this.customerdata = resp.result.data[0];
        this.checkExistingServiceChoosen = this.customerdata;
        if (this.customerdatalength == 0) {
          this.serviceCreate();
        } else {
          this.serviceUpdate();
        }
      }
    });
  }
  nextTabService() {
    if (this.isServiceExist == true) {
      this.serviceUpdate();
    } else {
      this.serviceCreate();
    }
  }
  getAllServices(departmentName) {
    let checkExistingServiceAvailbility = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      //Default user id
      "extras": {
        "find": {
          // Newly added for getting member id for customer type
          // "customer_id": this.hotelId 
          "member_id": this.member_id
        }
      }
    };
    this.serviceDetailService.getAllServices(checkExistingServiceAvailbility).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp) {
        this.customerdata = resp.result.data[0];
        this.customerdatalength = resp.result.data.length;
        this.checkExistingServiceChoosen = this.customerdata;
        if (this.customerdatalength == 0) {
          this.isServiceExist = false;
          let requestBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            "extras": {
              "find": {}
            }
          };
          this.serviceDetailService.getAllServices(requestBody).subscribe((resp2) => {
            this.loaderService.emitComplete();
            if (resp2.success === 1 && resp2.status_code === 200) {
              if (resp2.result.data.length > 0) {
                this.services = resp2.result.data.filter((service) => service.member_id === void 0);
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
        } else {
          this.isServiceExist = true;
          this.services = this.customerdata.services;
          this.apiSelectedServices = this.services.filter((service) => service.service_required === false);
        }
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
    });
  }
  getAllServices1(departmentName) {
    let checkExistingServiceAvailbility = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      //Default user id
      "extras": {
        "find": {
          // Newly added for getting member id for customer type
          // "customer_id": this.hotelId
          "member_id": this.member_id
        }
      }
    };
    this.serviceDetailService.getAllServices(checkExistingServiceAvailbility).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp) {
        this.customerdata = resp.result.data[0];
        this.customerdatalength = resp.result.data.length;
        this.checkExistingServiceChoosen = this.customerdata;
        if (this.customerdatalength == 0) {
          this.isServiceExist = false;
          let requestBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            "extras": {
              "find": {}
            }
          };
          this.serviceDetailService.getAllServices(requestBody).subscribe((resp2) => {
            this.loaderService.emitComplete();
            if (resp2.success === 1 && resp2.status_code === 200) {
              if (resp2.result.data.length > 0) {
                this.services = resp2.result.data.filter((service) => service.member_id === void 0);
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
        } else {
          this.isServiceExist = true;
          this.services = this.customerdata.services;
          this.continueService();
        }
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
    });
  }
  getServicesByType(department) {
    if (department == "") {
      if (!this.services || this.services.length === 0) {
        return [];
      }
      return this.services.filter((service) => service.department !== "Others" && service.department !== "House Keeping");
    } else {
      if (!this.services || this.services.length === 0) {
        return [];
      }
      return this.services.filter((service) => service.department === department);
    }
  }
  serviceCreate() {
    return __async(this, null, function* () {
      const memberId = this.localService.get("MemberId");
      return new Promise((resolve, reject) => {
        const selectedIds = new Set(this.selectedServices.map((s) => s.id));
        const service_details1 = this.services.map((service) => {
          const isExempted = selectedIds.has(service.id);
          return __spreadProps(__spreadValues({}, service), {
            service_required: !isExempted
            // false if selected, true otherwise
          });
        });
        let requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            create_Service: {
              customer_id: this.hotelId,
              services: service_details1,
              member_id: memberId
            }
          }
        };
        this.serviceDetailService.addCustomerService(requestBody).subscribe((resp) => {
          this.loaderService.emitComplete();
          if (resp) {
            if (resp.success === 1 && resp.status_code === 200) {
              this.customerdata = resp.result.data[0];
              this.updateCustomer();
              this.isServiceExist = true;
              if (this.activeTab == 1) {
                var tab = document.getElementById("inroom-tab");
                if (tab != void 0) {
                  tab.click();
                }
              }
              if (this.activeTab == 3) {
                this.continue.emit();
              }
              resolve();
            } else if (resp.success === 0 && resp.message) {
              this.alertService.error(resp.message, this.options);
              reject(resp.message);
            } else if (resp.message && resp.status_code !== 200) {
              this.alertService.error(resp.message, this.options);
              reject(resp.message);
            } else {
              this.alertService.error("Something bad happened. Please try again!", this.options);
              reject("Unknown error");
            }
          }
        }, (err) => {
          this.loaderService.emitComplete();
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
    });
  }
  serviceUpdate() {
    return __async(this, null, function* () {
      yield this.getAllServices1();
    });
  }
  continueService() {
    return __async(this, null, function* () {
      let old_service_details = [];
      let service_details = this.customerdata.services;
      for (let i = 0; i < service_details.length; i++) {
        if (service_details[i].service_required === false) {
          old_service_details.push(service_details[i]);
        }
      }
      delete this.customerdata._id;
      const selectedIds = new Set(this.apiSelectedServices.map((s) => s.id));
      const updatedServices = this.services.map((service) => {
        const isExempted = selectedIds.has(service.id);
        return __spreadProps(__spreadValues({}, service), {
          service_required: !isExempted
          // false if selected, true otherwise
        });
      });
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        payload: {
          update_Service: __spreadProps(__spreadValues({}, this.customerdata), {
            services: updatedServices
          })
        },
        extras: {
          find: {
            // Newly added for getting member id for customer type
            // "customer_id": this.hotelId
            "member_id": this.member_id
            // Ended for getting member id for customer type
          }
        }
      };
      this.serviceDetailService.updateService(requestBody).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp?.success === 1 && resp.status_code === 200) {
          this.updateCustomer();
          this.alertService.success(resp.message, this.options);
          if (this.activeTab == 1) {
            var tab = document.getElementById("inroom-tab");
            if (tab != void 0) {
              tab.click();
            }
          } else if (this.activeTab == 2) {
            var tab = document.getElementById("other-tab");
            if (tab != void 0) {
              tab.click();
            }
          } else if (this.activeTab == 3) {
            this.continue.emit();
          }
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
    });
  }
  // async serviceUpdate() {
  //   delete this.customerdata._id;
  //   ////console.log(this.customerdata._id, this.customerdata, "test check ");
  //   //request body
  //   let requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     payload: {
  //       create_Service: this.customerdata
  //     },
  //     extras: {
  //       find: {
  //         id: this.hotelId
  //       }
  //     }
  //   };
  //   ////console.log("123");
  //   // Making the API call
  //   this.serviceDetailService.updateService(requestBody).subscribe(
  //     resp => {
  //       this.loaderService.emitComplete();
  //       if (resp) {
  //         if (resp.success === 1 && resp.status_code === 200) {
  //           this.alertService.success(resp.message, this.options);     
  //         }
  //         else if (resp.success === 0) {
  //           if (resp.message) {
  //             this.alertService.error(resp.message, this.options);
  //           }
  //         }
  //         else if (resp.message && resp.status_code !== 200) {
  //           this.alertService.error(resp.message, this.options);
  //         }
  //         else {
  //           this.alertService.error('Something bad happened. Please try again!', this.options);
  //         }
  //       }
  //     },
  //     err => {
  //       this.loaderService.emitComplete();
  //       if (err.error.statusCode === 403) {
  //         this.alertService.error('Session Time Out! Please login Again', this.options);
  //         this.router.navigate([`/login`], { skipLocationChange: false });
  //       }
  //       else if (err.error.message) {
  //         this.alertService.error(err.error.message, this.options);
  //       }
  //       else {
  //         this.alertService.error('Something bad happened. Please try again!', this.options);
  //       }
  //     }
  //   );
  // }
  // getAllServices(departmentName?: string) {
  //   let requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID, //Default user id
  //     "extras": {
  //       "find": {
  //         "department": departmentName
  //       }
  //     }
  //   }
  //   this.serviceDetailService.getAllServices(requestBody).subscribe(
  //     (resp: any) => {
  //       this.loaderService.emitComplete();
  //       if (resp.success === 1 && resp.status_code === 200) {
  //         if (resp.result.data.length > 0) {
  //           this.services1 = resp.result.data;
  //           ////console.log(this.services, 'All Services')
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
  back() {
    switch (this.activeTab) {
      case 3:
        var tab = document.getElementById("inroom-tab");
        if (tab != void 0) {
          tab.click();
          window.scroll(0, 0);
        }
        break;
      case 2:
        var back = document.getElementById("general-tab");
        if (back) {
          back.click();
          window.scroll(0, 0);
        }
        break;
      case 1:
        var back = document.getElementById("Property Details");
        if (back) {
          back.click();
          window.scroll(0, 0);
        }
    }
  }
  updateCustomer() {
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        "customer_update": {
          "is_service_exists": true
        }
      },
      extras: {
        find: {
          id: this.hotelId
        }
      }
    };
    this.hotelenrollmenttabviewService.updateCustomer(requestBody).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp) {
        if (resp.success === 1 && resp.status_code === 200) {
          this.hotelenrollmenttabviewService.clearAdminFormEvent();
          this.alertService.success(resp.message, this.options);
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
      this.loaderService.emitComplete();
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
  static \u0275fac = function ServiceDetailsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServiceDetailsComponent)(\u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(ServiceDetailService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ServiceDetailsComponent, selectors: [["app-service-details"]], inputs: { paymentDone: "paymentDone" }, outputs: { continue: "continue" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 49, vars: 10, consts: [[1, "section"], [2, "font-size", "20px", "font-weight", "600"], [2, "font-size", "14px", "color", "#A0A0A0"], [1, "container", "mt-3", "ps-0"], [1, "d-flex", "justify-content-between", "align-items-center"], ["id", "myTabs", "role", "tablist", 1, "nav", "nav-tabs", "flex-wrap", "custom_tablist_color"], ["role", "presentation", 1, "nav-item", "Custom-tab-spacing"], ["id", "general-tab", "data-toggle", "tab", "href", "#generalservices", "role", "tab", "aria-controls", "generalservices", "aria-selected", "true", 1, "nav-link", "active", 3, "click"], ["role", "presentation", 1, "nav-item"], ["id", "inroom-tab", "data-toggle", "tab", "href", "#amenities", "role", "tab", "aria-controls", "amenities", "aria-selected", "false", 1, "nav-link", "Custom-tab-spacing", 3, "click"], ["id", "other-tab", "data-toggle", "tab", "href", "#otherservices", "role", "tab", "aria-controls", "otherservices", "aria-selected", "false", 1, "nav-link", "Custom-tab-spacing", 3, "click"], ["id", "myTabContent", 1, "tab-content"], ["id", "generalservices", "role", "tabpanel", "aria-labelledby", "generalservices-tab", 1, "tab-pane", "fade", "show", "active"], [1, "services-container"], ["class", "service-item ", 3, "selected", "click", 4, "ngFor", "ngForOf"], ["class", "service-item ", "style", "cursor: default;", 3, "selected", 4, "ngFor", "ngForOf"], ["id", "amenities", "role", "tabpanel", "aria-labelledby", "profile-tab", 1, "tab-pane", "fade"], ["class", "service-item", 3, "selected", "click", 4, "ngFor", "ngForOf"], ["class", "service-item ", "style", "cursor: default", 3, "selected", 4, "ngFor", "ngForOf"], ["id", "otherservices", "role", "tabpanel", "aria-labelledby", "contact-tab", 1, "tab-pane", "fade"], [2, "display", "flex", "justify-content", "flex-end"], ["type", "submit", 1, "cancel_bt", 3, "click"], ["type", "submit", "class", "next_bt", 3, "click", 4, "ngIf"], ["type", "submit", "class", "save_bt", 3, "click", 4, "ngIf"], [1, "service-item", 3, "click"], [1, "service-item", 2, "cursor", "default"], ["type", "submit", 1, "next_bt", 3, "click"], ["type", "submit", 1, "save_bt", 3, "click"]], template: function ServiceDetailsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-alerts");
      \u0275\u0275elementStart(1, "div", 0)(2, "h3", 1);
      \u0275\u0275text(3, "Hotel Services ");
      \u0275\u0275elementStart(4, "a", 2);
      \u0275\u0275text(5, "(Select the services that your hotel does not provide)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "div", 3)(7, "div", 4)(8, "ul", 5)(9, "li", 6)(10, "a", 7);
      \u0275\u0275listener("click", function ServiceDetailsComponent_Template_a_click_10_listener() {
        return ctx.firstTabCount();
      });
      \u0275\u0275text(11, "General Services");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "li", 8)(13, "a", 9);
      \u0275\u0275listener("click", function ServiceDetailsComponent_Template_a_click_13_listener() {
        return ctx.tabCount();
      });
      \u0275\u0275text(14, "In Room Amenities");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "li", 8)(16, "a", 10);
      \u0275\u0275listener("click", function ServiceDetailsComponent_Template_a_click_16_listener() {
        return ctx.thirdTabCount();
      });
      \u0275\u0275text(17, "Other Services");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(18, "div", 11)(19, "div", 12)(20, "div", 13);
      \u0275\u0275template(21, ServiceDetailsComponent_div_21_Template, 2, 3, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "h3", 1);
      \u0275\u0275text(23, "Exempted Services ");
      \u0275\u0275element(24, "a", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "div", 13);
      \u0275\u0275template(26, ServiceDetailsComponent_div_26_Template, 2, 3, "div", 15);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "div", 16)(28, "div", 13);
      \u0275\u0275template(29, ServiceDetailsComponent_div_29_Template, 2, 3, "div", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "h3", 1);
      \u0275\u0275text(31, "Exempted Services ");
      \u0275\u0275element(32, "a", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "div", 13);
      \u0275\u0275template(34, ServiceDetailsComponent_div_34_Template, 2, 3, "div", 18);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "div", 19)(36, "div", 13);
      \u0275\u0275template(37, ServiceDetailsComponent_div_37_Template, 2, 3, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "h3", 1);
      \u0275\u0275text(39, "Exempted Services ");
      \u0275\u0275element(40, "a", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "div", 13);
      \u0275\u0275template(42, ServiceDetailsComponent_div_42_Template, 2, 3, "div", 18);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(43, "div", 20)(44, "button", 21);
      \u0275\u0275listener("click", function ServiceDetailsComponent_Template_button_click_44_listener() {
        return ctx.back();
      });
      \u0275\u0275text(45, "Back");
      \u0275\u0275elementEnd();
      \u0275\u0275text(46, "\xA0\xA0 ");
      \u0275\u0275template(47, ServiceDetailsComponent_button_47_Template, 2, 0, "button", 22)(48, ServiceDetailsComponent_button_48_Template, 2, 0, "button", 23);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(18);
      \u0275\u0275classProp("disabled-section", ctx.customerStatus == "approved");
      \u0275\u0275advance(3);
      \u0275\u0275property("ngForOf", ctx.getServicesByType("FO"));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.apiSelectedServices);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngForOf", ctx.getServicesByType("EHK"));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.apiSelectedServices);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngForOf", ctx.getServicesByType("Engineering"));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.apiSelectedServices);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", (ctx.activeTab == 1 || ctx.activeTab == 2) && ctx.customerStatus != "approved");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.activeTab == 3 && ctx.customerStatus != "approved");
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, AlertsComponent], styles: ["\n\n.form1_div[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.inputwidth[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.section[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 20px;\n  border-radius: 8px;\n  margin-bottom: 20px;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: bold;\n  margin-bottom: 15px;\n}\n.form1_div[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.input_box[_ngcontent-%COMP%] {\n  width: 95%;\n  border: 2px solid #DBDBDB;\n  border-radius: 5px;\n  padding: 5px 5px;\n}\n.body[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.label[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 600;\n  font-size: 14px;\n}\n.custom_tablist_color[_ngcontent-%COMP%] {\n  background-color: #eaebed;\n  border-radius: 10px;\n}\n.nav-link[_ngcontent-%COMP%] {\n  color: #6e6e6f;\n}\n.nav-tabs[_ngcontent-%COMP%]   .nav-link.active[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: white;\n}\n.services-container[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 10px;\n  padding: 20px;\n}\n.service-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: 2px solid rgba(0, 0, 0, 0.2509803922);\n  border-radius: 10px;\n  padding: 12px;\n  font-size: 14px;\n  cursor: pointer;\n  transition: all 0.3s ease;\n}\n.service-item[_ngcontent-%COMP%]:hover, \n.service-item.selected[_ngcontent-%COMP%] {\n  border: 2px solid #900C3F;\n  color: rgba(0, 0, 0, 0.2509803922);\n}\n.selected[_ngcontent-%COMP%] {\n  border-width: 3px;\n}\n.header[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  background: white;\n  padding: 10px 15px;\n  font-weight: bold;\n  color: #900C3F;\n  border-radius: 5px;\n  box-shadow: 0 0 5px rgba(0, 0, 0, 0.2);\n}\n.cancel_bt[_ngcontent-%COMP%] {\n  padding: 8px 50px;\n  border: none;\n  border-radius: 5px;\n  background: #C6C6C6;\n  color: #4E4E4E;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%], \n.next_bt[_ngcontent-%COMP%] {\n  border: none;\n  border-radius: 5px;\n  background: #800020;\n  color: white;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%] {\n  padding: 8px 15px;\n}\n.next_bt[_ngcontent-%COMP%] {\n  padding: 8px 25px;\n}\n.save_bt[_ngcontent-%COMP%]:disabled, \n.next_bt[_ngcontent-%COMP%]:disabled {\n  background: #b35a78;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.services-container[_ngcontent-%COMP%] {\n  margin-top: 2.5%;\n  margin-bottom: 2.5%;\n  border-radius: 8px;\n  border: 1px solid #E9E9E9;\n}\nimg[_ngcontent-%COMP%] {\n  width: 25%;\n}\n.disabled-section[_ngcontent-%COMP%] {\n  opacity: 0.7;\n  cursor: not-allowed;\n}\n.disabled-section[_ngcontent-%COMP%]   *[_ngcontent-%COMP%] {\n  pointer-events: none;\n  cursor: not-allowed;\n}\n/*# sourceMappingURL=service-details.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ServiceDetailsComponent, { className: "ServiceDetailsComponent", filePath: "src\\app\\hotel-enrollment-tabview\\service-details\\service-details.component.ts", lineNumber: 24 });
})();

// src/app/hotel-enrollment-tabview/technical-info/edit-technical-info/edit-technical-info.component.ts
function EditTechnicalInfoComponent_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " api_url is required. ");
    \u0275\u0275elementEnd();
  }
}
function EditTechnicalInfoComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 15)(2, "div", 7)(3, "label");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "input", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 7)(7, "label");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 17);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const empIndex_r1 = ctx.index;
    \u0275\u0275advance();
    \u0275\u0275property("formGroupName", empIndex_r1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", empIndex_r1 + 1, ".Label");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", empIndex_r1 + 1, ".Key Value");
  }
}
var EditTechnicalInfoComponent = class _EditTechnicalInfoComponent {
  fb;
  authTokenService;
  technicalInfoService;
  alertService;
  router;
  route;
  localStorageService;
  infoData;
  filterInfo = "lock";
  previewImgUrl = null;
  techInfoForm = new FormGroup({});
  imageName = "";
  enableEdit = true;
  imgFile = null;
  logo_image = "";
  techInfoDataForm;
  service_image;
  tech_info_id;
  ecomData;
  uploadedFileName = null;
  techInfoData;
  technicalInfoData;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  showEdit = true;
  memberId = null;
  constructor(fb, authTokenService, technicalInfoService, alertService, router, route, localStorageService) {
    this.fb = fb;
    this.authTokenService = authTokenService;
    this.technicalInfoService = technicalInfoService;
    this.alertService = alertService;
    this.router = router;
    this.route = route;
    this.localStorageService = localStorageService;
    this.techInfoDataForm = this.fb.group({
      technicalInfo: this.fb.array([])
    });
  }
  ngOnInit() {
    this.memberId = this.localStorageService.get("MemberId");
    this.techInfoForm = new FormGroup({
      api_url: new FormControl("", Validators.required)
    });
    this.route.paramMap.subscribe((params) => {
      const id = params.get("id");
      if (id != void 0) {
        this.tech_info_id = Number(id);
        this.getTechInfoById();
      }
    });
  }
  ngOnChanges(changes) {
    if (changes["infoData"] && this.infoData) {
      this.getTechInfoById();
    }
  }
  employees() {
    const values = this.techInfoDataForm.value.technicalInfo;
    return this.techInfoDataForm.get("technicalInfo");
  }
  newEmployee() {
    return this.fb.group({
      key: "",
      value: ""
      // skills:this.fb.array([])
    });
  }
  addEmployee() {
    this.employees().push(this.newEmployee());
  }
  removeEmployee(empIndex) {
    this.employees().removeAt(empIndex);
  }
  addApiIntegration() {
    let createobj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      "payload": {
        "integration_settings": {
          "api_url": this.techInfoForm.get("api_url")?.value,
          "attributes": this.techInfoDataForm.value.technicalInfo
        }
      },
      "extras": {
        "find": {
          "id": ""
        }
      }
    };
    this.technicalInfoService.apiCall(createobj, ENDPOINTS.CREATE_APIINTEGRATION_SETTINGS).subscribe((resp) => {
      if (resp) {
        this.techInfoData = resp.result.data[0];
        this.tech_info_id = resp.result.data[0]?.id;
        this.router.navigate(["/tech-info-list"]);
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
  updateApiIntegration() {
    let createobj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      "payload": {
        "integration_settings": {
          "name": this.techInfoForm.get("name")?.value,
          "type": this.techInfoForm.get("type")?.value,
          "title": this.techInfoForm.get("name")?.value,
          "api_url": this.techInfoForm.get("api_url")?.value,
          "is_enabled": this.techInfoForm.get("is_enabled")?.value,
          "description": "",
          "attributes": this.techInfoDataForm.value.technicalInfo
        }
      },
      "extras": {
        "find": {
          // Newly added for getting member id for customer type
          // "customer_id": this.tech_info_id
          "member_id": this.memberId
        }
      }
    };
    this.technicalInfoService.apiCall(createobj, ENDPOINTS.EDIT_APIINTEGRATION_SETTINGS).subscribe((resp) => {
      if (resp) {
        var closebt = document.getElementById("closetechInfo");
        if (closebt) {
          closebt.click();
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
  saveData() {
    if (this.techInfoForm.valid) {
      {
        this.updateApiIntegration();
      }
    } else {
    }
  }
  imageupload(event) {
    let dragEvent = false;
    let file_data = { name: "", size: 0 };
    if (event.target && event.target.files && event.target.files[0]) {
      file_data = event.target.files[0];
      const file = event.target.files?.[0];
      if (file) {
        this.uploadedFileName = file.name;
      }
    } else {
      file_data = event.dataTransfer.files[0];
      dragEvent = true;
    }
    var reader = new FileReader();
    this.imageName = file_data.name;
    let splitFileName = this.imageName.split(".");
    if (Math.round(file_data.size / 1e3) > 2e3) {
      this.techInfoForm.controls["image"].setErrors({ "sizehigh": true });
      return;
    }
    if (!["jpg", "jpeg", "png", "gif", "JPG", "JPEG", "PNG", "GIF"].includes(splitFileName[splitFileName.length - 1])) {
      this.techInfoForm.controls["image"].setErrors({ "type": true });
      return;
    }
    reader.onload = (evt) => {
      this.previewImgUrl = evt.target.result;
      this.imgFile = event.target.files[0];
    };
    if (!dragEvent) {
      reader.readAsDataURL(event.target.files[0]);
      this.imgFile = event.target.files[0];
    } else {
      reader.readAsDataURL(event.dataTransfer.files[0]);
      this.imgFile = event.dataTransfer.files[0];
    }
    let headers = new HttpHeaders().set("source", "Brand").set("domain_name", DOMAIN_NAME);
    let formData_imageCate = new FormData();
    if (this.imgFile !== null) {
      formData_imageCate.append("upload", this.imgFile);
    }
    this.technicalInfoService.sendImage(formData_imageCate, headers).subscribe((resp) => {
      if (resp && resp.success === 1 && resp.status_code === 200) {
        let imgVariable = resp.result.data[0];
        if (this.imgFile !== null) {
          this.service_image = imgVariable.location;
        }
      }
    });
  }
  clearImage() {
    this.uploadedFileName = null;
    this.techInfoForm.get("image")?.reset();
  }
  getTechInfoById() {
    return new Promise((resolve, reject) => {
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // Newly added for getting member id for customer type
            // customer_id: this.tech_info_id
            member_id: this.memberId
          }
        }
      };
      this.technicalInfoService.apiCall(requestBody, ENDPOINTS.APIINTEGRATION_BY_ID).subscribe((resp) => {
        if (resp) {
          const customerInfo = resp?.result?.data[0]?.customer_technical_info;
          if (resp?.result?.data[0]?.customer_technical_info == void 0) {
            this.showEdit = false;
          } else {
            this.showEdit = true;
          }
          if (this.infoData != void 0) {
            this.filterInfo = this.infoData;
          }
          const lockIndex = customerInfo?.findIndex((item) => item.type === this.filterInfo);
          if (customerInfo && lockIndex !== void 0 && lockIndex !== -1) {
            this.ecomData = customerInfo[lockIndex];
          } else {
            this.ecomData = null;
          }
          this.techInfoForm.reset();
          if (!this.ecomData) {
            resolve();
            return;
          }
          this.techInfoForm.patchValue({
            name: this.ecomData.name,
            type: this.ecomData.type,
            image: "",
            api_url: this.ecomData.api_url,
            is_enabled: this.ecomData.is_enabled,
            description: this.ecomData.description
          });
          const attributesArray = this.fb.array(this.ecomData.attributes.map((attr) => this.fb.group({
            key: [attr.key],
            value: [attr.value]
          })));
          this.techInfoDataForm.setControl("technicalInfo", attributesArray);
          resolve();
        }
      }, (err) => {
        if (err.error.statusCode === 403) {
          this.alertService.error("Session Time Out! Please login Again", this.options);
          this.router.navigate([`/login`], { skipLocationChange: false });
        } else if (err.error.message) {
          this.alertService.error(err.error.message, this.options);
        } else {
        }
        reject(err);
      });
    });
  }
  getAllTechnicalInfo() {
    let checkExistingTechnicalInfoAvailbility = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      //Default user id
      "extras": {
        "find": {
          // Newly added for getting member id for customer type
          // "customer_id": this.tech_info_id
          "member_id": this.memberId
        }
      }
    };
    this.technicalInfoService.getAllTechnicalInfo(checkExistingTechnicalInfoAvailbility).subscribe((resp) => {
      if (resp) {
        this.technicalInfoData = resp.result.data;
      }
    }, (err) => {
      if (err.error.statusCode === 403) {
        this.router.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
      } else {
      }
    });
  }
  static \u0275fac = function EditTechnicalInfoComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EditTechnicalInfoComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(TechnicalInfoService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(LocalStorageService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EditTechnicalInfoComponent, selectors: [["app-edit-technical-info"]], inputs: { infoData: "infoData" }, standalone: true, features: [\u0275\u0275NgOnChangesFeature, \u0275\u0275StandaloneFeature], decls: 24, vars: 5, consts: [[1, "centered-container"], [3, "formGroup"], [1, "section"], [2, "font-size", "20px", "font-weight", "600"], [1, "row"], [1, "col-6"], [2, "display", "grid", "grid-template-columns", "repeat(1, 1fr)", "row-gap", "3%"], [1, "form-group", "form1_div"], ["type", "text", "formControlName", "api_url", "placeholder", "api url", 1, "input_box", 2, "width", "100%"], [4, "ngIf"], [1, "col-12", 2, "display", "flex", "margin-top", "2%"], [1, "col-10", 3, "formGroup"], ["formArrayName", "technicalInfo"], [4, "ngFor", "ngForOf"], [1, "save_bt", 2, "float", "inline-end", "margin-top", "-9%", 3, "click", "disabled"], [2, "padding", "10px", "margin", "5px", "display", "grid", "grid-template-columns", "repeat(2, 1fr)", "row-gap", "3%", "border-radius", "10px", 3, "formGroupName"], ["type", "text", "placeholder", "label name", "formControlName", "key", 1, "input_box"], ["type", "text", "placeholder", "enter the key value", "formControlName", "value", 1, "input_box"]], template: function EditTechnicalInfoComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-alerts");
      \u0275\u0275elementStart(1, "div", 0)(2, "form", 1)(3, "div", 2)(4, "h3", 3);
      \u0275\u0275text(5, "Edit Technical Info ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 4)(7, "div", 5)(8, "div", 6)(9, "div", 7)(10, "label");
      \u0275\u0275text(11, "API Url");
      \u0275\u0275elementEnd();
      \u0275\u0275element(12, "input", 8);
      \u0275\u0275template(13, EditTechnicalInfoComponent_span_13_Template, 2, 0, "span", 9);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(14, "div", 10);
      \u0275\u0275element(15, "p");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(16, "div", 4)(17, "form", 11)(18, "div", 12);
      \u0275\u0275template(19, EditTechnicalInfoComponent_div_19_Template, 10, 3, "div", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275element(20, "p");
      \u0275\u0275elementEnd();
      \u0275\u0275element(21, "div");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "button", 14);
      \u0275\u0275listener("click", function EditTechnicalInfoComponent_Template_button_click_22_listener() {
        return ctx.saveData();
      });
      \u0275\u0275text(23, "Save");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      let tmp_1_0;
      \u0275\u0275advance(2);
      \u0275\u0275property("formGroup", ctx.techInfoForm);
      \u0275\u0275advance(11);
      \u0275\u0275property("ngIf", ((tmp_1_0 = ctx.techInfoForm.get("api_url")) == null ? null : tmp_1_0.invalid) && ((tmp_1_0 = ctx.techInfoForm.get("api_url")) == null ? null : tmp_1_0.touched));
      \u0275\u0275advance(4);
      \u0275\u0275property("formGroup", ctx.techInfoDataForm);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.employees().controls);
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", !ctx.techInfoForm.valid);
    }
  }, dependencies: [AlertsComponent, CommonModule, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, FormGroupName, FormArrayName], styles: ['\n\n.form1_div[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.inputwidth[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.section[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 20px;\n  border-radius: 8px;\n  margin-bottom: 20px;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: bold;\n  margin-bottom: 15px;\n}\n.form1_div[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.input_box[_ngcontent-%COMP%] {\n  width: 95%;\n  border: 2px solid #DBDBDB;\n  border-radius: 5px;\n  padding: 10px 10px;\n}\n.body[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.label[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 600;\n  font-size: 14px;\n}\n.cancel_bt[_ngcontent-%COMP%] {\n  padding: 8px 50px;\n  border: none;\n  border-radius: 5px;\n  background: #C6C6C6;\n  color: #4E4E4E;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%] {\n  padding: 8px 15px;\n  border: none;\n  border-radius: 5px;\n  background: #800020;\n  color: white;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%]:disabled {\n  background: #b35a78;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\nlabel[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 600;\n  font-size: 14px;\n}\nh3[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\ninput[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 400;\n  font-size: 13px;\n}\nselect[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 400;\n  font-size: 13px;\n}\n.error[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 13px;\n  font-family: urbanist;\n}\nspan[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 13px;\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: auto;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.switch[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n  width: 44px;\n  height: 25px;\n}\n.switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.slider[_ngcontent-%COMP%] {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #ccc;\n  -webkit-transition: 0.4s;\n  transition: 0.4s;\n}\n.slider[_ngcontent-%COMP%]:before {\n  position: absolute;\n  content: "";\n  height: 18px;\n  width: 18px;\n  left: 4px;\n  bottom: 4px;\n  background-color: white;\n  -webkit-transition: 0.4s;\n  transition: 0.4s;\n}\ninput[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%] {\n  background-color: #1aa080;\n}\ninput[_ngcontent-%COMP%]:focus    + .slider[_ngcontent-%COMP%] {\n  box-shadow: 0 0 1px #1aa080;\n}\ninput[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%]:before {\n  -webkit-transform: translateX(18px);\n  -ms-transform: translateX(18px);\n  transform: translateX(18px);\n}\n.slider.round[_ngcontent-%COMP%] {\n  border-radius: 34px;\n}\n.slider.round[_ngcontent-%COMP%]:before {\n  border-radius: 50%;\n}\n.custom-file-upload[_ngcontent-%COMP%]   input[type=file][_ngcontent-%COMP%] {\n  display: none;\n}\n.upload-label[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border: 1px solid #e0e0e0;\n  padding: 6px 16px;\n  border-radius: 5px;\n  background-color: #fff;\n  cursor: pointer;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);\n}\n.file-preview[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.icon-tag[_ngcontent-%COMP%] {\n  background-color: orange;\n  color: white;\n  font-size: 10px;\n  padding: 4px 6px;\n  border-radius: 4px;\n  font-weight: bold;\n}\n.file-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #222;\n}\n.file-info[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #999;\n}\n.upload-actions[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-left: 12px;\n  color: #666;\n  cursor: pointer;\n  transition: color 0.3s ease;\n}\n.upload-actions[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:hover {\n  color: #000;\n}\n/*# sourceMappingURL=edit-technical-info.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EditTechnicalInfoComponent, { className: "EditTechnicalInfoComponent", filePath: "src\\app\\hotel-enrollment-tabview\\technical-info\\edit-technical-info\\edit-technical-info.component.ts", lineNumber: 27 });
})();

// src/app/hotel-enrollment-tabview/technical-info/technical-info.component.ts
var _c0 = ["paymentModal"];
var _c1 = ["ecomIntegrationModal"];
var _c2 = ["pmsConfirmModal"];
var _c3 = (a0) => ({ "ecom-settings-disabled": a0 });
function TechnicalInfoComponent_div_1_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 58)(1, "div", 59)(2, "div", 60)(3, "span", 61);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 62);
    \u0275\u0275text(6, "Loading technical info...");
    \u0275\u0275elementEnd()()();
  }
}
function TechnicalInfoComponent_div_1_div_9_div_3_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "br");
    \u0275\u0275text(2, " 3) Make sure to add your respective Hotel Code in the settings once the PMS is enabled & saved. ");
    \u0275\u0275elementContainerEnd();
  }
}
function TechnicalInfoComponent_div_1_div_9_div_3_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " 3) Click ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "Next");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " button to save changes. Direct tab selection won't save. ");
    \u0275\u0275elementContainerEnd();
  }
}
function TechnicalInfoComponent_div_1_div_9_div_3_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " 4) Click ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "Save & Continue");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " button to save changes. Direct tab selection won't save. ");
    \u0275\u0275elementContainerEnd();
  }
}
function TechnicalInfoComponent_div_1_div_9_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275element(1, "i", 70);
    \u0275\u0275elementStart(2, "div", 71)(3, "strong");
    \u0275\u0275text(4, "Note:");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "br");
    \u0275\u0275text(6);
    \u0275\u0275element(7, "br");
    \u0275\u0275text(8);
    \u0275\u0275template(9, TechnicalInfoComponent_div_1_div_9_div_3_ng_container_9_Template, 3, 0, "ng-container", 72);
    \u0275\u0275element(10, "br");
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275template(12, TechnicalInfoComponent_div_1_div_9_div_3_ng_container_12_Template, 5, 0, "ng-container", 72)(13, TechnicalInfoComponent_div_1_div_9_div_3_ng_container_13_Template, 5, 0, "ng-container", 72);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" 1) You can select only one ", ctx_r2.selectedTab === "lock" ? "Lock" : "PMS", " integration. Turning on a new one will automatically turn off the previously selected one. ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" 2) Enable and save to ", ctx_r2.selectedTab === "lock" ? "view" : "configure", " ", ctx_r2.selectedTab === "lock" ? "Lock" : "PMS", " settings. ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selectedTab === "pos");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r2.selectedTab === "lock");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selectedTab === "pos");
  }
}
function TechnicalInfoComponent_div_1_div_9_div_4_div_1_label_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 83)(1, "input", 84);
    \u0275\u0275listener("change", function TechnicalInfoComponent_div_1_div_9_div_4_div_1_label_10_Template_input_change_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      const data_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onCustomerToggleSwitch($event, data_r5));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "span", 85);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("title", data_r5.type === "lock" || data_r5.type === "pos" ? "Only one integration can be enabled at a time" : "");
    \u0275\u0275advance();
    \u0275\u0275property("checked", data_r5.is_enabled == true)("disabled", ctx_r2.customerStatus == "approved");
  }
}
function TechnicalInfoComponent_div_1_div_9_div_4_div_1_label_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 83)(1, "input", 84);
    \u0275\u0275listener("change", function TechnicalInfoComponent_div_1_div_9_div_4_div_1_label_11_Template_input_change_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const data_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.onCustomerToggleSwitch($event, data_r5));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "span", 85);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275property("title", data_r5.type === "lock" || data_r5.type === "pos" ? "Only one integration can be enabled at a time" : "");
    \u0275\u0275advance();
    \u0275\u0275property("checked", data_r5.is_enabled == true)("disabled", ctx_r2.customerStatus == "approved");
  }
}
function TechnicalInfoComponent_div_1_div_9_div_4_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 75)(1, "div")(2, "div", 76)(3, "div", 77);
    \u0275\u0275element(4, "div", 78);
    \u0275\u0275elementStart(5, "img", 79);
    \u0275\u0275listener("load", function TechnicalInfoComponent_div_1_div_9_div_4_div_1_Template_img_load_5_listener($event) {
      \u0275\u0275restoreView(_r4);
      return \u0275\u0275resetView($event.target.classList.add("img-loaded"));
    })("error", function TechnicalInfoComponent_div_1_div_9_div_4_div_1_Template_img_error_5_listener($event) {
      \u0275\u0275restoreView(_r4);
      return \u0275\u0275resetView($event.target.classList.add("img-loaded"));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "i", 80);
    \u0275\u0275listener("click", function TechnicalInfoComponent_div_1_div_9_div_4_div_1_Template_i_click_6_listener() {
      const data_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r2.isEcomSettingsEnabled(data_r5) ? ctx_r2.onEcomSettingsClick(data_r5) : null);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 81)(8, "h5");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, TechnicalInfoComponent_div_1_div_9_div_4_div_1_label_10_Template, 3, 3, "label", 82)(11, TechnicalInfoComponent_div_1_div_9_div_4_div_1_label_11_Template, 3, 3, "label", 82);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const data_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(5);
    \u0275\u0275property("src", data_r5.logo || "assets/images/guestezee/lock.png", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275styleProp("cursor", ctx_r2.isEcomSettingsEnabled(data_r5) ? "pointer" : "not-allowed");
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(8, _c3, !ctx_r2.isEcomSettingsEnabled(data_r5)))("title", ctx_r2.isEcomSettingsEnabled(data_r5) ? "Ecom Integration Settings" : "Enable & save to configure Ecom settings");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", data_r5.name, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isCustomerChoosen == false);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isCustomerChoosen == true);
  }
}
function TechnicalInfoComponent_div_1_div_9_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275template(1, TechnicalInfoComponent_div_1_div_9_div_4_div_1_Template, 12, 10, "div", 74);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.generalTechInfoData)("ngForTrackBy", ctx_r2.trackById);
  }
}
function TechnicalInfoComponent_div_1_div_9_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 86)(1, "p");
    \u0275\u0275text(2, "No integrations found for this category.");
    \u0275\u0275elementEnd()();
  }
}
function TechnicalInfoComponent_div_1_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63)(1, "div", 64)(2, "div", 65);
    \u0275\u0275template(3, TechnicalInfoComponent_div_1_div_9_div_3_Template, 14, 6, "div", 66)(4, TechnicalInfoComponent_div_1_div_9_div_4_Template, 2, 2, "div", 67)(5, TechnicalInfoComponent_div_1_div_9_div_5_Template, 3, 0, "div", 68);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", (ctx_r2.selectedTab === "lock" || ctx_r2.selectedTab === "pos") && (ctx_r2.generalTechInfoData == null ? null : ctx_r2.generalTechInfoData.length) > 0 && ctx_r2.customerStatus != "approved");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.generalTechInfoData && ctx_r2.generalTechInfoData.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.generalTechInfoData || ctx_r2.generalTechInfoData.length === 0);
  }
}
function TechnicalInfoComponent_div_1_div_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 87)(1, "input", 88);
    \u0275\u0275listener("change", function TechnicalInfoComponent_div_1_div_28_Template_input_change_1_listener() {
      const i_r9 = \u0275\u0275restoreView(_r8).index;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selectOnlyOne(i_r9));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r10 = ctx.$implicit;
    const i_r9 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r2.selectedIndex === i_r9);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r10, " ");
  }
}
function TechnicalInfoComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "ul", 34)(2, "li", 35)(3, "a", 36);
    \u0275\u0275listener("click", function TechnicalInfoComponent_div_1_Template_a_click_3_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.selectTab("lock");
      return \u0275\u0275resetView(ctx_r2.firstTabCount());
    });
    \u0275\u0275text(4, "Lock Integration");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "li", 37)(6, "a", 38);
    \u0275\u0275listener("click", function TechnicalInfoComponent_div_1_Template_a_click_6_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.selectTab("pos");
      return \u0275\u0275resetView(ctx_r2.secondTabCount());
    });
    \u0275\u0275text(7, "PMS");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(8, TechnicalInfoComponent_div_1_div_8_Template, 7, 0, "div", 39)(9, TechnicalInfoComponent_div_1_div_9_Template, 6, 3, "div", 40);
    \u0275\u0275elementStart(10, "div", 41)(11, "div", 42)(12, "div", 43)(13, "div", 44)(14, "h4", 45);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "button", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 47);
    \u0275\u0275element(18, "app-edit-technical-info", 48);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(19, "div", 49, 1)(21, "div", 42)(22, "div", 50)(23, "div", 44)(24, "h4", 51);
    \u0275\u0275text(25, "Payment Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "button", 52);
    \u0275\u0275listener("click", function TechnicalInfoComponent_div_1_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 47);
    \u0275\u0275template(28, TechnicalInfoComponent_div_1_div_28_Template, 3, 2, "div", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "div", 54)(30, "button", 55);
    \u0275\u0275listener("click", function TechnicalInfoComponent_div_1_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(31, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "button", 56);
    \u0275\u0275listener("click", function TechnicalInfoComponent_div_1_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.executePayment());
    });
    \u0275\u0275text(33, "Pay");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(34, "div", 49, 2)(36, "div", 42)(37, "div", 50)(38, "div", 44)(39, "h4", 51);
    \u0275\u0275text(40, "Configure PMS Integration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "button", 52);
    \u0275\u0275listener("click", function TechnicalInfoComponent_div_1_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closePmsConfirmModal());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(42, "div", 57)(43, "p");
    \u0275\u0275text(44, "PMS integration enabled successfully. Would you like to configure your Hotel Code now, or proceed directly to payment?");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 54)(46, "button", 55);
    \u0275\u0275listener("click", function TechnicalInfoComponent_div_1_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onPmsConfirmPay());
    });
    \u0275\u0275text(47, "Proceed to Pay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "button", 56);
    \u0275\u0275listener("click", function TechnicalInfoComponent_div_1_Template_button_click_48_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onPmsConfirmConfigure());
    });
    \u0275\u0275text(49, "Configure Now");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r2.selectedTab === "lock");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r2.selectedTab === "pos");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isLoading);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.selectedTechInfo);
    \u0275\u0275advance(3);
    \u0275\u0275property("infoData", ctx_r2.selectedTechInfo);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngForOf", ctx_r2.paymentoptions);
  }
}
function TechnicalInfoComponent_button_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 89);
    \u0275\u0275listener("click", function TechnicalInfoComponent_button_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextTabInfo());
    });
    \u0275\u0275text(1, "Next");
    \u0275\u0275elementEnd();
  }
}
function TechnicalInfoComponent_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 90);
    \u0275\u0275listener("click", function TechnicalInfoComponent_button_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.save());
    });
    \u0275\u0275text(1, "Save & Continue");
    \u0275\u0275elementEnd();
  }
}
function TechnicalInfoComponent_span_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 91);
    \u0275\u0275text(1, " Invalid API Url format. ");
    \u0275\u0275elementEnd();
  }
}
function TechnicalInfoComponent_div_43_div_2_div_7_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 91);
    \u0275\u0275text(1, " Value is required. ");
    \u0275\u0275elementEnd();
  }
}
function TechnicalInfoComponent_div_43_div_2_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 98)(1, "div", 19);
    \u0275\u0275element(2, "input", 99);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 100);
    \u0275\u0275element(4, "input", 101);
    \u0275\u0275template(5, TechnicalInfoComponent_div_43_div_2_div_7_span_5_Template, 2, 0, "span", 24);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_7_0;
    const field_r13 = ctx.$implicit;
    const i_r14 = ctx.index;
    \u0275\u0275property("formGroupName", i_r14);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ((tmp_7_0 = field_r13.get("value")) == null ? null : tmp_7_0.hasError("requiredWhenKey")) && ((tmp_7_0 = field_r13.get("value")) == null ? null : tmp_7_0.touched));
  }
}
function TechnicalInfoComponent_div_43_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 93)(1, "div", 94)(2, "div", 95);
    \u0275\u0275text(3, "Key Label");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 95);
    \u0275\u0275text(5, "Key Value");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 96);
    \u0275\u0275template(7, TechnicalInfoComponent_div_43_div_2_div_7_Template, 6, 2, "div", 97);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngForOf", ctx_r2.getEcomTechnicalInfoControls().controls);
  }
}
function TechnicalInfoComponent_div_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "form", 17);
    \u0275\u0275template(2, TechnicalInfoComponent_div_43_div_2_Template, 8, 1, "div", 92);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r2.ecomTechnicalInfoForm);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.getEcomTechnicalInfoControls().controls.length > 0);
  }
}
function TechnicalInfoComponent_button_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 102);
    \u0275\u0275listener("click", function TechnicalInfoComponent_button_47_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.saveEcomIntegration());
    });
    \u0275\u0275text(1, " Save ");
    \u0275\u0275elementEnd();
  }
}
var TechnicalInfoComponent = class _TechnicalInfoComponent {
  localService;
  authTokenService;
  router;
  alertsService;
  hotelenrollmentservice;
  loaderService;
  profileSrvice;
  activatedRoute;
  checkoutApiService;
  technicalInfoService;
  fb;
  toggleSwitch(element) {
    element.classList.toggle("active");
  }
  // Newly added
  continue = new EventEmitter();
  hotelId = null;
  customerdata;
  status;
  selectedTab = "lock";
  selectedTechInfo;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  showEdit = true;
  upsertData;
  memberId = null;
  generalTechInfoData;
  allinfoData;
  customerTechInfo;
  technicalInfoData;
  // hold iniital technicalInfo data
  technicalInfodatalength;
  // hold iniital technicalInfo data length
  checkExistingtechnicalInfoChoosen;
  // check if technicalInfo is already
  isTechnicalInfoExists = false;
  // Flag to check if TechnicalInfo exists
  technicalInfos;
  //store whole technicalInfo data
  selectedTechnicalInfoToCreate = [];
  // Holds the chosen technicalInfo obj
  isSelectedTechnicalInfoId;
  // Holds the chosen technicalInfo obj
  customerTechnicalInfodata;
  isCustomerChoosen = false;
  // Track which technical info items are enabled in DB for this customer (by id)
  enabledCustomerTechnicalInfoIds = /* @__PURE__ */ new Set();
  iscancelVisible = false;
  // Payment
  paymentoptions = ["Quarterly Payment", "Half-Yearly Payment", "Full Payment"];
  selectedIndex = 2;
  isMemberid;
  Memberid;
  // Newly added for disabling form on payment done
  paymentDone;
  activeTab = 1;
  // Newly added for payment
  orderdata;
  payNowSub;
  activeSubscription;
  // Holds the active subscription plan
  // Newly added for payment modal
  paymentModal;
  modalInstance;
  isPaymentModalOpen = false;
  customerStatus;
  // Ecom Integration Settings 
  ecomIntegrationModal;
  ecomIntegrationModalInstance;
  selectedEcomIntegrationData = null;
  ecomIntegrationForm;
  ecomTechnicalInfoForm;
  // End of Ecom Integration Settings 
  // Loader flag - show loader until initial data is loaded (same as department / service tab)
  isLoading = false;
  /** When false, parent (Hotels) loader is still showing; don't show Technical Info until true to avoid two loaders at once. */
  parentLoaderDone = true;
  modifiedTechnicalInfos = [];
  originalEnabledState = {};
  // Newly added for editable 
  // PMS Confirm Modal
  pmsConfirmModal;
  pmsConfirmModalInstance;
  isFromConfirmPmsFlow = false;
  // End of newly added for editable 
  constructor(localService, authTokenService, router, alertsService, hotelenrollmentservice, loaderService, profileSrvice, activatedRoute, checkoutApiService, technicalInfoService, fb) {
    this.localService = localService;
    this.authTokenService = authTokenService;
    this.router = router;
    this.alertsService = alertsService;
    this.hotelenrollmentservice = hotelenrollmentservice;
    this.loaderService = loaderService;
    this.profileSrvice = profileSrvice;
    this.activatedRoute = activatedRoute;
    this.checkoutApiService = checkoutApiService;
    this.technicalInfoService = technicalInfoService;
    this.fb = fb;
    this.ecomIntegrationForm = this.fb.group({
      name: [{ value: "", disabled: true }],
      type: [{ value: "", disabled: true }],
      // api_url: ['', [Validators.pattern(/^(http|https):\/\/[\w.-]+(?:\.[\w\.-]+)+[\w\-\._~:/?#[\]@!\$&'\(\)\*\+,;=.]+$/)]]
      api_url: [{ value: "", disabled: true }]
    });
    this.ecomTechnicalInfoForm = this.fb.group({
      technicalInfo: this.fb.array([])
    });
  }
  ngOnInit() {
    return __async(this, null, function* () {
      yield this.refreshData();
      this.payNowSub = this.technicalInfoService.payNow$.subscribe((index) => {
        if (index !== null && index !== void 0) {
          this.selectedIndex = index;
        }
        this.payNow();
      });
      this.technicalInfoService.modalTrigger$.subscribe(() => {
        this.openModal();
      });
    });
  }
  refreshData() {
    return __async(this, null, function* () {
      this.hotelId = Number(this.localService.get("UserId"));
      this.memberId = this.localService.get("MemberId");
      if (this.memberId !== void 0 && this.memberId !== null && this.memberId !== "" && this.memberId !== "undefined" && this.memberId !== "null") {
        try {
          this.isLoading = true;
          yield this.getCustomerById();
          this.getAllTechnicalInfo();
        } catch (err) {
          this.isLoading = false;
        }
      }
    });
  }
  // Nelwy added for Payment
  ngOnDestroy() {
    this.payNowSub?.unsubscribe();
  }
  customerUpdate() {
    return __async(this, null, function* () {
      delete this.customerdata._id;
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        payload: {
          customer_update: this.customerdata
        },
        extras: {
          find: {
            // id: this.hotelId
            customer_member_id: this.memberId
          }
        }
      };
      this.hotelenrollmentservice.updateCustomerSettings(requestBody).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp) {
          if (resp.success === 1 && resp.status_code === 200) {
            this.alertsService.success(resp.message, this.options);
            this.localService.set("maxTabReached", 4);
            setTimeout(() => {
              this.router.navigate([`/all-customers`], { skipLocationChange: false });
            }, 1e3);
            this.router.navigate(["/all-customers"], { state: { result: resp.message }, relativeTo: this.activatedRoute, skipLocationChange: false });
          } else if (resp.success === 0) {
            if (resp.message) {
              this.alertsService.error(resp.message, this.options);
            }
          } else if (resp.message && resp.status_code !== 200) {
            this.alertsService.error(resp.message, this.options);
          } else {
            this.alertsService.error("Something bad happened. Please try again!", this.options);
          }
        }
      }, (err) => {
        this.loaderService.emitComplete();
        if (err.error.statusCode === 403) {
          this.alertsService.error("Session Time Out! Please login Again", this.options);
          this.router.navigate([`/login`], { skipLocationChange: false });
        } else if (err.error.message) {
          this.alertsService.error(err.error.message, this.options);
        } else {
          this.alertsService.error("Something bad happened. Please try again!", this.options);
        }
      });
    });
  }
  // async payNow() {
  //   let orderAmount = 1;
  //   // ////console.log("Property size 2:", this.customerdata.property_details.property_address.property_size);
  //   if (this.customerdata.property_details.property_address.property_size == "01-50 Rooms") {
  //     orderAmount = 1;
  //   }
  //   if (this.customerdata.property_details.property_address.property_size == "51-101 Rooms") {
  //     orderAmount = 2;
  //   }
  //   if (this.customerdata.property_details.property_address.property_size == "101-150 Rooms") {
  //     orderAmount = 3;
  //   }
  //   if (this.customerdata.property_details.property_address.property_size == "50 and above Rooms") {
  //     orderAmount = 4;
  //   }
  //   let paymentType = "";
  //   if (this.selectedIndex == 0) {
  //     paymentType = "quarterly";
  //     orderAmount = (orderAmount / 4);
  //   }
  //   if (this.selectedIndex == 1) {
  //     paymentType = "half-yearly";
  //     orderAmount = (orderAmount / 2);
  //   }
  //   if (this.selectedIndex == 2) {
  //     paymentType = "full";
  //   }
  //   ////console.log("this.custom data", this.customerdata);
  //   let endDate = new Date();
  //   endDate.setFullYear(endDate.getFullYear() + 1); // Add 1 year
  //   let due_date = `${String(endDate.getDate()).padStart(2, '0')}-${String(endDate.getMonth() + 1).padStart(2, '0')}-${endDate.getFullYear()}`; // Format as YYYY-MM-DD
  //   if (this.selectedIndex == 0) {
  //     let dueDateObj = new Date(endDate);
  //     dueDateObj.setMonth(dueDateObj.getMonth() + 3);
  //     due_date = `${String(dueDateObj.getDate()).padStart(2, '0')}-${String(dueDateObj.getMonth() + 1).padStart(2, '0')}-${dueDateObj.getFullYear()}`;
  //   }
  //   if (this.selectedIndex == 1) {
  //     let dueDateObj = new Date(endDate);
  //     dueDateObj.setMonth(dueDateObj.getMonth() + 6);
  //     due_date = `${String(dueDateObj.getDate()).padStart(2, '0')}-${String(dueDateObj.getMonth() + 1).padStart(2, '0')}-${dueDateObj.getFullYear()}`;
  //   }
  //   let orderData = {
  //     "customer_id": this.customerdata.id,
  //     "status": "Awaiting Payment",
  //     "status_id": "1",
  //     "system_label": "Pending",
  //     "orderConfirmDate": new Date(),
  //     "subscription_end_date": due_date,
  //     "customer": {
  //       "customer_id": this.customerdata.id,
  //       "customer_name": this.customerdata.first_name,
  //       "email": this.customerdata.email,
  //       "customer_type": "business customer",
  //       "phone_number": this.customerdata.phone_number,
  //       "address": this.customerdata.property_details.property_address.property_address,
  //       "brand": this.customerdata.property_details.contact_details.brand,
  //       "hotel_name": this.customerdata.property_details.contact_details.hotel_name,
  //       "property_size": this.customerdata.property_details.property_address.property_size,
  //       "is_email_opt_in": false
  //     },
  //     "shipping" : {
  //       "shipping_address_count" : "",
  //       "fixed_shippping_price" : false,
  //       "pay_to_logistics" : "",
  //       "free_shipping" : false,
  //       "shipped_date" : "",
  //       "items_total" : "",
  //       "items_shipped" : "",
  //       "items_total_quantity" : "",
  //       "shipping_addresses" : [
  //           {
  //               "customer_id" : this.customerdata.id,
  //               "alias" : "",
  //               "first_name" : this.customerdata.first_name,
  //               "gst_number" : "",
  //               "last_name" : "",
  //               "company_name" : "",
  //               "entire_location" : this.customerdata.email,
  //               "address1" : this.customerdata.property_details.property_address.property_address,
  //               "landmark" : "",
  //               "city" : "",
  //               "state" : "",
  //               "country" : "",
  //               "country_code" : "104",
  //               "zipcode" : "",
  //               "email" : "",
  //               "phone_number" : "",
  //               "is_preferred_address" : false,
  //               "address_type" : "",
  //               "latitude" : "",
  //               "longitude" : ""
  //           }
  //       ],
  //       "delivery_instructions" : "",
  //       "shipping_method" : {
  //           "name" : "",
  //           "delivery_charge" : 0,
  //           "pay_to_logistics" : 0,
  //           "total_shipping_price" : 0
  //       },
  //       "shipping_carrier" : {
  //           "shipping_carrier_id" : "",
  //           "shipping_carrier_name" : "",
  //           "api_integration_id" : "",
  //           "api_integration_name" : ""
  //       },
  //       "deliveries" : [
  //       ],
  //       "geo_info" : {
  //       },
  //       "customer_comment" : "",
  //       "notes" : ""
  //   },
  //     "payment" : {
  //       "status_flow" : {
  //           "name" : "Online Payment",
  //           "title" : "Order - Online Payment",
  //           "statuses" : [
  //               {
  //                   "name" : "",
  //                   "title" : "",
  //                   "status_id" : 1,
  //                   "status_name" : "Pending",
  //                   "status_system_label" : "Pending",
  //                   "status_custom_label" : "Order Placed",
  //                   "process" : "Checkout",
  //                   "sequence" : 1,
  //                   "sms_notification" : false,
  //                   "email_notification" : false,
  //                   "push_notification" : false
  //               },
  //               {
  //                   "name" : "",
  //                   "title" : "",
  //                   "status_id" : 2,
  //                   "status_name" : "Awaiting Payment",
  //                   "status_system_label" : "Awaiting Payment",
  //                   "status_custom_label" : "Awaiting Payment",
  //                   "process" : "Checkout",
  //                   "sequence" : 2,
  //                   "sms_notification" : false,
  //                   "email_notification" : false,
  //                   "push_notification" : false
  //               },
  //               {
  //                   "name" : "",
  //                   "title" : "",
  //                   "status_id" : 3,
  //                   "status_name" : "Confirmed",
  //                   "status_system_label" : "Confirmed",
  //                   "status_custom_label" : "Order Confirmed",
  //                   "process" : "Checkout",
  //                   "sequence" : 3,
  //                   "sms_notification" : true,
  //                   "email_notification" : true,
  //                   "push_notification" : true
  //               },
  //               {
  //                   "name" : "",
  //                   "title" : "",
  //                   "status_id" : 4,
  //                   "status_name" : "Processing",
  //                   "status_system_label" : "Processing",
  //                   "status_custom_label" : "Being Prepared",
  //                   "process" : "Manual",
  //                   "sequence" :4,
  //                   "sms_notification" : false,
  //                   "email_notification" : false,
  //                   "push_notification" : false
  //               },
  //               {
  //                   "name" : "",
  //                   "title" : "",
  //                   "status_id" : 5,
  //                   "status_name" : "Awaiting Shipment",
  //                   "status_system_label" : "Awaiting Shipment",
  //                   "status_custom_label" : "Ready for Delivery",
  //                   "process" : "Manual",
  //                   "sequence" : 5,
  //                   "sms_notification" : false,
  //                   "email_notification" : false,
  //                   "push_notification" : false
  //               },
  //               {
  //                   "name" : "",
  //                   "title" : "",
  //                   "status_id" : 6,
  //                   "status_name" : "Shipped",
  //                   "status_system_label" : "Shipped",
  //                   "status_custom_label" : "Out for Delivery",
  //                   "process" : "Manual/API",
  //                   "sequence" : 6,
  //                   "sms_notification" : false,
  //                   "email_notification" : false,
  //                   "push_notification" : false
  //               },
  //               {
  //                   "name" : "",
  //                   "title" : "",
  //                   "status_id" : 7,
  //                   "status_name" : "Delivered",
  //                   "status_system_label" : "Delivered",
  //                   "status_custom_label" : "Delivered",
  //                   "process" : "Manual/API",
  //                   "sequence" : 7,
  //                   "sms_notification" : true,
  //                   "email_notification" : true,
  //                   "push_notification" : false
  //               },
  //               {
  //                   "name" : "",
  //                   "title" : "",
  //                   "status_id" : 8,
  //                   "status_name" : "Cancelled",
  //                   "status_system_label" : "Cancelled",
  //                   "status_custom_label" : "Cancelled",
  //                   "process" : "Manual/API",
  //                   "sequence" : 8,
  //                   "sms_notification" : true,
  //                   "email_notification" : true,
  //                   "push_notification" : false
  //               }
  //           ]
  //       },
  //       "payment_date" : "",
  //       "payment_reference_no" : "",
  //       "payment_status" : ""
  //   },
  //     "delivery": {
  //       "outlet_id": "1",
  //       "outlet_name": "guest ezee",
  //       "email": this.customerdata.property_details.contact_details.email,
  //       "phone_number": this.customerdata.property_details.contact_details.primary_phone_number,
  //       "address": this.customerdata.property_details.property_address.property_address,
  //       "is_email_opt_in": false
  //     },
  //     "order_review": {
  //       "order_summary": {
  //         "sub_total": Number(orderAmount),
  //         "tax": Number(orderAmount) * 0.18,
  //         "order_total_amount": Number(orderAmount) + (Number(orderAmount) * 0.18)
  //       }
  //     },
  //     "organization_id": 46,
  //     "store_id": 1,
  //     "created_by": this.localService.get('UserId'),
  //     "is_deleted": false,
  //     "is_active": true,
  //     "modified_by": 16,
  //     payment_type: paymentType
  //   }
  //   let requestData = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     payload: {
  //       order_creation: orderData,
  //     },
  //     extras: {
  //       find: {
  //         id: ""
  //       }
  //     }
  //   }
  //   this.hotelenrollmentservice.orderUpsert(requestData).subscribe(
  //     resp => {
  //       let res: any = resp;
  //       this.upsertData = res.result.data;
  //       ////console.log(this.upsertData, 'this.upsertData')
  //       if (res.success) {
  //         let user = {
  //           exist: false,
  //           password: false,
  //           email: false
  //         }
  //         this.getHdfcData();
  //       }
  //     })
  // }
  // getHdfcData() {
  //   ////console.log("123")
  //   let hdfcData = {
  //     domain_name: DOMAIN_NAME,
  //     oid: this.upsertData[0].id,
  //     amount: 1500,
  //   }
  //   this.checkoutApiService.getHDFClink(hdfcData).then(
  //     respData3 => {
  //       let res3: any = respData3;
  //       ////console.log("123", res3)
  //       if (res3 !== false) {
  //         var form = document.createElement("form");
  //         var element1 = document.createElement("input");
  //         var element2 = document.createElement("input");
  //         form.method = "POST";
  //         form.action = res3.link;
  //         form.target = '_self'
  //         element1.value = res3.encrequest;
  //         element1.name = "encRequest";
  //         form.appendChild(element1);
  //         element2.value = res3.accesscode;
  //         element2.name = "access_code";
  //         form.appendChild(element2);
  //         document.body.appendChild(form);
  //         form.submit();
  //       }
  //     }
  //   );
  // }
  // getCustomerById(): Promise<void> {
  //   return new Promise((resolve, reject) => {
  //     let requestBody = {
  //       domain_name: DOMAIN_NAME,
  //       user_id: USER_ID,
  //       extras: {
  //         find: {
  //           id: this.hotelId
  //         }
  //       }
  //     };
  //     this.hotelenrollmentservice.getLoginCustomerById(requestBody).subscribe(
  //       resp => {
  //         this.loaderService.emitComplete();
  //         if (resp) {
  //           this.customerdata = resp.result.data[0];
  //           this.status = this.customerdata.status;
  //           this.isMemberid = this.customerdata.status == 'Order Confirmed' ? true : false;
  //           this.Memberid = this.customerdata.customer_member_id;
  //           // console.log(this.Memberid, "Member id");
  //           ////console.log('Status:', this.status)
  //           ////console.log(this.customerdata, "RESPDATA");
  //           ////console.log(Array.isArray(this.customerdata));
  //           resolve();  // Resolve promise when data is set
  //         }
  //       },
  //       err => {
  //         this.loaderService.emitComplete();
  //         if (err.error.statusCode === 403) {
  //           this.alertsService.error('Session Time Out! Please login Again', this.options);
  //           this.router.navigate([`/login`], { skipLocationChange: false });
  //         } else if (err.error.message) {
  //           this.alertsService.error(err.error.message, this.options);
  //         } else {
  //           this.alertsService.error('Something bad happened. Please try again!', this.options);
  //         }
  //         reject(err);  // Reject promise if there is an error
  //       }
  //     );
  //   });
  // }
  getCustomerById() {
    return __async(this, null, function* () {
      return new Promise((resolve, reject) => {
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
        this.hotelenrollmentservice.getLoginCustomerById(requestBody).subscribe((resp) => __async(this, null, function* () {
          this.loaderService.emitComplete();
          if (resp?.result?.data?.length) {
            this.customerdata = resp.result.data[0];
            this.status = this.customerdata.status;
            this.isMemberid = this.customerdata.status === "Order Confirmed";
            this.Memberid = this.customerdata.customer_member_id;
            this.localService.set("MemberId", this.Memberid);
            this.customerStatus = this.customerdata.status;
            try {
              yield this.getActiveSubscription();
              resolve();
            } catch (subErr) {
              console.error("Failed to fetch subscription", subErr);
              resolve();
            }
          } else {
            reject(" No customer data found.");
          }
        }), (err) => {
          this.isLoading = false;
          this.loaderService.emitComplete();
          if (err.error?.statusCode === 403) {
            this.alertsService.error("Session Time Out! Please login Again", this.options);
            this.router.navigate(["/login"], { skipLocationChange: false });
          } else if (err.error?.message) {
            this.alertsService.error(err.error.message, this.options);
          } else {
            this.alertsService.error("Something bad happened. Please try again!", this.options);
          }
          reject(err);
        });
      });
    });
  }
  getActiveSubscription() {
    return __async(this, null, function* () {
      return new Promise((resolve, reject) => __async(this, null, function* () {
        try {
          const propertySize = this.customerdata?.property_details.property_address.property_size;
          const customerSub = this.customerdata?.subscription_detail;
          if (customerSub) {
            this.activeSubscription = customerSub;
            return resolve();
          }
          const reqBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            extras: {
              find: {},
              pagination: true,
              paginationDetails: { limit: 0, pageSize: 100 },
              sorting: true,
              sortingDetails: { name: 1 }
            }
          };
          const generalResp = yield new Promise((res, rej) => {
            this.hotelenrollmentservice.getAllSubscriptionDetails(reqBody).subscribe((result) => res(result), (error) => rej(error));
          });
          if (generalResp?.result?.data?.length) {
            const allSubs = generalResp.result.data;
            let matched = allSubs.find((sub) => sub.name === propertySize);
            if (!matched) {
              console.warn(`No plan found matching "${propertySize}". Using first plan as default.`);
              matched = allSubs[0];
            }
            this.activeSubscription = matched;
            resolve();
          } else {
            reject("No general subscription plans found.");
          }
        } catch (err) {
          console.error("Error in getActiveSubscription:", err);
          reject(err);
        }
      }));
    });
  }
  executePayment() {
    return __async(this, null, function* () {
      yield this.payNow();
    });
  }
  technicalInfoCreate(selectedTechnicalInfoToCreate) {
    return __async(this, null, function* () {
      const memberId = this.localService.get("MemberId");
      return new Promise((resolve, reject) => {
        const cleanedPayload = Array.isArray(selectedTechnicalInfoToCreate) ? selectedTechnicalInfoToCreate.map((_a) => {
          var _b = _a, { customer_technical_info } = _b, rest = __objRest(_b, ["customer_technical_info"]);
          return rest;
        }) : selectedTechnicalInfoToCreate;
        let requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            create_technical_info: {
              customer_id: this.hotelId,
              customer_technical_info: cleanedPayload,
              member_id: this.Memberid
            }
          }
        };
        this.technicalInfoService.addCustomerTechnicalInfo(requestBody).subscribe((resp) => {
          this.loaderService.emitComplete();
          if (resp) {
            if (resp.success === 1 && resp.status_code === 200) {
              this.customerTechnicalInfodata = resp.result.data;
              this.isSelectedTechnicalInfoId = selectedTechnicalInfoToCreate.id;
              this.isTechnicalInfoExists = true;
              if (Array.isArray(selectedTechnicalInfoToCreate)) {
                const enabledPms = selectedTechnicalInfoToCreate.find((item) => item.is_enabled === true && item.type === "pos" && (item.name?.toLowerCase() === "win hms" || item.name?.toLowerCase() === "oracle"));
                if (enabledPms) {
                  this.updateCustomerHotelCodeFromEcomAttributes(enabledPms.attributes || [], enabledPms.name);
                } else {
                  const disabledPms = selectedTechnicalInfoToCreate.find((item) => item.type === "pos" && (item.name?.toLowerCase() === "win hms" || item.name?.toLowerCase() === "oracle"));
                  if (disabledPms) {
                    this.updateCustomerHotelCodeFromEcomAttributes([], disabledPms.name);
                  }
                }
              }
              this.updateCustomer();
              this.localService.set("maxTabReached", 4);
              resolve();
            } else if (resp.success === 0 && resp.message) {
              this.alertsService.error(resp.message, this.options);
              reject(resp.message);
            } else if (resp.message && resp.status_code !== 200) {
              this.alertsService.error(resp.message, this.options);
              reject(resp.message);
            } else {
              this.alertsService.error("Something bad happened. Please try again!", this.options);
              reject("Unknown error");
            }
          }
        }, (err) => {
          this.loaderService.emitComplete();
          if (err.error.statusCode === 403) {
            this.alertsService.error("Session Time Out! Please login Again", this.options);
            this.router.navigate(["/login"], { skipLocationChange: false });
          } else if (err.error.message) {
            this.alertsService.error(err.error.message, this.options);
          } else {
            this.alertsService.error("Something bad happened. Please try again!", this.options);
          }
          reject(err);
        });
      });
    });
  }
  onToggleSwitch(technicalInfo, isChecked) {
    const index = this.selectedTechnicalInfoToCreate?.findIndex((item) => item.id === technicalInfo.id);
    if (index !== -1 && index !== void 0) {
      this.selectedTechnicalInfoToCreate[index].is_active = isChecked;
    } else {
      this.selectedTechnicalInfoToCreate?.push(__spreadProps(__spreadValues({}, technicalInfo), {
        is_active: isChecked
      }));
    }
  }
  selectTab(tab) {
    this.selectedTab = tab;
    const uniqueInfos = this.technicalInfos?.filter((item, index, self) => index === self?.findIndex((t) => t.id === item.id));
    this.generalTechInfoData = uniqueInfos?.filter((item) => item.type === this.selectedTab);
    this.allinfoData = [
      ...this.allinfoData?.filter((existing) => !this.generalTechInfoData?.some((newItem) => newItem.id === existing.id)) || [],
      // fallback to empty array
      ...this.generalTechInfoData || []
      // fallback to empty array
    ];
  }
  // trackBy function for *ngFor on generalTechInfoData cards — prevents checkbox DOM reuse glitch
  trackById(index, item) {
    return item?.id ?? index;
  }
  editKeyValues(id) {
    this.router.navigate(["/edit-tech-info", id]);
  }
  setTechInfo(data) {
    this.selectedTechInfo = data;
  }
  // Payment
  selectOnlyOne(index) {
    this.selectedIndex = index;
  }
  updateCustomer() {
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        "customer_update": {
          "is_technical_info_exists": true
        }
      },
      extras: {
        find: {
          // id: this.hotelId
          customer_member_id: this.memberId
        }
      }
    };
    this.hotelenrollmentservice.updateCustomerSettings(requestBody).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp) {
        if (resp.success === 1 && resp.status_code === 200) {
          this.hotelenrollmentservice.clearAdminFormEvent();
          this.alertsService.success(resp.message, this.options);
          if (this.customerdata) {
            this.customerdata.is_technical_info_exists = true;
          }
        } else if (resp.success === 0) {
          if (resp.message) {
            this.alertsService.error(resp.message, this.options);
          }
        } else if (resp.message && resp.status_code !== 200) {
          this.alertsService.error(resp.message, this.options);
        } else {
          this.alertsService.error("Something bad happened. Please try again!", this.options);
        }
      }
    }, (err) => {
      this.loaderService.emitComplete();
      if (err.error.statusCode === 403) {
        this.alertsService.error("Session Time Out! Please login Again", this.options);
        this.router.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alertsService.error(err.error.message, this.options);
      } else {
        this.alertsService.error("Something bad happened. Please try again!", this.options);
      }
    });
  }
  next() {
    this.continue.emit();
  }
  firstTabCount() {
    this.activeTab = 1;
  }
  secondTabCount() {
    this.activeTab = 2;
  }
  // Commented out for 2-tab Technical Info flow (Lock & PMS only)
  /*
  thirdTabCount() {
    this.activeTab = 3;
  }
  */
  // Newly added for back
  back() {
    if (this.activeTab == 1) {
      var back = document.getElementById("Property Details");
      if (back) {
        back.click();
        window.scroll(0, 0);
      }
    }
    if (this.activeTab == 2) {
      this.selectTab("lock");
      this.firstTabCount();
    }
  }
  getLastOrderForCustomer() {
    return new Promise((resolve, reject) => {
      const req = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // Newly added for getting member id for customer type
            // customer_id: this.customerdata.id
            customer_member_id: this.memberId
          }
        }
      };
      this.hotelenrollmentservice.orderDetailsGetById(req).subscribe((res) => {
        const orders = res?.result?.data || [];
        const confirmedOrders = orders.filter((order) => order.status === "Order Confirmed");
        const sortedConfirmed = confirmedOrders.sort((a, b) => {
          const dateA = new Date(a.created_on);
          const dateB = new Date(b.created_on);
          return dateB.getTime() - dateA.getTime();
        });
        this.orderdata = sortedConfirmed.length > 0 ? sortedConfirmed[0] : null;
        resolve(this.orderdata);
      }, (err) => {
        console.error("Error fetching last order:", err);
        reject(err);
      });
    });
  }
  // async payNow() {
  //   // 1.Determine order amount based on property size
  //   let orderAmount = 1;
  //   const sizeMap: any = {
  //     "01-50 Rooms": 4,
  //     "51-101 Rooms": 5,
  //     "101-150 Rooms": 6,
  //     "50 and above Rooms": 7
  //   };
  //   console.log('Property size:', this.customerdata.property_details.property_address.property_size);
  //   orderAmount = sizeMap[this.customerdata.property_details.property_address.property_size] || 1;
  //   console.log('Order amount:', orderAmount);
  //   // 2.Determine payment type & installation based on payment type
  //   let paymentType = "";
  //   let installments = 1;
  //   if (this.selectedIndex == 0) { paymentType = "quarterly"; installments = 4; }
  //   if (this.selectedIndex == 1) { paymentType = "half-yearly"; installments = 2; }
  //   if (this.selectedIndex == 2) { paymentType = "full"; installments = 1; }
  //   console.log('Payment type:', paymentType);
  //   console.log('Installments:', installments);
  //   // 3.Calculate subTotal per installment
  //   const subTotalPerInstallment = orderAmount / installments;
  //   console.log('Subtotal per installment:', subTotalPerInstallment);
  //   const taxPerInstallment = subTotalPerInstallment * 0.18;
  //   console.log('Tax per installment:', taxPerInstallment);
  //   const totalPerInstallment = subTotalPerInstallment + taxPerInstallment;
  //   console.log('Total per installment:', totalPerInstallment);
  //   // 4.Generate payment_split for the order (installments)
  //   let payment_split: any[] = [];
  //   let baseDate = new Date();
  //   for (let i = 1; i <= installments; i++) {
  //     let tempDate = new Date(baseDate);
  //     if (paymentType === "quarterly") tempDate.setMonth(tempDate.getMonth() + (3 * i));
  //     if (paymentType === "half-yearly") tempDate.setMonth(tempDate.getMonth() + (6 * i));
  //     if (paymentType === "full") tempDate.setFullYear(tempDate.getFullYear() + 1);
  //     const subscription_end_date = `${String(tempDate.getDate()).padStart(2, '0')}-${String(tempDate.getMonth() + 1).padStart(2, '0')}-${tempDate.getFullYear()}`;
  //     payment_split.push({
  //       // As of now static
  //       // sub_total: subTotalPerInstallment,
  //       // tax: taxPerInstallment,
  //       // order_total_amount: totalPerInstallment,
  //       sub_total: 1.70,
  //       tax: 0.30,
  //       order_total_amount: 2.00,
  //       paid_date_time: null,
  //       status: "Not Paid",
  //       subscription_end_date
  //     });
  //   }
  //   console.log('Payment split:', payment_split);
  //   // 5.Prepare initial order data using first installment
  //   const firstInstallment = payment_split[0];
  //   // 6.Prepare order data
  //   let orderData = {
  //     customer_id: this.customerdata.id,
  //     status: "Awaiting Payment",
  //     status_id: "1",
  //     system_label: "Pending",
  //     orderConfirmDate: new Date(),
  //     subscription_end_date: "", // will update after payment
  //     customer: {
  //       customer_id: this.customerdata.id,
  //       customer_name: this.customerdata.first_name,
  //       email: this.customerdata.email,
  //       customer_type: "business customer",
  //       phone_number: this.customerdata.phone_number,
  //       address: this.customerdata.property_details.property_address.property_address,
  //       brand: this.customerdata.property_details.contact_details.brand,
  //       hotel_name: this.customerdata.property_details.contact_details.hotel_name,
  //       property_size: this.customerdata.property_details.property_address.property_size,
  //       is_email_opt_in: false
  //     },
  //     "shipping": {
  //       "shipping_address_count": "",
  //       "fixed_shippping_price": false,
  //       "pay_to_logistics": "",
  //       "free_shipping": false,
  //       "shipped_date": "",
  //       "items_total": "",
  //       "items_shipped": "",
  //       "items_total_quantity": "",
  //       "shipping_addresses": [
  //         {
  //           "customer_id": this.customerdata.id,
  //           "alias": "",
  //           "first_name": this.customerdata.first_name,
  //           "gst_number": "",
  //           "last_name": "",
  //           "company_name": "",
  //           "entire_location": this.customerdata.email,
  //           "address1": this.customerdata.property_details.property_address.property_address,
  //           "landmark": "",
  //           "city": "",
  //           "state": "",
  //           "country": "",
  //           "country_code": "104",
  //           "zipcode": "",
  //           "email": "",
  //           "phone_number": "",
  //           "is_preferred_address": false,
  //           "address_type": "",
  //           "latitude": "",
  //           "longitude": ""
  //         }
  //       ],
  //       "delivery_instructions": "",
  //       "shipping_method": {
  //         "name": "",
  //         "delivery_charge": 0,
  //         "pay_to_logistics": 0,
  //         "total_shipping_price": 0
  //       },
  //       "shipping_carrier": {
  //         "shipping_carrier_id": "",
  //         "shipping_carrier_name": "",
  //         "api_integration_id": "",
  //         "api_integration_name": ""
  //       },
  //       "deliveries": [
  //       ],
  //       "geo_info": {
  //       },
  //       "customer_comment": "",
  //       "notes": ""
  //     },
  //     "payment": {
  //       "status_flow": {
  //         "name": "Online Payment",
  //         "title": "Order - Online Payment",
  //         "statuses": [
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 1,
  //             "status_name": "Pending",
  //             "status_system_label": "Pending",
  //             "status_custom_label": "Order Placed",
  //             "process": "Checkout",
  //             "sequence": 1,
  //             "sms_notification": false,
  //             "email_notification": false,
  //             "push_notification": false
  //           },
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 2,
  //             "status_name": "Awaiting Payment",
  //             "status_system_label": "Awaiting Payment",
  //             "status_custom_label": "Awaiting Payment",
  //             "process": "Checkout",
  //             "sequence": 2,
  //             "sms_notification": false,
  //             "email_notification": false,
  //             "push_notification": false
  //           },
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 3,
  //             "status_name": "Confirmed",
  //             "status_system_label": "Confirmed",
  //             "status_custom_label": "Order Confirmed",
  //             "process": "Checkout",
  //             "sequence": 3,
  //             "sms_notification": true,
  //             "email_notification": true,
  //             "push_notification": true
  //           },
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 4,
  //             "status_name": "Processing",
  //             "status_system_label": "Processing",
  //             "status_custom_label": "Being Prepared",
  //             "process": "Manual",
  //             "sequence": 4,
  //             "sms_notification": false,
  //             "email_notification": false,
  //             "push_notification": false
  //           },
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 5,
  //             "status_name": "Awaiting Shipment",
  //             "status_system_label": "Awaiting Shipment",
  //             "status_custom_label": "Ready for Delivery",
  //             "process": "Manual",
  //             "sequence": 5,
  //             "sms_notification": false,
  //             "email_notification": false,
  //             "push_notification": false
  //           },
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 6,
  //             "status_name": "Shipped",
  //             "status_system_label": "Shipped",
  //             "status_custom_label": "Out for Delivery",
  //             "process": "Manual/API",
  //             "sequence": 6,
  //             "sms_notification": false,
  //             "email_notification": false,
  //             "push_notification": false
  //           },
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 7,
  //             "status_name": "Delivered",
  //             "status_system_label": "Delivered",
  //             "status_custom_label": "Delivered",
  //             "process": "Manual/API",
  //             "sequence": 7,
  //             "sms_notification": true,
  //             "email_notification": true,
  //             "push_notification": false
  //           },
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 8,
  //             "status_name": "Cancelled",
  //             "status_system_label": "Cancelled",
  //             "status_custom_label": "Cancelled",
  //             "process": "Manual/API",
  //             "sequence": 8,
  //             "sms_notification": true,
  //             "email_notification": true,
  //             "push_notification": false
  //           }
  //         ]
  //       },
  //       "payment_date": "",
  //       "payment_reference_no": "",
  //       "payment_status": ""
  //     },
  //     "delivery": {
  //       "outlet_id": "1",
  //       "outlet_name": "guest ezee",
  //       "email": this.customerdata.property_details.contact_details.email,
  //       "phone_number": this.customerdata.property_details.contact_details.primary_phone_number,
  //       "address": this.customerdata.property_details.property_address.property_address,
  //       "is_email_opt_in": false
  //     },
  //     payment_type: paymentType,
  //     payment_split,
  //     order_review: {
  //       order_summary: {
  //         sub_total: firstInstallment.sub_total,
  //         tax: firstInstallment.tax,
  //         order_total_amount: firstInstallment.order_total_amount
  //       }
  //     },
  //     organization_id: 46,
  //     store_id: 1,
  //     created_by: this.localService.get('UserId'),
  //     is_deleted: false,
  //     is_active: true,
  //     modified_by: 16
  //   };
  //   console.log('Order data:', orderData);
  //   // 7.Upsert order
  //   let requestData = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     payload: { order_creation: orderData },
  //     extras: {
  //       find: {
  //         id: ""
  //       }
  //     }
  //   };
  //   this.hotelenrollmentservice.orderUpsert(requestData).subscribe(resp => {
  //     let res: any = resp;
  //     if (!res.success) return console.error("Order creation failed");
  //     this.upsertData = res.result.data;
  //     // 7.Trigger HDFC payment
  //     let hdfcData = {
  //       domain_name: DOMAIN_NAME,
  //       oid: this.upsertData[0].id,
  //       amount: firstInstallment.order_total_amount
  //     };
  //     this.checkoutApiService.getHDFClink(hdfcData).then(respData3 => {
  //       let res3: any = respData3;
  //       if (!res3) return console.error("Payment link generation failed");
  //       // 8.Create and submit payment form
  //       var form = document.createElement("form");
  //       var element1 = document.createElement("input");
  //       var element2 = document.createElement("input");
  //       form.method = "POST";
  //       form.action = res3.link;
  //       form.target = '_self';
  //       element1.value = res3.encrequest;
  //       element1.name = "encRequest";
  //       form.appendChild(element1);
  //       element2.value = res3.accesscode;
  //       element2.name = "access_code";
  //       form.appendChild(element2);
  //       document.body.appendChild(form);
  //       form.submit();
  //       // Handle payment success callback
  //       // if (res3.status === "success") {
  //       //   const order = this.upsertData[0];
  //       //   const nextIndex = order.payment_split.findIndex((p: any)=> p.status === "Not Paid");
  //       //   if (nextIndex !== -1) {
  //       //     const now = new Date().toISOString();
  //       //     order.payment_split[nextIndex].paid_date_time = now;
  //       //     order.payment_split[nextIndex].status = "Paid";
  //       //     // Update order with paid installment
  //       //     let orderUpdateData = { domain_name: DOMAIN_NAME, user_id: USER_ID, payload: { order_creation: order }, extras: { find: { id: order.id } } };
  //       //     this.hotelenrollmentservice.orderUpsert(orderUpdateData).subscribe(orderResp => {
  //       //       if (orderResp.success === 1) console.log(`Installment ${nextIndex} marked Paid at ${now}`);
  //       //     });
  //       //     // Update order_review to next unpaid installment or first if all paid
  //       //     const nextInstallment = order.payment_split.find((p: any )=> p.status === "Not Paid") || order.payment_split[0];
  //       //     order.order_review.order_summary = {
  //       //       sub_total: nextInstallment.sub_total,
  //       //       tax: nextInstallment.tax,
  //       //       order_total_amount: nextInstallment.order_total_amount
  //       //     };
  //       //     // Update customer subscription_end_date
  //       //     const subscriptionEndDate = order.payment_split[nextIndex].subscription_end_date;
  //       //     let updateCustomerData = {
  //       //       domain_name: DOMAIN_NAME,
  //       //       user_id: USER_ID,
  //       //       extras: { find: { id: this.customerdata.id } },
  //       //       payload: { customer_update: { payment_split: order.payment_split, subscription_end_date: subscriptionEndDate } }
  //       //     };
  //       //     this.hotelenrollmentservice.updateCustomerFcm(updateCustomerData).subscribe(custRes => {
  //       //       if (custRes.success === 1) console.log("Customer subscription_end_date updated after payment");
  //       //     });
  //       //   }
  //       // }
  //     });
  //   });
  // }
  // async payNow() {
  //   // 1️⃣ Fetch last order
  //   await this.getLastOrderForCustomer();
  //   const lastOrder = this.orderdata || null;
  //   console.log('Last Order:', lastOrder);
  //   let payment_split: any[] = [];
  //   let paymentType = "";
  //   let installments = 1;
  //   let orderAmount = 1;
  //   if (!lastOrder) {
  //     // 🆕 First order → calculate paymentType, orderAmount, installments
  //     const sizeMap: any = {
  //       "01-50 Rooms": 4,
  //       "51-101 Rooms": 5,
  //       "101-150 Rooms": 6,
  //       "50 and above Rooms": 7
  //     };
  //     orderAmount = sizeMap[this.customerdata.property_details.property_address.property_size] || 1;
  //     if (this.selectedIndex === 0) { paymentType = "quarterly"; installments = 4; }
  //     if (this.selectedIndex === 1) { paymentType = "half-yearly"; installments = 2; }
  //     if (this.selectedIndex === 2) { paymentType = "full"; installments = 1; }
  //     const subTotalPerInstallment = orderAmount / installments;
  //     const taxPerInstallment = subTotalPerInstallment * 0.18;
  //     const totalPerInstallment = subTotalPerInstallment + taxPerInstallment;
  //     let baseDate = new Date();
  //     for (let i = 0; i < installments; i++) {
  //       let tempDate = new Date(baseDate);
  //       if (paymentType === "quarterly") tempDate.setMonth(tempDate.getMonth() + (3 * (i + 1)));
  //       if (paymentType === "half-yearly") tempDate.setMonth(tempDate.getMonth() + (6 * (i + 1)));
  //       if (paymentType === "full") tempDate.setFullYear(tempDate.getFullYear() + 1);
  //       const subscription_end_date = `${String(tempDate.getDate()).padStart(2, '0')}-${String(tempDate.getMonth() + 1).padStart(2, '0')}-${tempDate.getFullYear()}`;
  //       payment_split.push({
  //         // sub_total: subTotalPerInstallment,
  //         // tax: taxPerInstallment,
  //         // order_total_amount: totalPerInstallment,
  //         sub_total: 0.70,
  //         tax: 0.30,
  //         order_total_amount: 1.00,
  //         paid_date_time: null,
  //         status: "Not Paid",
  //         subscription_end_date
  //       });
  //     }
  //   } else {
  //     // Existing order → reuse everything
  //     payment_split = lastOrder.payment_split.map((p: any) => ({ ...p }));
  //     paymentType = lastOrder.payment_type;   // reused
  //     installments = payment_split.length;    // reused
  //     orderAmount = payment_split.reduce((sum, p) => sum + p.order_total_amount, 0); // optional
  //   }
  //   console.log('Payment Split:', payment_split);
  //   console.log('Payment Type:', paymentType);
  //   // 2️⃣ Find next unpaid installment
  //   const nextUnpaidIndex = payment_split.findIndex(p => p.status === "Not Paid");
  //   if (nextUnpaidIndex === -1) {
  //     // console.log("All installments are already paid!");
  //     return;
  //   }
  //   const nextUnpaid = payment_split[nextUnpaidIndex];
  //   // 3️⃣ Prepare order_review
  //   const order_review = {
  //     order_summary: {
  //       sub_total: nextUnpaid.sub_total,
  //       tax: nextUnpaid.tax,
  //       order_total_amount: nextUnpaid.order_total_amount
  //     }
  //   };
  //   // 4️⃣ Prepare new order
  //   const orderData = {
  //     customer_id: this.customerdata.id,
  //     status: "Awaiting Payment",
  //     status_id: "1",
  //     system_label: "Pending",
  //     orderConfirmDate: new Date(),
  //     subscription_end_date: nextUnpaid.subscription_end_date,
  //     customer: {
  //       customer_id: this.customerdata.id,
  //       customer_name: this.customerdata.first_name,
  //       email: this.customerdata.email,
  //       customer_type: "business customer",
  //       phone_number: this.customerdata.phone_number,
  //       address: this.customerdata.property_details.property_address.property_address,
  //       brand: this.customerdata.property_details.contact_details.brand,
  //       hotel_name: this.customerdata.property_details.contact_details.hotel_name,
  //       property_size: this.customerdata.property_details.property_address.property_size,
  //       is_email_opt_in: false
  //     },
  //     "shipping": {
  //       "shipping_address_count": "",
  //       "fixed_shippping_price": false,
  //       "pay_to_logistics": "",
  //       "free_shipping": false,
  //       "shipped_date": "",
  //       "items_total": "",
  //       "items_shipped": "",
  //       "items_total_quantity": "",
  //       "shipping_addresses": [
  //         {
  //           "customer_id": this.customerdata.id,
  //           "alias": "",
  //           "first_name": this.customerdata.first_name,
  //           "gst_number": "",
  //           "last_name": "",
  //           "company_name": "",
  //           "entire_location": this.customerdata.email,
  //           "address1": this.customerdata.property_details.property_address.property_address,
  //           "landmark": "",
  //           "city": "",
  //           "state": "",
  //           "country": "",
  //           "country_code": "104",
  //           "zipcode": "",
  //           "email": "",
  //           "phone_number": "",
  //           "is_preferred_address": false,
  //           "address_type": "",
  //           "latitude": "",
  //           "longitude": ""
  //         }
  //       ],
  //       "delivery_instructions": "",
  //       "shipping_method": {
  //         "name": "",
  //         "delivery_charge": 0,
  //         "pay_to_logistics": 0,
  //         "total_shipping_price": 0
  //       },
  //       "shipping_carrier": {
  //         "shipping_carrier_id": "",
  //         "shipping_carrier_name": "",
  //         "api_integration_id": "",
  //         "api_integration_name": ""
  //       },
  //       "deliveries": [
  //       ],
  //       "geo_info": {
  //       },
  //       "customer_comment": "",
  //       "notes": ""
  //     },
  //     "payment": {
  //       "status_flow": {
  //         "name": "Online Payment",
  //         "title": "Order - Online Payment",
  //         "statuses": [
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 1,
  //             "status_name": "Pending",
  //             "status_system_label": "Pending",
  //             "status_custom_label": "Order Placed",
  //             "process": "Checkout",
  //             "sequence": 1,
  //             "sms_notification": false,
  //             "email_notification": false,
  //             "push_notification": false
  //           },
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 2,
  //             "status_name": "Awaiting Payment",
  //             "status_system_label": "Awaiting Payment",
  //             "status_custom_label": "Awaiting Payment",
  //             "process": "Checkout",
  //             "sequence": 2,
  //             "sms_notification": false,
  //             "email_notification": false,
  //             "push_notification": false
  //           },
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 3,
  //             "status_name": "Confirmed",
  //             "status_system_label": "Confirmed",
  //             "status_custom_label": "Order Confirmed",
  //             "process": "Checkout",
  //             "sequence": 3,
  //             "sms_notification": true,
  //             "email_notification": true,
  //             "push_notification": true
  //           },
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 4,
  //             "status_name": "Processing",
  //             "status_system_label": "Processing",
  //             "status_custom_label": "Being Prepared",
  //             "process": "Manual",
  //             "sequence": 4,
  //             "sms_notification": false,
  //             "email_notification": false,
  //             "push_notification": false
  //           },
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 5,
  //             "status_name": "Awaiting Shipment",
  //             "status_system_label": "Awaiting Shipment",
  //             "status_custom_label": "Ready for Delivery",
  //             "process": "Manual",
  //             "sequence": 5,
  //             "sms_notification": false,
  //             "email_notification": false,
  //             "push_notification": false
  //           },
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 6,
  //             "status_name": "Shipped",
  //             "status_system_label": "Shipped",
  //             "status_custom_label": "Out for Delivery",
  //             "process": "Manual/API",
  //             "sequence": 6,
  //             "sms_notification": false,
  //             "email_notification": false,
  //             "push_notification": false
  //           },
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 7,
  //             "status_name": "Delivered",
  //             "status_system_label": "Delivered",
  //             "status_custom_label": "Delivered",
  //             "process": "Manual/API",
  //             "sequence": 7,
  //             "sms_notification": true,
  //             "email_notification": true,
  //             "push_notification": false
  //           },
  //           {
  //             "name": "",
  //             "title": "",
  //             "status_id": 8,
  //             "status_name": "Cancelled",
  //             "status_system_label": "Cancelled",
  //             "status_custom_label": "Cancelled",
  //             "process": "Manual/API",
  //             "sequence": 8,
  //             "sms_notification": true,
  //             "email_notification": true,
  //             "push_notification": false
  //           }
  //         ]
  //       },
  //       "payment_date": "",
  //       "payment_reference_no": "",
  //       "payment_status": ""
  //     },
  //     "delivery": {
  //       "outlet_id": "1",
  //       "outlet_name": "guest ezee",
  //       "email": this.customerdata.property_details.contact_details.email,
  //       "phone_number": this.customerdata.property_details.contact_details.primary_phone_number,
  //       "address": this.customerdata.property_details.property_address.property_address,
  //       "is_email_opt_in": false
  //     },
  //     payment_type: paymentType,   // always from first order or reused
  //     payment_split,
  //     order_review,
  //     organization_id: 46,
  //     store_id: 1,
  //     created_by: this.localService.get('UserId'),
  //     is_deleted: false,
  //     is_active: true,
  //     modified_by: 16
  //   };
  //   console.log('Order Data:', orderData);
  //   // 5️⃣ Upsert order
  //   const requestData = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     payload: { order_creation: orderData },
  //     extras: { find: { id: "" } }
  //   };
  //   this.hotelenrollmentservice.orderUpsert(requestData).subscribe(resp => {
  //     if (!resp.success) return console.error("Order creation failed");
  //     this.upsertData = resp.result.data;
  //     const hdfcData = {
  //       domain_name: DOMAIN_NAME,
  //       oid: this.upsertData[0].id,
  //       amount: nextUnpaid.order_total_amount
  //     };
  //     this.checkoutApiService.getHDFClink(hdfcData).then(responseData3 => {
  //       let respData3: any = responseData3;
  //       if (!respData3) return console.error("Payment link generation failed");
  //       const form = document.createElement("form");
  //       form.method = "POST";
  //       form.action = respData3.link;
  //       form.target = "_self";
  //       const input1 = document.createElement("input");
  //       input1.name = "encRequest";
  //       input1.value = respData3.encrequest;
  //       form.appendChild(input1);
  //       const input2 = document.createElement("input");
  //       input2.name = "access_code";
  //       input2.value = respData3.accesscode;
  //       form.appendChild(input2);
  //       document.body.appendChild(form);
  //       form.submit();
  //     });
  //   });
  // }
  payNow() {
    return __async(this, null, function* () {
      yield this.getCustomerById();
      yield this.getLastOrderForCustomer();
      const lastOrder = this.orderdata || null;
      let payment_split = [];
      let paymentType = "";
      let installments = 1;
      let orderAmount = 1;
      if (!lastOrder) {
        payment_split = [];
      } else {
        payment_split = lastOrder.payment_split.map((cycle) => __spreadValues({}, cycle));
      }
      const allPaid = payment_split.length === 0 || payment_split.every((cycle) => cycle.installments.every((inst) => inst.status === "Paid"));
      if (allPaid) {
        const perRoomCost = Number(this.activeSubscription?.perRoomCost || 0);
        const discountType = (this.activeSubscription?.discountType || "").toLowerCase();
        const discountValue = Number(this.activeSubscription?.discountValue || 0);
        const numberOfRooms = Number(this.customerdata?.property_details?.property_address?.number_of_rooms || 0);
        let discountedCost = perRoomCost;
        if (discountType === "percentage") {
          discountedCost = perRoomCost - perRoomCost * discountValue / 100;
        } else if (discountType === "flat") {
          discountedCost = perRoomCost - discountValue;
        }
        discountedCost = Number(discountedCost.toFixed(2));
        const gstPerRoom = Number((discountedCost * 0.18).toFixed(2));
        const yearlyCost = Number((discountedCost * numberOfRooms * 12).toFixed(2));
        const yearlyGst = Number((gstPerRoom * numberOfRooms * 12).toFixed(2));
        const totalYearlyAmount = Number((yearlyCost + yearlyGst).toFixed(2));
        let paymentType2 = "";
        let installments2 = 1;
        if (this.selectedIndex === 0) {
          paymentType2 = "quarterly";
          installments2 = 4;
        }
        if (this.selectedIndex === 1) {
          paymentType2 = "half-yearly";
          installments2 = 2;
        }
        if (this.selectedIndex === 2) {
          paymentType2 = "full";
          installments2 = 1;
        }
        const subTotalPerInstallment = Number((yearlyCost / installments2).toFixed(2));
        const taxPerInstallment = Number((yearlyGst / installments2).toFixed(2));
        const totalPerInstallment = Number((subTotalPerInstallment + taxPerInstallment).toFixed(2));
        let baseDate = /* @__PURE__ */ new Date();
        const installmentArr = [];
        for (let i = 0; i < installments2; i++) {
          let tempDate = new Date(baseDate);
          if (paymentType2 === "quarterly")
            tempDate.setMonth(tempDate.getMonth() + 3 * (i + 1));
          if (paymentType2 === "half-yearly")
            tempDate.setMonth(tempDate.getMonth() + 6 * (i + 1));
          if (paymentType2 === "full")
            tempDate.setFullYear(tempDate.getFullYear() + 1);
          const subscription_end_date = `${String(tempDate.getDate()).padStart(2, "0")}-${String(tempDate.getMonth() + 1).padStart(2, "0")}-${tempDate.getFullYear()}`;
          installmentArr.push({
            status: "Not Paid",
            // sub_total: 0.70,
            // tax: 0.30,
            // order_total_amount: 1.00,
            sub_total: subTotalPerInstallment,
            tax: taxPerInstallment,
            order_total_amount: totalPerInstallment,
            subscription_end_date
          });
        }
        payment_split.push({
          name: paymentType2,
          installments: installmentArr
        });
      } else {
        const nextUnpaidCycleIndex = payment_split.findIndex((cycle) => cycle.installments.some((inst) => inst.status === "Not Paid"));
        if (nextUnpaidCycleIndex === -1) {
          return;
        }
        paymentType = payment_split[nextUnpaidCycleIndex].name;
      }
      let nextUnpaid;
      for (let cycle of payment_split) {
        nextUnpaid = cycle.installments.find((inst) => inst.status === "Not Paid");
        if (nextUnpaid)
          break;
      }
      if (!nextUnpaid) {
        return;
      }
      const order_review = {
        order_summary: {
          // sub_total: nextUnpaid.sub_total,
          // tax: nextUnpaid.tax,
          // order_total_amount: nextUnpaid.order_total_amount
          sub_total: Number(nextUnpaid.sub_total.toFixed(2)),
          tax: Number(nextUnpaid.tax.toFixed(2)),
          order_total_amount: Number(nextUnpaid.order_total_amount.toFixed(2))
          // order_total_amount: 1
        }
      };
      const isIndia = this.customerdata?.property_details?.property_address?.property_country === "India";
      const taxInfo = isIndia ? { gst_number: this.customerdata?.property_details?.property_address?.property_gst || "" } : { vat_number: this.customerdata?.property_details?.property_address?.property_vat || "" };
      const orderData = {
        customer_id: this.customerdata?.id,
        status: "Awaiting Payment",
        status_id: "1",
        system_label: "Pending",
        orderConfirmDate: /* @__PURE__ */ new Date(),
        subscription_end_date: nextUnpaid.subscription_end_date,
        customer: {
          customer_id: this.customerdata?.id,
          customer_name: this.customerdata?.first_name,
          email: this.customerdata?.email,
          customer_type: "business customer",
          phone_number: this.customerdata?.phone_number,
          address: this.customerdata?.property_details?.property_address?.property_address,
          brand: this.customerdata?.property_details?.contact_details?.brand,
          hotel_name: this.customerdata?.property_details?.contact_details?.hotel_name,
          property_size: this.customerdata?.property_details?.property_address?.property_size,
          number_of_rooms: this.customerdata?.property_details?.property_address?.number_of_rooms,
          is_email_opt_in: false
        },
        "shipping": {
          "shipping_address_count": "",
          "fixed_shippping_price": false,
          "pay_to_logistics": "",
          "free_shipping": false,
          "shipped_date": "",
          "items_total": "",
          "items_shipped": "",
          "items_total_quantity": "",
          "shipping_addresses": [
            __spreadProps(__spreadValues({
              "customer_id": this.customerdata?.id,
              "alias": "",
              "first_name": this.customerdata?.first_name
            }, taxInfo), {
              "last_name": "",
              "company_name": "",
              "entire_location": this.customerdata?.email,
              "address1": this.customerdata?.property_details?.property_address?.property_address,
              "landmark": "",
              "city": "",
              "state": "",
              "country": "",
              "country_code": "104",
              "zipcode": "",
              "email": "",
              "phone_number": "",
              "is_preferred_address": false,
              "address_type": "",
              "latitude": "",
              "longitude": ""
            })
          ],
          "delivery_instructions": "",
          "shipping_method": {
            "name": "",
            "delivery_charge": 0,
            "pay_to_logistics": 0,
            "total_shipping_price": 0
          },
          "shipping_carrier": {
            "shipping_carrier_id": "",
            "shipping_carrier_name": "",
            "api_integration_id": "",
            "api_integration_name": ""
          },
          "deliveries": [],
          "geo_info": {},
          "customer_comment": "",
          "notes": ""
        },
        "payment": {
          "status_flow": {
            "name": "Online Payment",
            "title": "Order - Online Payment",
            "statuses": [
              {
                "name": "",
                "title": "",
                "status_id": 1,
                "status_name": "Pending",
                "status_system_label": "Pending",
                "status_custom_label": "Order Placed",
                "process": "Checkout",
                "sequence": 1,
                "sms_notification": false,
                "email_notification": false,
                "push_notification": false
              },
              {
                "name": "",
                "title": "",
                "status_id": 2,
                "status_name": "Awaiting Payment",
                "status_system_label": "Awaiting Payment",
                "status_custom_label": "Awaiting Payment",
                "process": "Checkout",
                "sequence": 2,
                "sms_notification": false,
                "email_notification": false,
                "push_notification": false
              },
              {
                "name": "",
                "title": "",
                "status_id": 3,
                "status_name": "Confirmed",
                "status_system_label": "Confirmed",
                "status_custom_label": "Order Confirmed",
                "process": "Checkout",
                "sequence": 3,
                "sms_notification": true,
                "email_notification": true,
                "push_notification": true
              },
              {
                "name": "",
                "title": "",
                "status_id": 4,
                "status_name": "Processing",
                "status_system_label": "Processing",
                "status_custom_label": "Being Prepared",
                "process": "Manual",
                "sequence": 4,
                "sms_notification": false,
                "email_notification": false,
                "push_notification": false
              },
              {
                "name": "",
                "title": "",
                "status_id": 5,
                "status_name": "Awaiting Shipment",
                "status_system_label": "Awaiting Shipment",
                "status_custom_label": "Ready for Delivery",
                "process": "Manual",
                "sequence": 5,
                "sms_notification": false,
                "email_notification": false,
                "push_notification": false
              },
              {
                "name": "",
                "title": "",
                "status_id": 6,
                "status_name": "Shipped",
                "status_system_label": "Shipped",
                "status_custom_label": "Out for Delivery",
                "process": "Manual/API",
                "sequence": 6,
                "sms_notification": false,
                "email_notification": false,
                "push_notification": false
              },
              {
                "name": "",
                "title": "",
                "status_id": 7,
                "status_name": "Delivered",
                "status_system_label": "Delivered",
                "status_custom_label": "Delivered",
                "process": "Manual/API",
                "sequence": 7,
                "sms_notification": true,
                "email_notification": true,
                "push_notification": false
              },
              {
                "name": "",
                "title": "",
                "status_id": 8,
                "status_name": "Cancelled",
                "status_system_label": "Cancelled",
                "status_custom_label": "Cancelled",
                "process": "Manual/API",
                "sequence": 8,
                "sms_notification": true,
                "email_notification": true,
                "push_notification": false
              }
            ]
          },
          "payment_date": "",
          "payment_reference_no": "",
          "payment_status": ""
        },
        "delivery": {
          "outlet_id": "1",
          "outlet_name": "guest ezee",
          "email": this.customerdata?.property_details?.contact_details?.email,
          "phone_number": this.customerdata?.property_details?.contact_details?.primary_phone_number,
          "address": this.customerdata?.property_details?.property_address?.property_address,
          "is_email_opt_in": false
        },
        payment_type: paymentType,
        payment_split,
        order_review,
        customer_member_id: this.customerdata?.customer_member_id,
        organization_id: 46,
        store_id: 1,
        created_by: this.localService.get("UserId"),
        is_deleted: false,
        is_active: true,
        modified_by: 16,
        // Newly added
        is_registration: true,
        send_sms: true
      };
      const requestData = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        payload: { order_creation: orderData },
        extras: { find: { id: "" } }
      };
      this.hotelenrollmentservice.orderUpsert(requestData).subscribe((resp) => {
        if (!resp.success)
          return console.error("Order creation failed");
        this.upsertData = resp.result.data;
        const hdfcData = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          oid: this.upsertData[0].id,
          customer_id: this.customerdata?.id,
          amount: nextUnpaid.order_total_amount
        };
        this.checkoutApiService.getHDFClink(hdfcData).then((responseData3) => {
          let respData3 = responseData3;
          if (!respData3)
            return console.error("Payment link generation failed");
          const form = document.createElement("form");
          form.method = "POST";
          form.action = respData3.payment_url;
          form.target = "_self";
          const input1 = document.createElement("input");
          input1.name = "encRequest";
          input1.value = respData3.enc_request;
          form.appendChild(input1);
          const input2 = document.createElement("input");
          input2.name = "access_code";
          input2.value = respData3.access_code;
          form.appendChild(input2);
          document.body.appendChild(form);
          form.submit();
        });
      });
    });
  }
  openModal() {
    this.isPaymentModalOpen = true;
    window.history.pushState(null, "", window.location.href);
    if (!this.modalInstance && this.paymentModal) {
      this.modalInstance = new bootstrap.Modal(this.paymentModal.nativeElement, {
        backdrop: "static",
        keyboard: false
      });
    }
    if (this.modalInstance) {
      this.modalInstance.show();
    }
  }
  ngAfterViewInit() {
    if (this.paymentModal) {
      this.modalInstance = new bootstrap.Modal(this.paymentModal.nativeElement);
    }
    if (this.pmsConfirmModal) {
      this.pmsConfirmModalInstance = new bootstrap.Modal(this.pmsConfirmModal.nativeElement, {
        backdrop: "static",
        keyboard: false
      });
    }
  }
  closeModal() {
    this.isPaymentModalOpen = false;
    this.modalInstance.hide();
  }
  onBrowserBack(event) {
    if (this.isPaymentModalOpen) {
      window.history.pushState(null, "", window.location.href);
    }
  }
  //Ecom Integration Settings 
  // Check if Ecom settings are enabled for this technical info (based on DB state)
  isEcomSettingsEnabled(data) {
    if (!data)
      return false;
    const id = Number(data.id);
    return !!id && this.enabledCustomerTechnicalInfoIds.has(id);
  }
  // Handle click on Ecom settings icon
  onEcomSettingsClick(data) {
    if (!this.isEcomSettingsEnabled(data)) {
      return;
    }
    this.openEcomIntegrationModal(data);
  }
  // Helper: returns true if the currently opened integration is WIN HMS or Oracle.
  // Hotel_Code locking only applies to these two integrations.
  isHotelCodeIntegration() {
    if (!this.selectedEcomIntegrationData)
      return false;
    const type = (this.selectedEcomIntegrationData.type || "").toString().trim().toLowerCase();
    const name = (this.selectedEcomIntegrationData.name || "").toString().trim().toLowerCase();
    return type === "pos" || name === "win hms" || name === "oracle";
  }
  // Open Ecom Integration Settings Modal
  openEcomIntegrationModal(data) {
    this.selectedEcomIntegrationData = data;
    this.ecomIntegrationForm.patchValue({
      name: data.name || "",
      type: data.type || "",
      api_url: data.api_url || ""
    });
    const techInfoArray = this.ecomTechnicalInfoForm.get("technicalInfo");
    techInfoArray.clear();
    let attributesToDisplay = data.attributes ? [...data.attributes] : [];
    if (this.isHotelCodeIntegration()) {
      const hasHotelCode = attributesToDisplay.some((attr) => attr && typeof attr.key === "string" && attr.key.trim().toLowerCase() === "hotel_code");
      if (!hasHotelCode) {
        attributesToDisplay.unshift({ key: "Hotel_Code", value: "" });
      }
    }
    if (attributesToDisplay.length) {
      attributesToDisplay.forEach((attr) => {
        techInfoArray.push(this.createEcomAttributeGroup(attr.key || "", attr.value || ""));
      });
    }
    if (!this.ecomIntegrationModalInstance && this.ecomIntegrationModal) {
      this.ecomIntegrationModalInstance = new bootstrap.Modal(this.ecomIntegrationModal.nativeElement, {
        backdrop: "static",
        keyboard: false
      });
    }
    if (this.ecomIntegrationModalInstance) {
      this.ecomIntegrationModalInstance.show();
    }
  }
  // Close Ecom Integration Settings Modal
  closeEcomIntegrationModal() {
    if (this.ecomIntegrationModalInstance) {
      this.ecomIntegrationModalInstance.hide();
    }
    this.selectedEcomIntegrationData = null;
    this.ecomIntegrationForm.reset();
    const techInfoArray = this.ecomTechnicalInfoForm.get("technicalInfo");
    techInfoArray.clear();
    if (this.isFromConfirmPmsFlow) {
      this.isFromConfirmPmsFlow = false;
      this.openPmsConfirmModal();
    }
  }
  // Get technical info form array
  getEcomTechnicalInfoControls() {
    return this.ecomTechnicalInfoForm.get("technicalInfo");
  }
  // Add new field to technical info
  addEcomField() {
    const techInfoArray = this.ecomTechnicalInfoForm.get("technicalInfo");
    techInfoArray.push(this.createEcomAttributeGroup());
  }
  // Remove field from technical info
  removeEcomField(index) {
    const techInfoArray = this.ecomTechnicalInfoForm.get("technicalInfo");
    if (this.isHotelCodeIntegration()) {
      const fieldControl = techInfoArray.at(index);
      if (fieldControl) {
        const rawKey = fieldControl.getRawValue()?.key ?? "";
        const keyVal = rawKey.toString().trim().toLowerCase();
        if (keyVal === "hotel_code") {
          this.alertsService.error("Hotel_Code label cannot be removed.", this.options);
          return;
        }
      }
    }
    techInfoArray.removeAt(index);
  }
  // Create a FormGroup for Ecom attribute with conditional validation:
  // if key is entered, value becomes required.
  // We disable the key field for all attributes across both Lock and PMS tabs.
  createEcomAttributeGroup(key = "", value = "") {
    const isValueDisabled = this.customerStatus === "approved";
    const group = this.fb.group({
      key: [{ value: key, disabled: true }],
      value: [{ value, disabled: isValueDisabled }]
    });
    group.valueChanges.subscribe(() => {
      this.validateEcomAttributeGroup(group);
    });
    this.validateEcomAttributeGroup(group);
    return group;
  }
  validateEcomAttributeGroup(group) {
    if (!group)
      return;
    const keyCtrl = group.get("key");
    const valueCtrl = group.get("value");
    if (!keyCtrl || !valueCtrl)
      return;
    const keyVal = (keyCtrl.value ?? "").toString().trim();
    const valueVal = (valueCtrl.value ?? "").toString().trim();
    const errors = __spreadValues({}, valueCtrl.errors || {});
    if (keyVal && !valueVal) {
      errors["requiredWhenKey"] = true;
    } else {
      delete errors["requiredWhenKey"];
    }
    if (Object.keys(errors).length) {
      valueCtrl.setErrors(errors);
    } else {
      valueCtrl.setErrors(null);
    }
  }
  // Save Ecom Integration Settings (API Url + Attributes) for selected integration
  saveEcomIntegration() {
    return __async(this, null, function* () {
      if (!this.selectedEcomIntegrationData) {
        return;
      }
      const integrationFormValue = this.ecomIntegrationForm.getRawValue();
      const techInfoArray = this.getEcomTechnicalInfoControls();
      techInfoArray.controls.forEach((ctrl) => this.validateEcomAttributeGroup(ctrl));
      this.ecomTechnicalInfoForm.updateValueAndValidity({ onlySelf: false, emitEvent: false });
      if (this.ecomIntegrationForm.invalid) {
        this.ecomIntegrationForm.markAllAsTouched();
        return;
      }
      if (this.ecomTechnicalInfoForm.invalid) {
        this.ecomTechnicalInfoForm.markAllAsTouched();
        return;
      }
      const technicalInfoValue = (this.ecomTechnicalInfoForm.getRawValue().technicalInfo || []).map((attr) => ({
        key: attr.key || "",
        value: attr.value || ""
      }));
      this.selectedEcomIntegrationData.api_url = integrationFormValue.api_url;
      this.selectedEcomIntegrationData.attributes = technicalInfoValue;
      if (this.generalTechInfoData && Array.isArray(this.generalTechInfoData)) {
        const idx = this.generalTechInfoData.findIndex((item) => item.id === this.selectedEcomIntegrationData.id);
        if (idx > -1) {
          this.generalTechInfoData[idx] = __spreadProps(__spreadValues({}, this.generalTechInfoData[idx]), {
            api_url: integrationFormValue.api_url,
            attributes: technicalInfoValue
          });
        }
      }
      if (this.allinfoData && Array.isArray(this.allinfoData)) {
        const idxAll = this.allinfoData.findIndex((item) => item.id === this.selectedEcomIntegrationData.id);
        if (idxAll > -1) {
          this.allinfoData[idxAll] = __spreadProps(__spreadValues({}, this.allinfoData[idxAll]), {
            api_url: integrationFormValue.api_url,
            attributes: technicalInfoValue
          });
        }
      }
      yield this.updateCustomerEcomIntegrationSettings(this.selectedEcomIntegrationData, technicalInfoValue);
      const wasFromConfirmPmsFlow = this.isFromConfirmPmsFlow;
      if (wasFromConfirmPmsFlow) {
        this.isFromConfirmPmsFlow = false;
      }
      this.closeEcomIntegrationModal();
      if (wasFromConfirmPmsFlow) {
        this.openModal();
      }
    });
  }
  // Update customer.Hotel_Code based on Ecom attributes (Hotel_Code key)
  updateCustomerHotelCodeFromEcomAttributes(attributes, integrationNameInput, integrationTypeInput) {
    return __async(this, null, function* () {
      const integrationName = (integrationNameInput !== void 0 ? integrationNameInput : this.selectedEcomIntegrationData?.name || "").toString().toLowerCase();
      const integrationType = (integrationTypeInput !== void 0 ? integrationTypeInput : this.selectedEcomIntegrationData?.type || "").toString().toLowerCase();
      if (integrationType !== "pos" && integrationName !== "win hms" && integrationName !== "oracle") {
        return;
      }
      let hasHotelCodeKey = false;
      let newHotelCode = null;
      if (attributes && attributes.length) {
        const hotelCodeAttr = attributes.find((attr) => attr && typeof attr.key === "string" && attr.key.trim().toLowerCase() === "hotel_code".toLowerCase());
        if (hotelCodeAttr) {
          hasHotelCodeKey = true;
          if (hotelCodeAttr.value !== void 0 && hotelCodeAttr.value !== null) {
            newHotelCode = String(hotelCodeAttr.value).trim();
          } else {
            newHotelCode = "";
          }
        }
      }
      try {
        yield this.getCustomerById();
      } catch (e) {
        console.error("[HotelCodeSync] Failed to fetch customer record:", e);
        return;
      }
      const existingHotelCode = this.customerdata && this.customerdata.Hotel_Code ? String(this.customerdata.Hotel_Code) : "";
      let shouldUpdateCustomer = false;
      let valueToSend = existingHotelCode;
      if (hasHotelCodeKey) {
        const valueForCompare = newHotelCode ?? "";
        if (valueForCompare !== existingHotelCode) {
          shouldUpdateCustomer = true;
          valueToSend = valueForCompare;
        }
      } else {
        if (existingHotelCode) {
          shouldUpdateCustomer = true;
          valueToSend = "";
        }
      }
      if (!shouldUpdateCustomer) {
        return;
      }
      try {
        const requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            customer_update: {
              Hotel_Code: valueToSend
            }
          },
          extras: {
            find: {
              customer_member_id: this.memberId
            }
          }
        };
        yield new Promise((resolve) => {
          this.hotelenrollmentservice.updateCustomerSettings(requestBody).subscribe((resp) => {
            if (!(resp?.success === 1 && resp?.status_code === 200)) {
              this.alertsService.error(resp?.message || "Failed to update customer Hotel_Code", this.options);
            } else {
              if (this.customerdata) {
                this.customerdata.Hotel_Code = valueToSend;
              }
            }
            resolve();
          }, (err) => {
            console.error("[HotelCodeSync] API Error:", err);
            this.alertsService.error(err?.error?.message || "Failed to update customer Hotel_Code", this.options);
            resolve();
          });
        });
      } catch (error) {
        console.error("Failed to update customer Hotel_Code from Ecom attributes", error);
      }
    });
  }
  // Update only current customer's Ecom integration settings
  updateCustomerEcomIntegrationSettings(selectedIntegration, attributesForSelected) {
    const _a = selectedIntegration, { _id, id, created_on, is_deleted, modified_on } = _a, cleanedIntegration = __objRest(_a, ["_id", "id", "created_on", "is_deleted", "modified_on"]);
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        integration_settings: cleanedIntegration
      },
      extras: {
        find: {
          id
        }
      }
    };
    return new Promise((resolve) => {
      this.technicalInfoService.updateTechnicalInfo(requestBody).subscribe((resp) => __async(this, null, function* () {
        this.loaderService.emitComplete();
        if (resp?.success === 1 && resp?.status_code === 200) {
          this.alertsService.success(resp.message, this.options);
          if (selectedIntegration) {
            if (selectedIntegration.is_enabled === true) {
              this.enabledCustomerTechnicalInfoIds.add(Number(id));
            } else {
              this.enabledCustomerTechnicalInfoIds.delete(Number(id));
            }
          }
          yield this.updateCustomerHotelCodeFromEcomAttributes(attributesForSelected, this.selectedEcomIntegrationData?.name, this.selectedEcomIntegrationData?.type);
        } else {
          this.alertsService.error(resp?.message || "Update failed", this.options);
        }
        resolve();
      }), (err) => {
        this.loaderService.emitComplete();
        this.alertsService.error(err?.error?.message || "Something went wrong!", this.options);
        resolve();
      });
    });
  }
  // End of Ecom Integration Settings 
  // closeModal() {
  //   console.log('closing Modal');
  //   const modalEl: any = document.getElementById('paymentType');
  //   console.log('modalEl', modalEl);
  //   const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
  //   console.log('modal', modal);
  //   modal.hide();
  // 
  // }
  /*  nextTabInfo() {
  
      const enabledIntegrations = this.allinfoData.filter(
        (item: any) =>
          item.type === this.selectedTab &&
          item.is_enabled === true
      );
  
      if (enabledIntegrations.length > 1) {
        this.alertsService.error(
          `Only one ${this.selectedTab === 'lock' ? 'Lock' : 'PMS'} integration can be enabled at a time.`,
          this.options
        );
        return;
      }
  
      const changedRecords = this.allinfoData.filter(
        (item: any) =>
          this.originalEnabledState[item.id] !== item.is_enabled
      );
  
      if (changedRecords.length === 0) {
  
        // No changes, just navigate
        this.navigateNextTab();
        return;
      }
  
      let completedCount = 0;
  
      changedRecords.forEach((item: any) => {
  
        this.updateTechnicalInfo(item, () => {
  
          completedCount++;
  
          if (completedCount === changedRecords.length) {
  
            this.alertsService.success(
              'Technical information updated successfully.',
              this.options
            );
  
            // Refresh original state
            changedRecords.forEach((record: any) => {
              this.originalEnabledState[record.id] =
                record.is_enabled;
            });
  
            this.navigateNextTab();
          }
  
        });
  
      });
    }
  
    navigateNextTab() {
  
      switch (this.activeTab) {
  
        case 1:
          this.selectTab('pos');
          this.secondTabCount();
          break;
  
        case 2:
          this.selectTab('other');
          this.thirdTabCount();
          break;
      }
    }
  
    updateTechnicalInfo(
      technicalInfo: any,
      callback?: () => void
    ): void {
  
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        payload: {
          integration_settings: technicalInfo
        },
        extras: {
          find: {
            id: technicalInfo.id
          }
        }
      };
  
      this.technicalInfoService.updateTechnicalInfo(requestBody)
        .subscribe(
          (resp: any) => {
  
            if (
              resp?.success === 1 &&
              resp?.status_code === 200
            ) {
  
              callback?.();
  
            } else {
  
              this.alertsService.error(
                resp?.message || 'Update failed',
                this.options
              );
  
            }
          },
          (err: any) => {
  
            this.alertsService.error(
              err?.error?.message || 'Something went wrong!',
              this.options
            );
  
          }
        );
    }
  
    save() {
      this.openModal();
      const changedRecords = this.allinfoData.filter(
        (item: any) =>
          this.originalEnabledState[item.id] !== item.is_enabled
      );
      if (changedRecords.length === 0) {
        this.alertsService.warn(
          'No changes found to save.',
          this.options
        );
        return;
      }
  
      let completedCount = 0;
  
      changedRecords.forEach((item: any) => {
  
        this.updateTechnicalInfo(item, () => {
  
          completedCount++;
  
          if (completedCount === changedRecords.length) {
  
            this.alertsService.success(
              'Technical information updated successfully.',
              this.options
            );
  
            changedRecords.forEach((record: any) => {
              this.originalEnabledState[record.id] =
                record.is_enabled;
            });
  
          }
  
        });
  
      });
  
    }
  
    getAllTechnicalInfo() {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            member_id: this.memberId
          }
        }
      };
  
      this.hotelenrollmentservice.getAllTechnicalInfo(requestBody).subscribe(
        (resp: any) => {
          this.loaderService.emitComplete();
          this.isLoading = false;
  
          if (resp && resp.success === 1 && resp.status_code === 200) {
  
            const technicalInfoList = resp.result.data || [];
  
            this.technicalInfodatalength = technicalInfoList.length;
  
            this.showEdit = this.technicalInfodatalength > 0;
            this.isTechnicalInfoExists = this.technicalInfodatalength > 0;
            this.isCustomerChoosen = this.technicalInfodatalength > 0;
  
            this.technicalInfos = technicalInfoList.filter(
              (item: any) =>
                item.is_active === true &&
                !["SMS Delivery Template", "HDFC Gateway"].includes(item.name)
            );
  
            // Store original is_enabled values from API
            this.originalEnabledState = {};
  
            this.technicalInfos.forEach((item: any) => {
              this.originalEnabledState[item.id] = item.is_enabled;
            });
  
            this.allinfoData = [...this.technicalInfos];
  
            this.generalTechInfoData = this.technicalInfos.filter(
              (item: any) => item.type === this.selectedTab
            );
          }
        },
        (err: any) => {
          this.isLoading = false;
          this.loaderService.emitComplete();
  
          if (err.error?.statusCode === 403) {
            this.alertsService.error(
              'Session Time Out! Please login Again',
              this.options
            );
  
            this.router.navigate(['/login'], {
              skipLocationChange: false
            });
  
          } else if (err.error?.message) {
  
            this.alertsService.error(
              err.error.message,
              this.options
            );
  
          } else {
  
            this.alertsService.error(
              'Something bad happened. Please try again!',
              this.options
            );
          }
        }
      );
    }
  
    onCustomerToggleSwitch(event: any, technicalInfo: any): void {
  
      const inputElement = event.target as HTMLInputElement;
      const isChecked = inputElement.checked;
  
      if (!Array.isArray(this.allinfoData)) {
        this.allinfoData = [];
      }
  
      const getIsEnabled = (item: any): boolean => {
  
        if (item.id === technicalInfo.id) {
          return isChecked;
        }
  
        // Single selection for same type
        if (
          isChecked &&
          item.type === technicalInfo.type &&
          item.id !== technicalInfo.id
        ) {
          return false;
        }
  
        return item.is_enabled === true;
      };
  
      this.generalTechInfoData = this.generalTechInfoData.map((item: any) => ({
        ...item,
        is_enabled: getIsEnabled(item)
      }));
  
      this.technicalInfos = this.technicalInfos?.map((item: any) => ({
        ...item,
        is_enabled: getIsEnabled(item)
      }));
  
      this.allinfoData = this.allinfoData.map((item: any) => ({
        ...item,
        is_enabled: getIsEnabled(item)
      }));
  
      // Store only modified records
      const modifiedRecord = this.allinfoData.find(
        (item: any) => item.id === technicalInfo.id
      );
  
      if (modifiedRecord) {
  
        const existingIndex = this.modifiedTechnicalInfos.findIndex(
          (item: any) => item.id === modifiedRecord.id
        );
  
        if (existingIndex > -1) {
          this.modifiedTechnicalInfos[existingIndex] = { ...modifiedRecord };
        } else {
          this.modifiedTechnicalInfos.push({ ...modifiedRecord });
        }
      }
  
      console.log('Modified Records', this.modifiedTechnicalInfos);
    } */
  onCustomerToggleSwitch(event, technicalInfo) {
    const isChecked = event.target.checked;
    const getIsEnabled = (item) => {
      if (item.id === technicalInfo.id) {
        return isChecked;
      }
      if (isChecked && item.type === technicalInfo.type && item.id !== technicalInfo.id) {
        return false;
      }
      return item.is_enabled === true;
    };
    this.generalTechInfoData = this.generalTechInfoData.map((item) => __spreadProps(__spreadValues({}, item), {
      is_enabled: getIsEnabled(item)
    }));
    this.technicalInfos = this.technicalInfos.map((item) => __spreadProps(__spreadValues({}, item), {
      is_enabled: getIsEnabled(item)
    }));
    this.allinfoData = this.allinfoData.map((item) => __spreadProps(__spreadValues({}, item), {
      is_enabled: getIsEnabled(item)
    }));
  }
  getAllTechnicalInfo() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: this.memberId
        }
      }
    };
    this.hotelenrollmentservice.getAllTechnicalInfo(requestBody).subscribe((resp) => {
      this.loaderService.emitComplete();
      this.isLoading = false;
      if (resp && resp.success === 1 && resp.status_code === 200) {
        const technicalInfoList = resp.result.data || [];
        this.technicalInfodatalength = technicalInfoList.length;
        this.showEdit = this.technicalInfodatalength > 0;
        this.isTechnicalInfoExists = this.technicalInfodatalength > 0;
        this.isCustomerChoosen = this.technicalInfodatalength > 0;
        this.technicalInfos = technicalInfoList.filter((item) => item.is_active === true && !["SMS Delivery Template", "HDFC Gateway"].includes(item.name));
        this.originalEnabledState = {};
        this.enabledCustomerTechnicalInfoIds = /* @__PURE__ */ new Set();
        this.technicalInfos.forEach((item) => {
          this.originalEnabledState[item.id] = item.is_enabled;
          if (item.is_enabled === true || item.is_enabled === "true") {
            this.enabledCustomerTechnicalInfoIds.add(Number(item.id));
          }
        });
        this.allinfoData = [...this.technicalInfos];
        this.generalTechInfoData = this.technicalInfos.filter((item) => item.type === this.selectedTab);
      }
    }, (err) => {
      this.isLoading = false;
      this.loaderService.emitComplete();
      if (err.error?.statusCode === 403) {
        this.alertsService.error("Session Time Out! Please login Again", this.options);
        this.router.navigate(["/login"], {
          skipLocationChange: false
        });
      } else if (err.error?.message) {
        this.alertsService.error(err.error.message, this.options);
      } else {
        this.alertsService.error("Something bad happened. Please try again!", this.options);
      }
    });
  }
  updateTechnicalInfo(technicalInfo, callback) {
    const _a = technicalInfo, { _id, id, created_on, is_deleted, modified_on } = _a, cleanedTechnicalInfo = __objRest(_a, ["_id", "id", "created_on", "is_deleted", "modified_on"]);
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        integration_settings: cleanedTechnicalInfo
      },
      extras: {
        find: {
          id
        }
      }
    };
    this.technicalInfoService.updateTechnicalInfo(requestBody).subscribe((resp) => {
      if (resp?.success === 1 && resp?.status_code === 200) {
        this.originalEnabledState[technicalInfo.id] = technicalInfo.is_enabled;
        if (technicalInfo.is_enabled === true || technicalInfo.is_enabled === "true") {
          this.enabledCustomerTechnicalInfoIds.add(Number(technicalInfo.id));
        } else {
          this.enabledCustomerTechnicalInfoIds.delete(Number(technicalInfo.id));
        }
        callback?.();
      } else {
        this.alertsService.error(resp?.message || "Update failed", this.options);
      }
    }, (err) => {
      this.alertsService.error(err?.error?.message || "Something went wrong!", this.options);
    });
  }
  // Modified for 2-tab Technical Info flow (Lock & PMS only)
  navigateNextTab() {
    switch (this.activeTab) {
      case 1:
        this.selectTab("pos");
        this.secondTabCount();
        break;
    }
  }
  syncCustomerHotelCodeFromActivePms() {
    return __async(this, null, function* () {
      if (this.selectedTab !== "pos") {
        return;
      }
      const activePms = this.generalTechInfoData?.find((item) => item.type === "pos" && item.is_enabled === true);
      if (activePms) {
        yield this.updateCustomerHotelCodeFromEcomAttributes(activePms.attributes || [], activePms.name, activePms.type);
      } else {
        yield this.updateCustomerHotelCodeFromEcomAttributes([], "", "pos");
      }
    });
  }
  nextTabInfo() {
    const enabledIntegrations = this.generalTechInfoData.filter((item) => item.is_enabled === true);
    if (enabledIntegrations.length > 1) {
      const tabName = this.selectedTab === "lock" ? "Lock" : this.selectedTab === "pos" ? "PMS" : "Other";
      this.alertsService.error(`Only one ${tabName} integration can be enabled at a time.`, this.options);
      return;
    }
    if (this.activeTab === 1) {
      const hasEnabledLock = this.allinfoData && this.allinfoData.some((item) => item.type === "lock" && (item.is_enabled === true || item.is_enabled === "true"));
      if (!hasEnabledLock) {
        this.alertsService.error("Please enable at least one Lock integration before proceeding.", this.options);
        return;
      }
    }
    if (this.activeTab === 2) {
      const hasEnabledPms = this.allinfoData && this.allinfoData.some((item) => item.type === "pos" && (item.is_enabled === true || item.is_enabled === "true"));
      if (!hasEnabledPms) {
        this.alertsService.error("Please enable at least one PMS integration before proceeding.", this.options);
        return;
      }
    }
    const changedRecords = this.generalTechInfoData.filter((item) => this.originalEnabledState[item.id] !== item.is_enabled);
    if (changedRecords.length === 0) {
      this.navigateNextTab();
      return;
    }
    let completedCount = 0;
    changedRecords.forEach((item) => {
      this.updateTechnicalInfo(item, () => __async(this, null, function* () {
        completedCount++;
        if (completedCount === changedRecords.length) {
          this.alertsService.success("Technical information updated successfully.", this.options);
          yield this.syncCustomerHotelCodeFromActivePms();
          this.navigateNextTab();
        }
      }));
    });
  }
  //  Newly added for editable 
  checkActivePmsHasHotelCode() {
    const activePms = this.generalTechInfoData?.find((item) => item.type === "pos" && (item.is_enabled === true || item.is_enabled === "true"));
    if (!activePms)
      return true;
    const name = (activePms.name || "").toString().trim().toLowerCase();
    const type = (activePms.type || "").toString().trim().toLowerCase();
    if (type !== "pos" && name !== "win hms" && name !== "oracle") {
      return true;
    }
    if (activePms.attributes && Array.isArray(activePms.attributes)) {
      const hotelCodeAttr = activePms.attributes.find((attr) => attr && typeof attr.key === "string" && attr.key.trim().toLowerCase() === "hotel_code");
      if (hotelCodeAttr && hotelCodeAttr.value && hotelCodeAttr.value.trim() !== "") {
        return true;
      }
    }
    return false;
  }
  openPmsConfirmModal() {
    if (!this.pmsConfirmModalInstance && this.pmsConfirmModal) {
      this.pmsConfirmModalInstance = new bootstrap.Modal(this.pmsConfirmModal.nativeElement, {
        backdrop: "static",
        keyboard: false
      });
    }
    if (this.pmsConfirmModalInstance) {
      this.pmsConfirmModalInstance.show();
    }
  }
  closePmsConfirmModal() {
    if (this.pmsConfirmModalInstance) {
      this.pmsConfirmModalInstance.hide();
    }
  }
  onPmsConfirmPay() {
    this.closePmsConfirmModal();
    this.openModal();
  }
  onPmsConfirmConfigure() {
    this.closePmsConfirmModal();
    const activePms = this.generalTechInfoData?.find((item) => item.type === "pos" && item.is_enabled === true);
    if (activePms) {
      this.isFromConfirmPmsFlow = true;
      this.openEcomIntegrationModal(activePms);
    }
  }
  // End of newly added for editable 
  save() {
    return __async(this, null, function* () {
      this.isLoading = true;
      const dbData = yield new Promise((resolve) => {
        const requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          extras: {
            find: {
              member_id: this.memberId
            }
          }
        };
        this.hotelenrollmentservice.getAllTechnicalInfo(requestBody).subscribe((resp) => {
          this.loaderService.emitComplete();
          if (resp && resp.success === 1 && resp.status_code === 200) {
            const list = resp.result.data || [];
            resolve(list.filter((item) => item.is_active === true && !["SMS Delivery Template", "HDFC Gateway"].includes(item.name)));
          } else {
            resolve([]);
          }
        }, () => {
          this.loaderService.emitComplete();
          resolve([]);
        });
      });
      this.isLoading = false;
      let hasEnabledLock = false;
      if (this.selectedTab === "lock") {
        hasEnabledLock = this.generalTechInfoData && this.generalTechInfoData.some((item) => item.is_enabled === true || item.is_enabled === "true");
      } else {
        hasEnabledLock = dbData && dbData.some((item) => item.type === "lock" && (item.is_enabled === true || item.is_enabled === "true"));
      }
      let hasEnabledPms = false;
      if (this.selectedTab === "pos") {
        hasEnabledPms = this.generalTechInfoData && this.generalTechInfoData.some((item) => item.is_enabled === true || item.is_enabled === "true");
      } else {
        hasEnabledPms = dbData && dbData.some((item) => item.type === "pos" && (item.is_enabled === true || item.is_enabled === "true"));
      }
      if (!hasEnabledLock) {
        this.alertsService.error("Please enable at least one Lock integration before proceeding.", this.options);
        return;
      }
      if (!hasEnabledPms) {
        this.alertsService.error("Please enable at least one PMS integration before proceeding.", this.options);
        return;
      }
      const enabledIntegrations = this.generalTechInfoData.filter((item) => item.is_enabled === true);
      if (enabledIntegrations.length > 1) {
        const tabName = this.selectedTab === "lock" ? "Lock" : this.selectedTab === "pos" ? "PMS" : "Other";
        this.alertsService.error(`Only one ${tabName} integration can be enabled at a time.`, this.options);
        return;
      }
      if (!this.customerdata?.is_technical_info_exists) {
        this.updateCustomer();
      }
      const changedRecords = this.generalTechInfoData.filter((item) => this.originalEnabledState[item.id] !== item.is_enabled);
      if (changedRecords.length === 0) {
        if (this.paymentDone) {
          this.continue.emit();
        } else {
          if (this.checkActivePmsHasHotelCode()) {
            this.openModal();
          } else {
            this.openPmsConfirmModal();
          }
        }
        return;
      }
      let completedCount = 0;
      changedRecords.forEach((item) => {
        this.updateTechnicalInfo(item, () => __async(this, null, function* () {
          completedCount++;
          if (completedCount === changedRecords.length) {
            this.alertsService.success("Technical information updated successfully.", this.options);
            yield this.syncCustomerHotelCodeFromActivePms();
            if (this.paymentDone) {
              this.continue.emit();
            } else {
              if (this.checkActivePmsHasHotelCode()) {
                this.openModal();
              } else {
                this.openPmsConfirmModal();
              }
            }
          }
        }));
      });
    });
  }
  static \u0275fac = function TechnicalInfoComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TechnicalInfoComponent)(\u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(CheckoutApiService), \u0275\u0275directiveInject(TechnicalInfoService), \u0275\u0275directiveInject(FormBuilder));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TechnicalInfoComponent, selectors: [["app-technical-info"]], viewQuery: function TechnicalInfoComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
      \u0275\u0275viewQuery(_c1, 5);
      \u0275\u0275viewQuery(_c2, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.paymentModal = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.ecomIntegrationModal = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.pmsConfirmModal = _t.first);
    }
  }, hostBindings: function TechnicalInfoComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("popstate", function TechnicalInfoComponent_popstate_HostBindingHandler($event) {
        return ctx.onBrowserBack($event);
      }, false, \u0275\u0275resolveWindow);
    }
  }, inputs: { paymentDone: "paymentDone", parentLoaderDone: "parentLoaderDone" }, outputs: { continue: "continue" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 48, vars: 9, consts: [["ecomIntegrationModal", ""], ["paymentModal", ""], ["pmsConfirmModal", ""], ["class", "container mt-5", "style", "display: unset;background: white;", 4, "ngIf"], [1, "d-flex", "justify-content-end", "mt-3"], ["type", "submit", 1, "cancel_bt", 3, "click"], ["type", "submit", "class", "next_bt", 3, "click", 4, "ngIf"], ["type", "submit", "class", "save_bt", 3, "click", 4, "ngIf"], ["tabindex", "-1", "aria-hidden", "true", 1, "modal", "ecom-integration-modal"], [1, "modal-dialog", "ecom-modal-dialog"], [1, "modal-content", "ecom-modal-content"], [1, "modal-header", "ecom-modal-header"], [1, "modal-title", "ecom-modal-title"], ["type", "button", 1, "ecom-header-close", 3, "click"], [1, "modal-body", "ecom-modal-body"], [1, "ecom-scrollable-content"], [1, "ecom-section"], [1, "ecom-form", 3, "formGroup"], [1, "ecom-form-row"], [1, "ecom-form-group"], [1, "ecom-label"], ["type", "text", "formControlName", "name", 1, "ecom-input-box"], ["type", "text", "formControlName", "type", 1, "ecom-input-box"], ["type", "text", "formControlName", "api_url", 1, "ecom-input-box"], ["class", "ecom-error", 4, "ngIf"], [1, "ecom-form-group", "ecom-enable-group"], [1, "ecom-switch"], ["type", "checkbox", "disabled", "", 3, "checked"], [1, "ecom-slider", "ecom-round"], ["class", "ecom-section", 4, "ngIf"], [1, "ecom-modal-footer"], ["type", "button", 1, "ecom-cancel-btn", 3, "click"], ["type", "button", "class", "ecom-save-btn", 3, "click", 4, "ngIf"], [1, "container", "mt-5", 2, "display", "unset", "background", "white"], ["id", "myTabs", "role", "tablist", 1, "nav", "nav-tabs", "flex-wrap"], ["role", "presentation", 1, "nav-item", "Custom-tab-spacing"], ["id", "lock-tab", "data-toggle", "tab", "href", "#lock", "role", "tab", "aria-controls", "lock", "aria-selected", "true", 1, "nav-link", 3, "click"], ["role", "presentation", 1, "nav-item"], ["id", "pos-tab", "data-toggle", "tab", "href", "#pos", "role", "tab", "aria-controls", "pos", "aria-selected", "false", 1, "nav-link", "Custom-tab-spacing", 3, "click"], ["class", "technical-info-loader d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "tab-content", "id", "myTabContent", 4, "ngIf"], ["id", "techInfoUpdate", 1, "modal"], [1, "modal-dialog"], [1, "modal-content"], [1, "modal-header"], [1, "modal-title"], ["type", "button", "data-dismiss", "modal", "id", "closetechInfo", 1, "btn-close"], [1, "modal-body"], [3, "infoData"], ["tabindex", "-1", "aria-hidden", "true", 1, "modal", "fade"], [1, "modal-content", 2, "background-color", "white"], [1, "modal-title", 2, "color", "#800020"], ["type", "button", 1, "btn-close", 3, "click"], ["style", "padding:2px;", 4, "ngFor", "ngForOf"], [1, "modal-footer"], ["type", "button", 1, "btn", "btn-danger", 2, "color", "#800020", "background", "white", "border", "2px solid #8b1633", 3, "click"], ["type", "button", 1, "btn", "btn-danger", 2, "color", "white", "background", "#800020", 3, "click"], [1, "modal-body", 2, "padding", "20px", "font-size", "15px", "color", "#333"], [1, "technical-info-loader", "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020", "width", "3rem", "height", "3rem"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], ["id", "myTabContent", 1, "tab-content"], ["id", "lock", "role", "tabpanel", "aria-labelledby", "lock-tab", 1, "tab-pane", "fade", "show", "active"], [1, "mb-4"], ["class", "tech-single-select-hint d-flex align-items-start", 4, "ngIf"], ["class", "tech-cards-container", 4, "ngIf"], ["class", "no-integrations-placeholder text-center py-5", 4, "ngIf"], [1, "tech-single-select-hint", "d-flex", "align-items-start"], [1, "fas", "fa-info-circle", "mt-1", "me-2"], [1, ""], [4, "ngIf"], [1, "tech-cards-container"], ["class", "card", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "card"], [2, "display", "flex", "justify-content", "space-between"], [1, "card-img-wrapper"], [1, "img-skeleton-shimmer"], [1, "card-img-load", 3, "load", "error", "src"], [1, "fas", "fa-cog", "ecom-settings-icon", 3, "click", "ngClass", "title"], [2, "display", "flex", "justify-content", "space-between", "margin-top", "5%"], ["class", "switch", 3, "title", 4, "ngIf"], [1, "switch", 3, "title"], ["type", "checkbox", 3, "change", "checked", "disabled"], [1, "slider", "round"], [1, "no-integrations-placeholder", "text-center", "py-5"], [2, "padding", "2px"], ["type", "radio", 3, "change", "checked"], ["type", "submit", 1, "next_bt", 3, "click"], ["type", "submit", 1, "save_bt", 3, "click"], [1, "ecom-error"], ["class", "ecom-technical-info-container", 4, "ngIf"], [1, "ecom-technical-info-container"], [1, "ecom-technical-info-header"], [1, "ecom-header-label"], ["formArrayName", "technicalInfo", 1, "ecom-form-array-wrapper"], ["class", "ecom-technical-info-item", 3, "formGroupName", 4, "ngFor", "ngForOf"], [1, "ecom-technical-info-item", 3, "formGroupName"], ["type", "text", "formControlName", "key", "placeholder", "label name", 1, "ecom-input-box"], [1, "ecom-form-group", "ecom-key-group-no-label"], ["type", "text", "formControlName", "value", "placeholder", "enter the key value", 1, "ecom-input-box"], ["type", "button", 1, "ecom-save-btn", 3, "click"]], template: function TechnicalInfoComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275element(0, "app-alerts");
      \u0275\u0275template(1, TechnicalInfoComponent_div_1_Template, 50, 9, "div", 3);
      \u0275\u0275elementStart(2, "div", 4)(3, "button", 5);
      \u0275\u0275listener("click", function TechnicalInfoComponent_Template_button_click_3_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.back());
      });
      \u0275\u0275text(4, "Back");
      \u0275\u0275elementEnd();
      \u0275\u0275text(5, "\xA0\xA0 ");
      \u0275\u0275template(6, TechnicalInfoComponent_button_6_Template, 2, 0, "button", 6)(7, TechnicalInfoComponent_button_7_Template, 2, 0, "button", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "div", 8, 0)(10, "div", 9)(11, "div", 10)(12, "div", 11)(13, "h4", 12);
      \u0275\u0275text(14, "Ecom Integration Settings");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "button", 13);
      \u0275\u0275listener("click", function TechnicalInfoComponent_Template_button_click_15_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.closeEcomIntegrationModal());
      });
      \u0275\u0275text(16, "\xD7");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", 14)(18, "div", 15)(19, "div", 16)(20, "form", 17)(21, "div", 18)(22, "div", 19)(23, "label", 20);
      \u0275\u0275text(24, "Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(25, "input", 21);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "div", 19)(27, "label", 20);
      \u0275\u0275text(28, "Type");
      \u0275\u0275elementEnd();
      \u0275\u0275element(29, "input", 22);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "div", 18)(31, "div", 19)(32, "label", 20);
      \u0275\u0275text(33, "API Url");
      \u0275\u0275elementEnd();
      \u0275\u0275element(34, "input", 23);
      \u0275\u0275template(35, TechnicalInfoComponent_span_35_Template, 2, 0, "span", 24);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "div", 25)(37, "label", 20);
      \u0275\u0275text(38, "Enable");
      \u0275\u0275elementEnd();
      \u0275\u0275text(39, "\xA0\xA0 ");
      \u0275\u0275elementStart(40, "label", 26);
      \u0275\u0275element(41, "input", 27)(42, "span", 28);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(43, TechnicalInfoComponent_div_43_Template, 3, 2, "div", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "div", 30)(45, "button", 31);
      \u0275\u0275listener("click", function TechnicalInfoComponent_Template_button_click_45_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.closeEcomIntegrationModal());
      });
      \u0275\u0275text(46);
      \u0275\u0275elementEnd();
      \u0275\u0275template(47, TechnicalInfoComponent_button_47_Template, 2, 0, "button", 32);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      let tmp_5_0;
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.parentLoaderDone);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.activeTab == 1 && ctx.customerStatus !== "approved");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.activeTab == 2 && ctx.customerStatus !== "approved");
      \u0275\u0275advance(13);
      \u0275\u0275property("formGroup", ctx.ecomIntegrationForm);
      \u0275\u0275advance(15);
      \u0275\u0275property("ngIf", ((tmp_5_0 = ctx.ecomIntegrationForm.get("api_url")) == null ? null : tmp_5_0.hasError("pattern")) && ((tmp_5_0 = ctx.ecomIntegrationForm.get("api_url")) == null ? null : tmp_5_0.touched));
      \u0275\u0275advance(6);
      \u0275\u0275property("checked", (ctx.selectedEcomIntegrationData == null ? null : ctx.selectedEcomIntegrationData.is_enabled) === true);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.selectedTab === "pos" || ctx.selectedTab === "lock");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", ctx.customerStatus === "approved" ? "Close" : "Cancel", " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.selectedTab === "pos" || ctx.selectedTab === "lock" && ctx.getEcomTechnicalInfoControls().controls.length > 0) && ctx.customerStatus !== "approved");
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, ReactiveFormsModule, FormGroupDirective, FormControlName, FormGroupName, FormArrayName, EditTechnicalInfoComponent, AlertsComponent], styles: ['\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 60vh;\n}\n.tech-cards-container[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 20px;\n  background-color: white;\n  padding: 5px 20px;\n  border-radius: 8px;\n  margin-bottom: 20px;\n}\n.tech-cards-container[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 320px;\n  margin: 0 auto;\n}\n.card[_ngcontent-%COMP%] {\n  background-color: white;\n  padding: 20px;\n  border-radius: 10px;\n  box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);\n  display: flex;\n  flex-direction: column;\n  position: relative;\n}\n.icon[_ngcontent-%COMP%] {\n  font-size: 40px;\n}\n.settings[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  cursor: pointer;\n}\n.toggle-switch[_ngcontent-%COMP%] {\n  position: relative;\n  width: 40px;\n  height: 20px;\n  background: #ddd;\n  border-radius: 20px;\n  cursor: pointer;\n  transition: 0.3s;\n}\n.toggle-switch[_ngcontent-%COMP%]:before {\n  content: "";\n  position: absolute;\n  width: 18px;\n  height: 18px;\n  background: white;\n  border-radius: 50%;\n  top: 1px;\n  left: 2px;\n  transition: 0.3s;\n}\n.toggle-switch.active[_ngcontent-%COMP%] {\n  background: #8bc34a;\n}\n.toggle-switch.active[_ngcontent-%COMP%]:before {\n  left: 20px;\n}\n.switch[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n  width: 45px;\n  height: 20px;\n}\n.switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.slider[_ngcontent-%COMP%] {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #FFC1C1;\n  border: 2px solid #FF0000;\n  border-radius: 34px;\n  transition: 0.3s;\n}\n.slider[_ngcontent-%COMP%]:before {\n  content: "";\n  position: absolute;\n  height: 23px;\n  width: 23px;\n  left: -4px;\n  bottom: -2px;\n  background-color: white;\n  border-radius: 50%;\n  transition: 0.3s;\n  box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.2);\n}\ninput[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%] {\n  background-color: #e6f6dd;\n  border: 2px solid #2B3F05;\n}\ninput[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%]:before {\n  transform: translateX(24px);\n}\n.outlined-icon[_ngcontent-%COMP%] {\n  text-shadow:\n    -1px -1px 0 white,\n    1px -1px 0 white,\n    -1px 1px 0 white,\n    1px 1px 0 white;\n}\n.disabled-card[_ngcontent-%COMP%] {\n  pointer-events: none;\n  opacity: 0.5;\n}\n.cancel_bt[_ngcontent-%COMP%] {\n  padding: 8px 50px;\n  border: none;\n  border-radius: 5px;\n  background: #C6C6C6;\n  color: #4E4E4E;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%], \n.next_bt[_ngcontent-%COMP%] {\n  padding: 8px 15px;\n  border: none;\n  border-radius: 5px;\n  background: #800020;\n  color: white;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%]:disabled {\n  background: #b35a78;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 100vh;\n  background-color: #f8f8f8;\n}\n.card[_ngcontent-%COMP%] {\n  width: 250px;\n  background: white;\n  padding: 20px;\n  border-radius: 10px;\n  box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.1);\n  display: flex;\n  flex-direction: column;\n  position: relative;\n}\n.icon[_ngcontent-%COMP%] {\n  font-size: 40px;\n}\n.settings[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  cursor: pointer;\n}\n.toggle-switch[_ngcontent-%COMP%] {\n  position: relative;\n  width: 40px;\n  height: 20px;\n  background: #ddd;\n  border-radius: 20px;\n  cursor: pointer;\n  transition: 0.3s;\n}\n.toggle-switch[_ngcontent-%COMP%]:before {\n  content: "";\n  position: absolute;\n  width: 18px;\n  height: 18px;\n  background: white;\n  border-radius: 50%;\n  top: 1px;\n  left: 2px;\n  transition: 0.3s;\n}\n.toggle-switch.active[_ngcontent-%COMP%] {\n  background: #8bc34a;\n}\n.toggle-switch.active[_ngcontent-%COMP%]:before {\n  left: 20px;\n}\n.switch[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n  width: 45px;\n  height: 20px;\n}\n.switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.slider[_ngcontent-%COMP%] {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #FFC1C1;\n  border: 2px solid #FF0000;\n  border-radius: 34px;\n  transition: 0.3s;\n}\n.slider[_ngcontent-%COMP%]:before {\n  content: "";\n  position: absolute;\n  height: 23px;\n  width: 23px;\n  left: -4px;\n  bottom: -2px;\n  background-color: white;\n  border-radius: 50%;\n  transition: 0.3s;\n  box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.2);\n}\ninput[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%] {\n  background-color: #e6f6dd;\n  border: 2px solid #2B3F05;\n}\ninput[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%]:before {\n  transform: translateX(24px);\n}\n.outlined-icon[_ngcontent-%COMP%] {\n  text-shadow:\n    -1px -1px 0 white,\n    1px -1px 0 white,\n    -1px 1px 0 white,\n    1px 1px 0 white;\n}\ninput[type=checkbox][_ngcontent-%COMP%]:disabled    + .slider[_ngcontent-%COMP%] {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.pay-button[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: white;\n  background-color: #800020;\n  border: none;\n  border-radius: 10px;\n  cursor: pointer;\n}\n.ecom-settings-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  top: 10px;\n  cursor: pointer;\n  transition: color 0.3s ease, opacity 0.3s ease;\n}\n.ecom-settings-disabled[_ngcontent-%COMP%] {\n  opacity: 0.4;\n  cursor: not-allowed !important;\n}\n.ecom-integration-modal.modal-static[_ngcontent-%COMP%]   .ecom-modal-dialog[_ngcontent-%COMP%] {\n  transform: none !important;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-modal-dialog[_ngcontent-%COMP%] {\n  max-width: 600px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-modal-content[_ngcontent-%COMP%] {\n  background-color: white;\n  border-radius: 8px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-modal-header[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 10px 20px;\n  border-bottom: 1px solid #DBDBDB;\n  border-radius: 8px 8px 0 0;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-modal-title[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-size: 20px;\n  font-weight: 600;\n  color: #800020;\n  margin: 0;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-header-close[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 22px;\n  line-height: 1;\n  color: #4E4E4E;\n  cursor: pointer;\n  padding: 0;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-header-close[_ngcontent-%COMP%]:hover {\n  color: #800020;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-btn-close[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 24px;\n  cursor: pointer;\n  opacity: 0.5;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-btn-close[_ngcontent-%COMP%]:hover {\n  opacity: 1;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-modal-body[_ngcontent-%COMP%] {\n  padding: 10px 20px;\n  max-height: 70vh;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  padding: 10px 20px;\n  border-top: 1px solid #DBDBDB;\n  background-color: #fff;\n  border-radius: 0 0 8px 8px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-scrollable-content[_ngcontent-%COMP%] {\n  overflow-y: auto;\n  max-height: 100%;\n  padding-right: 10px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-scrollable-content[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 8px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-scrollable-content[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: #f1f1f1;\n  border-radius: 4px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-scrollable-content[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #888;\n  border-radius: 4px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-scrollable-content[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #555;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-section[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 8px;\n  margin-bottom: 16px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-form-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 16px;\n  align-items: flex-start;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-form-group[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-bottom: 0;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-label[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 600;\n  font-size: 14px;\n  display: block;\n  margin-bottom: 5px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-input-box[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 2px solid #DBDBDB;\n  border-radius: 5px;\n  padding: 5px;\n  font-family: urbanist;\n  font-weight: 400;\n  font-size: 13px;\n  background-color: #ffffff;\n  cursor: text;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-input-box[_ngcontent-%COMP%]:disabled {\n  background-color: #f5f5f5;\n  cursor: not-allowed;\n  opacity: 0.7;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-enable-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  margin-top: 0;\n  padding-top: 25px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-switch[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n  width: 44px;\n  height: 25px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-slider[_ngcontent-%COMP%] {\n  position: absolute;\n  cursor: not-allowed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #ccc;\n  transition: 0.4s;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-slider[_ngcontent-%COMP%]:before {\n  position: absolute;\n  content: "";\n  height: 18px;\n  width: 18px;\n  left: 4px;\n  bottom: 4px;\n  background-color: white;\n  transition: 0.4s;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .ecom-slider[_ngcontent-%COMP%] {\n  background-color: #1aa080;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus    + .ecom-slider[_ngcontent-%COMP%] {\n  box-shadow: 0 0 1px #1aa080;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .ecom-slider[_ngcontent-%COMP%]:before {\n  transform: translateX(18px);\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-round[_ngcontent-%COMP%] {\n  border-radius: 34px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-round[_ngcontent-%COMP%]:before {\n  border-radius: 50%;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:disabled    + .ecom-slider[_ngcontent-%COMP%] {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-add-field-row[_ngcontent-%COMP%] {\n  margin: 0 5px;\n  justify-content: flex-end;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-add-field-btn[_ngcontent-%COMP%] {\n  background-color: #800020;\n  height: auto;\n  color: white;\n  padding: 8px 28px;\n  border-radius: 5px;\n  border: none;\n  white-space: nowrap;\n  cursor: pointer;\n  font-family: urbanist;\n  font-weight: 600;\n  font-size: 13px;\n  transition: background-color 0.3s ease;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-add-field-btn[_ngcontent-%COMP%]:hover {\n  background-color: #a00030;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-save-btn[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: white;\n  padding: 8px 20px;\n  border-radius: 5px;\n  border: none;\n  font-family: urbanist;\n  font-weight: 600;\n  font-size: 14px;\n  cursor: pointer;\n  transition: background-color 0.3s ease;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-save-btn[_ngcontent-%COMP%]:hover {\n  background-color: #a00030;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-cancel-btn[_ngcontent-%COMP%] {\n  background-color: #C6C6C6;\n  color: #4E4E4E;\n  padding: 8px 20px;\n  border-radius: 5px;\n  border: none;\n  font-family: urbanist;\n  font-weight: 600;\n  font-size: 14px;\n  cursor: pointer;\n  transition: background-color 0.3s ease;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-cancel-btn[_ngcontent-%COMP%]:hover {\n  background-color: #b0b0b0;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-technical-info-container[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 12px;\n  border-radius: 10px;\n  background-color: #f9f9f9;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-technical-info-header[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 16px;\n  padding: 0 0 5px 0;\n  margin-bottom: 2px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-header-label[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 600;\n  font-size: 14px;\n  color: #4e4e4e;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-form-array-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-technical-info-item[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 16px;\n  padding: 0;\n  margin: 0;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-form-group[_ngcontent-%COMP%] {\n  position: relative;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-key-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  padding-right: 32px;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-key-group-no-label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  position: relative;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-key-group[_ngcontent-%COMP%]   .ecom-input-box[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-remove-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 12px;\n  top: 46px;\n  margin: 0;\n  cursor: pointer;\n  color: #800020;\n  font-size: 18px;\n  transform: translateY(-50%);\n  vertical-align: middle;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-remove-icon[_ngcontent-%COMP%]:hover {\n  color: #a00030;\n}\n.ecom-integration-modal[_ngcontent-%COMP%]   .ecom-error[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 4px;\n  font-size: 12px;\n  color: #d93025;\n  font-family: urbanist;\n}\n.tech-single-select-hint[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 8px 0 4px 0;\n  padding: 8px 14px;\n  background-color: #fff8e1;\n  border-left: 4px solid #f9a825;\n  border-radius: 4px;\n  font-size: 13px;\n  color: #6d5000;\n  font-family: urbanist;\n  font-weight: 500;\n}\n.tech-single-select-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #f9a825;\n  font-size: 15px;\n  flex-shrink: 0;\n}\n.card-img-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  width: 60px;\n  height: 60px;\n  flex-shrink: 0;\n}\n.card-img-wrapper[_ngcontent-%COMP%]   .img-skeleton-shimmer[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  border-radius: 8px;\n  background:\n    linear-gradient(\n      90deg,\n      #ececec 25%,\n      #d8d8d8 50%,\n      #ececec 75%);\n  background-size: 200% 100%;\n  animation: _ngcontent-%COMP%_card-img-shimmer 1.4s infinite;\n  z-index: 1;\n}\n.card-img-wrapper[_ngcontent-%COMP%]   .card-img-load[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  width: 60px;\n  height: 60px;\n  object-fit: contain;\n  opacity: 0;\n  transition: opacity 0.35s ease;\n}\n.card-img-wrapper[_ngcontent-%COMP%]   .card-img-load.img-loaded[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n@keyframes _ngcontent-%COMP%_card-img-shimmer {\n  from {\n    background-position: -200% 0;\n  }\n  to {\n    background-position: 200% 0;\n  }\n}\n.no-integrations-placeholder[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px dashed #e0e0e0;\n  border-radius: 12px;\n  padding: 40px 20px;\n  margin: 20px 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.3s ease;\n}\n.no-integrations-placeholder[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 48px;\n  color: #b0bec5;\n  margin-bottom: 16px;\n  animation: _ngcontent-%COMP%_pulse 2s infinite ease-in-out;\n}\n.no-integrations-placeholder[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-family: "urbanist", sans-serif;\n  font-size: 16px;\n  font-weight: 600;\n  color: #78909c;\n  margin: 0;\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0% {\n    transform: scale(1);\n    opacity: 0.5;\n  }\n  50% {\n    transform: scale(1.05);\n    opacity: 0.8;\n  }\n  100% {\n    transform: scale(1);\n    opacity: 0.5;\n  }\n}\n.tech-save-warning-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  background-color: #fff8e1;\n  border-left: 4px solid #f9a825;\n  border-radius: 6px;\n  font-size: 13.5px;\n  color: #6d5000;\n  font-family: urbanist;\n  font-weight: 500;\n  margin-top: 15px;\n  margin-bottom: 10px;\n}\n.tech-save-warning-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #f9a825;\n  font-size: 16px;\n  flex-shrink: 0;\n}\n/*# sourceMappingURL=technical-info.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TechnicalInfoComponent, { className: "TechnicalInfoComponent", filePath: "src\\app\\hotel-enrollment-tabview\\technical-info\\technical-info.component.ts", lineNumber: 32 });
})();

// src/app/hotel-enrollment-tabview/hotel-enrollment-tabview.component.ts
var _c02 = (a0, a1) => ({ "background-color": a0, "color": a1 });
function HotelEnrollmentTabviewComponent_div_6_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "div", 31);
    \u0275\u0275element(2, "i", 32);
    \u0275\u0275text(3, " \xA0");
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5, "Note:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " Please save your changes in each respective tab; otherwise, your changes will be lost. ");
    \u0275\u0275elementEnd()();
  }
}
function HotelEnrollmentTabviewComponent_div_6_li_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 33)(1, "a", 34);
    \u0275\u0275listener("click", function HotelEnrollmentTabviewComponent_div_6_li_4_Template_a_click_1_listener() {
      const i_r3 = \u0275\u0275restoreView(_r2).index;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.goToTab(i_r3));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const title_r5 = ctx.$implicit;
    const i_r3 = ctx.index;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r3.currentTab === i_r3);
    \u0275\u0275propertyInterpolate("id", title_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", title_r5, " ");
  }
}
function HotelEnrollmentTabviewComponent_div_6_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "p", 36);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" NOTE : Your payment was cancelled. ", ctx_r3.paymentDone ? "Please click the due payment button in the header to retry the payment process." : "Please click 'Save & Continue' to retry the payment process.", " ");
  }
}
function HotelEnrollmentTabviewComponent_div_6_button_6_img_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 40);
  }
}
function HotelEnrollmentTabviewComponent_div_6_button_6_img_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 41);
  }
}
function HotelEnrollmentTabviewComponent_div_6_button_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 37);
    \u0275\u0275template(1, HotelEnrollmentTabviewComponent_div_6_button_6_img_1_Template, 1, 0, "img", 38)(2, HotelEnrollmentTabviewComponent_div_6_button_6_img_2_Template, 1, 0, "img", 39);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction2(4, _c02, ctx_r3.paymentStatusInfo.isPaid ? "#d5efdb" : "#FFECEC", ctx_r3.paymentStatusInfo.isPaid ? "#30A75F" : "#FF0000"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.paymentStatusInfo.isPaid);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r3.paymentStatusInfo.isPaid);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r3.paymentStatusInfo.text, " ");
  }
}
function HotelEnrollmentTabviewComponent_div_6_p_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1, "Your application has been received and is currently under review by our team.");
    \u0275\u0275elementEnd();
  }
}
function HotelEnrollmentTabviewComponent_div_6_p_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "We\u2019re verifying your details to ensure a smooth onboarding experience.");
    \u0275\u0275elementEnd();
  }
}
function HotelEnrollmentTabviewComponent_div_6_p_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "Once your account is approved, you\u2019ll be able to access all available features.");
    \u0275\u0275elementEnd();
  }
}
function HotelEnrollmentTabviewComponent_div_6_div_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 43)(2, "div", 44)(3, "div", 45);
    \u0275\u0275element(4, "img", 46);
    \u0275\u0275elementStart(5, "h5", 47);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 47);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "h3", 48);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 49)(12, "button", 50);
    \u0275\u0275listener("click", function HotelEnrollmentTabviewComponent_div_6_div_42_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onContinue());
    });
    \u0275\u0275text(13, "Ok");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx_r3.isFirstPayment ? "Membership ID Created Successfully" : "Payment Successful", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.isFirstPayment ? "We are verifying your account and will update you soon. Thank you for your patience!" : "Your payment has been processed successfully. Thank you!", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.customerdata == null ? null : ctx_r3.customerdata.customer_member_id);
  }
}
function HotelEnrollmentTabviewComponent_div_6_div_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "h3");
    \u0275\u0275text(2, "Settings");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "This is the content for the Settings tab.");
    \u0275\u0275elementEnd()();
  }
}
function HotelEnrollmentTabviewComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275template(1, HotelEnrollmentTabviewComponent_div_6_div_1_Template, 7, 0, "div", 7);
    \u0275\u0275elementStart(2, "div", 8)(3, "ul", 9);
    \u0275\u0275template(4, HotelEnrollmentTabviewComponent_div_6_li_4_Template, 3, 4, "li", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, HotelEnrollmentTabviewComponent_div_6_div_5_Template, 3, 1, "div", 11)(6, HotelEnrollmentTabviewComponent_div_6_button_6_Template, 4, 7, "button", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 13)(8, "div", 14)(9, "app-office-details", 15);
    \u0275\u0275listener("continue", function HotelEnrollmentTabviewComponent_div_6_Template_app_office_details_continue_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.handleContinue());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 14)(11, "app-property-details1", 15);
    \u0275\u0275listener("continue", function HotelEnrollmentTabviewComponent_div_6_Template_app_property_details1_continue_11_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.handleContinue());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 14)(13, "app-technical-info", 16);
    \u0275\u0275listener("continue", function HotelEnrollmentTabviewComponent_div_6_Template_app_technical_info_continue_13_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.handleContinue());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 17)(15, "div", 18)(16, "h4");
    \u0275\u0275text(17, "Thank you for enrolling with ");
    \u0275\u0275elementStart(18, "span", 19);
    \u0275\u0275text(19, "GuestEzee");
    \u0275\u0275elementEnd();
    \u0275\u0275text(20, "!");
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, HotelEnrollmentTabviewComponent_div_6_p_21_Template, 2, 0, "p", 20)(22, HotelEnrollmentTabviewComponent_div_6_p_22_Template, 2, 0, "p", 21);
    \u0275\u0275elementStart(23, "div", 22)(24, "h5");
    \u0275\u0275text(25, "Your Login Credentials:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "p", 23)(27, "strong");
    \u0275\u0275text(28, "Email:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "p", 23)(31, "strong");
    \u0275\u0275text(32, "Password:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "p", 24);
    \u0275\u0275text(35, "Please keep these credentials safe.");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(36, HotelEnrollmentTabviewComponent_div_6_p_36_Template, 2, 0, "p", 21);
    \u0275\u0275elementStart(37, "div", 25)(38, "p", 26);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "span", 27);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(42, HotelEnrollmentTabviewComponent_div_6_div_42_Template, 14, 3, "div", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275template(43, HotelEnrollmentTabviewComponent_div_6_div_43_Template, 5, 0, "div", 29);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.customerStatus !== "approved");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r3.tabTitles);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.iscancelVisible);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.orderdata);
    \u0275\u0275advance(2);
    \u0275\u0275property("hidden", ctx_r3.currentTab !== 0);
    \u0275\u0275advance();
    \u0275\u0275property("paymentDone", ctx_r3.paymentDone);
    \u0275\u0275advance();
    \u0275\u0275property("hidden", ctx_r3.currentTab !== 1);
    \u0275\u0275advance();
    \u0275\u0275property("paymentDone", ctx_r3.paymentDone);
    \u0275\u0275advance();
    \u0275\u0275property("hidden", ctx_r3.currentTab !== 2);
    \u0275\u0275advance();
    \u0275\u0275property("paymentDone", ctx_r3.paymentDone)("parentLoaderDone", ctx_r3.parentLoaderDone);
    \u0275\u0275advance();
    \u0275\u0275property("hidden", ctx_r3.currentTab !== 3 || !ctx_r3.paymentDone);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", (ctx_r3.customerdata == null ? null : ctx_r3.customerdata.status) != "Approved" && (ctx_r3.customerdata == null ? null : ctx_r3.customerdata.status) != "approved");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r3.customerdata == null ? null : ctx_r3.customerdata.status) != "Approved" && (ctx_r3.customerdata == null ? null : ctx_r3.customerdata.status) != "approved");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx_r3.customerdata == null ? null : ctx_r3.customerdata.email, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.customerdata == null ? null : ctx_r3.customerdata.password_to_customer, " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", (ctx_r3.customerdata == null ? null : ctx_r3.customerdata.status) != "Approved" && (ctx_r3.customerdata == null ? null : ctx_r3.customerdata.status) != "approved");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Membership ID: ", ctx_r3.customerdata == null ? null : ctx_r3.customerdata.customer_member_id, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Account Status: ", ctx_r3.customerdata == null ? null : ctx_r3.customerdata.status, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.isVisible);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.currentTab === 6);
  }
}
var HotelEnrollmentTabviewComponent = class _HotelEnrollmentTabviewComponent {
  route;
  router;
  authTokenService;
  hotelenrollmentservice;
  loaderService;
  alertService;
  cdr;
  localService;
  technicalInfoService;
  hierarchyService;
  serviceDetails;
  loginService;
  sharedDataService;
  paymentHelperService;
  officeDetailsComp;
  propertyDetailsComp;
  technicalInfoComp;
  currentRoute$ = new BehaviorSubject("");
  hotelId = null;
  customerdata;
  orderdata;
  isHierarchyExist = false;
  isServiceExist = false;
  isTechnicalInfoExist = false;
  isOrderExist = false;
  orderIdFromUrl = null;
  customerIdFromUrl = null;
  static alreadyChecked = false;
  getCustomerData;
  callonce = true;
  idlistToDelete = [];
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  hasCheckedTabs = false;
  isReadyToRender = false;
  /** True after the full-page Hotels loader overlay is hidden; used so Technical Info doesn't show its loader at the same time. */
  parentLoaderDone = false;
  // Newly added
  tabTitles = [
    "Registered Office Details",
    "Property Details",
    // 'Services',
    // 'Hierarchy',
    "Technical Info",
    "Status"
  ];
  // Newlya dded & commented for submenu active
  // currentTab = 0;
  _currentTab = 0;
  get currentTab() {
    return this._currentTab;
  }
  set currentTab(value) {
    this._currentTab = value;
    this.sharedDataService.setTab(value);
  }
  // End for submenu active
  maxTabReached = 0;
  password;
  memberId = null;
  isVisible = false;
  iscancelVisible = false;
  // Newly added for password view/hide
  passwordFieldType = "password";
  isPasswordVisible = false;
  // Newly added for payment verification
  paymentDone = false;
  // Newly added for back navigation
  // Newly added for skip auto tab check
  // skipAutoTabCheck !: boolean;
  skipAutoTabCheck = false;
  hierarchyTab = false;
  customer;
  order;
  order_review;
  // Newly added for customer status(hint)
  customerStatus = "";
  paymentStatusInfo = { text: "Not Paid", isPaid: false };
  isFirstPayment = true;
  lastGeneratedInvoiceOrderId = null;
  ngOnInit() {
    this.memberId = this.localService.get("MemberId");
    const initParams = this.route.snapshot.queryParams;
    if (initParams["id"]) {
      this.orderIdFromUrl = initParams["id"];
    }
    if (initParams["customer_id"]) {
      this.customerIdFromUrl = initParams["customer_id"];
      const customerIdNum = Number(initParams["customer_id"]);
      if (!isNaN(customerIdNum) && customerIdNum > 0) {
        this.hotelId = customerIdNum;
      }
    }
    if (this.isPaymentRoute()) {
      this.localService.remove("loggedOut");
      this.isReadyToRender = true;
      this.isVisible = this.router.url.includes("confirmation");
      this.iscancelVisible = this.router.url.includes("cancellation");
      if (this.isVisible) {
        this.currentTab = 3;
      }
    }
    this.route.queryParams.subscribe((params) => {
      const customerId = params["customer_id"];
      if (customerId) {
        this.hotelId = Number(customerId);
        this.customerIdFromUrl = customerId;
      }
      if (params["id"]) {
        this.orderIdFromUrl = params["id"];
      }
    });
    this.route.paramMap.subscribe((params) => {
      const id = params.get("id");
      if (id) {
        this.hotelId = Number(id);
      }
    });
    this.route.queryParams.subscribe((params) => {
      const tabIndex = +params["tab"];
      const validTabIndex = !isNaN(tabIndex) && tabIndex >= 0 && tabIndex <= 3;
      if (!validTabIndex) {
        return;
      }
      if (tabIndex === 3) {
        this.hierarchyTab = true;
      }
      this.skipAutoTabCheck = true;
      this.isReadyToRender = true;
      this.goToTab(tabIndex, true);
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { tab: null },
        queryParamsHandling: "merge"
      });
    });
    const navigationEntries = performance.getEntriesByType("navigation");
    if (navigationEntries.length > 0) {
      const navType = navigationEntries[0].type;
      const loader = document.getElementById("loader-overlay");
      if (loader) {
        loader.classList.remove("d-none", "hide");
        setTimeout(() => {
          loader.classList.add("d-none", "hide");
          this.parentLoaderDone = true;
          this.cdr.detectChanges();
        }, 2e3);
      } else {
        this.parentLoaderDone = true;
      }
      this.localService.remove("loggedOut");
    }
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
      this.currentRoute$.next(event.urlAfterRedirects);
    });
    const currentUrl = this.router.url;
    const searchValue = "confirmation";
    this.getCustomerById().then(() => {
      this.getOrderById();
    }).catch((err) => {
    });
    this.password = this.localService.get("Password");
    this.router.events.subscribe((event) => {
    });
  }
  onBrowserBack(event) {
    if (this.router.url.includes("confirmation")) {
      window.history.pushState(null, "", window.location.href);
    }
  }
  constructor(route, router, authTokenService, hotelenrollmentservice, loaderService, alertService, cdr, localService, technicalInfoService, hierarchyService, serviceDetails, loginService, sharedDataService, paymentHelperService) {
    this.route = route;
    this.router = router;
    this.authTokenService = authTokenService;
    this.hotelenrollmentservice = hotelenrollmentservice;
    this.loaderService = loaderService;
    this.alertService = alertService;
    this.cdr = cdr;
    this.localService = localService;
    this.technicalInfoService = technicalInfoService;
    this.hierarchyService = hierarchyService;
    this.serviceDetails = serviceDetails;
    this.loginService = loginService;
    this.sharedDataService = sharedDataService;
    this.paymentHelperService = paymentHelperService;
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const currentUrl = event.url;
        this.isVisible = currentUrl.includes("confirmation");
        if (this.isVisible == true) {
          this.currentTab = 3;
          this.localService.set("CustomerType", "Customer");
          this.localService.remove("loggedOut");
          const currentUrl2 = this.router.url;
          this.route.queryParams.subscribe((params) => {
            let id = params["id"];
            let customerId = params["customer_id"];
            this.isReadyToRender = true;
            if (id && Number(id) !== this.lastGeneratedInvoiceOrderId) {
              this.lastGeneratedInvoiceOrderId = Number(id);
              const invoicePayload = {
                order_id: Number(id),
                domain_name: DOMAIN_NAME,
                user_id: String(USER_ID)
              };
              this.hotelenrollmentservice.invoiceGenerator(invoicePayload).subscribe((invoiceResp) => {
                if (invoiceResp && invoiceResp.success === 1 && invoiceResp.status_code === 200) {
                } else {
                }
              }, (invoiceErr) => {
                console.error("Error generating invoice:", invoiceErr);
              });
            }
            if (!currentUrl2.includes("/hotel-registration/confirmation")) {
              try {
                if (window.history && window.history.replaceState) {
                  const params2 = new URLSearchParams();
                  if (id) {
                    params2.set("id", id);
                  }
                  if (customerId) {
                    params2.set("customer_id", customerId);
                  }
                  const query = params2.toString();
                  window.history.replaceState({}, "", "/hotel-registration/confirmation" + (query ? "?" + query : ""));
                }
              } catch (e) {
                console.error("Failed to canonicalize confirmation URL", e);
              }
            }
          });
          const loader = document.getElementById("loader-overlay");
          if (loader) {
            loader.classList.add("hide");
            setTimeout(() => loader.remove(), 300);
          }
        }
      }
      this.router.events.subscribe((event2) => {
        if (event2 instanceof NavigationEnd) {
          const currentUrl = event2.url;
          this.iscancelVisible = currentUrl.includes("cancellation");
          this.route.queryParams.subscribe((params) => {
            this.hotelId = params["customer_id"] ? Number(params["customer_id"]) : this.hotelId;
          });
        }
      });
    });
  }
  // async goToTab(index: number) {
  //   this.callonce = false;
  //   this.handleAsyncClick();
  //   const formComponents = [
  //     this.officeDetailsComp,
  //     this.propertyDetailsComp
  //   ];
  //   // Step 1: Validate form tabs
  //   let firstInvalidTabIndex = -1;
  //   for (let i = 0; i < formComponents.length; i++) {
  //     const comp = formComponents[i];
  //     if (!comp || typeof comp.isFormValid !== 'function' || !comp.isFormValid()) {
  //       firstInvalidTabIndex = i;
  //       break;
  //     }
  //   }
  //   // Step 2: If form tabs are valid, check async flags
  //   if (firstInvalidTabIndex === -1) {
  //     await this.getServiceByIdAsync();
  //     await this.checkIfHierarchyExists();
  //     await this.getTechnicalInfoByIdAsync();
  //     const boolFlags = [
  //       this.isServiceExist,        // Tab 2 (index 2)
  //       this.isHierarchyExist,      // Tab 3 (index 3)
  //       this.isTechnicalInfoExist,  // Tab 4 (index 4)
  //       this.isOrderExist           // Tab 5 (index 5)
  //     ];
  //     for (let i = 0; i < boolFlags.length; i++) {
  //       if (!boolFlags[i]) {
  //         firstInvalidTabIndex = i + formComponents.length; // convert to actual tab index
  //         break;
  //       }
  //     }
  //   }
  //   // Step 3: Allow navigation only up to the first invalid tab
  //   if (firstInvalidTabIndex === -1 || index <= firstInvalidTabIndex) {
  //     this.currentTab = index;
  //     //console.log(`✅ Navigated to tab ${index}`);
  //   } else {
  //     this.currentTab = firstInvalidTabIndex;
  //     //console.warn(`⛔ Cannot access tab ${index} before completing tab ${firstInvalidTabIndex}`);
  //   }
  //   //console.log("Current Tab:", this.currentTab);
  // }
  goToTab(index, force = false) {
    return __async(this, null, function* () {
      if (!this.hotelId) {
        this.hotelId = Number(this.localService.get("UserId"));
      }
      this.memberId = this.localService.get("MemberId");
      if (force) {
        this.currentTab = index;
        return;
      } else {
        let requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          extras: {
            find: this.isPaymentRoute() ? { id: Number(this.hotelId) } : { customer_member_id: this.memberId }
          }
        };
        this.hotelenrollmentservice.getLoginCustomerById(requestBody).subscribe((resp) => {
          this.loaderService.emitComplete();
          if (resp) {
            this.customerdata = resp.result.data[0];
            this.getCustomerData = resp.result.data[0];
            if (index == 0) {
              this.currentTab = 0;
              setTimeout(() => this.propertyDetailsComp?.refreshData(), 100);
            }
            if (index == 1) {
              if (this.getCustomerData.is_office_details_exists == false || this.getCustomerData.is_office_details_exists == void 0) {
                this.currentTab = 0;
                this.alertService.error("Please fill the Registered Office Details", this.options);
              } else {
                this.currentTab = 1;
                setTimeout(() => this.propertyDetailsComp?.refreshData(), 100);
              }
            }
            if (index == 2) {
              if (this.getCustomerData.is_office_details_exists == false || this.getCustomerData.is_office_details_exists == void 0) {
                this.currentTab = 0;
                this.alertService.error("Please fill the Registered Office Details", this.options);
              } else if (this.getCustomerData.is_property_details_exists == false || this.getCustomerData.is_property_details_exists == void 0) {
                this.currentTab = 1;
                this.alertService.error("Please fill the Property Details", this.options);
              } else {
                this.currentTab = 2;
                setTimeout(() => this.technicalInfoComp?.refreshData(), 100);
              }
            }
            if (index == 3) {
              if (this.getCustomerData.is_office_details_exists == false || this.getCustomerData.is_office_details_exists == void 0) {
                this.currentTab = 0;
                this.alertService.error("Please fill the Registered Office Details", this.options);
              } else if (this.getCustomerData.is_property_details_exists == false || this.getCustomerData.is_property_details_exists == void 0) {
                this.currentTab = 1;
                this.alertService.error("Please fill the Property Details", this.options);
              } else if (this.getCustomerData.is_technical_info_exists == false || this.getCustomerData.is_technical_info_exists == void 0) {
                this.currentTab = 2;
                this.alertService.error("Please save the technical Info", this.options);
              } else if (this.getCustomerData.is_technical_info_exists == true && this.getCustomerData.is_property_details_exists == true && this.getCustomerData.is_office_details_exists == true && !this.paymentDone) {
                this.currentTab = 2;
                this.alertService.error('Please click "Save and Continue" to proceed with payment', this.options);
              } else if (this.getCustomerData.is_technical_info_exists == true && this.getCustomerData.is_property_details_exists == true && this.getCustomerData.is_office_details_exists == true && this.paymentDone) {
                this.currentTab = 3;
              }
            }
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
        });
      }
    });
  }
  isPaymentRoute() {
    const url = this.router.url.toLowerCase();
    return url.includes("confirmation") || url.includes("cancellation");
  }
  // Newly commented for payment status check (original logic)
  getOrderById_original() {
    this.memberId = this.localService.get("MemberId");
    let findObj = this.isPaymentRoute() || this.hotelId && !isNaN(Number(this.hotelId)) ? { customer_id: Number(this.hotelId) } : { customer_member_id: this.memberId };
    let formatJson = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: (
          // {
          // id: Number(this.parameters['id'])
          // Newly added for getting customer id for customer type
          // customer_id: this.hotelId
          // customer_member_id: this.memberId
          findObj
        )
        // }
      },
      "pagination": false,
      /* "paginationDetails": {
        "limit": 0,
        "pageSize": 10
      }, */
      "sorting": true,
      "sortingDetails": {
        "sortfield": "",
        "sortorder": -1
      }
    };
    this.hotelenrollmentservice.orderDetailsGetById(formatJson).subscribe((resp) => __async(this, null, function* () {
      this.loaderService.emitComplete();
      if (resp && resp.result.data.length > 0) {
        const confirmedOrders = resp.result.data.filter((order) => order.status === "Order Confirmed" || order.status === "Confirmed");
        this.orderdata = confirmedOrders[0] || resp.result.data[0];
        this.isFirstPayment = confirmedOrders.length <= 1;
        this.isOrderExist = confirmedOrders.length > 0;
        this.paymentDone = this.isOrderExist;
        this.localService.set("paymentDone", this.paymentDone);
        let shouldUpdateOrder = false;
        let isPaymentProcessed = false;
        let paymentProcessedInstallment = null;
        if (confirmedOrders.length === 1 && confirmedOrders[0].send_sms === true) {
          this.sendMessage(this.customerdata);
          this.sendStatusMessage(this.customerdata);
          this.orderdata.send_sms = false;
          shouldUpdateOrder = true;
        }
        const queryParams = this.route.snapshot.queryParams;
        const orderIdFromUrl = queryParams["id"];
        const customerIdFromUrl = queryParams["customer_id"];
        if (this.router.url.includes("confirmation") && orderIdFromUrl && customerIdFromUrl) {
          let isAlreadyProcessed = false;
          const sessionStorageKey = `processed_confirmation_${orderIdFromUrl}`;
          try {
            isAlreadyProcessed = sessionStorage.getItem(sessionStorageKey) === "true";
          } catch (e) {
            console.error("sessionStorage access failed", e);
          }
          try {
            if (window.history && window.history.replaceState) {
              window.history.replaceState({}, "", window.location.pathname);
            }
          } catch (e) {
            console.error("Failed to strip query parameters from URL", e);
          }
          if (isAlreadyProcessed) {
          } else {
            try {
              sessionStorage.setItem(sessionStorageKey, "true");
            } catch (e) {
              console.error("sessionStorage write failed", e);
            }
            const allCycles = this.orderdata.payment_split || [];
            let nextUnpaidCycleIndex = allCycles.findIndex((cycle) => cycle.installments.some((inst) => inst.status === "Not Paid"));
            if (nextUnpaidCycleIndex !== -1) {
              const nextCycle = allCycles[nextUnpaidCycleIndex];
              const nextUnpaidIndex = nextCycle.installments.findIndex((inst) => inst.status === "Not Paid");
              const nextInstallment = nextCycle.installments[nextUnpaidIndex];
              nextInstallment.status = "Paid";
              nextInstallment.paid_date_time = (/* @__PURE__ */ new Date()).toISOString();
              this.orderdata.subscription_end_date = nextInstallment.subscription_end_date;
              let nextUnpaidInstallment = nextCycle.installments.find((inst) => inst.status === "Not Paid");
              if (!nextUnpaidInstallment) {
                const futureCycle = allCycles.slice(nextUnpaidCycleIndex + 1).find((c) => c.installments.some((inst) => inst.status === "Not Paid"));
                nextUnpaidInstallment = futureCycle?.installments.find((inst) => inst.status === "Not Paid") || nextInstallment;
              }
              this.orderdata.order_review.order_summary = {
                sub_total: Number(nextUnpaidInstallment.sub_total.toFixed(2)),
                tax: Number(nextUnpaidInstallment.tax.toFixed(2)),
                order_total_amount: Number(nextUnpaidInstallment.order_total_amount.toFixed(2))
              };
              shouldUpdateOrder = true;
              isPaymentProcessed = true;
              paymentProcessedInstallment = nextInstallment;
            }
          }
        } else {
          try {
            const keysToRemove = [];
            for (let i = 0; i < sessionStorage.length; i++) {
              const sessionKey = sessionStorage.key(i);
              if (sessionKey && sessionKey.startsWith("processed_confirmation_")) {
                keysToRemove.push(sessionKey);
              }
            }
            keysToRemove.forEach((k) => sessionStorage.removeItem(k));
          } catch (e) {
            console.error("sessionStorage cleanup failed", e);
          }
        }
        if (shouldUpdateOrder) {
          const orderPayload = JSON.parse(JSON.stringify(this.orderdata));
          delete orderPayload._id;
          delete orderPayload.id;
          orderPayload.payment_split?.forEach((cycle) => {
            delete cycle._id;
            cycle.installments?.forEach((inst) => delete inst._id);
          });
          const orderUpdateData = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: { order_creation: orderPayload },
            extras: { find: { id: this.orderdata.id } }
          };
          this.hotelenrollmentservice.orderUpsert(orderUpdateData).subscribe((orderResp) => __async(this, null, function* () {
            if (orderResp.success === 1) {
              if (isPaymentProcessed && paymentProcessedInstallment) {
                const customerUpdateData = {
                  domain_name: DOMAIN_NAME,
                  user_id: USER_ID,
                  extras: { find: { id: this.customerdata.id } },
                  payload: {
                    customer_update: {
                      payment_split: this.orderdata.payment_split,
                      subscription_end_date: paymentProcessedInstallment.subscription_end_date
                    }
                  }
                };
                this.hotelenrollmentservice.updateCustomerFcm(customerUpdateData).subscribe((custRes) => {
                  if (custRes.success === 1) {
                  } else
                    console.error("Failed to update customer", custRes.message);
                });
                const enablePayload = {
                  domain_name: DOMAIN_NAME,
                  user_id: USER_ID,
                  extras: {
                    find: {
                      member_id: this.orderdata.customer_member_id || this.customerdata?.customer_member_id || this.localService.get("MemberId")
                    }
                  }
                };
                this.hotelenrollmentservice.enableHotel(enablePayload).subscribe({
                  next: (enableRes) => {
                    if (enableRes.success === 1 && enableRes.status_code === 200) {
                    } else {
                      console.error("Failed to enable hotel after payment:", enableRes.message);
                    }
                  },
                  error: (err) => {
                    console.error("Error enabling hotel after payment:", err);
                  }
                });
                const targetMemberId = this.orderdata.customer_member_id || this.customerdata?.customer_member_id || this.localService.get("MemberId");
                if (targetMemberId) {
                  const customerReq = {
                    domain_name: DOMAIN_NAME,
                    user_id: USER_ID,
                    extras: {
                      find: {
                        customer_member_id: targetMemberId
                      }
                    }
                  };
                  this.hotelenrollmentservice.getLoginCustomerById(customerReq).subscribe({
                    next: (custGetRes) => {
                      const custDoc = custGetRes?.result?.data?.[0];
                      if (custDoc && custDoc.is_active === false) {
                        const customerDeactivateUpdate = {
                          domain_name: DOMAIN_NAME,
                          user_id: 1,
                          payload: {
                            customer_update: {
                              is_active: true,
                              inactive_remark: "",
                              inactive_type: ""
                            }
                          },
                          extras: {
                            find: {
                              id: custDoc.id
                            }
                          }
                        };
                        this.hotelenrollmentservice.updateCustomercFcmToken(customerDeactivateUpdate).subscribe({
                          next: (updateRes) => {
                            if (updateRes.success === 1) {
                            } else {
                              console.error("Failed to update customer is_active status:", updateRes.message);
                            }
                          },
                          error: (err) => {
                            console.error("Error updating customer is_active status:", err);
                          }
                        });
                      }
                    },
                    error: (err) => {
                      console.error("Error fetching customer by customer_member_id:", err);
                    }
                  });
                }
                yield this.updateHeaderPayNowButton();
              }
            } else {
              console.error("Failed to update order in consolidated call", orderResp.message);
            }
          }), (err) => {
            console.error("Error in consolidated order update", err);
          });
        }
        const memberId = this.orderdata.customer_member_id;
        this.localService.set("MemberId", memberId);
      } else {
        this.orderdata = null;
        this.isOrderExist = false;
        this.paymentDone = false;
        this.localService.set("paymentDone", false);
      }
      this.updatePaymentStatusInfo();
      this.checkNavigationAndActivateTab();
    }), (err) => {
      this.loaderService.emitComplete();
      this.orderdata = null;
      this.isOrderExist = false;
      this.paymentDone = false;
      this.localService.set("paymentDone", false);
      if (err.error?.statusCode === 403 && !this.isPaymentRoute()) {
        this.router.navigate([`/login`], { skipLocationChange: false });
      }
      this.updatePaymentStatusInfo();
      this.checkNavigationAndActivateTab();
    });
  }
  // Newly added for payment status check
  getOrderById() {
    this.memberId = this.localService.get("MemberId");
    let findObj = this.isPaymentRoute() || this.hotelId && !isNaN(Number(this.hotelId)) ? { customer_id: Number(this.hotelId) } : { customer_member_id: this.memberId };
    let formatJson = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: (
          // {
          // id: Number(this.parameters['id'])
          // Newly added for getting customer id for customer type
          // customer_id: this.hotelId
          // customer_member_id: this.memberId
          findObj
        )
        // }
      },
      "pagination": false,
      /* "paginationDetails": {
        "limit": 0,
        "pageSize": 10
      }, */
      "sorting": true,
      "sortingDetails": {
        "sortfield": "",
        "sortorder": -1
      }
    };
    this.hotelenrollmentservice.orderDetailsGetById(formatJson).subscribe((resp) => __async(this, null, function* () {
      this.loaderService.emitComplete();
      if (resp && resp.result.data.length > 0) {
        const confirmedOrders = resp.result.data.filter((order) => order.status === "Order Confirmed" || order.status === "Confirmed");
        this.orderdata = confirmedOrders[0] || resp.result.data[0];
        this.isFirstPayment = confirmedOrders.length <= 1;
        this.isOrderExist = confirmedOrders.length > 0;
        this.paymentDone = this.isOrderExist;
        this.localService.set("paymentDone", this.paymentDone);
        let shouldUpdateOrder = false;
        let isPaymentProcessed = false;
        let paymentProcessedInstallment = null;
        if (this.isPaymentRoute() && confirmedOrders.length === 1 && confirmedOrders[0].send_sms === true) {
          this.sendMessage(this.customerdata);
          this.sendStatusMessage(this.customerdata);
          this.orderdata.send_sms = false;
          shouldUpdateOrder = true;
        }
        let orderIdFromUrl = this.orderIdFromUrl;
        const customerIdFromUrl = this.customerIdFromUrl || this.hotelId;
        if (this.router.url.includes("confirmation") && customerIdFromUrl && !orderIdFromUrl) {
          const latestPaid = (resp.result.data || []).filter((order) => (order.status === "Order Confirmed" || order.status === "Confirmed") && String(order.payment_status || order.payment?.payment_status || "").toLowerCase() === "paid").sort((a, b) => Number(b.id) - Number(a.id))[0];
          if (latestPaid?.id) {
            orderIdFromUrl = String(latestPaid.id);
            this.orderIdFromUrl = orderIdFromUrl;
          }
        }
        if (this.router.url.includes("confirmation") && orderIdFromUrl && customerIdFromUrl) {
          let isAlreadyProcessed = false;
          const sessionStorageKey = `processed_confirmation_${orderIdFromUrl}`;
          try {
            isAlreadyProcessed = sessionStorage.getItem(sessionStorageKey) === "true";
          } catch (e) {
            console.error("sessionStorage access failed", e);
          }
          try {
            if (window.history && window.history.replaceState) {
              const url = new URL(window.location.href);
              url.searchParams.delete("id");
              window.history.replaceState({}, "", url.pathname + url.search);
            }
          } catch (e) {
            console.error("Failed to strip order ID from URL", e);
          }
          if (isAlreadyProcessed) {
          } else {
            try {
              sessionStorage.setItem(sessionStorageKey, "true");
            } catch (e) {
              console.error("sessionStorage write failed", e);
            }
            const paidOrder = (resp.result.data || []).find((order) => this.sameOrderId(order?.id, orderIdFromUrl));
            if (paidOrder) {
              this.orderdata = paidOrder;
            }
            const coveredInstallment = this.applyPaidAmountToSplit(this.orderdata);
            if (coveredInstallment) {
              yield this.applyRoomPricingSubscriptionEnd(this.orderdata, (resp.result.data || []).filter((order) => !this.sameOrderId(order?.id, this.orderdata?.id) && (order.status === "Order Confirmed" || order.status === "Confirmed")));
              coveredInstallment.subscription_end_date = this.orderdata.subscription_end_date;
              shouldUpdateOrder = true;
              isPaymentProcessed = true;
              paymentProcessedInstallment = coveredInstallment;
            }
          }
        } else if (!this.router.url.includes("confirmation")) {
          try {
            const keysToRemove = [];
            for (let i = 0; i < sessionStorage.length; i++) {
              const sessionKey = sessionStorage.key(i);
              if (sessionKey && sessionKey.startsWith("processed_confirmation_")) {
                keysToRemove.push(sessionKey);
              }
            }
            keysToRemove.forEach((k) => sessionStorage.removeItem(k));
          } catch (e) {
            console.error("sessionStorage cleanup failed", e);
          }
        }
        if (shouldUpdateOrder) {
          const orderPayload = JSON.parse(JSON.stringify(this.orderdata));
          delete orderPayload._id;
          delete orderPayload.id;
          const paymentSplitSnapshot = JSON.parse(JSON.stringify(orderPayload.payment_split || []));
          orderPayload.payment_split?.forEach((cycle) => {
            delete cycle._id;
            cycle.installments?.forEach((inst) => delete inst._id);
          });
          const orderUpdateData = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: { order_creation: orderPayload },
            extras: { find: { id: this.orderdata.id } }
          };
          this.hotelenrollmentservice.orderUpsert(orderUpdateData).subscribe((orderResp) => __async(this, null, function* () {
            if (orderResp.success === 1) {
              if (isPaymentProcessed && paymentProcessedInstallment) {
                const customerUpdateData = {
                  domain_name: DOMAIN_NAME,
                  user_id: USER_ID,
                  extras: { find: { id: this.customerdata.id } },
                  payload: {
                    customer_update: {
                      payment_split: paymentSplitSnapshot,
                      subscription_end_date: paymentProcessedInstallment.subscription_end_date
                    }
                  }
                };
                this.hotelenrollmentservice.updateCustomerFcm(customerUpdateData).subscribe((custRes) => {
                  if (custRes.success === 1) {
                  } else
                    console.error("Failed to update customer", custRes.message);
                });
                const enablePayload = {
                  domain_name: DOMAIN_NAME,
                  user_id: USER_ID,
                  extras: {
                    find: {
                      member_id: this.orderdata.customer_member_id || this.customerdata?.customer_member_id || this.localService.get("MemberId")
                    }
                  }
                };
                this.hotelenrollmentservice.enableHotel(enablePayload).subscribe({
                  next: (enableRes) => {
                    if (enableRes.success === 1 && enableRes.status_code === 200) {
                    } else {
                      console.error("Failed to enable hotel after payment:", enableRes.message);
                    }
                  },
                  error: (err) => {
                    console.error("Error enabling hotel after payment:", err);
                  }
                });
                const targetMemberId = this.orderdata.customer_member_id || this.customerdata?.customer_member_id || this.localService.get("MemberId");
                if (targetMemberId) {
                  const customerReq = {
                    domain_name: DOMAIN_NAME,
                    user_id: USER_ID,
                    extras: {
                      find: {
                        customer_member_id: targetMemberId
                      }
                    }
                  };
                  this.hotelenrollmentservice.getLoginCustomerById(customerReq).subscribe({
                    next: (custGetRes) => {
                      const custDoc = custGetRes?.result?.data?.[0];
                      if (custDoc && custDoc.is_active === false) {
                        const customerDeactivateUpdate = {
                          domain_name: DOMAIN_NAME,
                          user_id: 1,
                          payload: {
                            customer_update: {
                              is_active: true,
                              inactive_remark: "",
                              inactive_type: ""
                            }
                          },
                          extras: {
                            find: {
                              id: custDoc.id
                            }
                          }
                        };
                        this.hotelenrollmentservice.updateCustomercFcmToken(customerDeactivateUpdate).subscribe({
                          next: (updateRes) => {
                            if (updateRes.success === 1) {
                            } else {
                              console.error("Failed to update customer is_active status:", updateRes.message);
                            }
                          },
                          error: (err) => {
                            console.error("Error updating customer is_active status:", err);
                          }
                        });
                      }
                    },
                    error: (err) => {
                      console.error("Error fetching customer by customer_member_id:", err);
                    }
                  });
                }
                yield this.updateHeaderPayNowButton();
              }
            } else {
              console.error("Failed to update order in consolidated call", orderResp.message);
            }
          }), (err) => {
            console.error("Error in consolidated order update", err);
          });
        }
        const memberId = this.orderdata.customer_member_id;
        this.localService.set("MemberId", memberId);
      } else {
        this.orderdata = null;
        this.isOrderExist = false;
        this.paymentDone = false;
        this.localService.set("paymentDone", false);
      }
      this.updatePaymentStatusInfo();
      this.checkNavigationAndActivateTab();
    }), (err) => {
      this.loaderService.emitComplete();
      this.orderdata = null;
      this.isOrderExist = false;
      this.paymentDone = false;
      this.localService.set("paymentDone", false);
      if (err.error.statusCode === 403) {
        this.router.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
      } else {
      }
      this.updatePaymentStatusInfo();
      this.checkNavigationAndActivateTab();
    });
  }
  // updateHeaderPayNowButton() {
  //   if (!this.orderdata || !this.orderdata.payment_split) {
  //     this.technicalInfoService.updatePayNowButton(false, false);
  //     return;
  //   }
  //   const paymentSplit = this.orderdata.payment_split;
  //   const totalInstallments = paymentSplit.length;
  //   if (totalInstallments <= 1) {
  //     this.technicalInfoService.updatePayNowButton(false, false);
  //     return;
  //   }
  //   const nextUnpaidIndex = paymentSplit.findIndex((p: any) => p.status === "Not Paid");
  //   // Show button only after first installment
  //   if (nextUnpaidIndex <= 0) {
  //     this.technicalInfoService.updatePayNowButton(false, false);
  //     return;
  //   }
  //   // Enable button only 20 days before subscription_end_date
  //   const prevInstallment = paymentSplit[nextUnpaidIndex - 1];
  //   const [day, month, year] = prevInstallment.subscription_end_date.split('-').map(Number);
  //   const subEndDate = new Date(year, month - 1, day);
  //   const today = new Date();
  //   // const enableDate = new Date(subEndDate);
  //   // enableDate.setDate(enableDate.getDate() - 20);
  //   const enableDate = new Date(2025, 9, 3);
  //   console.log('enableDate', enableDate);
  //   const showButton = true;
  //   console.log('showButton', showButton);
  //   const enabled = today >= enableDate;
  //   console.log('enabled', enabled);
  //   const installmentText = `Pay Installment ${nextUnpaidIndex + 1} of ${totalInstallments}`;
  //   console.log('installmentText', installmentText);
  //   // Persist button state
  //   this.localService.set('State', JSON.stringify({ show: showButton, enabled, installmentText }));
  //   console.log('payNowButtonState', this.localService.get('payNowButtonState'));
  //   this.technicalInfoService.updatePayNowButton(showButton, enabled, installmentText);
  // }
  // updateHeaderPayNowButton() {
  //   if (!this.orderdata || !this.orderdata.payment_split) {
  //     this.technicalInfoService.updatePayNowButton(false, false);
  //     return;
  //   }
  //   const allCycles: any[] = this.orderdata.payment_split;
  //   let nextUnpaidCycleIndex = allCycles.findIndex(cycle =>
  //     cycle.installments.some((inst: any) => inst.status === "Not Paid")
  //   );
  //   console.log('nextUnpaidCycleIndex', nextUnpaidCycleIndex);
  //   if (nextUnpaidCycleIndex === -1) {
  //     // All paid
  //     this.technicalInfoService.updatePayNowButton(false, false);
  //     this.localService.remove('payNowButtonState');
  //     return;
  //   }
  //   const nextCycle = allCycles[nextUnpaidCycleIndex];
  //   console.log('nextCycle', nextCycle);
  //   const nextUnpaidIndex = nextCycle.installments.findIndex((inst: any) => inst.status === "Not Paid");
  //   console.log('nextUnpaidIndex', nextUnpaidIndex);
  //   const totalInstallments = nextCycle.installments.length;
  //   console.log('totalInstallments', totalInstallments);
  //   if (nextUnpaidIndex <= 0) {
  //     this.technicalInfoService.updatePayNowButton(false, false);
  //     return;
  //   }
  //   // Enable button 20 days before previous installment's end date
  //   const prevInstallment = nextCycle.installments[nextUnpaidIndex - 1];
  //   const [day, month, year] = prevInstallment.subscription_end_date.split('-').map(Number);
  //   const subEndDate = new Date(year, month - 1, day);
  //   const today = new Date();
  //   // const enableDate = new Date(subEndDate);
  //   // enableDate.setDate(enableDate.getDate() - 20);
  //   const enableDate = new Date(2025, 9, 3);
  //   console.log('enableDate', enableDate);
  //   const showButton = true;
  //   const enabled = today >= enableDate;
  //   //  Added cycle name for clarity
  //   const cycleName = nextCycle.name ? this.capitalizeFirstLetter(nextCycle.name) : 'Installment';
  //   const installmentText = `${cycleName} - Installment ${nextUnpaidIndex + 1} of ${totalInstallments}`;
  //   // const installmentText = `Pay Installment ${nextUnpaidIndex + 1} of ${totalInstallments}`;
  //   console.log('installmentText', installmentText);
  //   this.localService.set('payNowButtonState', JSON.stringify({ show: showButton, enabled, installmentText }));
  //   console.log('payNowButtonState', this.localService.get('payNowButtonState'));
  //   this.technicalInfoService.updatePayNowButton(showButton, enabled, installmentText);
  // }
  // updateHeaderPayNowButton() {
  //   if (!this.orderdata || !this.orderdata.payment_split) {
  //     this.technicalInfoService.updatePayNowButton(false, false);
  //     return;
  //   }
  //   const allCycles: any[] = this.orderdata.payment_split;
  //   // Find first unpaid cycle
  //   let nextUnpaidCycleIndex = allCycles.findIndex(cycle =>
  //     cycle.installments.some((inst: any) => inst.status === "Not Paid")
  //   );
  //   console.log('nextUnpaidCycleIndex', nextUnpaidCycleIndex);
  //   // CASE 1: All installments paid — allow new payment cycle creation
  //   if (nextUnpaidCycleIndex === -1) {
  //     const showButton = true;
  //     const enabled = true;
  //     const installmentText = "Start New Payment Cycle";
  //     this.localService.set('payNowButtonState', JSON.stringify({ show: showButton, enabled, installmentText }));
  //     this.technicalInfoService.updatePayNowButton(showButton, enabled, installmentText);
  //     // console.log("All installments paid. Showing 'Start New Payment Cycle' button.");
  //     return;
  //   }
  //   // CASE 2: Some installments unpaid — continue normal flow
  //   const nextCycle = allCycles[nextUnpaidCycleIndex];
  //   console.log('nextCycle', nextCycle);
  //   const nextUnpaidIndex = nextCycle.installments.findIndex(
  //     (inst: any) => inst.status === "Not Paid"
  //   );
  //   console.log('nextUnpaidIndex', nextUnpaidIndex);
  //   const totalInstallments = nextCycle.installments.length;
  //   console.log('totalInstallments', totalInstallments);
  //   if (nextUnpaidIndex <= 0) {
  //     this.technicalInfoService.updatePayNowButton(false, false);
  //     return;
  //   }
  //   // Enable button 20 days before previous installment end date
  //   const prevInstallment = nextCycle.installments[nextUnpaidIndex - 1];
  //   console.log('prev Installment:', prevInstallment);
  //   const [day, month, year] = prevInstallment.subscription_end_date.split('-').map(Number);
  //   console.log('day, month, year', day, month, year);
  //   const subEndDate = new Date(year, month - 1, day);
  //   console.log('Sub end Date', subEndDate);
  //   const today = new Date();
  //   const enableDate = new Date(subEndDate);
  //   console.log('enableDate before format', enableDate);
  //   enableDate.setDate(enableDate.getDate() - 20); // 20 days before due date
  //   // const enableDate = new Date(2025, 9, 3);
  //   console.log('enableDate', enableDate);
  //   const showButton = true;
  //   const enabled = today >= enableDate;
  //   const cycleName = nextCycle.name
  //     ? this.capitalizeFirstLetter(nextCycle.name)
  //     : 'Installment';
  //   const installmentText = `${cycleName} - Installment ${nextUnpaidIndex + 1} of ${totalInstallments}`;
  //   const buttonState = { show: showButton, enabled, installmentText };
  //   this.localService.set('payNowButtonState', JSON.stringify(buttonState));
  //   this.technicalInfoService.updatePayNowButton(showButton, enabled, installmentText);
  //   console.log('Pay Now Button:', buttonState);
  // }
  sameOrderId(orderId, urlId) {
    const left = String(orderId ?? "").split("-")[0];
    const right = String(urlId ?? "").split("-")[0];
    return !!left && left === right;
  }
  toCents(value) {
    const amount = Number(value);
    if (!Number.isFinite(amount)) {
      return 0;
    }
    return Math.round((amount + Number.EPSILON) * 100);
  }
  fromCents(cents) {
    return Number((cents / 100).toFixed(2));
  }
  parseSubscriptionDate(value) {
    const parts = String(value || "").split("-").map(Number);
    if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part) || part <= 0)) {
      return null;
    }
    return new Date(parts[2], parts[1] - 1, parts[0]);
  }
  formatSubscriptionDate(date) {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    return `${day}-${month}-${date.getFullYear()}`;
  }
  addMonths(date, months) {
    const next = new Date(date.getFullYear(), date.getMonth(), 1);
    next.setMonth(next.getMonth() + months);
    const lastDay = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();
    next.setDate(Math.min(date.getDate(), lastDay));
    return next;
  }
  addDays(date, days) {
    const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    next.setDate(next.getDate() + days);
    return next;
  }
  daysBetween(start, end) {
    const ms = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate()) - Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
    return Math.max(0, Math.round(ms / 864e5));
  }
  cycleStep(name) {
    const key = (name || "").toLowerCase();
    if (key.includes("half")) {
      return { count: 2, months: 6 };
    }
    if (key === "full" || key.includes("annual") || key.includes("yearly")) {
      return { count: 1, months: 12 };
    }
    return { count: 4, months: 3 };
  }
  findNextUnpaidInstallment(cycles) {
    for (let cycleIndex = 0; cycleIndex < cycles.length; cycleIndex++) {
      const cycle = cycles[cycleIndex];
      const installments = cycle?.installments || [];
      const index = installments.findIndex((inst) => inst?.status === "Not Paid");
      if (index !== -1) {
        return { cycle, cycleIndex, installment: installments[index], index };
      }
    }
    return null;
  }
  installmentPeriodStart(cycles, cycleIndex, installmentIndex, periodEnd) {
    if (installmentIndex > 0) {
      return this.parseSubscriptionDate(cycles[cycleIndex].installments[installmentIndex - 1]?.subscription_end_date);
    }
    for (let index = cycleIndex - 1; index >= 0; index--) {
      const installments = cycles[index]?.installments || [];
      if (installments.length) {
        return this.parseSubscriptionDate(installments[installments.length - 1]?.subscription_end_date);
      }
    }
    if (!periodEnd) {
      return null;
    }
    return this.addMonths(periodEnd, -this.cycleStep(cycles[cycleIndex]?.name).months);
  }
  fullInstallmentTemplate(cycles) {
    const counts = /* @__PURE__ */ new Map();
    const add = (total, sub, tax) => {
      const cents = this.toCents(total);
      if (cents <= 0) {
        return;
      }
      const existing = counts.get(cents);
      if (existing) {
        existing.count += 1;
      } else {
        counts.set(cents, { count: 1, sub: this.toCents(sub), tax: this.toCents(tax) });
      }
    };
    cycles.forEach((cycle) => {
      const installments = cycle?.installments || [];
      installments.forEach((inst, index) => {
        add(inst?.order_total_amount, inst?.sub_total, inst?.tax);
        const next = installments[index + 1];
        if (!next) {
          return;
        }
        const endA = this.parseSubscriptionDate(inst?.subscription_end_date);
        const endB = this.parseSubscriptionDate(next?.subscription_end_date);
        if (endA && endB && endB > endA) {
          add(Number(inst.order_total_amount) + Number(next.order_total_amount), Number(inst.sub_total) + Number(next.sub_total), Number(inst.tax) + Number(next.tax));
        }
      });
    });
    let best = null;
    counts.forEach((value, cents) => {
      if (!best || value.count > best.count || value.count === best.count && cents > best.cents) {
        best = { cents, count: value.count, sub: value.sub, tax: value.tax };
      }
    });
    if (!best) {
      return null;
    }
    const chosen = best;
    return {
      sub_total: this.fromCents(chosen.sub),
      tax: this.fromCents(chosen.tax),
      order_total_amount: this.fromCents(chosen.cents)
    };
  }
  appendNextYearCycle(cycles) {
    const lastCycle = cycles[cycles.length - 1];
    const template = this.fullInstallmentTemplate(cycles);
    const installments = lastCycle?.installments || [];
    const anchor = this.parseSubscriptionDate(installments[installments.length - 1]?.subscription_end_date);
    if (!lastCycle || !template || !anchor || template.order_total_amount <= 0) {
      return false;
    }
    if (cycles.length >= 20) {
      return false;
    }
    const step = this.cycleStep(lastCycle.name);
    const nextInstallments = [];
    for (let index = 1; index <= step.count; index++) {
      nextInstallments.push({
        status: "Not Paid",
        sub_total: template.sub_total,
        tax: template.tax,
        order_total_amount: template.order_total_amount,
        subscription_end_date: this.formatSubscriptionDate(this.addMonths(anchor, step.months * index))
      });
    }
    cycles.push({
      name: lastCycle.name,
      installments: nextInstallments
    });
    return true;
  }
  splitPartialInstallment(cycles, cycleIndex, installmentIndex, paidCents, paidAt) {
    const cycle = cycles[cycleIndex];
    const installment = cycle.installments[installmentIndex];
    const dueCents = this.toCents(installment.order_total_amount);
    const subCents = this.toCents(installment.sub_total);
    const periodEnd = this.parseSubscriptionDate(installment.subscription_end_date);
    const periodStart = this.installmentPeriodStart(cycles, cycleIndex, installmentIndex, periodEnd);
    const totalDays = Math.max(1, periodStart && periodEnd ? this.daysBetween(periodStart, periodEnd) : 1);
    let coveredDays = Math.round(totalDays * paidCents / dueCents);
    if (coveredDays < 1) {
      coveredDays = 1;
    }
    if (totalDays > 1 && coveredDays >= totalDays) {
      coveredDays = totalDays - 1;
    }
    const validUntil = periodStart ? this.addDays(periodStart, coveredDays) : periodEnd;
    let paidSubCents = Math.round(subCents * paidCents / dueCents);
    if (paidSubCents > paidCents) {
      paidSubCents = paidCents;
    }
    const paidTaxCents = paidCents - paidSubCents;
    const remainCents = dueCents - paidCents;
    let remainSubCents = subCents - paidSubCents;
    if (remainSubCents < 0) {
      remainSubCents = 0;
    }
    if (remainSubCents > remainCents) {
      remainSubCents = remainCents;
    }
    const paidSlice = {
      status: "Paid",
      sub_total: this.fromCents(paidSubCents),
      tax: this.fromCents(paidTaxCents),
      order_total_amount: this.fromCents(paidCents),
      subscription_end_date: validUntil ? this.formatSubscriptionDate(validUntil) : installment.subscription_end_date,
      paid_date_time: paidAt
    };
    cycle.installments.splice(installmentIndex, 1, paidSlice, {
      status: "Not Paid",
      sub_total: this.fromCents(remainSubCents),
      tax: this.fromCents(remainCents - remainSubCents),
      order_total_amount: this.fromCents(remainCents),
      subscription_end_date: installment.subscription_end_date
    });
    return paidSlice;
  }
  applyPaidAmountToSplit(order) {
    const paidAmount = Number(order?.order_review?.order_summary?.order_total_amount);
    const cycles = order?.payment_split;
    if (!cycles?.length || !Number.isFinite(paidAmount) || paidAmount <= 0) {
      return null;
    }
    let remainingCents = this.toCents(paidAmount);
    const paidAt = (/* @__PURE__ */ new Date()).toISOString();
    let lastPaid = null;
    let guard = 0;
    while (remainingCents > 0 && guard < 80) {
      guard += 1;
      const next = this.findNextUnpaidInstallment(cycles);
      if (!next) {
        if (!this.appendNextYearCycle(cycles)) {
          break;
        }
        continue;
      }
      const dueCents = this.toCents(next.installment.order_total_amount);
      if (dueCents <= 0) {
        break;
      }
      if (remainingCents >= dueCents) {
        next.installment.status = "Paid";
        next.installment.paid_date_time = paidAt;
        lastPaid = next.installment;
        remainingCents -= dueCents;
        continue;
      }
      lastPaid = this.splitPartialInstallment(cycles, next.cycleIndex, next.index, remainingCents, paidAt);
      remainingCents = 0;
    }
    if (!lastPaid) {
      return null;
    }
    order.subscription_end_date = lastPaid.subscription_end_date;
    return lastPaid;
  }
  /**
   * First confirmed registration payment keeps its installment end date.
   * Later payments extend coverage from the prior end date using RoomPricing per-day cost.
   */
  applyRoomPricingSubscriptionEnd(order, priorConfirmedOrders) {
    return __async(this, null, function* () {
      if (!order || !priorConfirmedOrders?.length) {
        return;
      }
      const priorSorted = [...priorConfirmedOrders].sort((a, b) => Number(a.id) - Number(b.id));
      const baseEnd = priorSorted[priorSorted.length - 1]?.subscription_end_date || priorSorted[0]?.subscription_end_date;
      if (!baseEnd) {
        return;
      }
      try {
        const roomPricing = yield this.paymentHelperService.getRoomPricing();
        const customer = this.customerdata || order.customer;
        const perDay = this.paymentHelperService.getPerDayCost(customer, roomPricing);
        const paidAmount = Number(order?.order_review?.order_summary?.order_total_amount || 0);
        const extended = this.paymentHelperService.extendSubscriptionEndDate(baseEnd, paidAmount, perDay);
        if (extended) {
          order.subscription_end_date = extended;
        }
      } catch (err) {
        console.error("RoomPricing subscription end calculation failed", err);
      }
    });
  }
  updateHeaderPayNowButton() {
    return __async(this, null, function* () {
      if (!this.orderdata || !this.orderdata.payment_split) {
        this.technicalInfoService.updatePayNowButton(false, false);
        return;
      }
      const allCycles = this.orderdata.payment_split;
      let nextUnpaidCycleIndex = allCycles.findIndex((cycle) => cycle.installments.some((inst) => inst.status === "Not Paid"));
      let lastRelevantInstallment;
      if (nextUnpaidCycleIndex === -1) {
        const lastCycle = allCycles[allCycles.length - 1];
        lastRelevantInstallment = lastCycle.installments[lastCycle.installments.length - 1];
      } else {
        const nextCycle = allCycles[nextUnpaidCycleIndex];
        const nextUnpaidIndex = nextCycle.installments.findIndex((inst) => inst.status === "Not Paid");
        lastRelevantInstallment = nextUnpaidIndex > 0 ? nextCycle.installments[nextUnpaidIndex - 1] : null;
      }
      if (!lastRelevantInstallment) {
        this.technicalInfoService.updatePayNowButton(false, false);
        return;
      }
      let payNowDays = 0;
      try {
        const userRequest = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          extras: {
            find: {
              id: 1
            }
          }
        };
        const userResp = yield firstValueFrom(this.hotelenrollmentservice.postApiCall(userRequest, ENDPOINTS.GET_USERS_BY_ID));
        if (userResp?.success === 1 && userResp?.result?.data?.[0]) {
          const userData = userResp.result.data[0];
          if (userData.pay_now_days !== void 0 && userData.pay_now_days !== null) {
            payNowDays = Number(userData.pay_now_days);
          }
        } else {
        }
      } catch (err) {
        console.error("Error fetching pay_now_days, falling back to 20:", err);
      }
      const [day, month, year] = lastRelevantInstallment.subscription_end_date.split("-").map(Number);
      const subEndDate = new Date(year, month - 1, day);
      const enableDate = new Date(subEndDate);
      enableDate.setDate(enableDate.getDate() - payNowDays);
      const today = /* @__PURE__ */ new Date();
      today.setHours(0, 0, 0, 0);
      subEndDate.setHours(0, 0, 0, 0);
      const enabled = today >= enableDate;
      const overdue = today > subEndDate;
      let installmentText = "Start New Payment Cycle";
      if (nextUnpaidCycleIndex !== -1) {
        const totalInstallments = allCycles[nextUnpaidCycleIndex].installments.length;
        const nextUnpaidIndex = allCycles[nextUnpaidCycleIndex].installments.findIndex((inst) => inst.status === "Not Paid");
        const cycleName = allCycles[nextUnpaidCycleIndex].name || "Installment";
        const nextUnpaid = allCycles[nextUnpaidCycleIndex].installments[nextUnpaidIndex];
        const nextAmount = Number(nextUnpaid?.order_total_amount || 0);
        installmentText = overdue ? `Pay Now - Next \u20B9${nextAmount.toFixed(2)}` : `${this.capitalizeFirstLetter(cycleName)} - Installment ${nextUnpaidIndex + 1} of ${totalInstallments}`;
      } else if (overdue) {
        installmentText = "Pay Now - Subscription Expired";
      }
      const showButton = true;
      this.localService.set("payNowButtonState", JSON.stringify({ show: showButton, enabled, installmentText, overdue }));
      this.technicalInfoService.updatePayNowButton(showButton, enabled, installmentText, overdue);
    });
  }
  capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  updatePaymentStatusInfo() {
    if (!this.orderdata) {
      this.paymentStatusInfo = { text: "Not Paid", isPaid: false };
      return;
    }
    const overallStatus = this.orderdata.status;
    if (overallStatus !== "Order Confirmed" && overallStatus !== "Confirmed") {
      this.paymentStatusInfo = { text: "Not Paid", isPaid: false };
      return;
    }
    const allCycles = this.orderdata.payment_split || [];
    const orderPaymentStatus = String(this.orderdata.payment_status || this.orderdata.payment?.payment_status || "").toLowerCase();
    const orderIsPaid = orderPaymentStatus === "paid";
    let coverageEndDate = null;
    let hasPaidInstallment = false;
    let hasUnpaidInstallment = false;
    for (const cycle of allCycles) {
      for (const inst of cycle?.installments || []) {
        if (inst?.status === "Paid") {
          hasPaidInstallment = true;
          coverageEndDate = inst.subscription_end_date || coverageEndDate;
        } else if (inst?.status === "Not Paid") {
          hasUnpaidInstallment = true;
        }
      }
    }
    if (!coverageEndDate && (orderIsPaid || hasPaidInstallment)) {
      coverageEndDate = this.orderdata.subscription_end_date || null;
    }
    if (!coverageEndDate && orderIsPaid) {
      coverageEndDate = this.orderdata.subscription_end_date || allCycles[0]?.installments?.[0]?.subscription_end_date || null;
    }
    if (!coverageEndDate) {
      this.paymentStatusInfo = { text: "Not Paid", isPaid: false };
      return;
    }
    const expiryDate = this.parseSubscriptionDate(coverageEndDate);
    if (!expiryDate) {
      this.paymentStatusInfo = {
        text: orderIsPaid || hasPaidInstallment ? "Paid" : "Not Paid",
        isPaid: orderIsPaid || hasPaidInstallment
      };
      return;
    }
    const today = /* @__PURE__ */ new Date();
    expiryDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    if (today <= expiryDate) {
      this.paymentStatusInfo = { text: "Paid", isPaid: true };
      return;
    }
    this.paymentStatusInfo = {
      text: hasUnpaidInstallment ? "Not Paid (Overdue)" : "Not Paid",
      isPaid: false
    };
  }
  getOrderByIdAsync() {
    return new Promise((resolve, reject) => {
      let findObj = this.isPaymentRoute() ? { customer_id: Number(this.hotelId) } : { customer_member_id: this.memberId };
      const formatJson = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // id: Number(this.parameters['id'])
            // Newly added for getting customer id for customer type
            // customer_id: this.hotelId
            // customer_member_id: this.memberId
            findObj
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
      this.hotelenrollmentservice.orderDetailsGetById(formatJson).subscribe((resp) => {
        this.loaderService.emitComplete();
        const data = resp?.result?.data;
        if (data && data.length > 0) {
          if (data.status == "Order Confirmed" || data.status == "Confirmed") {
            this.isOrderExist = true;
          }
          const memberId = this.orderdata.customer_member_id;
          this.localService.set("MemberId", memberId);
          resolve(true);
        } else {
          this.isOrderExist = false;
          resolve(false);
        }
      }, (err) => {
        this.loaderService.emitComplete();
        if (err.error?.statusCode === 403) {
          this.router.navigate([`/login`], { skipLocationChange: false });
        } else {
        }
        resolve(false);
      });
    });
  }
  // ngAfterViewInit() {
  //   this.checkAndActivateInvalidTab();
  // }
  ngAfterViewInit() {
  }
  handleContinue() {
    this.maxTabReached = Math.max(this.maxTabReached, this.currentTab + 1);
    this.currentTab++;
    this.localService.set("maxTabReached", this.maxTabReached);
    this.localService.set("currentTab", this.currentTab);
    if (this.currentTab === 2) {
      setTimeout(() => this.technicalInfoComp?.refreshData(), 100);
    }
  }
  // checkAndActivateInvalidTab() {
  //   //console.log("Checking tabs...");
  // const loader = document.getElementById('loader-overlay');
  //   //console.log(loader, "loader12")
  //   if (loader) {
  //     //console.log("Checking tabs... loader");
  //     loader.classList.add('hide');
  //     setTimeout(() => loader.classList.add('d-none')); // immediately hides
  //   }
  //   const components = [
  //     this.officeDetailsComp,
  //     this.propertyDetailsComp,
  //   ];
  //   let allValid = true;
  //   for (let i = 0; i < components.length; i++) {
  //     const comp = components[i];
  //     //console.log(`Component ${i}`, comp);
  //     if (comp && typeof comp.isFormValid === 'function') {
  //       //console.log(`isFormValid function exists on component ${i}`);
  //       const valid = comp.isFormValid();
  //       //console.log(`Form valid status of component ${i}:`, valid);
  //       if (!valid) {
  //         this.currentTab = i;
  //         //console.log('Setting current tab to', this.currentTab);
  //         allValid = false;
  //         return;
  //       }
  //     } else {
  //       //console.warn(`isFormValid method NOT found on component at index ${i}`);
  //       allValid = false;
  //       return;
  //     }
  //   }
  //   if (allValid) {
  //     //console.log("All forms are valid. Proceeding to call APIs...");
  //     this.runSequentialChecks().then(() => {
  //       if (this.isServiceExist && this.isHierarchyExist && this.isTechnicalInfoExist && this.isOrderExist) {
  //         //console.log("✅ All checks passed. Navigating to tab 5.");
  //         this.currentTab = 5;
  //       }
  //       else if (this.isServiceExist && this.isHierarchyExist && this.isTechnicalInfoExist) {
  //         //console.log("✅ All checks passed. Navigating to tab 5.");
  //         this.currentTab = 4;
  //       }
  //     });
  //   }
  //   // if(this.isTechnicalInfoExist==true){
  //   //   this.currentTab=5;
  //   // }
  //   // window.addEventListener('load', () => {
  //   // });
  // }
  checkAndActivateInvalidTab() {
    if (this.getCustomerData.is_office_details_exists == false || this.getCustomerData.is_office_details_exists == void 0) {
      this.currentTab = 0;
      this.alertService.error("Please fill the Registered Office Details", this.options);
    } else if (this.getCustomerData.is_property_details_exists == false || this.getCustomerData.is_property_details_exists == void 0) {
      this.currentTab = 1;
      this.alertService.error("Please fill the Property Details", this.options);
    } else if (this.getCustomerData.is_technical_info_exists == false || this.getCustomerData.is_technical_info_exists == void 0) {
      this.currentTab = 2;
    } else if (this.getCustomerData.is_technical_info_exists == true && this.getCustomerData.is_hierarchy_exists == true && this.getCustomerData.is_service_exists == true && this.getCustomerData.is_property_details_exists == true && this.getCustomerData.is_office_details_exists == true && this.getCustomerData.customer_member_id != void 0) {
      this.currentTab = 3;
    }
  }
  checkNavigationAndActivateTab() {
    const isConfirmation = this.router.url.includes("confirmation");
    const isCancellation = this.router.url.includes("cancellation");
    if (isCancellation) {
      this.isReadyToRender = true;
      this.currentTab = 2;
      return;
    }
    const navigationEntries = performance.getEntriesByType("navigation");
    if (navigationEntries.length > 0) {
      const navType = navigationEntries[0].type;
      if (!isConfirmation) {
        if (!this.skipAutoTabCheck) {
          this.checkAndActivateInvalidTabOnLoad();
        } else {
          this.isReadyToRender = true;
        }
      }
    } else {
      this.isReadyToRender = true;
    }
  }
  checkAndActivateInvalidTabOnLoad() {
    return __async(this, null, function* () {
      if (!this.getCustomerData) {
        this.isReadyToRender = true;
        this.cdr.detectChanges();
        return;
      }
      if (this.getCustomerData.is_office_details_exists == false || this.getCustomerData.is_office_details_exists == void 0) {
        this.currentTab = 0;
      } else if (this.getCustomerData.is_property_details_exists == false || this.getCustomerData.is_property_details_exists == void 0) {
        this.currentTab = 1;
      } else if (this.getCustomerData.is_technical_info_exists == false || this.getCustomerData.is_technical_info_exists == void 0) {
        this.currentTab = 2;
      } else if (this.getCustomerData.is_technical_info_exists == true && this.getCustomerData.is_property_details_exists == true && this.getCustomerData.is_office_details_exists == true && this.paymentDone) {
        this.currentTab = 3;
      } else if (this.getCustomerData.is_technical_info_exists == true && this.getCustomerData.is_property_details_exists == true && this.getCustomerData.is_office_details_exists == true) {
        this.currentTab = 2;
      }
      const loader1 = document.getElementById("loader-overlay");
      this.isReadyToRender = true;
      if (loader1) {
      }
    });
  }
  getCustomerById() {
    this.memberId = this.localService.get("MemberId");
    const routeId = this.route.snapshot.paramMap.get("id");
    if (routeId && !isNaN(Number(routeId))) {
      this.hotelId = Number(routeId);
    }
    const queryCustomerId = Number(this.customerIdFromUrl || this.route.snapshot.queryParams["customer_id"] || this.hotelId || 0);
    if ((!this.hotelId || isNaN(Number(this.hotelId))) && queryCustomerId > 0) {
      this.hotelId = queryCustomerId;
    }
    let findObj = this.isPaymentRoute() || this.hotelId && !isNaN(Number(this.hotelId)) ? { id: Number(this.hotelId) } : { customer_member_id: this.memberId };
    return new Promise((resolve, reject) => {
      if (!findObj.id && !findObj.customer_member_id) {
        this.isReadyToRender = true;
        this.cdr.detectChanges();
        reject(new Error("No customer id available"));
        return;
      }
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: findObj
        }
      };
      this.hotelenrollmentservice.getLoginCustomerById(requestBody).subscribe((resp) => {
        this.loaderService.emitComplete();
        const row = resp?.result?.data?.[0];
        if (row) {
          this.applyCustomerRow(row);
          resolve();
        } else if (findObj.id && this.memberId) {
          const retryBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            extras: { find: { customer_member_id: this.memberId } }
          };
          this.hotelenrollmentservice.getLoginCustomerById(retryBody).subscribe({
            next: (retryResp) => {
              const retryRow = retryResp?.result?.data?.[0];
              if (retryRow) {
                this.applyCustomerRow(retryRow);
                if (!this.isPaymentRoute()) {
                  this.router.navigate(["/edit-new-hotel", retryRow.id], { replaceUrl: true });
                }
                resolve();
              } else {
                this.isReadyToRender = true;
                this.cdr.detectChanges();
                reject(new Error("No customer data found"));
              }
            },
            error: () => {
              this.isReadyToRender = true;
              this.cdr.detectChanges();
              reject(new Error("No customer data found"));
            }
          });
        } else {
          this.isReadyToRender = true;
          this.cdr.detectChanges();
          reject(new Error("No customer data found"));
        }
      }, (err) => {
        this.loaderService.emitComplete();
        this.isReadyToRender = true;
        this.cdr.detectChanges();
        if (err.error?.statusCode === 403 && !this.isPaymentRoute()) {
          this.alertService.error("Session Time Out! Please login Again", this.options);
          this.router.navigate([`/login`], { skipLocationChange: false });
        } else if (err.error?.message && !this.isPaymentRoute()) {
          this.alertService.error(err.error.message, this.options);
        } else if (!this.isPaymentRoute()) {
          this.alertService.error("Something bad happened. Please try again!", this.options);
        }
        reject(err);
      });
    });
  }
  applyCustomerRow(row) {
    this.customerdata = row;
    this.getCustomerData = row;
    this.hotelId = row.id;
    const existingType = this.localService.get("CustomerType");
    if (existingType !== "Staff") {
      this.localService.set("CustomerType", "Customer");
    }
    this.localService.remove("loggedOut");
    this.customerStatus = this.customerdata.status;
    if (this.customerdata.customer_member_id) {
      this.memberId = this.customerdata.customer_member_id;
      this.localService.set("MemberId", this.memberId);
    }
    if (this.isPaymentRoute()) {
      this.localService.set("roleId", this.customerdata.role_id);
    }
  }
  onContinue() {
    this.isVisible = false;
    this.router.navigate(["/edit-new-hotel", this.hotelId], { skipLocationChange: false });
  }
  getServiceByIdAsync() {
    return new Promise((resolve, reject) => {
      const checkExistingServiceAvailbility = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // Newly added for getting customer id for customer type
            // customer_id: Number(this.localService.get('UserId')) != 0 ? Number(this.localService.get('UserId')) : this.hotelId
            member_id: this.memberId
          }
        }
      };
      this.serviceDetails.getAllServices(checkExistingServiceAvailbility).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp.result?.data?.length > 0) {
          this.isServiceExist = true;
          resolve(true);
        } else {
          this.isServiceExist = false;
          resolve(false);
        }
      }, (err) => {
        this.loaderService.emitComplete();
        this.handleCommonError(err);
        resolve(false);
      });
    });
  }
  checkIfHierarchyExists() {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // Newly added for getting customer id for customer type
            // customer_id: this.hotelId
            member_id: this.memberId
          }
        }
      };
      this.hierarchyService.getAllHierarchy(requestBody).subscribe((resp) => {
        const length = resp?.result?.data?.length || 0;
        if (resp.result?.data?.length > 0) {
          this.isHierarchyExist = true;
        }
        resolve(this.isHierarchyExist);
      }, (err) => {
        this.handleCommonError(err);
        resolve(false);
      });
    });
  }
  getTechnicalInfoByIdAsync() {
    return new Promise((resolve, reject) => {
      const request = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // Newly added for getting customer id for customer type
            // customer_id: Number(this.localService.get('UserId')) != 0 ? Number(this.localService.get('UserId')) : this.hotelId
            member_id: this.memberId
          }
        }
      };
      this.technicalInfoService.getAllTechnicalInfo(request).subscribe((resp) => {
        this.loaderService.emitComplete();
        const length = resp?.result?.data?.length || 0;
        this.isTechnicalInfoExist = length > 0;
        resolve(this.isTechnicalInfoExist);
      }, (err) => {
        this.loaderService.emitComplete();
        this.handleCommonError(err);
        resolve(false);
      });
    });
  }
  handleCommonError(err) {
    if (err.error?.statusCode === 403) {
      this.alertService.error("Session Time Out! Please login Again", this.options);
      this.router.navigate(["/login"], { skipLocationChange: false });
    } else if (err.error?.message) {
      this.alertService.error(err.error.message, this.options);
    } else {
      this.alertService.error("Something bad happened. Please try again!", this.options);
    }
  }
  /**
   * Runs all sequential checks: service, hierarchy, technical info, and order.
   * If any of them does not exist, it sets the current tab to the next one in
   * the sequence and returns.
   * If all exist, it logs a success message and returns.
   */
  runSequentialChecks() {
    return __async(this, null, function* () {
      const serviceExists = yield this.getServiceByIdAsync();
      if (!serviceExists) {
        this.currentTab = 2;
        return;
      }
      const hierarchyExists = yield this.checkIfHierarchyExists();
      if (!hierarchyExists) {
        this.currentTab = 3;
        return;
      }
      const techInfoExists = yield this.getTechnicalInfoByIdAsync();
      if (!techInfoExists) {
        this.currentTab = 4;
        return;
      }
      const orderExists = yield this.getOrderByIdAsync();
      if (!orderExists) {
        this.currentTab = 5;
        return;
      }
    });
  }
  runSequentialChecksNav() {
    return __async(this, null, function* () {
      const validationResults = [];
      const serviceExists = yield this.getServiceByIdAsync();
      validationResults.push(serviceExists);
      if (!serviceExists) {
        this.currentTab = 2;
        return;
      }
      const hierarchyExists = yield this.checkIfHierarchyExists();
      validationResults.push(hierarchyExists);
      if (!hierarchyExists) {
        this.currentTab = 3;
        return;
      }
      const techInfoExists = yield this.getTechnicalInfoByIdAsync();
      validationResults.push(techInfoExists);
      if (!techInfoExists) {
        this.currentTab = 4;
        return;
      }
    });
  }
  showLoader() {
    const loader = document.getElementById("loader-overlay");
    if (loader) {
      loader.classList.remove("d-none");
      loader.classList.remove("hide");
    }
  }
  hideLoader() {
    const loader = document.getElementById("loader-overlay");
    if (loader) {
      loader.classList.add("d-none");
      loader.classList.add("hide");
    }
  }
  handleAsyncClick() {
    return __async(this, null, function* () {
      this.showLoader();
      try {
        yield new Promise((resolve) => setTimeout(resolve, 2e3));
      } finally {
        this.hideLoader();
      }
    });
  }
  sendMessage(customerData) {
    const payload = {
      "domain_name": "https://www.guestezee.com",
      "customer_member_id": customerData.customer_member_id,
      "templateCode": "enrollment",
      "user_id": 1
      /*   OrganizationId: 30,
        Mobile: customerData.phone_number */
    };
    this.hotelenrollmentservice.sendSMS(payload).subscribe({
      next: (res) => {
        if (res && res.success === 1) {
          this.updateCustomerWelcomeSms(customerData.id);
        } else {
        }
      },
      error: (err) => {
        console.error("Email API error:", err);
      }
    });
  }
  updateCustomerWelcomeSms(customerId) {
    return __async(this, null, function* () {
      const updateBody = {
        domain_name: "https://www.guestezee.com",
        user_id: USER_ID,
        extras: {
          find: {
            id: customerId
          }
        },
        payload: {
          customer_update: {
            send_welcome_sms: true
          }
        }
      };
      return yield new Promise((resolve) => {
        this.hotelenrollmentservice.updateCustomercFcmToken(updateBody).subscribe((resp) => {
          if (resp.success === 1 && resp.status_code === 200) {
            resolve(true);
          } else {
            console.error("Failed to update customer welcome sms status:", resp?.message);
            resolve(false);
          }
        }, (err) => {
          console.error("Error updating customer welcome sms status:", err);
          resolve(false);
        });
      });
    });
  }
  sendStatusMessage(customerData) {
    const payload = {
      "domain_name": "https://www.guestezee.com",
      "user_id": 1,
      "customer_member_id": customerData.customer_member_id,
      "templateCode": "pending"
    };
    this.hotelenrollmentservice.sendPendingSMS(payload).subscribe({
      next: (res) => {
      },
      error: (err) => {
        console.error("Email API error:", err);
      }
    });
  }
  static \u0275fac = function HotelEnrollmentTabviewComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HotelEnrollmentTabviewComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(TechnicalInfoService), \u0275\u0275directiveInject(HierarchyService), \u0275\u0275directiveInject(ServiceDetailService), \u0275\u0275directiveInject(LoginService), \u0275\u0275directiveInject(SharedDataService), \u0275\u0275directiveInject(PaymentHelperService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HotelEnrollmentTabviewComponent, selectors: [["app-hotel-enrollment-tabview"]], viewQuery: function HotelEnrollmentTabviewComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(OfficeDetailsComponent, 5);
      \u0275\u0275viewQuery(PropertyDetails1Component, 5);
      \u0275\u0275viewQuery(TechnicalInfoComponent, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.officeDetailsComp = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.propertyDetailsComp = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.technicalInfoComp = _t.first);
    }
  }, hostBindings: function HotelEnrollmentTabviewComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("popstate", function HotelEnrollmentTabviewComponent_popstate_HostBindingHandler($event) {
        return ctx.onBrowserBack($event);
      }, false, \u0275\u0275resolveWindow);
    }
  }, inputs: { isVisible: "isVisible" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 7, vars: 1, consts: [[1, "main"], [1, "centered-container", 2, "background", "white"], ["id", "loader-overlay", 1, "position-fixed", "top-0", "start-0", "w-100", "h-100", "d-flex", "justify-content-center", "align-items-center", "hide", 2, "background-color", "rgba(0, 0, 0, 0.4)", "z-index", "1050"], ["role", "status", 1, "spinner-border", "text-light", 2, "width", "3rem", "height", "3rem"], [1, "visually-hidden"], ["class", "container", 4, "ngIf"], [1, "container"], ["class", "save-hint-wrapper", 4, "ngIf"], [1, ""], [1, "nav", "nav-tabs", "flex-wrap"], ["class", "nav-item Custom-tab-spacing", 4, "ngFor", "ngForOf"], ["class", "payment-note", "style", "margin-top: 2%;", 4, "ngIf"], ["class", "escalated-btn border-0 fw-medium float", "style", "font-size: 18px; border-radius: 10px; margin-top: 0.6%; height: fit-content; padding: 6px 16px; display: inline-flex; align-items: center; justify-content: center; gap: 8px;", 3, "ngStyle", 4, "ngIf"], [1, "tab-content"], [3, "hidden"], [3, "continue", "paymentDone"], [3, "continue", "paymentDone", "parentLoaderDone"], [1, "status-container", 3, "hidden"], [1, "enrollment-container"], [1, "brand"], ["style", "margin-bottom: 0.5rem", 4, "ngIf"], [4, "ngIf"], [1, "credentials-box"], [2, "margin-bottom", "0.5rem"], [1, "note", 2, "margin-bottom", "0"], [1, "status-box"], [1, "status-label", 2, "margin-bottom", "0.5rem"], [1, "status-label"], ["class", "popup-overlay", 4, "ngIf"], ["class", "settings-container", 4, "ngIf"], [1, "save-hint-wrapper"], [1, "save-hint", "mb-2"], [1, "fas", "fa-info-circle"], [1, "nav-item", "Custom-tab-spacing"], [1, "nav-link", 2, "cursor", "pointer", 3, "click", "id"], [1, "payment-note", 2, "margin-top", "2%"], [2, "color", "#800020", "font-weight", "bold", "margin-bottom", "0"], [1, "escalated-btn", "border-0", "fw-medium", "float", 2, "font-size", "18px", "border-radius", "10px", "margin-top", "0.6%", "height", "fit-content", "padding", "6px 16px", "display", "inline-flex", "align-items", "center", "justify-content", "center", "gap", "8px", 3, "ngStyle"], ["src", "assets/images/guestezee/paid.png", "style", "width: 22px; height: 22px; object-fit: contain;", 4, "ngIf"], ["src", "assets/images/guestezee/notPaid.png", "style", "width: 22px; height: 22px; object-fit: contain;", 4, "ngIf"], ["src", "assets/images/guestezee/paid.png", 2, "width", "22px", "height", "22px", "object-fit", "contain"], ["src", "assets/images/guestezee/notPaid.png", 2, "width", "22px", "height", "22px", "object-fit", "contain"], [1, "popup-overlay"], [1, "modal-dialog", "modal-dialog-centered"], [1, "modal-content", "confetti-background"], [1, "modal-body", "text-center"], ["src", "assets/images/guestezee/membership 1.png"], [1, "mt-2"], [1, "membership-id"], [1, "d-flex", "justify-content-center", "gap-3", "mt-3"], [1, "btn", "btn-primary", 3, "click"], [1, "settings-container"]], template: function HotelEnrollmentTabviewComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "span", 4);
      \u0275\u0275text(5, "Loading...");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(6, HotelEnrollmentTabviewComponent_div_6_Template, 44, 21, "div", 5);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275property("ngIf", ctx.isReadyToRender);
    }
  }, dependencies: [OfficeDetailsComponent, PropertyDetails1Component, CommonModule, NgForOf, NgIf, NgStyle, TechnicalInfoComponent], styles: ['\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.nav-tabs[_ngcontent-%COMP%] {\n  background-color: rgba(53, 55, 81, 0.1019607843);\n  padding: 8px 8px;\n  border-radius: 10px;\n  gap: 2rem;\n}\n.nav-link[_ngcontent-%COMP%] {\n  color: rgba(26, 26, 26, 0.6);\n  font-size: 16px;\n  font-weight: 600;\n  font-family: urbanist;\n}\n.nav-link[_ngcontent-%COMP%]:hover {\n  background-color: #800020;\n  border-radius: 10px;\n  font-size: 16px;\n  color: white;\n}\n.nav-link.active[_ngcontent-%COMP%] {\n  color: white;\n  background-color: #800020;\n  border-color: #800020;\n  border-radius: 10px;\n}\n.centered-container[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 10px 0px 20px 0px;\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.pointer[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.section[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 20px;\n  border-radius: 5px;\n}\n.tab-content[_ngcontent-%COMP%] {\n  padding-bottom: 15px;\n  padding-left: 0;\n  padding-right: 0;\n  padding-top: 5px;\n}\n.settings-container[_ngcontent-%COMP%], \n.status-container[_ngcontent-%COMP%] {\n  background-color: white;\n  padding: 20px;\n  border-radius: 8px;\n  margin-bottom: 20px;\n}\n.enrollment-container[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #2c3e50;\n  margin-bottom: 20px;\n}\n.enrollment-container[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%] {\n  color: #800020;\n}\n.credentials-box[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border-left: 4px solid #800020;\n  padding: 15px 20px;\n  margin: 20px 0;\n  border-radius: 8px;\n}\n.credentials-box[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin-top: 0;\n  margin-bottom: 10px;\n  color: #800020;\n}\n.note[_ngcontent-%COMP%] {\n  font-size: 0.9em;\n  color: #555;\n  margin-top: 10px;\n}\n.status-box[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  padding: 10px 15px;\n  background-color: #fff3cd;\n  border: 1px solid #ffeeba;\n  border-radius: 6px;\n  color: #856404;\n  font-weight: bold;\n}\n.status-label[_ngcontent-%COMP%] {\n  margin-right: 5px;\n}\n.popup-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.7);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 1000;\n}\n.modal-content[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 10px;\n  padding: 20px;\n}\n.icon[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n}\n.membership-id[_ngcontent-%COMP%] {\n  color: #8b0000;\n  font-weight: bold;\n}\n.modal-content[_ngcontent-%COMP%] {\n  background-image: url("./media/Frame.png");\n  background-size: cover;\n  background-position: center;\n}\n.form-check[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n#loader-overlay[_ngcontent-%COMP%] {\n  transition: opacity 0.3s ease;\n}\n#loader-overlay.hide[_ngcontent-%COMP%] {\n  opacity: 0;\n  pointer-events: none;\n}\n.float[_ngcontent-%COMP%] {\n  float: inline-end;\n  cursor: default;\n}\n.text-burgundy[_ngcontent-%COMP%] {\n  color: #800020;\n  font-weight: bold;\n}\n.save-hint-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n}\n.save-hint-wrapper[_ngcontent-%COMP%]   .save-hint[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 8px 0 4px 0;\n  padding: 8px 14px;\n  font-size: 13px;\n  color: #800020;\n  border-left: 4px solid #800020;\n  border-radius: 4px;\n  background-color: #fff6f8;\n  font-family: urbanist;\n  font-weight: 500;\n}\n.save-hint-wrapper[_ngcontent-%COMP%]   .save-hint[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #800020;\n  font-size: 15px;\n  flex-shrink: 0;\n}\n.payment-note[_ngcontent-%COMP%] {\n  background-color: #fff6f8;\n  border-left: 4px solid #800020;\n  padding: 10px 10px;\n  border-radius: 8px;\n}\n/*# sourceMappingURL=hotel-enrollment-tabview.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HotelEnrollmentTabviewComponent, { className: "HotelEnrollmentTabviewComponent", filePath: "src\\app\\hotel-enrollment-tabview\\hotel-enrollment-tabview.component.ts", lineNumber: 40 });
})();

// src/app/hotel-enrollment-tabview/hotel-enrollment-tabview-routing.module.ts
var routes = [
  { path: "add-new-hotel", component: HotelEnrollmentTabviewComponent },
  // Default route for this module
  { path: "hotel-registration/add-new-hotel", component: HotelEnrollmentTabviewComponent },
  // Default route for this module
  { path: "edit-new-hotel/:id", component: HotelEnrollmentTabviewComponent },
  { path: "hotel-registration/edit-new-hotel/:id", component: HotelEnrollmentTabviewComponent },
  { path: "edit-tech-info/:id", component: EditTechnicalInfoComponent },
  { path: "confirmation", component: HotelEnrollmentTabviewComponent },
  { path: "cancellation", component: HotelEnrollmentTabviewComponent },
  { path: "hotel-registration/confirmation", component: HotelEnrollmentTabviewComponent },
  { path: "hotel-registration/cancellation", component: HotelEnrollmentTabviewComponent }
  // Default route for this module
];
var HotelEnrollmentTabviewRoutingModule = class _HotelEnrollmentTabviewRoutingModule {
  static \u0275fac = function HotelEnrollmentTabviewRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HotelEnrollmentTabviewRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HotelEnrollmentTabviewRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/hotel-enrollment-tabview/hotel-enrollment-tabview.module.ts
var HotelEnrollmentTabviewModule = class _HotelEnrollmentTabviewModule {
  static \u0275fac = function HotelEnrollmentTabviewModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HotelEnrollmentTabviewModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _HotelEnrollmentTabviewModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    HotelEnrollmentTabviewRoutingModule
  ] });
};
export {
  HotelEnrollmentTabviewModule
};
//# sourceMappingURL=chunk-IQQXJH4I.js.map
