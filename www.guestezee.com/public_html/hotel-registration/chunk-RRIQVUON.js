import {
  OutletCreationService
} from "./chunk-LMJCQYB4.js";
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
  DOMAIN_NAME,
  ENDPOINTS,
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

// src/app/features-list/feature-creation/feature-creation.component.ts
var _c0 = (a0) => ({ "cursor": a0, "font-size": "25px", "margin-left": "10%" });
function FeatureCreationComponent_p_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, " Name is required ");
    \u0275\u0275elementEnd();
  }
}
function FeatureCreationComponent_p_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, " Email is required ");
    \u0275\u0275elementEnd();
  }
}
function FeatureCreationComponent_p_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, " Invalid email format ");
    \u0275\u0275elementEnd();
  }
}
function FeatureCreationComponent_p_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, " Phone number is required ");
    \u0275\u0275elementEnd();
  }
}
function FeatureCreationComponent_p_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, " Phone number must be exactly 10 digits ");
    \u0275\u0275elementEnd();
  }
}
function FeatureCreationComponent_p_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, " Numbers only ");
    \u0275\u0275elementEnd();
  }
}
function FeatureCreationComponent_p_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, " Numbers only ");
    \u0275\u0275elementEnd();
  }
}
function FeatureCreationComponent_p_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.upsellName, " name is required ");
  }
}
function FeatureCreationComponent_p_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.upsellName, " name cannot exceed 50 characters ");
  }
}
function FeatureCreationComponent_p_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.outletForm.controls["gstno"].errors == null ? null : ctx_r1.outletForm.controls["gstno"].errors["invalidGST"] == null ? null : ctx_r1.outletForm.controls["gstno"].errors["invalidGST"].message, " ");
  }
}
function FeatureCreationComponent_p_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, " Location is required ");
    \u0275\u0275elementEnd();
  }
}
function FeatureCreationComponent_p_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, " Pincode must be exactly 6 digits ");
    \u0275\u0275elementEnd();
  }
}
function FeatureCreationComponent_p_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, " Numbers only ");
    \u0275\u0275elementEnd();
  }
}
function FeatureCreationComponent_option_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r3 = ctx.$implicit;
    \u0275\u0275property("value", c_r3.country);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r3.country);
  }
}
function FeatureCreationComponent_option_92_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r4 = ctx.$implicit;
    \u0275\u0275property("value", h_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(h_r4);
  }
}
function FeatureCreationComponent_option_96_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r5 = ctx.$implicit;
    \u0275\u0275property("value", m_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r5);
  }
}
function FeatureCreationComponent_option_100_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r6 = ctx.$implicit;
    \u0275\u0275property("value", p_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r6);
  }
}
function FeatureCreationComponent_p_101_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, " Open time is required ");
    \u0275\u0275elementEnd();
  }
}
function FeatureCreationComponent_option_111_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const h_r7 = ctx.$implicit;
    \u0275\u0275property("value", h_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(h_r7);
  }
}
function FeatureCreationComponent_option_115_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r8 = ctx.$implicit;
    \u0275\u0275property("value", m_r8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r8);
  }
}
function FeatureCreationComponent_option_119_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r9 = ctx.$implicit;
    \u0275\u0275property("value", p_r9);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r9);
  }
}
function FeatureCreationComponent_p_120_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, " Close time is required ");
    \u0275\u0275elementEnd();
  }
}
function FeatureCreationComponent_div_131_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275text(1, " Third Party Outlet ID is required ");
    \u0275\u0275elementEnd();
  }
}
function FeatureCreationComponent_div_131_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "label");
    \u0275\u0275text(2, "Third Party Outlet ID");
    \u0275\u0275elementStart(3, "span", 8);
    \u0275\u0275text(4, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(5, "input", 46);
    \u0275\u0275template(6, FeatureCreationComponent_div_131_p_6_Template, 2, 0, "p", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", (ctx_r1.submitted || ctx_r1.outletForm.controls["third_party_outlet_id"].touched) && ctx_r1.outletForm.controls["third_party_outlet_id"].hasError("required"));
  }
}
function FeatureCreationComponent_div_137_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Upload an image exactly 1280 x 720 pixels (max ", ctx_r1.maxSizeMB, "MB | JPG, JPEG, PNG) ");
  }
}
function FeatureCreationComponent_div_138_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275element(1, "img", 49);
    \u0275\u0275elementStart(2, "div", 50)(3, "span", 51);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 52)(6, "button", 53);
    \u0275\u0275listener("click", function FeatureCreationComponent_div_138_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.removePhoto());
    });
    \u0275\u0275text(7, "Remove");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.photoPreview, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.photoName);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isViewMode);
  }
}
function FeatureCreationComponent_button_148_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 54);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Save ", ctx_r1.upsellName, "");
  }
}
function FeatureCreationComponent_div_149_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 55)(1, "div", 56)(2, "h2", 57);
    \u0275\u0275text(3, "Are you sure you want to exit?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 58)(5, "button", 59);
    \u0275\u0275listener("click", function FeatureCreationComponent_div_149_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeExitModal());
    });
    \u0275\u0275text(6, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 60);
    \u0275\u0275listener("click", function FeatureCreationComponent_div_149_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmExit());
    });
    \u0275\u0275text(8, "Exit");
    \u0275\u0275elementEnd()()()();
  }
}
var FeatureCreationComponent = class _FeatureCreationComponent {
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
  outletForm;
  outletdata = {};
  outlet_id = 0;
  photoPreview = "";
  photoName = "";
  maxSizeMB = 2;
  submitted = false;
  options = { autoClose: true, keepAfterRouteChange: false };
  isExitModalOpen = false;
  member_id;
  editScreen = false;
  isViewMode = false;
  customerData;
  technicalInfos = [];
  hours = ["00", ...Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, "0"))];
  minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, "0"));
  periods = ["AM", "PM"];
  countryDropdownList = [
    { "country": "Afghanistan" },
    { "country": "\xC5land (Finland)" },
    { "country": "Albania" },
    { "country": "Algeria" },
    { "country": "American Samoa (US)" },
    { "country": "Andorra" },
    { "country": "Angola" },
    { "country": "Anguilla (BOT)" },
    { "country": "Antigua and Barbuda" },
    { "country": "Argentina" },
    { "country": "Armenia" },
    { "country": "Artsakh" },
    { "country": "Aruba (Netherlands)" },
    { "country": "Australia" },
    { "country": "Austria" },
    { "country": "Azerbaijan" },
    { "country": "Bahamas" },
    { "country": "Bahrain" },
    { "country": "Bangladesh" },
    { "country": "Barbados" },
    { "country": "Belarus" },
    { "country": "Belgium" },
    { "country": "Belize" },
    { "country": "Benin" },
    { "country": "Bermuda (BOT)" },
    { "country": "Bhutan" },
    { "country": "Bolivia" },
    { "country": "Bonaire (Netherlands)" },
    { "country": "Bosnia and Herzegovina" },
    { "country": "Botswana" },
    { "country": "Brazil" },
    { "country": "British Virgin Islands (BOT)" },
    { "country": "Brunei" },
    { "country": "Bulgaria" },
    { "country": "Burkina Faso" },
    { "country": "Burundi" },
    { "country": "Cambodia" },
    { "country": "Cameroon" },
    { "country": "Canada" },
    { "country": "Cape Verde" },
    { "country": "Cayman Islands (BOT)" },
    { "country": "Central African Republic" },
    { "country": "Chad" },
    { "country": "Chile" },
    { "country": "China" },
    { "country": "Christmas Island (Australia)" },
    { "country": "Cocos (Keeling) Islands (Australia)" },
    { "country": "Colombia" },
    { "country": "Comoros" },
    { "country": "Congo" },
    { "country": "Cook Islands" },
    { "country": "Costa Rica" },
    { "country": "Croatia" },
    { "country": "Cuba" },
    { "country": "Cura\xE7ao (Netherlands)" },
    { "country": "Cyprus" },
    { "country": "Czech Republic" },
    { "country": "Denmark" },
    { "country": "Djibouti" },
    { "country": "Dominica" },
    { "country": "Dominican Republic" },
    { "country": "DR Congo" },
    { "country": "East Timor" },
    { "country": "Ecuador" },
    { "country": "Egypt" },
    { "country": "El Salvador" },
    { "country": "Equatorial Guinea" },
    { "country": "Eritrea" },
    { "country": "Estonia" },
    { "country": "Eswatini" },
    { "country": "Ethiopia" },
    { "country": "Falkland Islands (BOT)" },
    { "country": "Faroe Islands (Denmark)" },
    { "country": "Fiji" },
    { "country": "Finland" },
    { "country": "France" },
    { "country": "French Guiana (France)" },
    { "country": "French Polynesia (France)" },
    { "country": "Gabon" },
    { "country": "Gambia" },
    { "country": "Georgia" },
    { "country": "Germany" },
    { "country": "Ghana" },
    { "country": "Gibraltar (BOT)" },
    { "country": "Greece" },
    { "country": "Greenland (Denmark)" },
    { "country": "Grenada" },
    { "country": "Guadeloupe (France)" },
    { "country": "Guam (US)" },
    { "country": "Guatemala" },
    { "country": "Guernsey (Crown Dependency)" },
    { "country": "Guinea" },
    { "country": "Guinea-Bissau" },
    { "country": "Guyana" },
    { "country": "Haiti" },
    { "country": "Honduras" },
    { "country": "Hong Kong" },
    { "country": "Hungary" },
    { "country": "Iceland" },
    { "country": "India" },
    { "country": "Indonesia" },
    { "country": "Iran" },
    { "country": "Iraq" },
    { "country": "Ireland" },
    { "country": "Isle of Man (Crown Dependency)" },
    { "country": "Israel" },
    { "country": "Italy" },
    { "country": "Ivory Coast" },
    { "country": "Jamaica" },
    { "country": "Japan" },
    { "country": "Jersey (Crown Dependency)" },
    { "country": "Jordan" },
    { "country": "Kazakhstan" },
    { "country": "Kenya" },
    { "country": "Kiribati" },
    { "country": "Kosovo" },
    { "country": "Kuwait" },
    { "country": "Kyrgyzstan" },
    { "country": "Laos" },
    { "country": "Latvia" },
    { "country": "Lebanon" },
    { "country": "Lesotho" },
    { "country": "Liberia" },
    { "country": "Libya" },
    { "country": "Liechtenstein" },
    { "country": "Lithuania" },
    { "country": "Luxembourg" },
    { "country": "Macau" },
    { "country": "Madagascar" },
    { "country": "Malawi" },
    { "country": "Malaysia" },
    { "country": "Maldives" },
    { "country": "Mali" },
    { "country": "Malta" },
    { "country": "Marshall Islands" },
    { "country": "Martinique (France)" },
    { "country": "Mauritania" },
    { "country": "Mauritius" },
    { "country": "Mayotte (France)" },
    { "country": "Mexico" },
    { "country": "Micronesia" },
    { "country": "Moldova" },
    { "country": "Monaco" },
    { "country": "Mongolia" },
    { "country": "Montenegro" },
    { "country": "Montserrat (BOT)" },
    { "country": "Morocco" },
    { "country": "Mozambique" },
    { "country": "Myanmar" },
    { "country": "Namibia" },
    { "country": "Nauru" },
    { "country": "Nepal" },
    { "country": "Netherlands" },
    { "country": "New Caledonia (France)" },
    { "country": "New Zealand" },
    { "country": "Nicaragua" },
    { "country": "Niger" },
    { "country": "Nigeria" },
    { "country": "Niue" },
    { "country": "Norfolk Island (Australia)" },
    { "country": "North Korea" },
    { "country": "North Macedonia" },
    { "country": "Northern Cyprus" },
    { "country": "Northern Mariana Islands (US)" },
    { "country": "Norway" },
    { "country": "Oman" },
    { "country": "Pakistan" },
    { "country": "Palau" },
    { "country": "Palestine" },
    { "country": "Panama" },
    { "country": "Papua New Guinea" },
    { "country": "Paraguay" },
    { "country": "Peru" },
    { "country": "Philippines" },
    { "country": "Pitcairn Islands (BOT)" },
    { "country": "Poland" },
    { "country": "Portugal" },
    { "country": "Puerto Rico (US)" },
    { "country": "Qatar" },
    { "country": "R\xE9union (France)" },
    { "country": "Romania" },
    { "country": "Russia" },
    { "country": "Rwanda" },
    { "country": "Saba (Netherlands)" },
    { "country": "Saint Barth\xE9lemy (France)" },
    { "country": "Saint Helena, Ascension and Tristan da Cunha (BOT)" },
    { "country": "Saint Kitts and Nevis" },
    { "country": "Saint Lucia" },
    { "country": "Saint Martin (France)" },
    { "country": "Saint Pierre and Miquelon (France)" },
    { "country": "Saint Vincent and the Grenadines" },
    { "country": "Samoa" },
    { "country": "San Marino" },
    { "country": "S\xE3o Tom\xE9 and Pr\xEDncipe" },
    { "country": "Saudi Arabia" },
    { "country": "Senegal" },
    { "country": "Serbia" },
    { "country": "Seychelles" },
    { "country": "Sierra Leone" },
    { "country": "Singapore" },
    { "country": "Sint Eustatius (Netherlands)" },
    { "country": "Sint Maarten (Netherlands)" },
    { "country": "Slovakia" },
    { "country": "Slovenia" },
    { "country": "Solomon Islands" },
    { "country": "Somalia" },
    { "country": "South Africa" },
    { "country": "South Korea" },
    { "country": "South Sudan" },
    { "country": "Spain" },
    { "country": "Sri Lanka" },
    { "country": "Sudan" },
    { "country": "Suricountry" },
    { "country": "Svalbard and Jan Mayen (Norway)" },
    { "country": "Sweden" },
    { "country": "Switzerland" },
    { "country": "Syria" },
    { "country": "Taiwan" },
    { "country": "Tajikistan" },
    { "country": "Tanzania" },
    { "country": "Thailand" },
    { "country": "Togo" },
    { "country": "Tokelau (NZ)" },
    { "country": "Tonga" },
    { "country": "Transnistria" },
    { "country": "Trinidad and Tobago" },
    { "country": "Tunisia" },
    { "country": "Turkey" },
    { "country": "Turkmenistan" },
    { "country": "Turks and Caicos Islands (BOT)" },
    { "country": "Tuvalu" },
    { "country": "U.S. Virgin Islands (US)" },
    { "country": "Uganda" },
    { "country": "Ukraine" },
    { "country": "United Arab Emirates" },
    { "country": "United Kingdom" },
    { "country": "United States" },
    { "country": "Uruguay" },
    { "country": "Uzbekistan" },
    { "country": "Vanuatu" },
    { "country": "Vatican City" },
    { "country": "Venezuela" },
    { "country": "Vietnam" },
    { "country": "Wallis and Futuna (France)" },
    { "country": "Western Sahara" },
    { "country": "Yemen" }
  ];
  upsellName = "Feature";
  // For labels
  passedOutletType = "";
  // For categorization
  constructor(fb, outletCreationService, loaderService, alertService, router, route, localService, profileService, permissionService, hotelEnrollmentService, technicalInfoService) {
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
    this.route.queryParams.subscribe((params) => {
      if (params["outlet_type"]) {
        this.passedOutletType = params["outlet_type"];
        this.upsellName = params["outlet_type"];
      }
    });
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
    }
    if (this.isViewMode) {
      this.outletForm.disable({ emitEvent: false });
    }
  }
  // Permission helpers - Reuse FEATURES permission
  get canAddFeatures() {
    const permission = this.permissionService.getModulePermission("FEATURES");
    return permission?.has_add_permission ?? false;
  }
  get canEditFeatures() {
    const permission = this.permissionService.getModulePermission("FEATURES");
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
      location: ["", Validators.required],
      // pincode: ['', [Validators.required, this.onlyNumbersValidator]],
      pincode: ["", [Validators.minLength(6), Validators.maxLength(6), this.onlyNumbersValidator]],
      delivery_pickup_point_pincode: [""],
      country: [""],
      // open_time: ['', [Validators.required, this.time12HrValidator]],
      open_time: ["", [this.time12HrValidator]],
      close_time: ["", [this.time12HrValidator]],
      enable_distance_radius: [false],
      sendordermail: [true],
      takephoto: [""],
      // winhms_outlet_id: ['', Validators.required],
      third_party_outlet_id: [""],
      is_third_party_outlet_id_exist: [false],
      // property_name: ['', Validators.required],
      // x_api_key: ['', Validators.required],
      // Hotel_Code: ['', Validators.required],
      property_name: [""],
      x_api_key: [""],
      Hotel_Code: [""],
      is_active: [true],
      // Separate time controls
      open_hour: ["", Validators.required],
      open_minute: ["", Validators.required],
      open_period: ["", Validators.required],
      close_hour: ["", Validators.required],
      close_minute: ["", Validators.required],
      close_period: ["", Validators.required]
    });
  }
  getHotelTechnicalInfo() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.member_id
        }
      }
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
          if (attr && attr.key && attr.value) {
            const attrKey = attr.key.toLowerCase();
            if (attrKey.includes(searchBase)) {
              return attr.value;
            }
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
    return /^(0?[0-9]|1[0-2]):[0-5][0-9]\s?(AM|PM)$/i.test(v) ? null : { invalidTime: true };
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
    if (clean !== raw) {
      c.setValue(clean, { emitEvent: false });
    }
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
  gstValidator(control) {
    if (!control.value)
      return null;
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
    if (!gstRegex.test(control.value)) {
      return {
        invalidGST: { message: "Enter a valid 15-digit GST Number" }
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
    }, () => {
      this.alertService.error("Upload error", this.options);
      this.photoPreview = "";
      this.photoName = "";
    });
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
    this.alertService.success("Photo removed successfully!", this.options);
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
      outlet_type: this.passedOutletType,
      // Explicitly passing the type
      // Programmatic mapping for hidden/removed fields
      Hotel_Code: this.customerData?.Hotel_Code || "",
      winhms_outlet_id: fv.third_party_outlet_id,
      is_third_party_outlet_id_exist: existBool,
      property_name: this.extractTechInfo("property_name") || this.extractTechInfo("Property Name") || "",
      x_api_key: this.extractTechInfo("x_api_key") || this.extractTechInfo("X API Key") || ""
    });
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
    this.router.navigate(["/features-list"], { queryParams: { outlet_type: this.passedOutletType } });
  }
  static \u0275fac = function FeatureCreationComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeatureCreationComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(OutletCreationService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(TechnicalInfoService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FeatureCreationComponent, selectors: [["app-feature-creation"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 150, vars: 41, consts: [["photoInput", ""], ["isActivatedCheckbox", ""], [1, "main"], [1, "centered-container"], [3, "ngSubmit", "formGroup"], [1, "section"], [1, "form-grid"], [1, "form-group", "form1_div"], [1, "required-asterisk"], ["type", "text", "formControlName", "owner_name", 1, "input_box", 3, "placeholder"], ["class", "error", 4, "ngIf"], ["type", "text", "formControlName", "email", "placeholder", "Email", 1, "input_box"], ["type", "text", "formControlName", "phone", "placeholder", "Phone", 1, "input_box", 3, "input"], ["type", "text", "formControlName", "companyphone", "placeholder", "Company Phone", 1, "input_box", 3, "input"], ["type", "text", "formControlName", "name", "maxlength", "50", 1, "input_box", 3, "placeholder"], ["type", "text", "formControlName", "gstno", "placeholder", "GST Number", 1, "input_box"], ["type", "text", "formControlName", "address", "placeholder", "Address", 1, "input_box"], ["type", "text", "formControlName", "address1", "placeholder", "Address 1", 1, "input_box"], ["type", "text", "formControlName", "doorno", "placeholder", "Door No / Area", 1, "input_box"], ["type", "text", "formControlName", "location", "placeholder", "Location", 1, "input_box"], ["type", "text", "formControlName", "pincode", "placeholder", "Pincode", 1, "input_box", 3, "input"], ["formControlName", "country", 1, "input_box"], ["value", "", "disabled", "", "selected", ""], [3, "value", 4, "ngFor", "ngForOf"], [1, "time-dropdown-container"], ["formControlName", "open_hour", 1, "input_box", "time_select"], ["formControlName", "open_minute", 1, "input_box", "time_select"], ["formControlName", "open_period", 1, "input_box", "time_select"], ["formControlName", "close_hour", 1, "input_box", "time_select"], ["formControlName", "close_minute", 1, "input_box", "time_select"], ["formControlName", "close_period", 1, "input_box", "time_select"], ["formControlName", "is_third_party_outlet_id_exist", 1, "input_box"], [3, "value"], ["class", "form-group form1_div", 4, "ngIf"], ["type", "file", "id", "photoInput", "accept", "image/*", 1, "input_box", 3, "change", "disabled"], ["class", "photo-upload-hint", 4, "ngIf"], ["class", "photo-preview-container", 4, "ngIf"], [1, "form-group", "form1_div", 2, "display", "flex", "align-items", "center", "border", "1px solid #ddd", "padding", "6px", "border-radius", "10px", "width", "15%"], [1, "mb-0", 2, "font-weight", "600", "font-size", "14px"], ["type", "checkbox", "formControlName", "is_active", "hidden", "", 3, "disabled"], [3, "click", "ngClass", "ngStyle"], [1, "btn_div"], ["type", "button", 1, "btn", "cancel_bt", "mr-2", 3, "click"], ["type", "submit", "class", "btn save_bt", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 9999;", 4, "ngIf"], [1, "error"], ["type", "text", "formControlName", "third_party_outlet_id", 1, "input_box"], [1, "photo-upload-hint"], [1, "photo-preview-container"], ["alt", "preview", 1, "photo-preview-img", 3, "src"], [1, "photo-info-actions"], [1, "photo-filename"], [1, "photo-buttons"], ["type", "button", 1, "btn-remove", 3, "click", "disabled"], ["type", "submit", 1, "btn", "save_bt"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center", "z-index", "9999"], [2, "background", "white", "padding", "30px", "border-radius", "15px", "width", "450px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [2, "margin-bottom", "10px", "font-size", "20px", "font-weight", "bold"], [2, "display", "flex", "justify-content", "space-around", "margin-top", "25px"], [2, "padding", "12px", "background", "#E1E2EB", "color", "black", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"], [2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"]], template: function FeatureCreationComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 2);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 3)(3, "form", 4);
      \u0275\u0275listener("ngSubmit", function FeatureCreationComponent_Template_form_ngSubmit_3_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSubmit());
      });
      \u0275\u0275elementStart(4, "div", 5)(5, "h3");
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 6)(8, "div", 7)(9, "label");
      \u0275\u0275text(10, "Name");
      \u0275\u0275elementStart(11, "span", 8);
      \u0275\u0275text(12, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(13, "input", 9);
      \u0275\u0275template(14, FeatureCreationComponent_p_14_Template, 2, 0, "p", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 7)(16, "label");
      \u0275\u0275text(17, "Email");
      \u0275\u0275elementStart(18, "span", 8);
      \u0275\u0275text(19, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(20, "input", 11);
      \u0275\u0275template(21, FeatureCreationComponent_p_21_Template, 2, 0, "p", 10)(22, FeatureCreationComponent_p_22_Template, 2, 0, "p", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "div", 7)(24, "label");
      \u0275\u0275text(25, "Phone Number");
      \u0275\u0275elementStart(26, "span", 8);
      \u0275\u0275text(27, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "input", 12);
      \u0275\u0275listener("input", function FeatureCreationComponent_Template_input_input_28_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.validateNumberInput("phone"));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(29, FeatureCreationComponent_p_29_Template, 2, 0, "p", 10)(30, FeatureCreationComponent_p_30_Template, 2, 0, "p", 10)(31, FeatureCreationComponent_p_31_Template, 2, 0, "p", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "div", 7)(33, "label");
      \u0275\u0275text(34, "Company Phone Number");
      \u0275\u0275element(35, "span");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "input", 13);
      \u0275\u0275listener("input", function FeatureCreationComponent_Template_input_input_36_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.validateNumberInput("companyphone"));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(37, FeatureCreationComponent_p_37_Template, 2, 0, "p", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "div", 7)(39, "label");
      \u0275\u0275text(40);
      \u0275\u0275elementStart(41, "span", 8);
      \u0275\u0275text(42, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(43, "input", 14);
      \u0275\u0275template(44, FeatureCreationComponent_p_44_Template, 2, 1, "p", 10)(45, FeatureCreationComponent_p_45_Template, 2, 1, "p", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "div", 7)(47, "label");
      \u0275\u0275text(48, "GST No ");
      \u0275\u0275elementEnd();
      \u0275\u0275element(49, "input", 15);
      \u0275\u0275template(50, FeatureCreationComponent_p_50_Template, 2, 1, "p", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "div", 7)(52, "label");
      \u0275\u0275text(53, "Address Line 1 ");
      \u0275\u0275elementEnd();
      \u0275\u0275element(54, "input", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "div", 7)(56, "label");
      \u0275\u0275text(57, "Address Line 2");
      \u0275\u0275elementEnd();
      \u0275\u0275element(58, "input", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "div", 7)(60, "label");
      \u0275\u0275text(61, "Door No ");
      \u0275\u0275elementEnd();
      \u0275\u0275element(62, "input", 18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "div", 7)(64, "label");
      \u0275\u0275text(65, "Location ");
      \u0275\u0275elementStart(66, "span", 8);
      \u0275\u0275text(67, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(68, "input", 19);
      \u0275\u0275template(69, FeatureCreationComponent_p_69_Template, 2, 0, "p", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "div", 7)(71, "label");
      \u0275\u0275text(72, "Pincode ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(73, "input", 20);
      \u0275\u0275listener("input", function FeatureCreationComponent_Template_input_input_73_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.validateNumberInput("pincode"));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(74, FeatureCreationComponent_p_74_Template, 2, 0, "p", 10)(75, FeatureCreationComponent_p_75_Template, 2, 0, "p", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "div", 7)(77, "label");
      \u0275\u0275text(78, "Country ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "select", 21)(80, "option", 22);
      \u0275\u0275text(81, "Select Country");
      \u0275\u0275elementEnd();
      \u0275\u0275template(82, FeatureCreationComponent_option_82_Template, 2, 2, "option", 23);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(83, "div", 7)(84, "label");
      \u0275\u0275text(85, "Open Time");
      \u0275\u0275elementStart(86, "span", 8);
      \u0275\u0275text(87, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(88, "div", 24)(89, "select", 25)(90, "option", 22);
      \u0275\u0275text(91, "Hr");
      \u0275\u0275elementEnd();
      \u0275\u0275template(92, FeatureCreationComponent_option_92_Template, 2, 2, "option", 23);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(93, "select", 26)(94, "option", 22);
      \u0275\u0275text(95, "Min");
      \u0275\u0275elementEnd();
      \u0275\u0275template(96, FeatureCreationComponent_option_96_Template, 2, 2, "option", 23);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(97, "select", 27)(98, "option", 22);
      \u0275\u0275text(99, "AM/PM");
      \u0275\u0275elementEnd();
      \u0275\u0275template(100, FeatureCreationComponent_option_100_Template, 2, 2, "option", 23);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(101, FeatureCreationComponent_p_101_Template, 2, 0, "p", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(102, "div", 7)(103, "label");
      \u0275\u0275text(104, "Close Time");
      \u0275\u0275elementStart(105, "span", 8);
      \u0275\u0275text(106, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(107, "div", 24)(108, "select", 28)(109, "option", 22);
      \u0275\u0275text(110, "Hr");
      \u0275\u0275elementEnd();
      \u0275\u0275template(111, FeatureCreationComponent_option_111_Template, 2, 2, "option", 23);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(112, "select", 29)(113, "option", 22);
      \u0275\u0275text(114, "Min");
      \u0275\u0275elementEnd();
      \u0275\u0275template(115, FeatureCreationComponent_option_115_Template, 2, 2, "option", 23);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(116, "select", 30)(117, "option", 22);
      \u0275\u0275text(118, "AM/PM");
      \u0275\u0275elementEnd();
      \u0275\u0275template(119, FeatureCreationComponent_option_119_Template, 2, 2, "option", 23);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(120, FeatureCreationComponent_p_120_Template, 2, 0, "p", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(121, "div", 7)(122, "label");
      \u0275\u0275text(123, "Is Third Party Outlet ID Exist?");
      \u0275\u0275elementStart(124, "span", 8);
      \u0275\u0275text(125, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(126, "select", 31)(127, "option", 32);
      \u0275\u0275text(128, "Yes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(129, "option", 32);
      \u0275\u0275text(130, "No");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(131, FeatureCreationComponent_div_131_Template, 7, 1, "div", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(132, "div", 7)(133, "label");
      \u0275\u0275text(134, "Outlet Photo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(135, "input", 34, 0);
      \u0275\u0275listener("change", function FeatureCreationComponent_Template_input_change_135_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onPhotoUpload($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(137, FeatureCreationComponent_div_137_Template, 2, 1, "div", 35)(138, FeatureCreationComponent_div_138_Template, 8, 3, "div", 36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(139, "div", 37)(140, "p", 38);
      \u0275\u0275text(141, "Active");
      \u0275\u0275elementEnd();
      \u0275\u0275element(142, "input", 39, 1);
      \u0275\u0275elementStart(144, "i", 40);
      \u0275\u0275listener("click", function FeatureCreationComponent_Template_i_click_144_listener() {
        \u0275\u0275restoreView(_r1);
        const isActivatedCheckbox_r11 = \u0275\u0275reference(143);
        return \u0275\u0275resetView(!ctx.isViewMode && isActivatedCheckbox_r11.click());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(145, "div", 41)(146, "button", 42);
      \u0275\u0275listener("click", function FeatureCreationComponent_Template_button_click_146_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.openExitModal());
      });
      \u0275\u0275text(147);
      \u0275\u0275elementEnd();
      \u0275\u0275template(148, FeatureCreationComponent_button_148_Template, 2, 1, "button", 43);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(149, FeatureCreationComponent_div_149_Template, 9, 0, "div", 44);
    }
    if (rf & 2) {
      let tmp_31_0;
      const isActivatedCheckbox_r11 = \u0275\u0275reference(143);
      \u0275\u0275advance(3);
      \u0275\u0275property("formGroup", ctx.outletForm);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.isViewMode ? "View " + ctx.upsellName : ctx.outlet_id === 0 ? ctx.upsellName + " Creation" : "Edit " + ctx.upsellName);
      \u0275\u0275advance(7);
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
      \u0275\u0275property("ngIf", ((tmp_31_0 = ctx.outletForm.get("is_third_party_outlet_id_exist")) == null ? null : tmp_31_0.value) === true || ((tmp_31_0 = ctx.outletForm.get("is_third_party_outlet_id_exist")) == null ? null : tmp_31_0.value) === "true");
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.isViewMode);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", !ctx.photoPreview);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.photoPreview);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.isViewMode);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngClass", isActivatedCheckbox_r11.checked ? "bi bi-toggle-on" : "bi bi-toggle-off")("ngStyle", \u0275\u0275pureFunction1(39, _c0, ctx.isViewMode ? "not-allowed" : "pointer"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.isViewMode ? "Close" : "Cancel");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isViewMode);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isExitModalOpen);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, NgStyle, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, FormGroupDirective, FormControlName, FormsModule, AlertsComponent], styles: ['\n\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n  font-family: "Urbanist", sans-serif;\n}\n.section[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 20px;\n  border-radius: 8px;\n  margin-bottom: 20px;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: bold;\n  margin-bottom: 15px;\n}\nlabel[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 14px;\n  display: inline-block;\n  margin-bottom: 6px;\n}\n.form1_div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  margin-bottom: 15px;\n}\n.inputwidth[_ngcontent-%COMP%] {\n  flex: 1 1 48%;\n  min-width: 250px;\n}\n.input_box[_ngcontent-%COMP%], \nselect[_ngcontent-%COMP%], \ninput[type=text][_ngcontent-%COMP%], \ninput[type=email][_ngcontent-%COMP%], \ninput[type=number][_ngcontent-%COMP%] {\n  width: 100%;\n  border: 2px solid #DBDBDB;\n  border-radius: 5px;\n  padding: 10px;\n  font-size: 13px;\n  font-weight: 400;\n}\n.error[_ngcontent-%COMP%], \n.required-asterisk[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 14px;\n  margin-bottom: 0 !important;\n  margin-left: 4px;\n}\n.cancel_bt[_ngcontent-%COMP%], \n.save_bt[_ngcontent-%COMP%] {\n  padding: 8px 20px;\n  border: none;\n  border-radius: 5px;\n  font-weight: 600;\n}\n.cancel_bt[_ngcontent-%COMP%] {\n  background: #C6C6C6;\n  color: #4E4E4E;\n}\n.save_bt[_ngcontent-%COMP%] {\n  background: #800020;\n  color: white;\n}\n.save_bt[_ngcontent-%COMP%]:disabled {\n  background: #b35a78;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.photo-preview-container[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  border: 1px solid #ccc;\n  padding: 8px;\n  border-radius: 4px;\n  background: #f9f9f9;\n}\n.photo-preview-img[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border-radius: 4px;\n  object-fit: cover;\n  border: 1px solid #ddd;\n}\n.photo-info-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.photo-filename[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #333;\n}\n.photo-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n}\n.btn-remove[_ngcontent-%COMP%] {\n  padding: 4px 8px;\n  font-size: 13px;\n  color: white;\n  background: #800020;\n  border: none;\n  border-radius: 4px;\n  cursor: pointer;\n}\n.photo-upload-hint[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  font-size: 13px;\n  color: #666;\n}\n.btn_div[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: end;\n}\n.bi-toggle-on[_ngcontent-%COMP%] {\n  color: #1AA080;\n}\n.bi-toggle-off[_ngcontent-%COMP%] {\n  color: rgb(212, 14, 14);\n}\n.form-control[_ngcontent-%COMP%]:disabled, \ninput[disabled][_ngcontent-%COMP%], \nselect[disabled][_ngcontent-%COMP%], \ntextarea[disabled][_ngcontent-%COMP%], \n.input_box[_ngcontent-%COMP%]:disabled {\n  background-color: #f5f5f5 !important;\n  cursor: not-allowed;\n  opacity: 0.8;\n}\ninput[type=file][_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.btn-remove[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n  background: #b35a78 !important;\n}\n.time-dropdown-container[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  width: 100%;\n}\n.time-dropdown-container[_ngcontent-%COMP%]   .time_select[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n/*# sourceMappingURL=feature-creation.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FeatureCreationComponent, { className: "FeatureCreationComponent", filePath: "src\\app\\features-list\\feature-creation\\feature-creation.component.ts", lineNumber: 26 });
})();

// src/app/features-list/feature-creation/feature-creation-routing.module.ts
var routes = [
  { path: "", component: FeatureCreationComponent },
  { path: ":id", component: FeatureCreationComponent }
];
var FeatureCreationRoutingModule = class _FeatureCreationRoutingModule {
  static \u0275fac = function FeatureCreationRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeatureCreationRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _FeatureCreationRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/features-list/feature-creation/feature-creation.module.ts
var FeatureCreationModule = class _FeatureCreationModule {
  static \u0275fac = function FeatureCreationModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeatureCreationModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _FeatureCreationModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    FeatureCreationRoutingModule
  ] });
};
export {
  FeatureCreationModule
};
//# sourceMappingURL=chunk-RRIQVUON.js.map
