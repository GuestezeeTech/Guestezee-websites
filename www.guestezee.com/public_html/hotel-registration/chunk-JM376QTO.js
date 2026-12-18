import {
  UpsellService
} from "./chunk-JLDO2UDT.js";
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
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RadioControlValueAccessor,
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
  AuthTokenService,
  DOMAIN_NAME,
  ENDPOINTS,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  ActivatedRoute,
  BehaviorSubject,
  CommonModule,
  DatePipe,
  HttpClient,
  HttpHeaders,
  NgClass,
  NgForOf,
  NgIf,
  Router,
  RouterModule,
  SlicePipe,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-RCNFPG3S.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/features-list/features-list.service.ts
var FeaturesListService = class _FeaturesListService {
  http;
  authTokenService;
  data = new BehaviorSubject("");
  currentData = this.data.asObservable();
  constructor(http, authTokenService) {
    this.http = http;
    this.authTokenService = authTokenService;
  }
  postApiCall(dataObj, api_endpoint) {
    return this.http.post(api_endpoint, dataObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
  }
  static \u0275fac = function FeaturesListService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeaturesListService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FeaturesListService, factory: _FeaturesListService.\u0275fac, providedIn: "root" });
};

// src/app/features-list/features-list.component.ts
function FeaturesListComponent_p_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Select a ", ctx_r1.upsell.name, " to view its offers");
  }
}
function FeaturesListComponent_div_14_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275listener("click", function FeaturesListComponent_div_14_div_1_Template_div_click_0_listener() {
      const outlet_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectOutlet(outlet_r4));
    });
    \u0275\u0275elementStart(1, "div", 27);
    \u0275\u0275element(2, "img", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 30)(6, "button", 31);
    \u0275\u0275listener("click", function FeaturesListComponent_div_14_div_1_Template_button_click_6_listener($event) {
      const outlet_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.openOfferModal(outlet_r4);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275text(7, " Add Offer ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 32)(9, "i", 33);
    \u0275\u0275listener("click", function FeaturesListComponent_div_14_div_1_Template_i_click_9_listener($event) {
      const outlet_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.canEditFeatures || ctx_r1.canReadFeatures ? ctx_r1.canEditFeatures ? ctx_r1.onEditOutletClick(outlet_r4, $event) : ctx_r1.viewOutlet(outlet_r4, $event) : null);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "i", 34);
    \u0275\u0275listener("click", function FeaturesListComponent_div_14_div_1_Template_i_click_10_listener($event) {
      const outlet_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.canDeleteFeatures ? ctx_r1.onDeleteOutletClick(outlet_r4, $event) : null);
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const outlet_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", (ctx_r1.selectedOutlet == null ? null : ctx_r1.selectedOutlet.id) === outlet_r4.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", outlet_r4.takephoto || ctx_r1.upsell.image || ctx_r1.fallbackOutletImage[ctx_r1.upsell.name], \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(outlet_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.canAddFeatures);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("opacity", ctx_r1.canEditFeatures || ctx_r1.canReadFeatures ? 1 : 0.4)("cursor", ctx_r1.canEditFeatures || ctx_r1.canReadFeatures ? "pointer" : "not-allowed");
    \u0275\u0275property("title", ctx_r1.canEditFeatures ? "Edit" : "View");
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r1.canDeleteFeatures ? 1 : 0.4)("cursor", ctx_r1.canDeleteFeatures ? "pointer" : "not-allowed");
  }
}
function FeaturesListComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275template(1, FeaturesListComponent_div_14_div_1_Template, 11, 14, "div", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.menuOutlets);
  }
}
function FeaturesListComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" No ", ctx_r1.upsell.name, " available. ");
  }
}
function FeaturesListComponent_div_17_div_7_div_1_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const offer_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", offer_r7.discount_value, "% OFF ");
  }
}
function FeaturesListComponent_div_17_div_7_div_1_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const offer_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u20B9", offer_r7.discount_value, " OFF ");
  }
}
function FeaturesListComponent_div_17_div_7_div_1_span_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const offer_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2013 ", \u0275\u0275pipeBind2(2, 1, offer_r7.end_date, "dd/MM/yyyy"), " ");
  }
}
function FeaturesListComponent_div_17_div_7_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 45)(2, "div", 27);
    \u0275\u0275element(3, "img", 46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 47)(5, "div", 48)(6, "div", 49);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "slice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 50);
    \u0275\u0275template(10, FeaturesListComponent_div_17_div_7_div_1_span_10_Template, 2, 1, "span", 51)(11, FeaturesListComponent_div_17_div_7_div_1_span_11_Template, 2, 1, "span", 51);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 52);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275template(15, FeaturesListComponent_div_17_div_7_div_1_span_15_Template, 3, 4, "span", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 54);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 55)(19, "div", 56)(20, "button", 57);
    \u0275\u0275listener("click", function FeaturesListComponent_div_17_div_7_div_1_Template_button_click_20_listener($event) {
      const offer_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      ctx_r1.openGuestModal(offer_r7);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 58);
    \u0275\u0275element(23, "span", 59);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 60)(26, "i", 61);
    \u0275\u0275listener("click", function FeaturesListComponent_div_17_div_7_div_1_Template_i_click_26_listener($event) {
      const offer_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onEditOfferClick(offer_r7, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "i", 34);
    \u0275\u0275listener("click", function FeaturesListComponent_div_17_div_7_div_1_Template_i_click_27_listener($event) {
      const offer_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onDeleteOfferClick(offer_r7, $event));
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const offer_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275property("src", offer_r7.image_url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ((offer_r7.name == null ? null : offer_r7.name.length) || 0) > 10 ? \u0275\u0275pipeBind3(8, 20, offer_r7.name, 0, 10) + "....." : offer_r7.name, " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", offer_r7.discount_type === "percentage");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", offer_r7.discount_type === "flat");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(14, 24, offer_r7.start_date, "dd/MM/yyyy"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", offer_r7.date_mode === "multiple");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", ctx_r1.formatTime12h(offer_r7.start_time), " \u2013 ", ctx_r1.formatTime12h(offer_r7.end_time), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", offer_r7.guest_rooms && offer_r7.guest_rooms.length > 0 ? !ctx_r1.canEditFeatures : !ctx_r1.canAddFeatures);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", offer_r7.guest_rooms && offer_r7.guest_rooms.length > 0 ? "Edit Guest" : "Add Guest", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", offer_r7.is_active ? "active" : "inactive");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", offer_r7.is_active ? "Active" : "Inactive", " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("opacity", ctx_r1.canEditFeatures ? 1 : 0.4)("cursor", ctx_r1.canEditFeatures ? "pointer" : "not-allowed");
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r1.canDeleteFeatures ? 1 : 0.4)("cursor", ctx_r1.canDeleteFeatures ? "pointer" : "not-allowed");
  }
}
function FeaturesListComponent_div_17_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275template(1, FeaturesListComponent_div_17_div_7_div_1_Template, 28, 27, "div", 43);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.paginatedOffers);
  }
}
function FeaturesListComponent_div_17_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275text(1, "No offers found");
    \u0275\u0275elementEnd();
  }
}
function FeaturesListComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 12)(2, "div", 36)(3, "label", 37);
    \u0275\u0275text(4, " Offers ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 38)(6, "input", 39);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_17_Template_input_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.offerSearchText, $event) || (ctx_r1.offerSearchText = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function FeaturesListComponent_div_17_Template_input_input_6_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onOfferSearch());
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(7, FeaturesListComponent_div_17_div_7_Template, 2, 1, "div", 40)(8, FeaturesListComponent_div_17_div_8_Template, 2, 0, "div", 41);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", !ctx_r1.offers.length)("placeholder", ctx_r1.offers.length ? "Search offer name..." : "No offers to search");
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerSearchText);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.paginatedOffers.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.filteredOffers.length === 0);
  }
}
function FeaturesListComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 64)(1, "button", 65);
    \u0275\u0275listener("click", function FeaturesListComponent_div_18_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prevPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 65);
    \u0275\u0275listener("click", function FeaturesListComponent_div_18_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextPage());
    });
    \u0275\u0275text(6, " Next ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage === 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("Page ", ctx_r1.currentPage, " of ", ctx_r1.totalPages, "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage === ctx_r1.totalPages);
  }
}
function FeaturesListComponent_div_24_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 112);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.offerErrors.name, " ");
  }
}
function FeaturesListComponent_div_24_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 112);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.offerErrors.discountType, " ");
  }
}
function FeaturesListComponent_div_24_div_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 112);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.offerErrors.discountValue, " ");
  }
}
function FeaturesListComponent_div_24_div_38_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 112);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.offerErrors.baseAmount, " ");
  }
}
function FeaturesListComponent_div_24_div_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 75)(1, "div", 76)(2, "label");
    \u0275\u0275text(3, "Base Amount (\u20B9)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 113);
    \u0275\u0275listener("keypress", function FeaturesListComponent_div_24_div_38_Template_input_keypress_4_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.allowOnlyNumbers($event));
    })("paste", function FeaturesListComponent_div_24_div_38_Template_input_paste_4_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.blockPaste($event));
    });
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_div_38_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.baseAmount, $event) || (ctx_r1.offerForm.baseAmount = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function FeaturesListComponent_div_24_div_38_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.offerForm.baseAmount = $event ? +$event : null;
      ctx_r1.offerErrors.baseAmount = null;
      return \u0275\u0275resetView(ctx_r1.calculateDiscountResult());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, FeaturesListComponent_div_24_div_38_div_5_Template, 2, 1, "div", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 76)(7, "label");
    \u0275\u0275text(8, "Final Amount After Discount (\u20B9)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 114);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.baseAmount);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isOfferSubmitted && ctx_r1.offerErrors.baseAmount);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", (tmp_5_0 = ctx_r1.offerForm.afterDiscount) !== null && tmp_5_0 !== void 0 ? tmp_5_0 : "");
  }
}
function FeaturesListComponent_div_24_div_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 112);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.offerErrors.image, " ");
  }
}
function FeaturesListComponent_div_24_div_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 115);
    \u0275\u0275element(1, "img", 116);
    \u0275\u0275elementStart(2, "div", 117)(3, "button", 118);
    \u0275\u0275listener("click", function FeaturesListComponent_div_24_div_52_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeOfferImage());
    });
    \u0275\u0275text(4, " Delete Image ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.offerForm.imageUrl, \u0275\u0275sanitizeUrl);
  }
}
function FeaturesListComponent_div_24_label_70_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label")(1, "input", 119);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_label_70_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.durationType, $event) || (ctx_r1.offerForm.durationType = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2, " From start date/time to end date/time ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.durationType);
  }
}
function FeaturesListComponent_div_24_div_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 112);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.offerErrors.startDate, " ");
  }
}
function FeaturesListComponent_div_24_div_77_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 112);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.offerErrors.endDate, " ");
  }
}
function FeaturesListComponent_div_24_div_77_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 102)(1, "label");
    \u0275\u0275text(2, "End Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 120);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_div_77_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.endDate, $event) || (ctx_r1.offerForm.endDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function FeaturesListComponent_div_24_div_77_Template_input_change_3_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.offerErrors.endDate = null);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, FeaturesListComponent_div_24_div_77_div_4_Template, 2, 1, "div", 74);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("min", ctx_r1.getMinEndDate() || ctx_r1.today);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.endDate);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isOfferSubmitted && ctx_r1.offerErrors.endDate);
  }
}
function FeaturesListComponent_div_24_div_90_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 112);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.offerErrors.startTime, " ");
  }
}
function FeaturesListComponent_div_24_div_95_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 112);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.offerErrors.endTime, " ");
  }
}
function FeaturesListComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 66)(1, "div", 67)(2, "div", 68)(3, "h6", 69);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "i", 70);
    \u0275\u0275listener("click", function FeaturesListComponent_div_24_Template_i_click_5_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeOfferModal());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 71)(7, "div", 72)(8, "label");
    \u0275\u0275text(9, "Offer Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "input", 73);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_Template_input_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.name, $event) || (ctx_r1.offerForm.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function FeaturesListComponent_div_24_Template_input_ngModelChange_10_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.offerErrors.name = null);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, FeaturesListComponent_div_24_div_11_Template, 2, 1, "div", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 75)(13, "div", 76)(14, "label");
    \u0275\u0275text(15, "Offer Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 77)(17, "label")(18, "input", 78);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_Template_input_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.discountType, $event) || (ctx_r1.offerForm.discountType = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function FeaturesListComponent_div_24_Template_input_change_18_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onOfferTypeChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(19, " Percentage (%) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "label")(21, "input", 79);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.discountType, $event) || (ctx_r1.offerForm.discountType = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function FeaturesListComponent_div_24_Template_input_change_21_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onOfferTypeChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(22, " Flat (\u20B9) ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(23, FeaturesListComponent_div_24_div_23_Template, 2, 1, "div", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 76)(25, "label");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "input", 80);
    \u0275\u0275listener("keypress", function FeaturesListComponent_div_24_Template_input_keypress_27_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.allowOnlyNumbers($event));
    })("paste", function FeaturesListComponent_div_24_Template_input_paste_27_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.blockPaste($event));
    });
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_Template_input_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.discountValue, $event) || (ctx_r1.offerForm.discountValue = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function FeaturesListComponent_div_24_Template_input_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.offerForm.discountValue = $event ? +$event : null;
      ctx_r1.offerErrors.discountValue = null;
      return \u0275\u0275resetView(ctx_r1.calculateDiscountResult());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, FeaturesListComponent_div_24_div_28_Template, 2, 1, "div", 74);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 81)(30, "div")(31, "label", 82);
    \u0275\u0275text(32, "Consider Base Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "small", 83);
    \u0275\u0275text(34, " Apply this offer only when the bill amount is above a specified base amount. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "label", 84)(36, "input", 85);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_Template_input_ngModelChange_36_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.considerBaseAmount, $event) || (ctx_r1.offerForm.considerBaseAmount = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function FeaturesListComponent_div_24_Template_input_change_36_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onConsiderBaseAmountChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(37, "span", 86);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(38, FeaturesListComponent_div_24_div_38_Template, 10, 3, "div", 87);
    \u0275\u0275elementStart(39, "div", 88)(40, "label");
    \u0275\u0275text(41, " Offer Image ");
    \u0275\u0275elementStart(42, "span", 89);
    \u0275\u0275text(43, "(16:9 \u2013 1280 \xD7 720)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 90)(45, "input", 91);
    \u0275\u0275listener("change", function FeaturesListComponent_div_24_Template_input_change_45_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onOfferImageChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "div", 92)(47, "label", 93);
    \u0275\u0275text(48, "Choose File");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "span", 94);
    \u0275\u0275text(50);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(51, FeaturesListComponent_div_24_div_51_Template, 2, 1, "div", 74)(52, FeaturesListComponent_div_24_div_52_Template, 5, 1, "div", 95);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "div", 72)(54, "label");
    \u0275\u0275text(55, "Offer Duration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "div", 96)(57, "label")(58, "input", 97);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_Template_input_ngModelChange_58_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.dateMode, $event) || (ctx_r1.offerForm.dateMode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function FeaturesListComponent_div_24_Template_input_change_58_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDateModeChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(59, " Single Day ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(60, "label")(61, "input", 98);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_Template_input_ngModelChange_61_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.dateMode, $event) || (ctx_r1.offerForm.dateMode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function FeaturesListComponent_div_24_Template_input_change_61_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDateModeChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(62, " Multiple Days ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(63, "div", 72)(64, "label");
    \u0275\u0275text(65, "Offer Active Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "div", 99)(67, "label")(68, "input", 100);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_Template_input_ngModelChange_68_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.durationType, $event) || (ctx_r1.offerForm.durationType = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(69, " Active during specific hours ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(70, FeaturesListComponent_div_24_label_70_Template, 3, 1, "label", 53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(71, "div", 101)(72, "div", 102)(73, "label");
    \u0275\u0275text(74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(75, "input", 103);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_Template_input_ngModelChange_75_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.startDate, $event) || (ctx_r1.offerForm.startDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function FeaturesListComponent_div_24_Template_input_change_75_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.offerErrors.startDate = null);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(76, FeaturesListComponent_div_24_div_76_Template, 2, 1, "div", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275template(77, FeaturesListComponent_div_24_div_77_Template, 5, 3, "div", 104);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "div", 72)(79, "label");
    \u0275\u0275text(80, "Active Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "div", 105)(82, "label", 106)(83, "input", 107);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_Template_input_ngModelChange_83_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.activeStatus, $event) || (ctx_r1.offerForm.activeStatus = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(84, "span", 86);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(85, "div", 101)(86, "div", 102)(87, "label");
    \u0275\u0275text(88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(89, "input", 108);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_Template_input_ngModelChange_89_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.startTime, $event) || (ctx_r1.offerForm.startTime = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function FeaturesListComponent_div_24_Template_input_change_89_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.offerErrors.startTime = null);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(90, FeaturesListComponent_div_24_div_90_Template, 2, 1, "div", 74);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(91, "div", 102)(92, "label");
    \u0275\u0275text(93);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "input", 108);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_24_Template_input_ngModelChange_94_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.offerForm.endTime, $event) || (ctx_r1.offerForm.endTime = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function FeaturesListComponent_div_24_Template_input_change_94_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.offerErrors.endTime = null);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(95, FeaturesListComponent_div_24_div_95_Template, 2, 1, "div", 74);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(96, "div", 109)(97, "button", 110);
    \u0275\u0275listener("click", function FeaturesListComponent_div_24_Template_button_click_97_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeOfferModal());
    });
    \u0275\u0275text(98, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(99, "button", 111);
    \u0275\u0275listener("click", function FeaturesListComponent_div_24_Template_button_click_99_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveOffer());
    });
    \u0275\u0275text(100);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", ctx_r1.isEditMode ? "Edit Offer" : "Add Offer", " \u2013 \u2013 ", ctx_r1.selectedOfferOutlet == null ? null : ctx_r1.selectedOfferOutlet.name, " ");
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isOfferSubmitted && ctx_r1.offerErrors.name);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.discountType);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.discountType);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isOfferSubmitted && ctx_r1.offerErrors.discountType);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.offerForm.discountType === "percentage" ? "Discount (%)" : "Discount (\u20B9)", " ");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.discountValue);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isOfferSubmitted && ctx_r1.offerErrors.discountValue);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.considerBaseAmount);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.offerForm.considerBaseAmount);
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate1(" ", ctx_r1.offerForm.imageUrl ? "File Uploaded" : "No file chosen", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.offerErrors.image);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.offerForm.imageUrl);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.dateMode);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.dateMode);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.durationType);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.offerForm.dateMode !== "single");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.offerForm.dateMode === "single" ? "Date" : "Start Date");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.startDate);
    \u0275\u0275property("min", ctx_r1.today);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isOfferSubmitted && ctx_r1.offerErrors.startDate);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.offerForm.dateMode === "multiple");
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.activeStatus);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.offerForm.durationType === "continuous" ? "Start time (From start date)" : "Start Time");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.startTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isOfferSubmitted && ctx_r1.offerErrors.startTime);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.offerForm.durationType === "continuous" ? "End Time (To end date)" : "End Time");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.offerForm.endTime);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isOfferSubmitted && ctx_r1.offerErrors.endTime);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.isEditMode ? "Update Offer" : "Save Offer");
  }
}
function FeaturesListComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 121);
    \u0275\u0275element(1, "div", 122);
    \u0275\u0275elementStart(2, "div", 123)(3, "h4", 124);
    \u0275\u0275text(4, "Confirm Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, " Are you sure you want to delete ");
    \u0275\u0275elementStart(7, "b");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, "? ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 125)(11, "button", 126);
    \u0275\u0275listener("click", function FeaturesListComponent_div_25_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmDeleteOffer());
    });
    \u0275\u0275text(12, "Yes, Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 127);
    \u0275\u0275listener("click", function FeaturesListComponent_div_25_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.isDeleteOfferModalOpen = false);
    });
    \u0275\u0275text(14, " Cancel ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(ctx_r1.offerToDelete == null ? null : ctx_r1.offerToDelete.name);
  }
}
function FeaturesListComponent_div_26_span_5_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u2013 ", \u0275\u0275pipeBind2(2, 1, ctx_r1.selectedOfferForGuest.end_date, "dd/MM/yyyy"), " ");
  }
}
function FeaturesListComponent_div_26_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 140);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275template(3, FeaturesListComponent_div_26_span_5_span_3_Template, 3, 4, "span", 53);
    \u0275\u0275text(4, ") ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" (", \u0275\u0275pipeBind2(2, 2, ctx_r1.selectedOfferForGuest.start_date, "dd/MM/yyyy"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.selectedOfferForGuest.date_mode === "multiple");
  }
}
function FeaturesListComponent_div_26_div_6_small_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 147)(1, "span", 148);
    \u0275\u0275text(2, "\u{1F7E2}");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Green rooms indicate occupied / checked-in ");
    \u0275\u0275elementEnd();
  }
}
function FeaturesListComponent_div_26_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 88)(1, "label", 141);
    \u0275\u0275text(2, "Search Room Number");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, FeaturesListComponent_div_26_div_6_small_3_Template, 4, 0, "small", 142);
    \u0275\u0275elementStart(4, "div", 143)(5, "input", 144);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesListComponent_div_26_div_6_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.roomSearchText, $event) || (ctx_r1.roomSearchText = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function FeaturesListComponent_div_26_div_6_Template_input_input_5_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onRoomSearch());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 145);
    \u0275\u0275listener("click", function FeaturesListComponent_div_26_div_6_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleSelectAllRooms());
    });
    \u0275\u0275text(7, " Select All Rooms ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 146);
    \u0275\u0275listener("click", function FeaturesListComponent_div_26_div_6_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.clearAllSelectedRooms());
    });
    \u0275\u0275text(9, " Clear Selected Rooms ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.allRooms.length > 0);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.roomSearchText);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.areAllFilteredRoomsSelected() || ctx_r1.filteredRooms.length === 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.selectedRooms.length === 0);
  }
}
function FeaturesListComponent_div_26_div_7_ng_container_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 152);
    \u0275\u0275listener("click", function FeaturesListComponent_div_26_div_7_ng_container_1_div_1_Template_div_click_0_listener() {
      const room_r18 = \u0275\u0275restoreView(_r17).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.toggleRoomSelection(room_r18));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const room_r18 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("selected", ctx_r1.isRoomSelected(room_r18))("check-in-room", ctx_r1.isRoomCheckIn(room_r18));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", room_r18, " ");
  }
}
function FeaturesListComponent_div_26_div_7_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, FeaturesListComponent_div_26_div_7_ng_container_1_div_1_Template, 2, 5, "div", 151);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.filteredRooms);
  }
}
function FeaturesListComponent_div_26_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 149);
    \u0275\u0275template(1, FeaturesListComponent_div_26_div_7_ng_container_1_Template, 2, 1, "ng-container", 150);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const noRoomsFoundTpl_r19 = \u0275\u0275reference(12);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.filteredRooms.length > 0)("ngIfElse", noRoomsFoundTpl_r19);
  }
}
function FeaturesListComponent_div_26_div_8_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 157);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const room_r20 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", room_r20, " ");
  }
}
function FeaturesListComponent_div_26_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 153)(1, "div", 154);
    \u0275\u0275text(2, "Selected Rooms");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 155);
    \u0275\u0275template(4, FeaturesListComponent_div_26_div_8_span_4_Template, 2, 1, "span", 156);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r1.selectedRooms);
  }
}
function FeaturesListComponent_div_26_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 158);
    \u0275\u0275text(1, " No room numbers configured for this property. ");
    \u0275\u0275elementEnd();
  }
}
function FeaturesListComponent_div_26_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 159);
    \u0275\u0275text(1, " No rooms found for this search. ");
    \u0275\u0275elementEnd();
  }
}
function FeaturesListComponent_div_26_div_13_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Select at least one room to enable Save. ");
    \u0275\u0275elementContainerEnd();
  }
}
function FeaturesListComponent_div_26_div_13_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" All existing rooms will be cleared if you click ", ctx_r1.initialSelectedRooms.length > 0 ? "Update" : "Save", ". ");
  }
}
function FeaturesListComponent_div_26_div_13_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " No changes to save. ");
    \u0275\u0275elementContainerEnd();
  }
}
function FeaturesListComponent_div_26_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 160);
    \u0275\u0275template(1, FeaturesListComponent_div_26_div_13_ng_container_1_Template, 2, 0, "ng-container", 53)(2, FeaturesListComponent_div_26_div_13_ng_container_2_Template, 2, 1, "ng-container", 53)(3, FeaturesListComponent_div_26_div_13_ng_container_3_Template, 2, 0, "ng-container", 53);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.initialSelectedRooms.length && !ctx_r1.selectedRooms.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.initialSelectedRooms.length && !ctx_r1.selectedRooms.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.initialSelectedRooms.length && ctx_r1.selectedRooms.length && !ctx_r1.hasGuestRoomChanges());
  }
}
function FeaturesListComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 128);
    \u0275\u0275element(1, "div", 129);
    \u0275\u0275elementStart(2, "div", 130)(3, "h5", 131);
    \u0275\u0275text(4);
    \u0275\u0275template(5, FeaturesListComponent_div_26_span_5_Template, 5, 5, "span", 132);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, FeaturesListComponent_div_26_div_6_Template, 10, 4, "div", 133)(7, FeaturesListComponent_div_26_div_7_Template, 2, 2, "div", 134)(8, FeaturesListComponent_div_26_div_8_Template, 5, 1, "div", 135)(9, FeaturesListComponent_div_26_ng_template_9_Template, 2, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(11, FeaturesListComponent_div_26_ng_template_11_Template, 2, 0, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(13, FeaturesListComponent_div_26_div_13_Template, 4, 3, "div", 136);
    \u0275\u0275elementStart(14, "div", 137)(15, "button", 138);
    \u0275\u0275listener("click", function FeaturesListComponent_div_26_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeGuestModal());
    });
    \u0275\u0275text(16, " Close ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 139);
    \u0275\u0275listener("click", function FeaturesListComponent_div_26_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveGuestRooms());
    });
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const noRoomsConfiguredTpl_r21 = \u0275\u0275reference(10);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", (ctx_r1.selectedOfferForGuest == null ? null : ctx_r1.selectedOfferForGuest.guest_rooms) && (ctx_r1.selectedOfferForGuest == null ? null : ctx_r1.selectedOfferForGuest.guest_rooms.length) > 0 ? "Edit Guest" : "Add Guest", " \u2013 ", ctx_r1.selectedOfferForGuest == null ? null : ctx_r1.selectedOfferForGuest.name, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedOfferForGuest);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.allRooms.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.allRooms.length > 0)("ngIfElse", noRoomsConfiguredTpl_r21);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedRooms.length);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", !ctx_r1.canSaveGuestRooms());
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", !ctx_r1.canSaveGuestRooms());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.initialSelectedRooms.length > 0 ? "Update" : "Save", " ");
  }
}
function FeaturesListComponent_div_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 121);
    \u0275\u0275element(1, "div", 122);
    \u0275\u0275elementStart(2, "div", 123)(3, "h4", 124);
    \u0275\u0275text(4, "Confirm Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275elementStart(7, "b");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, "? ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 125)(11, "button", 126);
    \u0275\u0275listener("click", function FeaturesListComponent_div_27_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmDeleteOutlet());
    });
    \u0275\u0275text(12, "Yes, Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 127);
    \u0275\u0275listener("click", function FeaturesListComponent_div_27_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.isDeleteOutletModalOpen = false);
    });
    \u0275\u0275text(14, " Cancel ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" Are you sure you want to delete this ", ctx_r1.upsell.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.outletToDelete == null ? null : ctx_r1.outletToDelete.name);
  }
}
var FeaturesListComponent = class _FeaturesListComponent {
  router;
  route;
  alertService;
  loaderService;
  localService;
  taskManagementService;
  hotelenrollmenttabviewService;
  profileService;
  featuresListService;
  permissionService;
  upsellService;
  customerdata = null;
  //hidden while the application is "checking" for the hotel code
  menuOutlets = [];
  selectedOutlet = null;
  today = "";
  // fallbackOutletImage = 'https://guestezee.s3.ap-south-2.amazonaws.com/Guestezee/Brand/Re.png';
  // fallbackOutletImage = '';
  fallbackOutletImage = {
    Restaurant: "https://guestezee.s3.ap-south-2.amazonaws.com/Guestezee/Brand/Re.png",
    Spa: "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/web/image%20%2811%29.png",
    Gym: "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/web/image%20%2812%29.png",
    Bar: "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/web/image%20%2813%29.png",
    "Coffee Shop": "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/web/image%20%2814%29.png",
    Bakery: "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/web/image%20%2815%29.png",
    "Swimming Pool": "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/web/image%20%2816%29.png",
    "Conference Hall": "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/web/image%20%2817%29.png",
    "Banquet Hall": "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/web/image%20%2818%29.png",
    "Game Zone": "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/web/image%20%2819%29.png",
    Salon: "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/web/image%20%2820%29.png",
    "Kids Play Area": "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/web/image%20%2821%29.png",
    "Sports Arena": "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/web/image%20%2822%29.png"
  };
  offers = [];
  // Flag to show modal
  isClearMenuModalOpen = false;
  pendingOutletChange = null;
  // Pagination
  currentPage = 1;
  pageSize = 9;
  totalPages = 0;
  paginatedOffers = [];
  offerSearchText = "";
  filteredOffers = [];
  departments = [];
  upsell = { name: "Restaurant" };
  //newly added 
  passedOutletType = null;
  // newly added
  activeStatus = true;
  // Staff assignment
  member_id;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  isOfferModalOpen = false;
  selectedOfferOutlet = null;
  offerForm = {
    name: "",
    discountType: "percentage",
    discountValue: null,
    baseAmount: null,
    afterDiscount: null,
    dateMode: "single",
    activeStatus: true,
    durationType: "daily",
    startDate: "",
    endDate: "",
    startTime: "",
    endTime: "",
    imageUrl: null,
    considerBaseAmount: false
  };
  isPickerOpen = false;
  offerErrors = {};
  isOfferSubmitted = false;
  isDeleteOfferModalOpen = false;
  offerToDelete = null;
  isDeleteOutletModalOpen = false;
  outletToDelete = null;
  isEditMode = false;
  editingOfferId = null;
  // Guest / Room selection
  isGuestModalOpen = false;
  selectedOfferForGuest = null;
  roomSearchText = "";
  allRooms = [];
  filteredRooms = [];
  selectedRooms = [];
  isGuestSaving = false;
  initialSelectedRooms = [];
  checkInRooms = /* @__PURE__ */ new Set();
  // Store room numbers with Check-in event
  constructor(router, route, alertService, loaderService, localService, taskManagementService, hotelenrollmenttabviewService, profileService, featuresListService, permissionService, upsellService) {
    this.router = router;
    this.route = route;
    this.alertService = alertService;
    this.loaderService = loaderService;
    this.localService = localService;
    this.taskManagementService = taskManagementService;
    this.hotelenrollmenttabviewService = hotelenrollmenttabviewService;
    this.profileService = profileService;
    this.featuresListService = featuresListService;
    this.permissionService = permissionService;
    this.upsellService = upsellService;
  }
  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      if (params["outlet_type"]) {
        this.upsell.name = params["outlet_type"];
        this.passedOutletType = params["outlet_type"];
      }
    });
    this.today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    this.member_id = this.localService.get("MemberId");
    if (this.member_id) {
      this.getCustomerById();
      if (this.passedOutletType) {
        this.getUpsellDetails();
      }
    }
  }
  ngOnDestroy() {
    document.body.classList.remove("no-scroll-in-features-list");
    document.body.classList.remove("no-scroll-in-restaurants-list");
  }
  // Permission helpers for FEATURES
  get canReadFeatures() {
    const permission = this.permissionService.getModulePermission("FEATURES");
    return permission?.has_read_permission ?? false;
  }
  get canAddFeatures() {
    const permission = this.permissionService.getModulePermission("FEATURES");
    return permission?.has_add_permission ?? false;
  }
  get canEditFeatures() {
    const permission = this.permissionService.getModulePermission("FEATURES");
    return permission?.has_edit_permission ?? false;
  }
  get canDeleteFeatures() {
    const permission = this.permissionService.getModulePermission("FEATURES");
    return permission?.has_delete_permission ?? false;
  }
  // Click handlers that respect permissions and stop propagation
  onEditOfferClick(offer, event) {
    event.stopPropagation();
    if (!this.canEditFeatures || !this.canReadFeatures)
      return;
    this.editOffer(offer);
  }
  onDeleteOfferClick(offer, event) {
    event.stopPropagation();
    if (!this.canDeleteFeatures || !this.canReadFeatures)
      return;
    this.openDeleteOfferModal(offer);
  }
  onEditOutletClick(outlet, event) {
    event.stopPropagation();
    if (!this.canEditFeatures || !this.canReadFeatures)
      return;
    this.router.navigate(["/feature-creation", outlet.id], {
      queryParams: { outlet_type: this.passedOutletType }
    });
  }
  viewOutlet(outlet, event) {
    event.stopPropagation();
    if (!this.canReadFeatures)
      return;
    this.router.navigate(["/feature-creation", outlet.id], {
      queryParams: { outlet_type: this.passedOutletType },
      state: { mode: "view" }
    });
  }
  onDeleteOutletClick(outlet, event) {
    event.stopPropagation();
    if (!this.canDeleteFeatures || !this.canReadFeatures)
      return;
    this.outletToDelete = outlet;
    this.isDeleteOutletModalOpen = true;
  }
  getCustomerById() {
    return new Promise((resolve, reject) => {
      this.loaderService.emitLoading();
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            customer_member_id: this.member_id
          }
        }
      };
      this.hotelenrollmenttabviewService.getLoginCustomerById(requestBody).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp) {
          this.customerdata = resp.result.data[0];
          const profileMemberId = (this.customerdata?.customer_member_id || "").trim();
          if (profileMemberId) {
            this.member_id = profileMemberId;
          }
          this.initializeRoomsFromCustomer();
          this.getMenuOutlets();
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
  getUpsellDetails() {
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: this.member_id,
          name: this.passedOutletType
        }
      }
    };
    this.loaderService.emitLoading();
    this.upsellService.getAllUpsells(payload).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp && resp.success === 1 && resp.result?.data?.length > 0) {
        this.upsell = __spreadValues(__spreadValues({}, this.upsell), resp.result.data[0]);
      }
    }, (err) => {
      this.loaderService.emitComplete();
      console.error("Error fetching upsell details:", err);
    });
  }
  initializeRoomsFromCustomer() {
    const roomRange = this.customerdata?.settings?.room_range;
    if (!Array.isArray(roomRange) || roomRange.length === 0) {
      this.allRooms = [];
      this.filteredRooms = [];
      this.selectedRooms = [];
      return;
    }
    const rangeStrings = [];
    roomRange.forEach((r) => {
      if (r.startRoom && r.endRoom) {
        if (String(r.startRoom).trim() === String(r.endRoom).trim()) {
          rangeStrings.push(String(r.startRoom));
        } else {
          rangeStrings.push(`${r.startRoom}-${r.endRoom}`);
        }
      } else if (r.startRoom) {
        rangeStrings.push(String(r.startRoom));
      }
    });
    let roomList = [];
    const expandAlphaRange = (start, end) => {
      const result = [];
      const toNumber = (str) => {
        let n = 0;
        for (let i = 0; i < str.length; i++) {
          n = n * 26 + (str.charCodeAt(i) - 65 + 1);
        }
        return n;
      };
      const toLetters = (num) => {
        let s = "";
        while (num > 0) {
          let rem = (num - 1) % 26;
          s = String.fromCharCode(65 + rem) + s;
          num = Math.floor((num - 1) / 26);
        }
        return s;
      };
      const startNum = toNumber(start.toUpperCase());
      const endNum = toNumber(end.toUpperCase());
      for (let i = startNum; i <= endNum; i++) {
        result.push(toLetters(i));
      }
      return result;
    };
    rangeStrings.forEach((value) => {
      const trimmed = String(value).trim();
      const alphaNumericRange = trimmed.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)$/);
      if (alphaNumericRange) {
        const start = alphaNumericRange[1];
        const end = alphaNumericRange[2];
        if (!isNaN(Number(start)) && !isNaN(Number(end))) {
          for (let i = Number(start); i <= Number(end); i++) {
            roomList.push(String(i));
          }
        } else if (/^\d+[A-Z]+$/i.test(start) && /^\d+[A-Z]+$/i.test(end)) {
          const prefixMatch = start.match(/^\d+/);
          const prefix = prefixMatch ? prefixMatch[0] : "";
          const startSuffix = start.slice(prefix.length);
          const endSuffix = end.slice(prefix.length);
          roomList.push(...expandAlphaRange(startSuffix.toUpperCase(), endSuffix.toUpperCase()).map((suffix) => `${prefix}${suffix}`));
        } else if (/^[A-Z]+\d+$/i.test(start) && /^[A-Z]+\d+$/i.test(end)) {
          const prefixMatch = start.match(/^[A-Z]+/i);
          const prefix = prefixMatch ? prefixMatch[0] : "";
          const startNum = parseInt(start.slice(prefix.length), 10);
          const endNum = parseInt(end.slice(prefix.length), 10);
          for (let i = startNum; i <= endNum; i++) {
            roomList.push(`${prefix}${i}`);
          }
        } else if (/^[A-Z]+$/i.test(start) && /^[A-Z]+$/i.test(end)) {
          roomList.push(...expandAlphaRange(start.toUpperCase(), end.toUpperCase()));
        } else {
          roomList.push(trimmed);
        }
      } else {
        roomList.push(trimmed);
      }
    });
    const labelOption = this.customerdata?.settings?.label_option;
    const customLabels = this.customerdata?.settings?.custom_labels || {};
    if (labelOption === "different") {
      roomList = roomList.map((roomNum) => {
        const customVal = customLabels[roomNum];
        return customVal && customVal.trim() ? customVal.trim() : roomNum;
      });
    }
    this.allRooms = roomList;
    this.filteredRooms = [...this.allRooms];
    this.selectedRooms = [];
  }
  getMenuOutlets() {
    if (!this.member_id) {
      console.error("Cannot fetch outlets: member_id missing");
      this.menuOutlets = [];
      return;
    }
    const find = {
      member_id: String(this.member_id).trim()
    };
    if (this.customerdata?.Hotel_Code) {
      find["Hotel_Code"] = this.customerdata.Hotel_Code;
    }
    if (this.passedOutletType) {
      find["outlet_type"] = this.passedOutletType;
    }
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find,
        pagination: false,
        sorting: false
      }
    };
    this.loaderService.emitLoading();
    this.taskManagementService.getAllOutlets(requestBody).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp?.success === 1 && resp.status_code === 200) {
        this.menuOutlets = (resp.result?.data || []).map((outlet) => __spreadProps(__spreadValues({}, outlet), {
          id: outlet.id
          // Explicitly use the numeric database id
        }));
        if (this.menuOutlets.length > 0) {
          this.applyOutletChange(this.menuOutlets[0]);
        } else {
          this.selectedOutlet = null;
          this.offers = [];
          this.filteredOffers = [];
          this.paginatedOffers = [];
        }
      } else {
        this.menuOutlets = [];
        this.selectedOutlet = null;
        this.offers = [];
        this.filteredOffers = [];
        this.paginatedOffers = [];
      }
    }, () => {
      this.loaderService.emitComplete();
      this.menuOutlets = [];
      this.selectedOutlet = null;
      this.offers = [];
      this.filteredOffers = [];
      this.paginatedOffers = [];
    });
  }
  getOutletIdentifier(outlet) {
    if (!outlet)
      return null;
    const isThirdParty = outlet.hasOwnProperty("is_third_party_outlet_id_exist") && outlet.is_third_party_outlet_id_exist !== null && outlet.is_third_party_outlet_id_exist !== void 0 ? outlet.is_third_party_outlet_id_exist === true || outlet.is_third_party_outlet_id_exist === "true" : false;
    return isThirdParty ? outlet.winhms_outlet_id || outlet.third_party_outlet_id : outlet.id;
  }
  selectOutlet(outlet) {
    if (this.selectedOutlet?.id === outlet.id) {
      this.selectedOutlet = null;
      return;
    }
    this.applyOutletChange(outlet);
  }
  // Confirm change
  confirmChangeRestaurant() {
    if (this.pendingOutletChange) {
      this.applyOutletChange(this.pendingOutletChange);
      this.pendingOutletChange = null;
    }
    this.isClearMenuModalOpen = false;
  }
  // Apply outlet change logic
  applyOutletChange(outlet) {
    this.selectedOutlet = outlet;
    this.offerSearchText = "";
    this.filteredOffers = [];
    this.getOffersByOutlet(outlet);
  }
  getOffersByOutlet(outlet) {
    this.currentPage = 1;
    this.offerSearchText = "";
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          outlet_id: this.getOutletIdentifier(outlet)
        }
      }
    };
    this.loaderService.emitLoading();
    this.featuresListService.postApiCall(requestBody, ENDPOINTS.GET_OFFERS_BY_OUTLET).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp?.success === 1 && resp.status_code === 200) {
        this.offers = resp.result.data;
        this.filteredOffers = [...this.offers];
        this.totalPages = Math.ceil(this.filteredOffers.length / this.pageSize);
        this.updatePaginatedOffers();
      } else {
        this.offers = [];
        this.paginatedOffers = [];
        this.filteredOffers = [];
      }
    }, (err) => {
      this.loaderService.emitComplete();
      console.error("Error fetching offer details:", err);
      this.offers = [];
      this.paginatedOffers = [];
      this.filteredOffers = [];
    });
  }
  onOfferSearch() {
    const search = this.offerSearchText.trim().toLowerCase();
    this.filteredOffers = this.offers.filter((p) => p.name?.toLowerCase().includes(search));
    this.currentPage = 1;
    this.totalPages = Math.ceil(this.filteredOffers.length / this.pageSize);
    this.updatePaginatedOffers();
  }
  updatePaginatedOffers() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedOffers = this.filteredOffers.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedOffers();
    }
  }
  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedOffers();
    }
  }
  // Remove a offer from selection
  removeSelectedProduct(offer) {
    offer.qty = 0;
  }
  openOfferModal(outlet) {
    if (this.selectedOutlet?.id !== outlet.id) {
      this.applyOutletChange(outlet);
    }
    this.selectedOfferOutlet = outlet;
    this.resetOfferForm();
    this.isOfferModalOpen = true;
    document.body.classList.add("no-scroll-in-features-list");
  }
  allowOnlyNumbers(event) {
    const charCode = event.which ? event.which : event.keyCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }
  blockPaste(event) {
    event.preventDefault();
  }
  calculateDiscountResult() {
    const discountValue = Number(this.offerForm.discountValue);
    const baseAmount = Number(this.offerForm.baseAmount);
    if (!discountValue || !baseAmount) {
      this.offerForm.afterDiscount = null;
      return;
    }
    let finalAmount;
    if (this.offerForm.discountType === "percentage") {
      const discountAmount = baseAmount * discountValue / 100;
      finalAmount = baseAmount - discountAmount;
    } else {
      finalAmount = Math.max(baseAmount - discountValue, 0);
    }
    this.offerForm.afterDiscount = Number(finalAmount.toFixed(2));
  }
  onOfferTypeChange() {
    this.offerForm.discountValue = null;
    this.offerErrors.discountType = null;
    this.calculateDiscountResult();
  }
  onConsiderBaseAmountChange() {
    if (!this.offerForm.considerBaseAmount) {
      this.offerForm.baseAmount = 0;
      this.offerForm.afterDiscount = 0;
      this.offerErrors.baseAmount = null;
    } else {
      this.offerForm.baseAmount = null;
      this.offerForm.afterDiscount = null;
    }
  }
  onDateModeChange() {
    if (this.offerForm.dateMode === "single") {
      this.offerForm.durationType = "daily";
      this.offerForm.endDate = this.offerForm.startDate;
    } else {
      this.offerForm.endDate = "";
    }
  }
  onStartDateChange() {
    if (this.offerForm.dateMode === "single") {
      this.offerForm.endDate = this.offerForm.startDate;
    }
  }
  getMinEndDate() {
    if (!this.offerForm.startDate)
      return "";
    const d = new Date(this.offerForm.startDate);
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  }
  togglePicker(event) {
    if (this.isPickerOpen) {
      event.target.blur();
      this.isPickerOpen = false;
    } else {
      event.target.showPicker?.();
      this.isPickerOpen = true;
    }
  }
  closeOnChange(event) {
    setTimeout(() => {
      event.target.blur();
      this.isPickerOpen = false;
    }, 0);
  }
  onOfferImageChange(event) {
    const fileInput = event.target;
    if (!fileInput.files || fileInput.files.length === 0)
      return;
    const file = fileInput.files[0];
    fileInput.value = "";
    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
    const maxSizeMB = 2;
    if (!allowedTypes.includes(file.type)) {
      this.offerErrors.image = "Only JPG, JPEG or PNG images are allowed";
      this.offerForm.imageUrl = "";
      return;
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      this.offerErrors.image = "Image size must be under 2MB";
      this.offerForm.imageUrl = "";
      return;
    }
    const img = new Image();
    img.onload = () => {
      const is16by9 = img.width * 9 === img.height * 16;
      if (!is16by9) {
        this.offerErrors.image = "Image must be in 16:9 ratio (1280\xD7720)";
        this.offerForm.imageUrl = "";
        return;
      }
      this.offerErrors.image = null;
      const reader = new FileReader();
      reader.readAsDataURL(file);
      const formData = new FormData();
      formData.append("upload", file);
      const headers = { source: "Brand", domain_name: DOMAIN_NAME };
      this.loaderService.emitLoading();
      this.profileService.sendImage(formData, headers).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp && resp.success === 1 && resp.status_code === 200) {
          const uploadedImage = resp.result.data[0];
          this.offerForm.imageUrl = uploadedImage.location;
          this.alertService.success("Image uploaded successfully", this.options);
        } else {
          this.offerErrors.image = "Image upload failed. Try again.";
          this.alertService.error(this.offerErrors.image, this.options);
        }
      }, (err) => {
        this.loaderService.emitComplete();
        this.offerErrors.image = "Image upload failed. Try again.";
        this.alertService.error(this.offerErrors.image, this.options);
      });
    };
    img.src = URL.createObjectURL(file);
  }
  removeOfferImage() {
    this.offerForm.imageUrl = null;
    this.offerErrors.image = null;
  }
  viewOfferImage() {
    if (this.offerForm.imageUrl) {
      window.open(this.offerForm.imageUrl, "_blank");
    }
  }
  validateOfferForm() {
    this.offerErrors = {};
    if (!this.offerForm.name?.trim()) {
      this.offerErrors.name = "Offer name is required";
    } else if (this.offerForm.name.length > 50) {
      this.offerErrors.name = "Offer name cannot exceed 50 characters";
    }
    if (!this.offerForm.imageUrl) {
      this.offerErrors.image = "Offer image is required";
    }
    if (!this.offerForm.discountType) {
      this.offerErrors.discountType = "Please select offer type";
    }
    if (this.offerForm.discountValue === null || this.offerForm.discountValue === void 0) {
      this.offerErrors.discountValue = "Discount value is required";
    } else if (this.offerForm.discountValue <= 0) {
      this.offerErrors.discountValue = "Enter a valid discount value";
    } else if (this.offerForm.discountType === "percentage" && this.offerForm.discountValue > 100) {
      this.offerErrors.discountValue = "% discount cannot exceed 100";
    }
    if (this.offerForm.considerBaseAmount) {
      if (this.offerForm.baseAmount === null || this.offerForm.baseAmount === void 0) {
        this.offerErrors.baseAmount = "Base amount is required";
      } else if (this.offerForm.baseAmount <= 0) {
        this.offerErrors.baseAmount = "Enter a valid base amount";
      }
    }
    if (!this.offerForm.startDate) {
      this.offerErrors.startDate = "Start date is required";
    } else {
      const start = new Date(this.offerForm.startDate);
      const today = new Date(this.today);
      start.setHours(0, 0, 0, 0);
      today.setHours(0, 0, 0, 0);
      if (start < today) {
        this.offerErrors.startDate = "Start date cannot be in the past";
      }
    }
    if (this.offerForm.dateMode === "multiple") {
      if (!this.offerForm.endDate) {
        this.offerErrors.endDate = "End date is required";
      } else {
        const start = new Date(this.offerForm.startDate);
        const end = new Date(this.offerForm.endDate);
        if (end <= start) {
          this.offerErrors.endDate = "End date must be after start date";
        }
      }
    }
    if (!this.offerForm.startTime) {
      this.offerErrors.startTime = "Start time is required";
    }
    if (!this.offerForm.endTime) {
      this.offerErrors.endTime = "End time is required";
    }
    if (this.offerForm.startTime && this.offerForm.endTime) {
      if (this.offerForm.dateMode === "single") {
        if (this.offerForm.endTime <= this.offerForm.startTime) {
          this.offerErrors.endTime = "End time must be after start time";
        }
      } else if (this.offerForm.dateMode === "multiple") {
      }
    }
    if (!this.offerForm.durationType) {
      this.offerErrors.durationType = "Select offer duration type";
    }
    return Object.keys(this.offerErrors).length === 0;
  }
  editOffer(offer) {
    this.isEditMode = true;
    this.editingOfferId = offer.id;
    this.selectedOfferOutlet = this.selectedOutlet;
    this.offerForm = {
      name: offer.name,
      discountType: offer.discount_type,
      discountValue: offer.discount_value,
      baseAmount: offer.base_amount,
      afterDiscount: offer.after_discount,
      dateMode: offer.date_mode,
      activeStatus: offer.is_active,
      durationType: offer.duration_type,
      startDate: offer.start_date,
      endDate: offer.end_date,
      startTime: offer.start_time,
      endTime: offer.end_time,
      imageUrl: offer.image_url,
      considerBaseAmount: !!offer.consider_base_amount
    };
    this.isOfferModalOpen = true;
  }
  formatTime12h(time) {
    if (!time)
      return "";
    const [hour, minute] = time.split(":").map(Number);
    const date = /* @__PURE__ */ new Date();
    date.setHours(hour, minute);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    });
  }
  saveOffer() {
    this.isOfferSubmitted = true;
    if (!this.validateOfferForm()) {
      return;
    }
    if (this.isEditMode) {
      this.updateOffer();
    } else {
      this.createOffer();
    }
  }
  buildOfferData() {
    return {
      name: this.offerForm.name,
      discount_type: this.offerForm.discountType,
      discount_value: this.offerForm.discountValue ?? 0,
      base_amount: this.offerForm.considerBaseAmount ? this.offerForm.baseAmount ?? 0 : 0,
      after_discount: this.offerForm.considerBaseAmount ? this.offerForm.afterDiscount ?? 0 : 0,
      date_mode: this.offerForm.dateMode,
      is_active: this.offerForm.activeStatus,
      duration_type: this.offerForm.durationType,
      start_date: this.offerForm.startDate,
      end_date: this.offerForm.dateMode === "multiple" ? this.offerForm.endDate : this.offerForm.startDate,
      start_time: this.offerForm.startTime,
      end_time: this.offerForm.endTime,
      image_url: this.offerForm.imageUrl,
      hotel_code: this.selectedOfferOutlet?.Hotel_Code,
      outlet_id: this.getOutletIdentifier(this.selectedOfferOutlet),
      // outlet_type was previously missing — added to support server-side filtering
      outlet_type: this.passedOutletType,
      consider_base_amount: this.offerForm.considerBaseAmount
    };
  }
  createOffer() {
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        offer_creation: this.buildOfferData()
      }
    };
    this.loaderService.emitLoading();
    this.featuresListService.postApiCall(payload, ENDPOINTS.CREATE_OFFER).subscribe({
      next: (resp) => {
        this.loaderService.emitComplete();
        if (resp?.success === 1 && resp.status_code === 200) {
          this.alertService.success("Offer created successfully", this.options);
          this.closeOfferModal();
          this.getOffersByOutlet(this.selectedOutlet);
        } else {
          this.alertService.error(resp.message, this.options);
        }
      },
      error: (err) => {
        this.loaderService.emitComplete();
        this.alertService.error(err?.error?.message || "Something went wrong", this.options);
      }
    });
  }
  updateOffer() {
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          id: this.editingOfferId
        }
      },
      payload: {
        offer_updation: this.buildOfferData()
      }
    };
    this.loaderService.emitLoading();
    this.featuresListService.postApiCall(payload, ENDPOINTS.UPDATE_OFFER).subscribe({
      next: (resp) => {
        this.loaderService.emitComplete();
        if (resp?.success === 1 && resp.status_code === 200) {
          this.alertService.success("Offer updated successfully", this.options);
          this.closeOfferModal();
          this.getOffersByOutlet(this.selectedOutlet);
        } else {
          this.alertService.error(resp.message, this.options);
        }
      },
      error: (err) => {
        this.loaderService.emitComplete();
        this.alertService.error(err?.error?.message || "Something went wrong", this.options);
      }
    });
  }
  closeOfferModal() {
    this.isOfferModalOpen = false;
    this.selectedOfferOutlet = null;
    this.isEditMode = false;
    this.editingOfferId = null;
    this.resetOfferForm();
    document.body.classList.remove("no-scroll-in-features-list");
  }
  resetOfferForm() {
    this.offerForm = {
      name: "",
      discountType: "percentage",
      discountValue: null,
      baseAmount: null,
      afterDiscount: null,
      dateMode: "single",
      activeStatus: true,
      startDate: "",
      endDate: "",
      startTime: "",
      endTime: "",
      imageUrl: null,
      durationType: "daily",
      considerBaseAmount: false
    };
    this.offerErrors = {};
    this.isOfferSubmitted = false;
  }
  openDeleteOfferModal(offer) {
    this.offerToDelete = offer;
    this.isDeleteOfferModalOpen = true;
  }
  confirmDeleteOffer() {
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {},
      extras: {
        find: {
          id: this.offerToDelete.id
        }
      }
    };
    this.loaderService.emitLoading();
    this.featuresListService.postApiCall(payload, ENDPOINTS.DELETE_OFFER).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp && resp.success === 1 && resp.status_code === 200) {
        this.alertService.success("Offer deleted successfully", this.options);
        this.isDeleteOfferModalOpen = false;
        this.getOffersByOutlet(this.selectedOutlet);
      } else {
        this.alertService.error(resp.message, this.options);
      }
    });
  }
  // ===== Guest Modal & Room Search =====
  openGuestModal(offer) {
    this.selectedOfferForGuest = offer;
    this.roomSearchText = "";
    this.filteredRooms = [...this.allRooms];
    const existingRooms = Array.isArray(offer?.guest_rooms) ? offer.guest_rooms : [];
    this.initialSelectedRooms = existingRooms.map((r) => String(r));
    this.selectedRooms = [...this.initialSelectedRooms];
    this.isGuestModalOpen = true;
    document.body.classList.add("no-scroll-in-features-list");
    this.getAllCheckInRooms();
  }
  closeGuestModal() {
    this.isGuestModalOpen = false;
    this.selectedOfferForGuest = null;
    this.roomSearchText = "";
    this.filteredRooms = [...this.allRooms];
    this.selectedRooms = [];
    this.initialSelectedRooms = [];
    this.checkInRooms.clear();
    document.body.classList.remove("no-scroll-in-features-list");
  }
  toggleRoomSelection(room) {
    const value = String(room);
    const index = this.selectedRooms.indexOf(value);
    if (index > -1) {
      this.selectedRooms.splice(index, 1);
    } else {
      this.selectedRooms.push(value);
    }
  }
  isRoomSelected(room) {
    return this.selectedRooms.includes(String(room));
  }
  isRoomCheckIn(room) {
    return this.checkInRooms.has(String(room));
  }
  getAllCheckInRooms() {
    if (!this.member_id) {
      return;
    }
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: this.member_id
        },
        pagination: false,
        sorting: false
      }
    };
    this.loaderService.emitLoading();
    this.featuresListService.postApiCall(requestBody, ENDPOINTS.GET_ALL_RESERVATION_ROOMS).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp?.success === 1 && resp.status_code === 200 && resp.result?.data) {
        this.checkInRooms.clear();
        const occupiedEvents = ["check-in", "in-house(amend)"];
        const labelOption = this.customerdata?.settings?.label_option;
        const customLabels = this.customerdata?.settings?.custom_labels || {};
        resp.result.data.forEach((reservation) => {
          if (reservation.Room_No && occupiedEvents.includes(reservation.Event.toLowerCase())) {
            const roomNo = String(reservation.Room_No);
            if (labelOption === "different") {
              const customVal = customLabels[roomNo];
              this.checkInRooms.add(customVal && customVal.trim() ? customVal.trim() : roomNo);
            } else {
              this.checkInRooms.add(roomNo);
            }
          }
        });
      }
    }, (err) => {
      this.loaderService.emitComplete();
      console.error("Error fetching check-in rooms:", err);
    });
  }
  hasGuestRoomChanges() {
    const current = this.selectedRooms.map(String);
    const initial = this.initialSelectedRooms.map(String);
    if (current.length !== initial.length) {
      return true;
    }
    const sortedCurrent = [...current].sort();
    const sortedInitial = [...initial].sort();
    return !sortedCurrent.every((v, i) => v === sortedInitial[i]);
  }
  canSaveGuestRooms() {
    if (this.isGuestSaving || !this.selectedOfferForGuest?.id) {
      return false;
    }
    const hadExisting = this.initialSelectedRooms.length > 0;
    const hasChanges = this.hasGuestRoomChanges();
    if (!hadExisting) {
      return this.selectedRooms.length > 0 && hasChanges;
    }
    return hasChanges;
  }
  saveGuestRooms() {
    if (!this.canSaveGuestRooms()) {
      return;
    }
    this.isGuestSaving = true;
    this.loaderService.emitLoading();
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          id: this.selectedOfferForGuest.id
        }
      },
      payload: {
        offer_updation: {
          guest_rooms: this.selectedRooms
        }
      }
    };
    this.featuresListService.postApiCall(payload, ENDPOINTS.UPDATE_OFFER).subscribe({
      next: (resp) => {
        this.isGuestSaving = false;
        this.loaderService.emitComplete();
        if (resp?.success === 1 && resp.status_code === 200) {
          const msg = this.initialSelectedRooms.length > 0 ? "Guest rooms updated successfully" : "Guest rooms saved successfully";
          this.alertService.success(msg, this.options);
          this.selectedOfferForGuest.guest_rooms = [...this.selectedRooms];
          const match = this.offers.find((o) => o.id === this.selectedOfferForGuest.id);
          if (match) {
            match.guest_rooms = [...this.selectedRooms];
          }
          this.closeGuestModal();
        } else {
          this.alertService.error(resp?.message || "Unable to save guest rooms", this.options);
        }
      },
      error: (err) => {
        this.isGuestSaving = false;
        this.loaderService.emitComplete();
        this.alertService.error(err?.error?.message || "Something went wrong while saving guest rooms", this.options);
      }
    });
  }
  onRoomSearch() {
    const term = this.roomSearchText.trim().toLowerCase();
    if (!term) {
      this.filteredRooms = [...this.allRooms];
      return;
    }
    this.filteredRooms = this.allRooms.filter((room) => String(room).toLowerCase().startsWith(term));
  }
  areAllFilteredRoomsSelected() {
    if (this.filteredRooms.length === 0) {
      return false;
    }
    return this.filteredRooms.every((room) => this.isRoomSelected(room));
  }
  toggleSelectAllRooms() {
    if (this.areAllFilteredRoomsSelected() || this.filteredRooms.length === 0) {
      return;
    }
    this.filteredRooms.forEach((room) => {
      const roomStr = String(room);
      if (!this.selectedRooms.includes(roomStr)) {
        this.selectedRooms.push(roomStr);
      }
    });
  }
  clearAllSelectedRooms() {
    if (this.selectedRooms.length === 0) {
      return;
    }
    this.selectedRooms = [];
  }
  back() {
    this.router.navigate(["/features"]);
  }
  openModal() {
    this.router.navigate(["/feature-creation"], {
      queryParams: { outlet_type: this.upsell.name }
    });
  }
  // Newly commanding & updating for port change
  confirmDeleteOutlet() {
    if (!this.outletToDelete)
      return;
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {},
      extras: {
        find: {
          // Newly commanding & updating for port change
          // id: this.outletToDelete.id
          "winhms_outlet_id": this.outletToDelete.winhms_outlet_id
        }
      }
    };
    this.loaderService.emitLoading();
    this.featuresListService.postApiCall(payload, ENDPOINTS.OUTLET_DELETE).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp && resp.success === 1 && resp.status_code === 200) {
        this.alertService.success("Outlet deleted successfully", this.options);
        this.isDeleteOutletModalOpen = false;
        this.outletToDelete = null;
        this.getMenuOutlets();
      } else {
        this.alertService.error(resp.message || "Delete failed", this.options);
      }
    });
  }
  static \u0275fac = function FeaturesListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeaturesListComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(FeaturesListService), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(UpsellService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FeaturesListComponent, selectors: [["app-features-list"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 28, vars: 16, consts: [["noOutletTpl", ""], ["noRoomsConfiguredTpl", ""], ["noRoomsFoundTpl", ""], [1, "main"], [1, "centered-container"], [1, "container"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-3"], [1, "fw-bolder", 2, "margin-bottom", "0"], ["class", "mb-0", "style", "color: #9E9E9E; font-size: 14px;", 4, "ngIf"], [1, "fw-semibold", 2, "background-color", "#800020", "color", "white", "padding", "10px 20px", "border-radius", "8px", "font-size", "14px", "border", "none", 3, "click", "disabled"], [3, "submit"], [1, "row", "mt-3"], [1, "col-md-12"], ["class", "outlet-grid", 4, "ngIf", "ngIfElse"], ["class", "row mt-3", 4, "ngIf"], ["class", "pagination-wrapper pt-3", 4, "ngIf"], [1, "row", "my-4", "me-1"], [1, "col-md-12", "d-flex", "justify-content-end"], [1, "col-md-2"], [1, "btn", "w-100", "fw-semibold", 2, "color", "#4E4E4E", "background-color", "#C6C6C6", 3, "click"], ["class", "modal-backdrop-custom", 4, "ngIf"], ["class", "delete-modal-wrapper", 4, "ngIf"], ["class", "guest-modal-wrapper", 4, "ngIf"], [1, "mb-0", 2, "color", "#9E9E9E", "font-size", "14px"], [1, "outlet-grid"], ["class", "outlet-card position-relative", 3, "selected", "click", 4, "ngFor", "ngForOf"], [1, "outlet-card", "position-relative", 3, "click"], [1, "card-image-wrapper"], ["alt", "Outlet", 3, "src"], [1, "outlet-name"], [1, "d-flex", "justify-content-between", "align-items-center", "w-100"], ["type", "button", 1, "offer-btn", 3, "click", "disabled"], [1, "outlet-actions"], [1, "bi", "bi-pencil-square", 3, "click", "title"], ["title", "Delete", 1, "bi", "bi-trash", 3, "click"], [1, "text-muted", "mt-2", 2, "font-size", "13px"], [1, "d-flex", "justify-content-between", "align-items-center"], [1, "fw-bold", 2, "font-size", "18px"], [1, "offer-search-wrapper", "mb-3"], ["type", "text", "name", "offerSearchText", 1, "form-control", "shadow-none", "offer-search-input", 3, "ngModelChange", "input", "disabled", "placeholder", "ngModel"], ["class", "offer-grid mt-3", 4, "ngIf"], ["class", "text-muted mt-2", 4, "ngIf"], [1, "offer-grid", "mt-3"], ["class", "offer-card position-relative", 4, "ngFor", "ngForOf"], [1, "offer-card", "position-relative"], [1, "offer-main"], ["alt", "Offer image", 3, "src"], [1, "offer-content"], [1, "offer-header-row"], [1, "offer-name"], [1, "offer-meta"], ["class", "badge bg-success", 4, "ngIf"], [1, "offer-validity"], [4, "ngIf"], [1, "offer-time"], [1, "d-flex", "justify-content-between", "align-items-center", "w-100", "mt-2"], [1, "d-flex", "align-items-center", "gap-2"], ["type", "button", 1, "btn", "add-guest-btn", "ms-2", 3, "click", "disabled"], [1, "status-pill", 3, "ngClass"], [1, "status-dot"], [1, "offer-actions"], ["title", "Edit", 1, "bi", "bi-pencil-square", 3, "click"], [1, "badge", "bg-success"], [1, "text-muted", "mt-2"], [1, "pagination-wrapper", "pt-3"], ["type", "button", 3, "click", "disabled"], [1, "modal-backdrop-custom"], [1, "offer-modal"], [1, "modal-header", "d-flex", "justify-content-between", "align-items-center"], [1, "fw-bold", "mb-0"], [1, "bi", "bi-x-lg", "close-icon", 3, "click"], [1, "modal-body"], [1, "form-group", "mb-2"], ["type", "text", "placeholder", "Eg: Happy Hours", "maxlength", "50", 1, "form-control", 3, "ngModelChange", "ngModel"], ["class", "error-text", 4, "ngIf"], [1, "row", "mb-2"], [1, "col-6"], [1, "d-flex", "gap-3", "mt-1"], ["type", "radio", "name", "offerType", "value", "percentage", 3, "ngModelChange", "change", "ngModel"], ["type", "radio", "name", "offerType", "value", "flat", 3, "ngModelChange", "change", "ngModel"], ["type", "text", "inputmode", "numeric", "placeholder", "Enter value", 1, "form-control", 3, "keypress", "paste", "ngModelChange", "ngModel"], [1, "form-group", "mb-3", "d-flex", "align-items-center", "justify-content-between"], [1, "fw-semibold", "mb-0"], [1, "text-muted", "d-block", "mt-0", 2, "font-size", "11.5px", "line-height", "1.3"], [1, "switch", "mb-0", "ms-2"], ["type", "checkbox", 3, "ngModelChange", "change", "ngModel"], [1, "slider", "round"], ["class", "row mb-2", 4, "ngIf"], [1, "form-group", "mb-3"], [1, "text-muted"], [1, "custom-file-input-wrapper"], ["type", "file", "id", "offerImageInput", "accept", "image/png,image/jpeg,image/jpg", 2, "display", "none", 3, "change"], [1, "custom-file-display"], ["for", "offerImageInput", 1, "custom-file-btn"], [1, "custom-file-text"], ["class", "mt-2", 4, "ngIf"], [1, "d-flex", "gap-3"], ["type", "radio", "name", "dateMode", "value", "single", 3, "ngModelChange", "change", "ngModel"], ["type", "radio", "name", "dateMode", "value", "multiple", 3, "ngModelChange", "change", "ngModel"], [1, "d-flex", "gap-1"], ["type", "radio", "name", "durationType", "value", "daily", 3, "ngModelChange", "ngModel"], [1, "row"], [1, "col-6", "mb-2"], ["type", "date", 1, "form-control", 3, "ngModelChange", "change", "ngModel", "min"], ["class", "col-6 mb-2", 4, "ngIf"], [1, "mt-1"], [1, "switch"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], ["type", "time", 1, "form-control", 3, "ngModelChange", "change", "ngModel"], [1, "modal-footer", "d-flex", "justify-content-end", "gap-2"], [1, "btn", "cancel-btn", 3, "click"], [1, "btn", "btn-danger", 3, "click"], [1, "error-text"], ["type", "text", "inputmode", "numeric", "placeholder", "Enter base amount", 1, "form-control", 3, "keypress", "paste", "ngModelChange", "ngModel"], ["type", "text", "disabled", "", "placeholder", "Auto calculated", 1, "form-control", "auto-calculated", 3, "value"], [1, "mt-2"], [1, "w-100", "rounded", 2, "aspect-ratio", "16 / 9", "object-fit", "cover", 3, "src"], [1, "text-end", "mt-1"], ["type", "button", 1, "btn", "btn-danger", 3, "click"], ["type", "radio", "name", "durationType", "value", "continuous", 3, "ngModelChange", "ngModel"], ["type", "date", 1, "form-control", 3, "ngModelChange", "change", "min", "ngModel"], [1, "delete-modal-wrapper"], [1, "delete-modal-backdrop"], [1, "delete-modal-content"], [1, "delete-modal-title"], [1, "delete-modal-actions"], [1, "delete-modal-save-btn", 3, "click"], [1, "delete-modal-cancel-btn", 3, "click"], [1, "guest-modal-wrapper"], [1, "guest-modal-backdrop"], [1, "guest-modal-content"], [1, "guest-modal-title", "mb-1"], ["class", "offer-date-text", "style", "font-size: 0.85em; color: #9E9E9E;", 4, "ngIf"], ["class", "form-group mb-3", 4, "ngIf"], ["class", "room-list", 4, "ngIf", "ngIfElse"], ["class", "selected-rooms-summary mt-3", 4, "ngIf"], ["class", "save-hint text-muted mt-2", 4, "ngIf"], [1, "guest-modal-actions", "mt-3", "d-flex", "justify-content-end", "gap-2"], ["type", "button", 1, "btn", "btn-secondary", 3, "click"], ["type", "button", 1, "btn", "save-btn", 3, "click", "disabled"], [1, "offer-date-text", 2, "font-size", "0.85em", "color", "#9E9E9E"], [1, "fw-semibold", "search-room-label"], ["class", "room-hint-text d-block mb-2", 4, "ngIf"], [1, "d-flex", "gap-2", "align-items-end"], ["type", "text", "placeholder", "Type room number...", 1, "form-control", "flex-grow-1", 3, "ngModelChange", "input", "ngModel"], ["type", "button", 1, "btn", "btn-sm", "select-all-btn", 3, "click", "disabled"], ["type", "button", 1, "btn", "btn-sm", "clear-all-btn", 3, "click", "disabled"], [1, "room-hint-text", "d-block", "mb-2"], [1, "hint-icon"], [1, "room-list"], [4, "ngIf", "ngIfElse"], ["class", "room-item", 3, "selected", "check-in-room", "click", 4, "ngFor", "ngForOf"], [1, "room-item", 3, "click"], [1, "selected-rooms-summary", "mt-3"], [1, "selected-label"], [1, "selected-rooms-list"], ["class", "selected-room-pill", 4, "ngFor", "ngForOf"], [1, "selected-room-pill"], [1, "text-muted", 2, "font-size", "14px"], [1, "text-muted", "no-rooms-msg", 2, "font-size", "14px"], [1, "save-hint", "text-muted", "mt-2"]], template: function FeaturesListComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 3);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 4)(3, "div", 5)(4, "div", 6)(5, "div")(6, "h5", 7);
      \u0275\u0275text(7);
      \u0275\u0275elementEnd();
      \u0275\u0275template(8, FeaturesListComponent_p_8_Template, 2, 1, "p", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "button", 9);
      \u0275\u0275listener("click", function FeaturesListComponent_Template_button_click_9_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.canAddFeatures ? ctx.openModal() : null);
      });
      \u0275\u0275text(10);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "form", 10);
      \u0275\u0275listener("submit", function FeaturesListComponent_Template_form_submit_11_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView($event.preventDefault());
      });
      \u0275\u0275elementStart(12, "div", 11)(13, "div", 12);
      \u0275\u0275template(14, FeaturesListComponent_div_14_Template, 2, 1, "div", 13)(15, FeaturesListComponent_ng_template_15_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(17, FeaturesListComponent_div_17_Template, 9, 5, "div", 14)(18, FeaturesListComponent_div_18_Template, 7, 4, "div", 15);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(19, "div", 16)(20, "div", 17)(21, "div", 18)(22, "button", 19);
      \u0275\u0275listener("click", function FeaturesListComponent_Template_button_click_22_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.back());
      });
      \u0275\u0275text(23, " Back ");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(24, FeaturesListComponent_div_24_Template, 101, 32, "div", 20)(25, FeaturesListComponent_div_25_Template, 15, 1, "div", 21)(26, FeaturesListComponent_div_26_Template, 19, 10, "div", 22)(27, FeaturesListComponent_div_27_Template, 15, 2, "div", 21);
    }
    if (rf & 2) {
      const noOutletTpl_r23 = \u0275\u0275reference(16);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.upsell.name);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.menuOutlets && ctx.menuOutlets.length > 0 && ctx.selectedOutlet);
      \u0275\u0275advance();
      \u0275\u0275styleProp("opacity", ctx.canAddFeatures ? 1 : 0.6)("cursor", ctx.canAddFeatures ? "pointer" : "not-allowed");
      \u0275\u0275property("disabled", !ctx.canAddFeatures);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" + Add New ", ctx.upsell.name, " ");
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.menuOutlets.length > 0)("ngIfElse", noOutletTpl_r23);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.selectedOutlet);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.totalPages > 1 && ctx.selectedOutlet);
      \u0275\u0275advance(6);
      \u0275\u0275property("ngIf", ctx.isOfferModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isDeleteOfferModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isGuestModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isDeleteOutletModalOpen);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, SlicePipe, DatePipe, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, CheckboxControlValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, NgModel, NgForm, AlertsComponent], styles: ['\n\n.main[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background-color: #f5f5f5;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px 0;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  margin-bottom: 4px;\n}\n.outlet-wrapper[_ngcontent-%COMP%] {\n  border: 1px solid #e5e5e5;\n  border-radius: 12px;\n  padding: 16px;\n}\n.offer-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 16px;\n  margin-top: 10px;\n}\n.outlet-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-auto-flow: column;\n  grid-auto-columns: calc(25% - 12px);\n  gap: 16px;\n  overflow-x: auto;\n  padding-bottom: 8px;\n  scroll-behavior: smooth;\n}\n.outlet-card[_ngcontent-%COMP%], \n.offer-card[_ngcontent-%COMP%] {\n  width: 100%;\n  background: #ffffff;\n  border: 1px solid #ddd;\n  border-radius: 16px;\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  align-items: center;\n  text-align: center;\n  transition: all 0.2s ease;\n}\n.offer-card[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  text-align: left;\n  padding: 5px 10px;\n  border-radius: 12px;\n  border-color: #e5e7eb;\n  background-color: #fafafa;\n  box-shadow: none;\n  position: relative;\n  overflow: hidden;\n}\n.offer-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);\n}\n.outlet-card[_ngcontent-%COMP%]:hover {\n  border-color: #800020;\n  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);\n}\n.outlet-card[_ngcontent-%COMP%]:hover {\n  cursor: pointer;\n}\n.outlet-card.selected[_ngcontent-%COMP%] {\n  border: 2px solid #800020;\n  background: #fff6f8;\n}\n.outlet-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  z-index: 10;\n}\n.outlet-actions[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #6b7280;\n  cursor: pointer;\n  width: 25px;\n  height: 25px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.9);\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n  transition:\n    background 0.2s ease,\n    color 0.2s ease,\n    transform 0.15s ease;\n}\n.outlet-actions[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:hover {\n  color: #800020;\n  background: #fee2e2;\n  transform: scale(1.1);\n}\n.outlet-card.disabled-card[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.offer-btn[_ngcontent-%COMP%]:disabled, \n.add-guest-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed !important;\n  pointer-events: auto !important;\n}\n.card-image-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 150px;\n  border-radius: 12px;\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background-color: #f1f1f1;\n}\n.card-image-wrapper[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.outlet-placeholder[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 140px;\n  border-radius: 10px;\n  background: #f1f1f1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 600;\n  color: #777;\n}\n.card-title[_ngcontent-%COMP%], \n.outlet-name[_ngcontent-%COMP%], \n.offer-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 1.3;\n  padding: 0 6px;\n  text-align: center;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.offer-card[_ngcontent-%COMP%]   .offer-name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  padding: 8px 2px 0;\n  text-align: left;\n  color: #111827;\n  flex: 0 1 60%;\n  max-width: 60%;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.offer-price[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #666;\n}\n.offer-header-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  width: 100%;\n}\n.offer-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: nowrap;\n  gap: 6px;\n  white-space: nowrap;\n}\n.status-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 600;\n  padding: 3px 10px;\n  border-radius: 999px;\n  letter-spacing: 0.3px;\n  height: 24px;\n}\n.status-pill.active[_ngcontent-%COMP%] {\n  background-color: #ecfdf5;\n  color: #059669;\n  border: 1px solid #d1fae5;\n}\n.status-pill.inactive[_ngcontent-%COMP%] {\n  background-color: #fef2f2;\n  color: #dc2626;\n  border: 1px solid #fee2e2;\n}\n.status-dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n}\n.active[_ngcontent-%COMP%]   .status-dot[_ngcontent-%COMP%] {\n  background-color: #10b981;\n  box-shadow: 0 0 4px #10b981;\n}\n.inactive[_ngcontent-%COMP%]   .status-dot[_ngcontent-%COMP%] {\n  background-color: #ef4444;\n  box-shadow: 0 0 4px #ef4444;\n}\n.offer-meta[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  padding: 4px 8px;\n  border-radius: 999px;\n}\n.offer-validity[_ngcontent-%COMP%], \n.offer-time[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #6b7280;\n  font-weight: 500;\n  margin-top: 2px;\n}\n.offer-card[_ngcontent-%COMP%]   .card-image-wrapper[_ngcontent-%COMP%] {\n  width: 110px;\n  min-width: 110px;\n  height: 80px;\n  margin: 0;\n  border-radius: 16px;\n  overflow: hidden;\n  background-color: transparent;\n}\n.offer-card[_ngcontent-%COMP%]   .card-image-wrapper[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  border-radius: 0;\n}\n.offer-main[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  width: 100%;\n}\n.offer-content[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n}\n.add-guest-btn[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: white;\n  border: none;\n  border-radius: 5px;\n  font-size: 12px;\n  font-weight: 600;\n  padding: 5px 13px;\n}\n.offer-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n}\n.offer-actions[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #6b7280;\n  cursor: pointer;\n  width: 25px;\n  height: 25px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.9);\n  transition:\n    background 0.2s ease,\n    color 0.2s ease,\n    transform 0.15s ease;\n}\n.offer-actions[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:hover {\n  color: #800020;\n  background: #fee2e2;\n  transform: scale(1.05);\n}\n.qty-control[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n}\n.qty-control[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  border: none;\n  background: #800020;\n  color: #fff;\n  font-weight: bold;\n  cursor: pointer;\n}\n.qty-control[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  background: #ccc;\n  cursor: not-allowed;\n}\n.offer-search-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  justify-content: flex-end;\n}\n.offer-search-input[_ngcontent-%COMP%] {\n  max-width: 280px;\n  height: 36px;\n  font-size: 14px;\n  border-radius: 6px;\n  background-color: white;\n}\n.pagination-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 10px;\n}\n.pagination-wrapper[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #333;\n}\n.pagination-wrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 7px 14px;\n  font-size: 13px;\n  border-radius: 4px;\n  cursor: pointer;\n  background: #800020;\n  color: #fff;\n  border: none;\n}\n.pagination-wrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.offer-btn[_ngcontent-%COMP%] {\n  background: #800020;\n  color: white;\n  border: none;\n  border-radius: 5px;\n  font-size: 12px;\n  padding: 5px 13px;\n}\n@media (max-width: 1200px) {\n  .offer-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}\n@media (max-width: 992px) {\n  .offer-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 576px) {\n  .offer-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .offer-card[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n}\n.modal-backdrop-custom[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1050;\n}\n.offer-modal[_ngcontent-%COMP%] {\n  width: 500px;\n  max-width: 95%;\n  background: #ffffff;\n  border-radius: 14px;\n  padding: 20px 22px;\n  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.2);\n  animation: scaleIn 0.2s ease;\n}\n.offer-modal[_ngcontent-%COMP%]   h6[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: #333;\n}\n.offer-modal[_ngcontent-%COMP%] {\n  width: 450px;\n  max-width: 95%;\n  height: 85vh;\n  background: #ffffff;\n  border-radius: 14px;\n  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.2);\n  animation: scaleIn 0.2s ease;\n  display: flex;\n  flex-direction: column;\n  padding: 0;\n}\n.modal-header[_ngcontent-%COMP%], \n.modal-footer[_ngcontent-%COMP%] {\n  padding: 16px 22px;\n  flex-shrink: 0;\n  background: #fff;\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 0 16px 16px;\n  overflow-y: auto;\n  flex: 1;\n}\n.modal-body[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 6px;\n}\n.modal-body[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background-color: #c1c1c1;\n  border-radius: 4px;\n}\n.modal-body[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.offer-modal[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #555;\n  margin-bottom: 4px;\n}\n.offer-modal[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n  height: 36px;\n  font-size: 13px;\n  border-radius: 6px;\n  border: 1px solid #ddd;\n  box-shadow: none;\n  background: white;\n}\n.offer-modal[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus {\n  border-color: #800020;\n}\n.custom-file-input-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n}\n.custom-file-display[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  border: 1px solid #ddd;\n  border-radius: 6px;\n  background-color: white;\n  height: 36px;\n  overflow: hidden;\n}\n.custom-file-btn[_ngcontent-%COMP%] {\n  background-color: #f1f1f1;\n  border-right: 1px solid #ddd;\n  padding: 0 16px;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  white-space: nowrap;\n  color: #333;\n  margin-bottom: 0 !important;\n}\n.custom-file-btn[_ngcontent-%COMP%]:hover {\n  background-color: #e5e5e5;\n}\n.custom-file-text[_ngcontent-%COMP%] {\n  padding: 0 12px;\n  font-size: 13px;\n  color: #666;\n  flex: 1;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: default;\n}\n.offer-image-preview[_ngcontent-%COMP%] {\n  margin-top: 10px;\n  border: 1px dashed #d1d5db;\n  border-radius: 10px;\n  padding: 8px;\n  background: #fafafa;\n}\n.offer-image-preview[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  aspect-ratio: 16/9;\n  object-fit: cover;\n  border-radius: 8px;\n}\n.image-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  margin-top: 6px;\n}\n.image-actions[_ngcontent-%COMP%]   .btn-link[_ngcontent-%COMP%] {\n  font-size: 12px;\n  padding: 0;\n  text-decoration: underline;\n}\n.offer-modal[_ngcontent-%COMP%]   .btn-danger[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: white;\n  border: none;\n  font-size: 13px;\n  font-weight: 600;\n  padding: 7px 16px;\n}\n.offer-modal[_ngcontent-%COMP%]   .cancel-btn[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  padding: 7px 16px;\n  color: black !important;\n  background-color: white !important;\n  border: 1px solid black;\n}\n.auto-calculated[_ngcontent-%COMP%] {\n  background-color: #f5f6f8 !important;\n  color: #6c757d;\n  cursor: not-allowed;\n  border: 1px dashed #cfd4da;\n}\n.auto-calculated[_ngcontent-%COMP%]:disabled {\n  opacity: 1;\n}\n.auto-calculated[_ngcontent-%COMP%]::placeholder {\n  color: #9aa0a6;\n  font-style: italic;\n}\n.error-text[_ngcontent-%COMP%] {\n  color: #dc3545;\n  font-size: 12px;\n  margin-top: 4px;\n}\n.delete-modal-wrapper[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  z-index: 2000;\n}\n.delete-modal-backdrop[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(26, 26, 26, 0.5);\n}\n.delete-modal-content[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  background: #ffffff;\n  border-radius: 10px;\n  padding: 25px;\n  width: 90%;\n  max-width: 400px;\n  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);\n  animation: fadeIn 0.25s ease;\n  z-index: 2001;\n}\n.delete-modal-title[_ngcontent-%COMP%] {\n  color: #800020;\n  font-size: 18px;\n  font-weight: 700;\n  margin-bottom: 10px;\n}\n.delete-modal-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 15px;\n}\n.delete-modal-save-btn[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: #fff;\n  border: none;\n  padding: 8px 16px;\n  font-size: 14px;\n  border-radius: 8px;\n  cursor: pointer;\n  font-weight: 600;\n  transition: background-color 0.3s ease;\n}\n.delete-modal-save-btn[_ngcontent-%COMP%]:hover {\n  background-color: #a02740;\n}\n.delete-modal-cancel-btn[_ngcontent-%COMP%] {\n  background-color: #ddd;\n  color: #1a1a1a;\n  border: none;\n  padding: 8px 16px;\n  font-size: 14px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n.delete-modal-cancel-btn[_ngcontent-%COMP%]:hover {\n  background-color: #ccc;\n}\n.guest-modal-wrapper[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 2100;\n}\n.guest-modal-backdrop[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.45);\n}\n.guest-modal-content[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  background: #ffffff;\n  border-radius: 12px;\n  padding: 20px 24px;\n  width: 80%;\n  max-width: 650px;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);\n  animation: scaleIn 0.18s ease-out;\n}\n.guest-modal-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 500;\n  color: #111827;\n}\n.guest-modal-content[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n  height: 36px;\n  font-size: 13px;\n  border-radius: 6px;\n  background-color: white;\n}\n.search-room-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 500;\n}\n.select-all-btn[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: #fff;\n  border: none;\n  padding: 6px 16px;\n  font-size: 13px;\n  border-radius: 6px;\n  cursor: pointer;\n  font-weight: 500;\n  white-space: nowrap;\n  transition: background-color 0.3s ease;\n  height: 36px;\n}\n.select-all-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: #a02740;\n}\n.select-all-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #d1d5db;\n  color: #9ca3af;\n  cursor: not-allowed !important;\n  opacity: 0.6;\n  pointer-events: auto !important;\n}\n.clear-all-btn[_ngcontent-%COMP%] {\n  background-color: #dc3545;\n  color: #fff;\n  border: none;\n  padding: 6px 16px;\n  font-size: 13px;\n  border-radius: 6px;\n  cursor: pointer;\n  font-weight: 500;\n  white-space: nowrap;\n  transition: background-color 0.3s ease;\n  height: 36px;\n}\n.clear-all-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: #c82333;\n}\n.clear-all-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #d1d5db;\n  color: #9ca3af;\n  cursor: not-allowed !important;\n  opacity: 0.6;\n  pointer-events: auto !important;\n}\n.room-hint-text[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #065f46;\n  font-weight: 500;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 10px;\n  border-radius: 999px;\n  background-color: #ecfdf3;\n}\n.hint-icon[_ngcontent-%COMP%] {\n  color: #16a34a;\n  font-size: 13px;\n  display: inline-block;\n}\n.room-list[_ngcontent-%COMP%] {\n  max-height: 200px;\n  overflow-y: auto;\n  border: 1px solid #e5e7eb;\n  border-radius: 8px;\n  padding: 6px 4px;\n  background-color: #f9fafb;\n  display: grid;\n  grid-template-columns: repeat(10, minmax(0, 1fr));\n}\n.room-item[_ngcontent-%COMP%] {\n  padding: 5px;\n  font-size: 12px;\n  font-weight: 500;\n  color: #111827;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: 1px solid #e5e7eb;\n  border-radius: 6px;\n  margin: 4px;\n  background-color: #ffffff;\n}\n.room-item[_ngcontent-%COMP%]:nth-child(odd) {\n  background-color: #fefefe;\n}\n.room-item[_ngcontent-%COMP%]:hover {\n  background-color: #fee2e2;\n}\n.room-item.selected[_ngcontent-%COMP%] {\n  border-color: #800020;\n  background-color: #fff1f5;\n  color: #800020;\n}\n.room-item.check-in-room[_ngcontent-%COMP%] {\n  border-color: #16a34a;\n  background-color: #dcfce7;\n  color: #166534;\n  font-weight: 600;\n}\n.room-item.check-in-room[_ngcontent-%COMP%]:hover {\n  background-color: #bbf7d0;\n}\n.room-item.check-in-room.selected[_ngcontent-%COMP%] {\n  border-color: #800020;\n  background-color: #fff1f5;\n  color: #800020;\n  border-width: 2px;\n}\n.selected-rooms-summary[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 1px solid #e5e7eb;\n  border-radius: 8px;\n  padding: 8px 10px;\n  background-color: #ffffff;\n  font-size: 12px;\n}\n.selected-label[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 12px;\n  color: #374151;\n  margin-bottom: 2%;\n}\n.selected-rooms-list[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(10, minmax(0, 1fr));\n  gap: 6px;\n  max-height: 100px;\n  overflow-y: auto;\n}\n.selected-room-pill[_ngcontent-%COMP%] {\n  padding: 5px 10px;\n  border-radius: 999px;\n  background-color: #800020;\n  color: #ffffff;\n  font-size: 11px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n.no-rooms-msg[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  grid-column: 1/-1;\n}\n.save-hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n}\n.guest-modal-actions[_ngcontent-%COMP%]   .btn-secondary[_ngcontent-%COMP%] {\n  font-size: 13px;\n}\n.save-btn[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: white;\n  border: none;\n  border-radius: 5px;\n  font-size: 12px;\n  font-weight: 600;\n  padding: 5px 13px;\n}\n@media (max-width: 576px) {\n  .guest-modal-content[_ngcontent-%COMP%] {\n    width: 94%;\n    max-width: 94%;\n    padding: 16px;\n  }\n}\n.switch[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n  width: 44px;\n  height: 25px;\n}\n.switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.slider[_ngcontent-%COMP%] {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #ccc;\n  transition: 0.4s;\n  border-radius: 34px;\n}\n.slider[_ngcontent-%COMP%]:before {\n  position: absolute;\n  content: "";\n  height: 18px;\n  width: 18px;\n  left: 4px;\n  bottom: 4.5px;\n  background-color: white;\n  transition: 0.4s;\n  border-radius: 50%;\n}\ninput[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%] {\n  background-color: #1aa080;\n}\ninput[_ngcontent-%COMP%]:focus    + .slider[_ngcontent-%COMP%] {\n  box-shadow: 0 0 1px #1aa080;\n}\ninput[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%]:before {\n  transform: translateX(18px);\n}\n/*# sourceMappingURL=features-list.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FeaturesListComponent, { className: "FeaturesListComponent", filePath: "src\\app\\features-list\\features-list.component.ts", lineNumber: 32 });
})();

// src/app/features-list/features-list-routing.module.ts
var routes = [
  { path: "", component: FeaturesListComponent }
];
var FeaturesListRoutingModule = class _FeaturesListRoutingModule {
  static \u0275fac = function FeaturesListRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeaturesListRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _FeaturesListRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/features-list/features-list.module.ts
var FeaturesListModule = class _FeaturesListModule {
  static \u0275fac = function FeaturesListModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeaturesListModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _FeaturesListModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    FeaturesListRoutingModule,
    RouterModule
  ] });
};
export {
  FeaturesListModule
};
//# sourceMappingURL=chunk-JM376QTO.js.map
