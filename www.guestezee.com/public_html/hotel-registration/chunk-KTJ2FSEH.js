import {
  UpsellService
} from "./chunk-JLDO2UDT.js";
import {
  OutletCreationService
} from "./chunk-LMJCQYB4.js";
import {
  focusFirstInvalidField
} from "./chunk-QI53ZYLH.js";
import {
  PermissionService
} from "./chunk-FLXFRSRE.js";
import {
  TechnicalInfoService
} from "./chunk-5JLE2NW6.js";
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
  AuthTokenService,
  DOMAIN_NAME,
  ENDPOINTS,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  ActivatedRoute,
  CommonModule,
  ElementRef,
  HttpHeaders,
  NgClass,
  NgForOf,
  NgIf,
  NgStyle,
  Router,
  RouterModule,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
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
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-RCNFPG3S.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/Outlet/outlet-creation/outlet-creation.component.ts
var _c0 = (a0) => ({ "cursor": a0, "font-size": "25px", "margin-left": "10%" });
function OutletCreationComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275element(1, "i", 49);
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3, "Important:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Please set the ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6, "Hotel Code");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " in the ");
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9, "Technical Info");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10, " section before creating an outlet. This code is required for proper system integration. ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_option_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r2 = ctx.$implicit;
    \u0275\u0275property("value", u_r2.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(u_r2.name);
  }
}
function OutletCreationComponent_p_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " Outlet type is required ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_p_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " Name is required ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_p_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " Email is required ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_p_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " Invalid email format ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_p_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " Phone number is required ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_p_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " Phone number must be exactly 10 digits ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_p_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " Numbers only ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_p_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " Numbers only ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_p_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.upsellName, " name is required ");
  }
}
function OutletCreationComponent_p_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.upsellName, " name cannot exceed 50 characters ");
  }
}
function OutletCreationComponent_p_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.outletForm.controls["gstno"].errors == null ? null : ctx_r2.outletForm.controls["gstno"].errors["invalidGST"] == null ? null : ctx_r2.outletForm.controls["gstno"].errors["invalidGST"].message, " ");
  }
}
function OutletCreationComponent_p_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " Location is required ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_p_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " Pincode must be exactly 6 digits ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_p_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " Numbers only ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_option_93_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r4 = ctx.$implicit;
    \u0275\u0275property("value", c_r4.country);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r4.country);
  }
}
function OutletCreationComponent_option_103_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r5 = ctx.$implicit;
    \u0275\u0275property("value", h_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(h_r5);
  }
}
function OutletCreationComponent_option_107_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r6 = ctx.$implicit;
    \u0275\u0275property("value", m_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r6);
  }
}
function OutletCreationComponent_option_111_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r7 = ctx.$implicit;
    \u0275\u0275property("value", p_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r7);
  }
}
function OutletCreationComponent_p_112_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " Open time is required ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_option_122_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r8 = ctx.$implicit;
    \u0275\u0275property("value", h_r8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(h_r8);
  }
}
function OutletCreationComponent_option_126_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r9 = ctx.$implicit;
    \u0275\u0275property("value", m_r9);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r9);
  }
}
function OutletCreationComponent_option_130_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r10 = ctx.$implicit;
    \u0275\u0275property("value", p_r10);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r10);
  }
}
function OutletCreationComponent_p_131_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " Close time is required ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_div_142_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 50);
    \u0275\u0275text(1, " Third Party Outlet ID is required ");
    \u0275\u0275elementEnd();
  }
}
function OutletCreationComponent_div_142_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "label");
    \u0275\u0275text(2, "Third Party Outlet ID");
    \u0275\u0275elementStart(3, "span", 9);
    \u0275\u0275text(4, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(5, "input", 51);
    \u0275\u0275template(6, OutletCreationComponent_div_142_p_6_Template, 2, 0, "p", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", (ctx_r2.submitted || ctx_r2.outletForm.controls["third_party_outlet_id"].touched) && ctx_r2.outletForm.controls["third_party_outlet_id"].hasError("required"));
  }
}
function OutletCreationComponent_div_148_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 52);
    \u0275\u0275element(1, "img", 53);
    \u0275\u0275elementStart(2, "div", 54)(3, "span", 55);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 56)(6, "button", 57);
    \u0275\u0275listener("click", function OutletCreationComponent_div_148_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removePhoto());
    });
    \u0275\u0275text(7, "Remove");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r2.photoPreview, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.photoName);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r2.isViewMode);
  }
}
function OutletCreationComponent_div_149_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 58);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Upload an image exactly 1280 x 720 pixels (max ", ctx_r2.maxSizeMB, "MB | JPG, JPEG, PNG) ");
  }
}
function OutletCreationComponent_button_159_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Save ", ctx_r2.upsellName, "");
  }
}
function OutletCreationComponent_div_160_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 60)(1, "div", 61)(2, "h2", 62);
    \u0275\u0275text(3, "Are you sure you want to exit?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 63)(5, "button", 64);
    \u0275\u0275listener("click", function OutletCreationComponent_div_160_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeExitModal());
    });
    \u0275\u0275text(6, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 65);
    \u0275\u0275listener("click", function OutletCreationComponent_div_160_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.confirmExit());
    });
    \u0275\u0275text(8, "Exit");
    \u0275\u0275elementEnd()()()();
  }
}
var OutletCreationComponent = class _OutletCreationComponent {
  fb;
  outletCreationService;
  loaderService;
  alertService;
  router;
  route;
  localService;
  profileService;
  permissionService;
  hotelEnrollmentService;
  technicalInfoService;
  upsellService;
  authTokenService;
  eRef;
  outletForm;
  outletdata = {};
  outlet_id = 0;
  photoPreview = "";
  photoName = "";
  // To store the filename for UI display
  maxSizeMB = 2;
  submitted = false;
  options = { autoClose: true, keepAfterRouteChange: false };
  isExitModalOpen = false;
  member_id;
  editScreen = false;
  isViewMode = false;
  // --- Added to mirror feature-creation ---
  customerData = null;
  technicalInfos = [];
  hours = ["00", ...Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, "0"))];
  minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, "0"));
  periods = ["AM", "PM"];
  upsellName = "Outlet";
  passedOutletType = "";
  countryDropdownList = [
    { "country": "Afghanistan" },
    { "country": "Albania" },
    { "country": "Algeria" },
    { "country": "Andorra" },
    { "country": "Angola" },
    { "country": "Argentina" },
    { "country": "Armenia" },
    { "country": "Australia" },
    { "country": "Austria" },
    { "country": "Azerbaijan" },
    { "country": "Bahamas" },
    { "country": "Bahrain" },
    { "country": "Bangladesh" },
    { "country": "Belarus" },
    { "country": "Belgium" },
    { "country": "Bhutan" },
    { "country": "Bolivia" },
    { "country": "Brazil" },
    { "country": "Bulgaria" },
    { "country": "Cambodia" },
    { "country": "Cameroon" },
    { "country": "Canada" },
    { "country": "Chile" },
    { "country": "China" },
    { "country": "Colombia" },
    { "country": "Croatia" },
    { "country": "Cuba" },
    { "country": "Cyprus" },
    { "country": "Czech Republic" },
    { "country": "Denmark" },
    { "country": "Egypt" },
    { "country": "Estonia" },
    { "country": "Ethiopia" },
    { "country": "Finland" },
    { "country": "France" },
    { "country": "Georgia" },
    { "country": "Germany" },
    { "country": "Ghana" },
    { "country": "Greece" },
    { "country": "Guatemala" },
    { "country": "Honduras" },
    { "country": "Hong Kong" },
    { "country": "Hungary" },
    { "country": "Iceland" },
    { "country": "India" },
    { "country": "Indonesia" },
    { "country": "Iran" },
    { "country": "Iraq" },
    { "country": "Ireland" },
    { "country": "Israel" },
    { "country": "Italy" },
    { "country": "Jamaica" },
    { "country": "Japan" },
    { "country": "Jordan" },
    { "country": "Kazakhstan" },
    { "country": "Kenya" },
    { "country": "Kuwait" },
    { "country": "Laos" },
    { "country": "Latvia" },
    { "country": "Lebanon" },
    { "country": "Libya" },
    { "country": "Lithuania" },
    { "country": "Luxembourg" },
    { "country": "Malaysia" },
    { "country": "Maldives" },
    { "country": "Malta" },
    { "country": "Mexico" },
    { "country": "Moldova" },
    { "country": "Mongolia" },
    { "country": "Morocco" },
    { "country": "Myanmar" },
    { "country": "Nepal" },
    { "country": "Netherlands" },
    { "country": "New Zealand" },
    { "country": "Nigeria" },
    { "country": "Norway" },
    { "country": "Oman" },
    { "country": "Pakistan" },
    { "country": "Palestine" },
    { "country": "Panama" },
    { "country": "Peru" },
    { "country": "Philippines" },
    { "country": "Poland" },
    { "country": "Portugal" },
    { "country": "Qatar" },
    { "country": "Romania" },
    { "country": "Russia" },
    { "country": "Rwanda" },
    { "country": "Saudi Arabia" },
    { "country": "Senegal" },
    { "country": "Serbia" },
    { "country": "Singapore" },
    { "country": "Slovakia" },
    { "country": "Slovenia" },
    { "country": "Somalia" },
    { "country": "South Africa" },
    { "country": "South Korea" },
    { "country": "Spain" },
    { "country": "Sri Lanka" },
    { "country": "Sudan" },
    { "country": "Sweden" },
    { "country": "Switzerland" },
    { "country": "Syria" },
    { "country": "Taiwan" },
    { "country": "Tanzania" },
    { "country": "Thailand" },
    { "country": "Tunisia" },
    { "country": "Turkey" },
    { "country": "Uganda" },
    { "country": "Ukraine" },
    { "country": "United Arab Emirates" },
    { "country": "United Kingdom" },
    { "country": "United States" },
    { "country": "Uruguay" },
    { "country": "Uzbekistan" },
    { "country": "Venezuela" },
    { "country": "Vietnam" },
    { "country": "Yemen" },
    { "country": "Zambia" },
    { "country": "Zimbabwe" }
  ];
  // -----------------------------------------
  upsellList = [];
  // Outlet type dropdown — fetched from upsell API
  constructor(fb, outletCreationService, loaderService, alertService, router, route, localService, profileService, permissionService, hotelEnrollmentService, technicalInfoService, upsellService, authTokenService, eRef) {
    this.fb = fb;
    this.outletCreationService = outletCreationService;
    this.loaderService = loaderService;
    this.alertService = alertService;
    this.router = router;
    this.route = route;
    this.localService = localService;
    this.profileService = profileService;
    this.permissionService = permissionService;
    this.hotelEnrollmentService = hotelEnrollmentService;
    this.technicalInfoService = technicalInfoService;
    this.upsellService = upsellService;
    this.authTokenService = authTokenService;
    this.eRef = eRef;
  }
  ngOnInit() {
    this.buildForm();
    this.member_id = this.localService.get("MemberId");
    this.outletForm.get("is_third_party_outlet_id_exist")?.valueChanges.subscribe((exist) => {
      const idControl2 = this.outletForm.get("third_party_outlet_id");
      if (exist === true || exist === "true") {
        idControl2?.setValidators([this.noWhitespaceValidator.bind(this)]);
      } else {
        idControl2?.setValue("", { emitEvent: false });
        idControl2?.clearValidators();
      }
      idControl2?.updateValueAndValidity();
    });
    const initialExist = this.outletForm.get("is_third_party_outlet_id_exist")?.value;
    const idControl = this.outletForm.get("third_party_outlet_id");
    if (initialExist === true || initialExist === "true") {
      idControl?.setValidators([this.noWhitespaceValidator.bind(this)]);
    } else {
      idControl?.clearValidators();
    }
    idControl?.updateValueAndValidity();
    const navState = window.history.state;
    this.isViewMode = navState?.mode === "view";
    this.route.paramMap.subscribe((params) => {
      const id = params.get("id");
      this.outlet_id = id ? Number(id) : 0;
      if (id) {
        this.editScreen = true;
        this.getOutletById(Number(id));
      }
    });
    if (this.member_id) {
      this.getHotelTechnicalInfo();
      this.loadUpsellList();
      this.getCustomerById();
    }
    this.outletForm.get("outlet_type")?.valueChanges.subscribe((val) => {
      if (val)
        this.upsellName = val;
    });
    if (this.isViewMode) {
      this.outletForm.disable({ emitEvent: false });
    }
  }
  // get canAddRestaurants(): boolean {
  get canAddOutlets() {
    const permission = this.permissionService.getModulePermission("OUTLETS");
    return permission?.has_add_permission ?? false;
  }
  // get canEditRestaurants(): boolean {
  get canEditOutlets() {
    const permission = this.permissionService.getModulePermission("OUTLETS");
    return permission?.has_edit_permission ?? false;
  }
  buildForm() {
    this.outletForm = this.fb.group({
      owner_name: ["", [this.noWhitespaceValidator.bind(this), Validators.maxLength(50)]],
      // Newly added & commented for consective dots
      // email: ['', [this.noWhitespaceValidator.bind(this), Validators.pattern(/^[a-zA-Z0-9_%+-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,4}$/)]],
      email: ["", [this.noWhitespaceValidator.bind(this), Validators.pattern(/^[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/)]],
      // End of newly added & commented for consective dots
      phone: ["", [this.noWhitespaceValidator.bind(this), Validators.minLength(10), Validators.maxLength(10), this.onlyNumbersValidator]],
      companyphone: ["", [this.optionalNumbersValidator]],
      name: ["", [this.noWhitespaceValidator.bind(this), Validators.maxLength(50)]],
      // gstno: ['', [Validators.required, this.gstValidator]],
      gstno: ["", [this.gstValidator]],
      association: [""],
      // address: ['', Validators.required],
      address: [""],
      address1: [""],
      // doorno: ['', Validators.required],
      doorno: [""],
      // location: ['', Validators.required],
      location: [""],
      // pincode: ['', [Validators.required, this.onlyNumbersValidator]],
      pincode: ["", [Validators.minLength(6), Validators.maxLength(6), this.onlyNumbersValidator]],
      delivery_pickup_point_pincode: [""],
      country: [""],
      open_time: ["", [this.time12HrValidator]],
      close_time: ["", [this.time12HrValidator]],
      enable_distance_radius: [false],
      sendordermail: [true],
      takephoto: [""],
      third_party_outlet_id: [""],
      is_third_party_outlet_id_exist: [false],
      // winhms_outlet_id: ['', Validators.required],
      // property_name: ['', Validators.required],
      // x_api_key: ['', Validators.required],
      // Hotel_Code: ['', Validators.required],
      property_name: [""],
      x_api_key: [""],
      Hotel_Code: [""],
      is_active: [true],
      // Separate time dropdown controls (mirrors feature-creation)
      open_hour: ["", Validators.required],
      open_minute: ["", Validators.required],
      open_period: ["", Validators.required],
      close_hour: ["", Validators.required],
      close_minute: ["", Validators.required],
      close_period: ["", Validators.required],
      // Outlet type — selected from upsell list
      outlet_type: ["", Validators.required]
    });
  }
  onlyNumbersValidator(control) {
    const v = control.value;
    if (!v)
      return null;
    return /^[0-9]+$/.test(v) ? null : { numbersOnly: true };
  }
  optionalNumbersValidator(control) {
    const v = control.value;
    if (!v)
      return null;
    return /^[0-9]+$/.test(v) ? null : { numbersOnly: true };
  }
  noWhitespaceValidator(control) {
    const value = control.value;
    if (value === null || value === void 0) {
      return { "required": true };
    }
    const isWhitespace = value.toString().trim().length === 0;
    return isWhitespace ? { "required": true } : null;
  }
  time12HrValidator(control) {
    const v = control.value;
    if (!v)
      return null;
    return /^(0?[1-9]|1[0-2]):[0-5][0-9]\s?(AM|PM)$/i.test(v) ? null : { invalidTime: true };
  }
  validateNumberInput(field) {
    const c = this.outletForm.get(field);
    if (!c)
      return;
    let raw = c.value ?? "";
    let clean = raw.replace(/\D+/g, "");
    const limit = field === "pincode" || field === "delivery_pickup_point_pincode" ? 6 : 10;
    if (clean.length > limit) {
      clean = clean.substring(0, limit);
    }
    if (clean !== raw)
      c.setValue(clean, { emitEvent: false });
  }
  validateTimeFormat(field) {
    const ctrl = this.outletForm.get(field);
    if (!ctrl)
      return;
    const err = this.time12HrValidator(ctrl);
    if (err)
      ctrl.setErrors(__spreadProps(__spreadValues({}, ctrl.errors), { invalidTime: true }));
    else {
      if (ctrl.errors) {
        const e = __spreadValues({}, ctrl.errors);
        delete e["invalidTime"];
        ctrl.setErrors(Object.keys(e).length ? e : null);
      }
    }
  }
  // GST Number Validator Function
  gstValidator(control) {
    if (!control.value)
      return null;
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
    if (!gstRegex.test(control.value)) {
      return {
        invalidGST: {
          message: "Please enter a valid 15-digit GST Number (e.g., 29ABCDE1234F1Z5)"
        }
      };
    }
    return null;
  }
  // IMAGE UPLOAD
  onPhotoUpload(event) {
    if (this.isViewMode)
      return;
    const input = event.target;
    if (!input.files?.length)
      return;
    const file = input.files[0];
    this.photoName = file.name;
    if (!file.type.startsWith("image/")) {
      this.alertService.error("Only image files allowed", this.options);
      input.value = "";
      this.photoName = "";
      return;
    }
    if (file.size / 1024 / 1024 > this.maxSizeMB) {
      this.alertService.error(`Max size ${this.maxSizeMB}MB allowed`, this.options);
      input.value = "";
      this.photoName = "";
      return;
    }
    this.photoPreview = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      if (img.width !== 1280 || img.height !== 720) {
        this.alertService.error("Image must be exactly 1280 x 720 pixels", this.options);
        input.value = "";
        this.photoPreview = "";
        this.photoName = "";
        return;
      }
      this.uploadImage(file, input);
    };
    img.src = this.photoPreview;
  }
  uploadImage(file, inputEl) {
    const fd = new FormData();
    fd.append("upload", file);
    const headers = new HttpHeaders().set("source", "Product").set("domain_name", String(DOMAIN_NAME));
    this.profileService.sendImage(fd, headers).subscribe((r) => {
      const url = r?.result?.data?.[0]?.location;
      if (!url) {
        this.alertService.error("Upload failed", this.options);
        this.photoPreview = "";
        this.photoName = "";
        return;
      }
      this.photoPreview = url;
      this.outletForm.patchValue({ takephoto: url });
      this.alertService.success("Photo uploaded successfully", this.options);
      if (this.editScreen) {
        this.alertService.success("Photo uploaded successfully. Changes are not saved yet \u2014 please click \u201CSave\u201D to apply the update.", this.options);
      }
    }, () => {
      this.alertService.error("Upload error", this.options);
      inputEl.value = "";
      this.photoPreview = "";
      this.photoName = "";
    });
  }
  updateOnlyImage(url) {
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: { id: this.outlet_id } },
      payload: { outlet_creation: { takephoto: url } }
    };
    this.outletCreationService.postApiCall(payload, ENDPOINTS.OUTLET_UPDATE).subscribe((r) => {
      if (r.success === 1)
        this.alertService.success("Image updated!", this.options);
      else
        this.alertService.error(r?.message || "Save failed", this.options);
    }, () => this.alertService.error("Save error", this.options));
  }
  removePhoto() {
    if (this.isViewMode)
      return;
    this.photoPreview = "";
    this.photoName = "";
    this.outletForm.patchValue({ takephoto: "" });
    const input = document.getElementById("photoInput");
    if (input)
      input.value = "";
    const message = this.editScreen ? 'Photo removed successfully. Changes are not saved yet \u2014 please click "Save" to apply the update.' : "Photo removed successfully!";
    this.alertService.success(message, this.options);
  }
  getOutletById(id) {
    const req = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          id
        }
      }
    };
    this.outletCreationService.postApiCall(req, ENDPOINTS.OUTLET_GETBYID).subscribe((resp) => {
      const data = resp?.result?.data?.[0] || {};
      this.outletdata = data;
      const isThirdPartyIdExist = data.hasOwnProperty("is_third_party_outlet_id_exist") && data.is_third_party_outlet_id_exist !== null && data.is_third_party_outlet_id_exist !== void 0 ? data.is_third_party_outlet_id_exist === true || data.is_third_party_outlet_id_exist === "true" : false;
      this.outletForm.patchValue(__spreadProps(__spreadValues({}, data), {
        is_third_party_outlet_id_exist: isThirdPartyIdExist,
        third_party_outlet_id: isThirdPartyIdExist ? data.third_party_outlet_id || data.winhms_outlet_id || "" : ""
      }));
      this.photoPreview = data.takephoto || data.takePhoto || "";
      this.photoName = this.getFileNameFromUrl(data.takephoto || data.takePhoto);
      if (data.open_time)
        this.parseTimeToDropdown(data.open_time, "open");
      if (data.close_time)
        this.parseTimeToDropdown(data.close_time, "close");
    });
  }
  // Mirrors feature-creation: fetch hotel & technical info for auto-population
  getHotelTechnicalInfo() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: { customer_member_id: this.member_id } }
    };
    this.hotelEnrollmentService.getLoginCustomerById(requestBody).subscribe((resp) => {
      if (resp?.success === 1 && resp?.result?.data?.[0]) {
        this.customerData = resp.result.data[0];
      }
    });
    this.technicalInfoService.getAllTechnicalInfo(requestBody).subscribe((resp) => {
      if (resp?.success === 1 && resp?.result?.data?.[0]) {
        this.technicalInfos = resp.result.data[0].customer_technical_info || [];
      }
    });
  }
  // Fetch upsell names to populate the outlet_type dropdown
  loadUpsellList() {
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: { member_id: this.member_id } }
    };
    this.upsellService.getAllUpsells(payload).subscribe((resp) => {
      if (resp?.success === 1) {
        this.upsellList = resp.result.data || [];
        if (this.passedOutletType) {
          this.outletForm.patchValue({ outlet_type: this.passedOutletType });
        }
      }
    });
  }
  extractTechInfo(key) {
    if (!this.technicalInfos || !Array.isArray(this.technicalInfos))
      return "";
    const parts = key.toLowerCase().split("_");
    const searchBase = parts[0] === "x" && parts.length > 1 ? parts[1] : parts[0];
    for (const info of this.technicalInfos) {
      for (const objKey in info) {
        if (typeof info[objKey] === "string" && objKey.toLowerCase().includes(searchBase)) {
          if (info[objKey])
            return info[objKey];
        }
      }
      if (info.attributes && Array.isArray(info.attributes)) {
        for (const attr of info.attributes) {
          if (attr?.key?.toLowerCase().includes(searchBase) && attr.value) {
            return attr.value;
          }
        }
      }
    }
    if (this.customerData) {
      if (searchBase === "property" && this.customerData.property_name)
        return this.customerData.property_name;
      if (searchBase === "property" && this.customerData.name)
        return this.customerData.name;
    }
    return "";
  }
  parseTimeToDropdown(timeStr, prefix) {
    const match = timeStr.trim().match(/^(0?[1-9]|1[0-2]):([0-5][0-9])\s?(AM|PM)$/i);
    if (match) {
      this.outletForm.patchValue({
        [`${prefix}_hour`]: match[1].padStart(2, "0"),
        [`${prefix}_minute`]: match[2],
        [`${prefix}_period`]: match[3].toUpperCase()
      });
    }
  }
  getFileNameFromUrl(url) {
    if (!url)
      return "";
    try {
      let name = url.split("/").pop() || "";
      name = name.split("?")[0].split("#")[0];
      name = decodeURIComponent(name);
      return name;
    } catch (e) {
      return "";
    }
  }
  onSubmit() {
    if (this.isViewMode)
      return;
    this.submitted = true;
    Object.values(this.outletForm.controls).forEach((c) => c.markAsTouched());
    if (this.outletForm.invalid) {
      this.alertService.error("Please fill all required fields correctly!", this.options);
      focusFirstInvalidField(this.eRef.nativeElement);
      return;
    }
    const fv = this.outletForm.value;
    const openTime = fv.open_hour && fv.open_minute && fv.open_period ? `${fv.open_hour}:${fv.open_minute} ${fv.open_period}` : "";
    const closeTime = fv.close_hour && fv.close_minute && fv.close_period ? `${fv.close_hour}:${fv.close_minute} ${fv.close_period}` : "";
    const existBool = fv.is_third_party_outlet_id_exist === true || fv.is_third_party_outlet_id_exist === "true";
    const outletObj = __spreadProps(__spreadValues({}, fv), {
      open_time: openTime,
      close_time: closeTime,
      customer_id: Number(this.localService.get("UserId")) || Number(USER_ID),
      member_id: this.member_id,
      outlet_type: fv.outlet_type,
      // taken from the dropdown selection
      // Programmatic mapping (mirrors feature-creation)
      Hotel_Code: this.customerData?.Hotel_Code || "",
      winhms_outlet_id: fv.third_party_outlet_id,
      is_third_party_outlet_id_exist: existBool,
      property_name: this.extractTechInfo("property_name") || this.extractTechInfo("Property Name") || "",
      x_api_key: this.extractTechInfo("x_api_key") || this.extractTechInfo("X API Key") || ""
    });
    this.upsellName = fv.outlet_type || "Outlet";
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: { outlet_creation: outletObj }
    };
    if (this.outlet_id === 0) {
      this.outletCreationService.postApiCall(requestBody, ENDPOINTS.OUTLET_CREATE).subscribe((resp) => {
        if (resp.success === 1) {
          this.alertService.success(`${this.upsellName} created successfully!`, this.options);
          setTimeout(() => {
            this.navigateToList();
          }, 1e3);
        } else {
          this.alertService.error(resp.message || "Create failed", this.options);
        }
      });
    } else {
      const req = __spreadProps(__spreadValues({}, requestBody), {
        extras: { find: { id: this.outlet_id } }
      });
      this.outletCreationService.postApiCall(req, ENDPOINTS.OUTLET_UPDATE).subscribe((resp) => {
        if (resp.success === 1) {
          this.alertService.success(`${this.upsellName} updated successfully!`, this.options);
          setTimeout(() => {
            this.navigateToList();
          }, 1e3);
        } else {
          this.alertService.error(resp.message || "Update failed", this.options);
        }
      });
    }
  }
  openExitModal() {
    if (this.isViewMode) {
      this.navigateToList();
      return;
    }
    this.isExitModalOpen = true;
  }
  closeExitModal() {
    this.isExitModalOpen = false;
  }
  confirmExit() {
    this.isExitModalOpen = false;
    this.navigateToList();
  }
  navigateToList() {
    this.router.navigate(["/outlet-list"]);
  }
  getCustomerById() {
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.member_id
        }
      }
    };
    this.hotelEnrollmentService.getLoginCustomerById(requestBody).subscribe((resp) => {
      if (resp && resp.success === 1) {
        this.customerData = resp.result.data[0];
      }
    }, (err) => {
    });
  }
  static \u0275fac = function OutletCreationComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OutletCreationComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(OutletCreationService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(TechnicalInfoService), \u0275\u0275directiveInject(UpsellService), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(ElementRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OutletCreationComponent, selectors: [["app-outlet-creation"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 161, vars: 44, consts: [["photoInput", ""], ["isActivatedCheckbox", ""], [1, "main"], [1, "centered-container"], [3, "ngSubmit", "formGroup"], [1, "section"], ["style", "color: #d9534f; font-size: 13px; font-weight: 500; background: #fff5f5; padding: 12px; border-radius: 10px; border: 1px solid #ff000026; margin-bottom: 20px;", 4, "ngIf"], [1, "form-grid"], [1, "form-group", "form1_div"], [1, "required-asterisk"], ["formControlName", "outlet_type", 1, "input_box"], ["value", "", "disabled", ""], [3, "value", 4, "ngFor", "ngForOf"], ["class", "error", 4, "ngIf"], ["type", "text", "formControlName", "owner_name", 1, "input_box", 3, "placeholder"], ["type", "text", "formControlName", "email", "placeholder", "Email", 1, "input_box"], ["type", "text", "formControlName", "phone", "placeholder", "Phone", 1, "input_box", 3, "input"], ["type", "text", "formControlName", "companyphone", "placeholder", "Company Phone", 1, "input_box", 3, "input"], ["type", "text", "formControlName", "name", "maxlength", "50", 1, "input_box", 3, "placeholder"], ["type", "text", "formControlName", "gstno", "placeholder", "GST Number", 1, "input_box"], ["type", "text", "formControlName", "address", "placeholder", "Address", 1, "input_box"], ["type", "text", "formControlName", "address1", "placeholder", "Address 1", 1, "input_box"], ["type", "text", "formControlName", "doorno", "placeholder", "Door No / Area", 1, "input_box"], ["type", "text", "formControlName", "location", "placeholder", "Location", 1, "input_box"], ["type", "text", "formControlName", "pincode", "placeholder", "Pincode", 1, "input_box", 3, "input"], ["formControlName", "country", 1, "input_box"], ["value", "", "disabled", "", "selected", ""], [1, "time-dropdown-container"], ["formControlName", "open_hour", 1, "input_box", "time_select"], ["formControlName", "open_minute", 1, "input_box", "time_select"], ["formControlName", "open_period", 1, "input_box", "time_select"], ["formControlName", "close_hour", 1, "input_box", "time_select"], ["formControlName", "close_minute", 1, "input_box", "time_select"], ["formControlName", "close_period", 1, "input_box", "time_select"], ["formControlName", "is_third_party_outlet_id_exist", 1, "input_box"], [3, "value"], ["class", "form-group form1_div", 4, "ngIf"], ["type", "file", "id", "photoInput", "accept", "image/*", 1, "input_box", 3, "change", "disabled"], ["class", "photo-preview-container", 4, "ngIf"], ["class", "photo-upload-hint", 4, "ngIf"], [1, "form-group", "form1_div", 2, "display", "flex", "align-items", "center", "border", "1px solid #ddd", "padding", "6px", "border-radius", "10px", "width", "15%"], [1, "mb-0", 2, "font-weight", "600", "font-size", "14px"], ["type", "checkbox", "formControlName", "is_active", "hidden", "", 3, "disabled"], [3, "click", "ngClass", "ngStyle"], [1, "btn_div"], ["type", "button", 1, "btn", "cancel_bt", "mr-2", 3, "click"], ["type", "submit", "class", "btn save_bt", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 9999;", 4, "ngIf"], [2, "color", "#d9534f", "font-size", "13px", "font-weight", "500", "background", "#fff5f5", "padding", "12px", "border-radius", "10px", "border", "1px solid #ff000026", "margin-bottom", "20px"], [1, "bi", "bi-info-circle-fill", "me-1"], [1, "error"], ["type", "text", "formControlName", "third_party_outlet_id", 1, "input_box"], [1, "photo-preview-container"], ["alt", "preview", 1, "photo-preview-img", 3, "src"], [1, "photo-info-actions"], [1, "photo-filename"], [1, "photo-buttons"], ["type", "button", 1, "btn-remove", 3, "click", "disabled"], [1, "photo-upload-hint"], ["type", "submit", 1, "btn", "save_bt"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center", "z-index", "9999"], [2, "background", "white", "padding", "30px", "border-radius", "15px", "width", "450px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [2, "margin-bottom", "10px", "font-size", "20px", "font-weight", "bold"], [2, "display", "flex", "justify-content", "space-around", "margin-top", "25px"], [2, "padding", "12px", "background", "#E1E2EB", "color", "black", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"], [2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"]], template: function OutletCreationComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 2);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 3)(3, "form", 4);
      \u0275\u0275listener("ngSubmit", function OutletCreationComponent_Template_form_ngSubmit_3_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSubmit());
      });
      \u0275\u0275elementStart(4, "div", 5)(5, "h3");
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275template(7, OutletCreationComponent_div_7_Template, 11, 0, "div", 6);
      \u0275\u0275elementStart(8, "div", 7)(9, "div", 8)(10, "label");
      \u0275\u0275text(11, "Outlet Type");
      \u0275\u0275elementStart(12, "span", 9);
      \u0275\u0275text(13, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "select", 10)(15, "option", 11);
      \u0275\u0275text(16, "Select Outlet Type");
      \u0275\u0275elementEnd();
      \u0275\u0275template(17, OutletCreationComponent_option_17_Template, 2, 2, "option", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275template(18, OutletCreationComponent_p_18_Template, 2, 0, "p", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "div", 8)(20, "label");
      \u0275\u0275text(21, "Name");
      \u0275\u0275elementStart(22, "span", 9);
      \u0275\u0275text(23, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(24, "input", 14);
      \u0275\u0275template(25, OutletCreationComponent_p_25_Template, 2, 0, "p", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "div", 8)(27, "label");
      \u0275\u0275text(28, "Email");
      \u0275\u0275elementStart(29, "span", 9);
      \u0275\u0275text(30, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(31, "input", 15);
      \u0275\u0275template(32, OutletCreationComponent_p_32_Template, 2, 0, "p", 13)(33, OutletCreationComponent_p_33_Template, 2, 0, "p", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "div", 8)(35, "label");
      \u0275\u0275text(36, "Phone Number");
      \u0275\u0275elementStart(37, "span", 9);
      \u0275\u0275text(38, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(39, "input", 16);
      \u0275\u0275listener("input", function OutletCreationComponent_Template_input_input_39_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.validateNumberInput("phone"));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(40, OutletCreationComponent_p_40_Template, 2, 0, "p", 13)(41, OutletCreationComponent_p_41_Template, 2, 0, "p", 13)(42, OutletCreationComponent_p_42_Template, 2, 0, "p", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "div", 8)(44, "label");
      \u0275\u0275text(45, "Company Phone Number");
      \u0275\u0275element(46, "span");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "input", 17);
      \u0275\u0275listener("input", function OutletCreationComponent_Template_input_input_47_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.validateNumberInput("companyphone"));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(48, OutletCreationComponent_p_48_Template, 2, 0, "p", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "div", 8)(50, "label");
      \u0275\u0275text(51);
      \u0275\u0275elementStart(52, "span", 9);
      \u0275\u0275text(53, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(54, "input", 18);
      \u0275\u0275template(55, OutletCreationComponent_p_55_Template, 2, 1, "p", 13)(56, OutletCreationComponent_p_56_Template, 2, 1, "p", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(57, "div", 8)(58, "label");
      \u0275\u0275text(59, "GST No");
      \u0275\u0275elementEnd();
      \u0275\u0275element(60, "input", 19);
      \u0275\u0275template(61, OutletCreationComponent_p_61_Template, 2, 1, "p", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(62, "div", 8)(63, "label");
      \u0275\u0275text(64, "Address Line 1");
      \u0275\u0275elementEnd();
      \u0275\u0275element(65, "input", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "div", 8)(67, "label");
      \u0275\u0275text(68, "Address Line 2");
      \u0275\u0275elementEnd();
      \u0275\u0275element(69, "input", 21);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "div", 8)(71, "label");
      \u0275\u0275text(72, "Door No");
      \u0275\u0275elementEnd();
      \u0275\u0275element(73, "input", 22);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "div", 8)(75, "label");
      \u0275\u0275text(76, "Location");
      \u0275\u0275elementStart(77, "span", 9);
      \u0275\u0275text(78, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(79, "input", 23);
      \u0275\u0275template(80, OutletCreationComponent_p_80_Template, 2, 0, "p", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(81, "div", 8)(82, "label");
      \u0275\u0275text(83, "Pincode");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(84, "input", 24);
      \u0275\u0275listener("input", function OutletCreationComponent_Template_input_input_84_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.validateNumberInput("pincode"));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(85, OutletCreationComponent_p_85_Template, 2, 0, "p", 13)(86, OutletCreationComponent_p_86_Template, 2, 0, "p", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "div", 8)(88, "label");
      \u0275\u0275text(89, "Country");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(90, "select", 25)(91, "option", 26);
      \u0275\u0275text(92, "Select Country");
      \u0275\u0275elementEnd();
      \u0275\u0275template(93, OutletCreationComponent_option_93_Template, 2, 2, "option", 12);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(94, "div", 8)(95, "label");
      \u0275\u0275text(96, "Open Time");
      \u0275\u0275elementStart(97, "span", 9);
      \u0275\u0275text(98, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(99, "div", 27)(100, "select", 28)(101, "option", 26);
      \u0275\u0275text(102, "Hr");
      \u0275\u0275elementEnd();
      \u0275\u0275template(103, OutletCreationComponent_option_103_Template, 2, 2, "option", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(104, "select", 29)(105, "option", 26);
      \u0275\u0275text(106, "Min");
      \u0275\u0275elementEnd();
      \u0275\u0275template(107, OutletCreationComponent_option_107_Template, 2, 2, "option", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(108, "select", 30)(109, "option", 26);
      \u0275\u0275text(110, "AM/PM");
      \u0275\u0275elementEnd();
      \u0275\u0275template(111, OutletCreationComponent_option_111_Template, 2, 2, "option", 12);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(112, OutletCreationComponent_p_112_Template, 2, 0, "p", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(113, "div", 8)(114, "label");
      \u0275\u0275text(115, "Close Time");
      \u0275\u0275elementStart(116, "span", 9);
      \u0275\u0275text(117, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(118, "div", 27)(119, "select", 31)(120, "option", 26);
      \u0275\u0275text(121, "Hr");
      \u0275\u0275elementEnd();
      \u0275\u0275template(122, OutletCreationComponent_option_122_Template, 2, 2, "option", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(123, "select", 32)(124, "option", 26);
      \u0275\u0275text(125, "Min");
      \u0275\u0275elementEnd();
      \u0275\u0275template(126, OutletCreationComponent_option_126_Template, 2, 2, "option", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(127, "select", 33)(128, "option", 26);
      \u0275\u0275text(129, "AM/PM");
      \u0275\u0275elementEnd();
      \u0275\u0275template(130, OutletCreationComponent_option_130_Template, 2, 2, "option", 12);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(131, OutletCreationComponent_p_131_Template, 2, 0, "p", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(132, "div", 8)(133, "label");
      \u0275\u0275text(134, "Is Third Party Outlet ID Exist?");
      \u0275\u0275elementStart(135, "span", 9);
      \u0275\u0275text(136, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(137, "select", 34)(138, "option", 35);
      \u0275\u0275text(139, "Yes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(140, "option", 35);
      \u0275\u0275text(141, "No");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(142, OutletCreationComponent_div_142_Template, 7, 1, "div", 36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(143, "div", 8)(144, "label");
      \u0275\u0275text(145, "Outlet Photo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(146, "input", 37, 0);
      \u0275\u0275listener("change", function OutletCreationComponent_Template_input_change_146_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onPhotoUpload($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(148, OutletCreationComponent_div_148_Template, 8, 3, "div", 38)(149, OutletCreationComponent_div_149_Template, 2, 1, "div", 39);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(150, "div", 40)(151, "p", 41);
      \u0275\u0275text(152, "Active");
      \u0275\u0275elementEnd();
      \u0275\u0275element(153, "input", 42, 1);
      \u0275\u0275elementStart(155, "i", 43);
      \u0275\u0275listener("click", function OutletCreationComponent_Template_i_click_155_listener() {
        \u0275\u0275restoreView(_r1);
        const isActivatedCheckbox_r12 = \u0275\u0275reference(154);
        return \u0275\u0275resetView(!ctx.isViewMode && isActivatedCheckbox_r12.click());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(156, "div", 44)(157, "button", 45);
      \u0275\u0275listener("click", function OutletCreationComponent_Template_button_click_157_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.openExitModal());
      });
      \u0275\u0275text(158);
      \u0275\u0275elementEnd();
      \u0275\u0275template(159, OutletCreationComponent_button_159_Template, 2, 1, "button", 46);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(160, OutletCreationComponent_div_160_Template, 9, 0, "div", 47);
    }
    if (rf & 2) {
      let tmp_34_0;
      const isActivatedCheckbox_r12 = \u0275\u0275reference(154);
      \u0275\u0275advance(3);
      \u0275\u0275property("formGroup", ctx.outletForm);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.isViewMode ? "View Outlet" : ctx.outlet_id === 0 ? "Outlet Creation" : "Edit Outlet");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.customerData && !ctx.customerData.Hotel_Code && !ctx.customerData.hotel_code);
      \u0275\u0275advance(10);
      \u0275\u0275property("ngForOf", ctx.upsellList);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.submitted || ctx.outletForm.controls["outlet_type"].touched) && ctx.outletForm.controls["outlet_type"].hasError("required"));
      \u0275\u0275advance(6);
      \u0275\u0275property("placeholder", "Responsible Person Name");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.submitted || ctx.outletForm.controls["owner_name"].touched) && ctx.outletForm.controls["owner_name"].hasError("required"));
      \u0275\u0275advance(7);
      \u0275\u0275property("ngIf", (ctx.submitted || ctx.outletForm.controls["email"].touched) && ctx.outletForm.controls["email"].hasError("required"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.submitted || ctx.outletForm.controls["email"].touched) && ctx.outletForm.controls["email"].hasError("pattern"));
      \u0275\u0275advance(7);
      \u0275\u0275property("ngIf", (ctx.submitted || ctx.outletForm.controls["phone"].touched) && ctx.outletForm.controls["phone"].hasError("required"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.submitted || ctx.outletForm.controls["phone"].touched) && (ctx.outletForm.controls["phone"].hasError("minlength") || ctx.outletForm.controls["phone"].hasError("maxlength")));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.submitted || ctx.outletForm.controls["phone"].touched) && ctx.outletForm.controls["phone"].hasError("numbersOnly"));
      \u0275\u0275advance(6);
      \u0275\u0275property("ngIf", (ctx.submitted || ctx.outletForm.controls["companyphone"].touched) && ctx.outletForm.controls["companyphone"].hasError("numbersOnly"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("", ctx.upsellName, " Name");
      \u0275\u0275advance(3);
      \u0275\u0275property("placeholder", ctx.upsellName + " Name");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.submitted || ctx.outletForm.controls["name"].touched) && ctx.outletForm.controls["name"].hasError("required"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.submitted || ctx.outletForm.controls["name"].touched) && ctx.outletForm.controls["name"].hasError("maxlength"));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", (ctx.submitted || ctx.outletForm.controls["gstno"].touched) && ctx.outletForm.controls["gstno"].hasError("invalidGST"));
      \u0275\u0275advance(19);
      \u0275\u0275property("ngIf", (ctx.submitted || ctx.outletForm.controls["location"].touched) && ctx.outletForm.controls["location"].hasError("required"));
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", (ctx.submitted || ctx.outletForm.controls["pincode"].touched) && (ctx.outletForm.controls["pincode"].hasError("minlength") || ctx.outletForm.controls["pincode"].hasError("maxlength")));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.submitted || ctx.outletForm.controls["pincode"].touched) && ctx.outletForm.controls["pincode"].hasError("numbersOnly"));
      \u0275\u0275advance(7);
      \u0275\u0275property("ngForOf", ctx.countryDropdownList);
      \u0275\u0275advance(10);
      \u0275\u0275property("ngForOf", ctx.hours);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngForOf", ctx.minutes);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngForOf", ctx.periods);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.submitted && (ctx.outletForm.controls["open_hour"].errors || ctx.outletForm.controls["open_minute"].errors || ctx.outletForm.controls["open_period"].errors));
      \u0275\u0275advance(10);
      \u0275\u0275property("ngForOf", ctx.hours);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngForOf", ctx.minutes);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngForOf", ctx.periods);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.submitted && (ctx.outletForm.controls["close_hour"].errors || ctx.outletForm.controls["close_minute"].errors || ctx.outletForm.controls["close_period"].errors));
      \u0275\u0275advance(7);
      \u0275\u0275property("value", true);
      \u0275\u0275advance(2);
      \u0275\u0275property("value", false);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ((tmp_34_0 = ctx.outletForm.get("is_third_party_outlet_id_exist")) == null ? null : tmp_34_0.value) === true || ((tmp_34_0 = ctx.outletForm.get("is_third_party_outlet_id_exist")) == null ? null : tmp_34_0.value) === "true");
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.isViewMode);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.photoPreview);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.photoPreview);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.isViewMode);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngClass", isActivatedCheckbox_r12.checked ? "bi bi-toggle-on" : "bi bi-toggle-off")("ngStyle", \u0275\u0275pureFunction1(42, _c0, ctx.isViewMode ? "not-allowed" : "pointer"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.isViewMode ? "Close" : "Cancel");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isViewMode);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isExitModalOpen);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, NgStyle, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, FormGroupDirective, FormControlName, FormsModule, AlertsComponent], styles: ['@charset "UTF-8";\n\n\n\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n  font-family: "Urbanist", sans-serif;\n}\n.section[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 20px;\n  border-radius: 8px;\n  margin-bottom: 20px;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: bold;\n  margin-bottom: 15px;\n}\nlabel[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 14px;\n  display: inline-block;\n  margin-bottom: 6px;\n}\n.form1_div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  margin-bottom: 15px;\n}\n.inputwidth[_ngcontent-%COMP%] {\n  flex: 1 1 48%;\n  min-width: 250px;\n}\n.input_box[_ngcontent-%COMP%], \nselect[_ngcontent-%COMP%], \ninput[type=text][_ngcontent-%COMP%], \ninput[type=email][_ngcontent-%COMP%], \ninput[type=number][_ngcontent-%COMP%] {\n  width: 100%;\n  border: 2px solid #DBDBDB;\n  border-radius: 5px;\n  padding: 10px;\n  font-size: 13px;\n  font-weight: 400;\n}\n.input_box[_ngcontent-%COMP%]::placeholder, \nselect[_ngcontent-%COMP%]::placeholder, \ninput[type=text][_ngcontent-%COMP%]::placeholder, \ninput[type=email][_ngcontent-%COMP%]::placeholder, \ninput[type=number][_ngcontent-%COMP%]::placeholder {\n  color: #b5b5b5 !important;\n  opacity: 1;\n  font-weight: 300;\n}\n.error[_ngcontent-%COMP%], \n.required-asterisk[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 14px;\n  margin-bottom: 0 !important;\n  margin-left: 4px;\n}\n.cancel_bt[_ngcontent-%COMP%], \n.save_bt[_ngcontent-%COMP%] {\n  padding: 8px 20px;\n  border: none;\n  border-radius: 5px;\n  font-weight: 600;\n}\n.cancel_bt[_ngcontent-%COMP%] {\n  background: #C6C6C6;\n  color: #4E4E4E;\n}\n.save_bt[_ngcontent-%COMP%] {\n  background: #800020;\n  color: white;\n}\n.save_bt[_ngcontent-%COMP%]:disabled {\n  background: #b35a78;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.switch[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n  width: 44px;\n  height: 25px;\n}\n.switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.slider[_ngcontent-%COMP%] {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #ccc;\n  transition: 0.4s;\n}\n.slider[_ngcontent-%COMP%]:before {\n  position: absolute;\n  content: "";\n  height: 18px;\n  width: 18px;\n  left: 4px;\n  bottom: 4px;\n  background-color: white;\n  transition: 0.4s;\n}\ninput[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%] {\n  background-color: #1aa080;\n}\ninput[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%]:before {\n  transform: translateX(18px);\n}\n.slider.round[_ngcontent-%COMP%] {\n  border-radius: 34px;\n}\n.slider.round[_ngcontent-%COMP%]:before {\n  border-radius: 50%;\n}\n.custom-file-upload[_ngcontent-%COMP%]   input[type=file][_ngcontent-%COMP%] {\n  display: none;\n}\n.upload-label[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border: 1px solid #e0e0e0;\n  padding: 12px 16px;\n  border-radius: 12px;\n  background-color: #fff;\n  cursor: pointer;\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);\n}\n.file-preview[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.icon-tag[_ngcontent-%COMP%] {\n  background-color: orange;\n  color: white;\n  font-size: 10px;\n  padding: 4px 6px;\n  border-radius: 4px;\n  font-weight: bold;\n}\n.file-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #222;\n}\n.file-info[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #999;\n}\n.upload-actions[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-left: 12px;\n  color: #666;\n  cursor: pointer;\n  transition: color 0.3s ease;\n}\n.upload-actions[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:hover {\n  color: #000;\n}\n.photo-preview-container[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  border: 1px solid #ccc;\n  padding: 8px;\n  border-radius: 4px;\n  background: #f9f9f9;\n}\n.photo-preview-img[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border-radius: 4px;\n  object-fit: cover;\n  border: 1px solid #ddd;\n}\n.photo-info-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.photo-filename[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #333;\n}\n.photo-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n}\n.btn-remove[_ngcontent-%COMP%] {\n  padding: 4px 8px;\n  font-size: 13px;\n  color: white;\n  background: #800020;\n  border: none;\n  border-radius: 4px;\n  cursor: pointer;\n}\n.photo-upload-hint[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  font-size: 13px;\n  color: #666;\n}\n.btn_div[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: end;\n}\n.bi-toggle-on[_ngcontent-%COMP%] {\n  color: #1AA080;\n}\n.bi-toggle-off[_ngcontent-%COMP%] {\n  color: rgb(212, 14, 14);\n}\n.form-control[_ngcontent-%COMP%]:disabled, \ninput[disabled][_ngcontent-%COMP%], \nselect[disabled][_ngcontent-%COMP%], \ntextarea[disabled][_ngcontent-%COMP%], \n.input_box[_ngcontent-%COMP%]:disabled {\n  background-color: #f5f5f5 !important;\n  cursor: not-allowed;\n  opacity: 0.8;\n}\ninput[type=file][_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.btn-remove[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n  background: #b35a78 !important;\n}\n.time-dropdown-container[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  width: 100%;\n}\n.time-dropdown-container[_ngcontent-%COMP%]   .time_select[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n/*# sourceMappingURL=outlet-creation.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OutletCreationComponent, { className: "OutletCreationComponent", filePath: "src\\app\\Outlet\\outlet-creation\\outlet-creation.component.ts", lineNumber: 364 });
})();

// src/app/Outlet/outlet-creation/outlet-creation-routing.module.ts
var routes = [
  { path: "", component: OutletCreationComponent },
  { path: ":id", component: OutletCreationComponent }
  // { path: 'create-outlet', component: OutletCreationComponent },
  // { path: 'view-outlet', component: OutletCreationComponent },
  // { path: 'view-outlet/:id', component: OutletCreationComponent },
  // { path: 'payment-details/:id', component: PaymentDetailsComponent }, // Default route for this module
];
var OutletCreationRoutingModule = class _OutletCreationRoutingModule {
  static \u0275fac = function OutletCreationRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OutletCreationRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _OutletCreationRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/Outlet/outlet-creation/outlet-creation.module.ts
var OutletCreationModule = class _OutletCreationModule {
  static \u0275fac = function OutletCreationModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OutletCreationModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _OutletCreationModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    OutletCreationRoutingModule
  ] });
};
export {
  OutletCreationModule
};
//# sourceMappingURL=chunk-KTJ2FSEH.js.map
