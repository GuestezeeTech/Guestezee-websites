import {
  PermissionService
} from "./chunk-FLXFRSRE.js";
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
  RadioControlValueAccessor,
  ReactiveFormsModule,
  Validators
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
  BehaviorSubject,
  ChangeDetectorRef,
  CommonModule,
  HttpClient,
  HttpHeaders,
  NgForOf,
  NgIf,
  Observable,
  Router,
  RouterModule,
  forkJoin,
  of,
  throwError,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpropertyInterpolate,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-RCNFPG3S.js";
import "./chunk-QAWDIRWS.js";

// src/app/product/product-detail.service.ts
var ProductDetailService = class _ProductDetailService {
  http;
  authTokenService;
  router;
  route;
  data = new BehaviorSubject("");
  currentData = this.data.asObservable();
  constructor(http, authTokenService, router, route) {
    this.http = http;
    this.authTokenService = authTokenService;
    this.router = router;
    this.route = route;
  }
  updateAdminFormEvent(item) {
    this.data.next(item);
  }
  clearAdminFormEvent() {
    this.data.observers.pop();
  }
  clearEvent() {
    this.data = new BehaviorSubject("");
    this.currentData = this.data.asObservable();
  }
  httpOptions = new HttpHeaders().set("Content-Type", "application/json");
  // httpOptions = new HttpHeaders().set('Content-Type', 'application/json').set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken())
  // MAKE API SERVICE CALLS HERE...
  // API CALLS
  // POST
  postApiCall(dataObj, api_endpoint) {
    return this.http.post(api_endpoint, dataObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
  }
  postApiCall1(dataObj, api_endpoint) {
    if (typeof api_endpoint !== "string") {
      return throwError(() => new Error("API endpoint must be a string"));
    }
    return this.http.post(api_endpoint, dataObj, {
      headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
    });
  }
  getToken(tokenObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GETNEWACCESSTOKEN, tokenObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  addCategory(categoryObj) {
    return this.http.post(ENDPOINTS.ADD_CATEGORY, categoryObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
  }
  getAllCategories(jsonObj) {
    return this.http.post(ENDPOINTS.GET_ALL_CATEGORY, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
  }
  sendImage(jsonObj, headers) {
    return this.http.post(ENDPOINTS.SEND_IMAGE, jsonObj, { headers });
  }
  //   orderUpsert(UpdateCustomerObj: any): Observable<any> {
  //     if(this.authTokenService.isTokenExpired()){
  //       this.router.navigate([`/login`], {skipLocationChange: false});
  //       return new Observable(); 
  //     }
  //     else{
  //     return this.http.post(ENDPOINTS.ORDER_UPDATION, UpdateCustomerObj, { headers: new HttpHeaders().set('Content-Type', 'application/json').set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken())});
  //     }
  //   }
  //   getCountries(): Observable<any> {
  //     if(this.authTokenService.isTokenExpired()){
  //       this.router.navigate([`/login`], {skipLocationChange: false});
  //       return new Observable(); 
  //     }
  //     else
  //     {
  //     return this.http.post(ENDPOINTS.GET_ALL_COUNTRIES, {
  //     //   "domain_name": "https://www.beaubelle.in",
  //       "user_id": this.authTokenService.getUserId(),
  //       "extras": {
  //         "find": {
  //         },
  //         "pagination": true,
  //         "paginationDetails": {
  //           "limit": 0,
  //           "pageSize": 10
  //         },
  //         "sorting": true,
  //         "sortingDetails": {
  //           "email": -1
  //         }
  //       }
  //     }, { headers: new HttpHeaders().set('Content-Type', 'application/json').set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken())});
  //   }
  //   }
  //   getStatesById(jsonObj:any): Observable<any> {
  //     if(this.authTokenService.isTokenExpired()){
  //       this.router.navigate([`/login`], {skipLocationChange: false});
  //       return new Observable(); 
  //     }
  //     else
  //     {
  //     return this.http.post(ENDPOINTS.GET_STATES_BY_ID, jsonObj, { headers: new HttpHeaders().set('Content-Type', 'application/json').set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken())});
  //     }
  //   }
  //   orderDetailsGetById(jsonObj: any): Observable<any> {
  //     if(this.authTokenService.isTokenExpired()){
  //       this.router.navigate([`/login`], {skipLocationChange: false});
  //       return new Observable(); 
  //     }
  //     else{
  //       return this.http.post(ENDPOINTS.ORDERDETAILSGETBYID, jsonObj, { headers: new HttpHeaders().set('Content-Type', 'application/json').set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken())});
  //     }
  //   }
  apiCall(Obj, endpointUrl) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate(["/login"], { skipLocationChange: false });
      return new Observable();
    } else {
      const headers = new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken());
      return this.http.post(endpointUrl, Obj, { headers });
    }
  }
  static \u0275fac = function ProductDetailService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProductDetailService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(ActivatedRoute));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ProductDetailService, factory: _ProductDetailService.\u0275fac, providedIn: "root" });
};

// src/app/product/product-details.component.ts
var _c0 = ["fileInput"];
var _c1 = ["reuploadInput"];
var _c2 = () => ({ standalone: true });
function ProductDetailsComponent_div_3_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16)(1, "div", 17);
    \u0275\u0275text(2, " No Menu available. ");
    \u0275\u0275elementEnd()();
  }
}
function ProductDetailsComponent_div_3_div_8_div_1_span_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275element(1, "span", 39);
    \u0275\u0275elementEnd();
  }
}
function ProductDetailsComponent_div_3_div_8_div_1_span_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 40);
    \u0275\u0275element(1, "span", 39);
    \u0275\u0275elementEnd();
  }
}
function ProductDetailsComponent_div_3_div_8_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23)(2, "div", 24)(3, "div", 25)(4, "span", 26);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 27);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 28)(9, "i", 29);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_3_div_8_div_1_Template_i_click_9_listener() {
      const product_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.canReadOutlets ? ctx_r1.viewProduct(product_r5.id) : null);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "i", 30);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_3_div_8_div_1_Template_i_click_10_listener() {
      const product_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.canEditOutlets ? ctx_r1.editProduct(product_r5.id) : null);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "i", 31);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_3_div_8_div_1_Template_i_click_11_listener() {
      const product_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.canDeleteOutlets ? ctx_r1.deleteProduct(product_r5.id) : null);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "div", 32);
    \u0275\u0275element(13, "img", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 34)(15, "h5", 35);
    \u0275\u0275template(16, ProductDetailsComponent_div_3_div_8_div_1_span_16_Template, 2, 0, "span", 36)(17, ProductDetailsComponent_div_3_div_8_div_1_span_17_Template, 2, 0, "span", 37);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const product_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B9", product_r5.pricing == null ? null : product_r5.pricing.raw == null ? null : product_r5.pricing.raw.price, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B9", product_r5.pricing == null ? null : product_r5.pricing.raw == null ? null : product_r5.pricing.raw.sale_price, "");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("opacity", ctx_r1.canReadOutlets ? 1 : 0.4)("cursor", ctx_r1.canReadOutlets ? "pointer" : "not-allowed");
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r1.canEditOutlets ? 1 : 0.4)("cursor", ctx_r1.canEditOutlets ? "pointer" : "not-allowed");
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r1.canDeleteOutlets ? 1 : 0.4)("cursor", ctx_r1.canDeleteOutlets ? "pointer" : "not-allowed");
    \u0275\u0275advance(2);
    \u0275\u0275property("src", (product_r5.assets[0] == null ? null : product_r5.assets[0].image_source) || ctx_r1.defaultImageUrl, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.getVegStatus(product_r5) === "Veg");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getVegStatus(product_r5) === "Non-Veg");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", product_r5.name, " ");
  }
}
function ProductDetailsComponent_div_3_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275template(1, ProductDetailsComponent_div_3_div_8_div_1_Template, 19, 18, "div", 18);
    \u0275\u0275elementStart(2, "div", 19)(3, "button", 20);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_3_div_8_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.previousPage());
    });
    \u0275\u0275text(4, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "input", 21);
    \u0275\u0275elementStart(6, "button", 20);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_3_div_8_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.nextPage());
    });
    \u0275\u0275text(7, " Next ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.allProductsData);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275propertyInterpolate("value", ctx_r1.currentPage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage === ctx_r1.totalPages);
  }
}
function ProductDetailsComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11)(2, "button", 12);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_3_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.navigateToList());
    });
    \u0275\u0275text(3, "Back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 13);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_3_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.canAddOutlets ? ctx_r1.addProduct() : null);
    });
    \u0275\u0275text(5, "Add Menu");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 14);
    \u0275\u0275template(7, ProductDetailsComponent_div_3_div_7_Template, 3, 0, "div", 15)(8, ProductDetailsComponent_div_3_div_8_Template, 8, 4, "div", 15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("cursor", ctx_r1.canAddOutlets ? "pointer" : "not-allowed")("opacity", ctx_r1.canAddOutlets ? 1 : 0.4);
    \u0275\u0275property("disabled", !ctx_r1.canAddOutlets);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", !(ctx_r1.allProductsData == null ? null : ctx_r1.allProductsData.length));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r1.allProductsData == null ? null : ctx_r1.allProductsData.length) > 0);
  }
}
function ProductDetailsComponent_div_4_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getUploadButtonText(), " ");
  }
}
function ProductDetailsComponent_div_4_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "i", 55);
    \u0275\u0275text(2, " Uploading... ");
    \u0275\u0275elementContainerEnd();
  }
}
function ProductDetailsComponent_div_4_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 56)(1, "div")(2, "span", 57);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 58);
    \u0275\u0275text(5, " Maximum File size \u2022 2MB, Dimensions: 500 x 500px | (jpg, jpeg, png, pdf) ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 59)(7, "i", 60);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_4_div_16_Template_i_click_7_listener() {
      const file_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openImageModal(file_r8.fileUrl));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "i", 61);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_4_div_16_Template_i_click_8_listener() {
      const i_r9 = \u0275\u0275restoreView(_r7).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(!ctx_r1.isViewMode && ctx_r1.openImageGallery(i_r9));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 49, 0);
    \u0275\u0275listener("change", function ProductDetailsComponent_div_4_div_16_Template_input_change_9_listener($event) {
      const i_r9 = \u0275\u0275restoreView(_r7).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onIndividualFileUpload($event, i_r9));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "i", 62);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_4_div_16_Template_i_click_11_listener() {
      const i_r9 = \u0275\u0275restoreView(_r7).index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(!ctx_r1.isViewMode && ctx_r1.removeFile(i_r9));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const file_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" Upload ", file_r8.name, " - ", file_r8.fileName || "No file uploaded", " ");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("disabled", !file_r8.fileUrl);
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r1.isViewMode ? 0.4 : 1)("cursor", ctx_r1.isViewMode ? "not-allowed" : "pointer");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isViewMode);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("opacity", ctx_r1.isViewMode ? 0.4 : 1)("cursor", ctx_r1.isViewMode ? "not-allowed" : "pointer");
    \u0275\u0275classProp("disabled", !file_r8.fileUrl || ctx_r1.isViewMode);
  }
}
function ProductDetailsComponent_div_4_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 63)(1, "div", 64);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_4_div_17_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r10);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "button", 65);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_4_div_17_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275element(3, "i", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "img", 67);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("src", ctx_r1.selectedImageUrl, \u0275\u0275sanitizeUrl);
  }
}
function ProductDetailsComponent_div_4_div_18_p_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 78);
    \u0275\u0275text(1, "Loading images...");
    \u0275\u0275elementEnd();
  }
}
function ProductDetailsComponent_div_4_div_18_p_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 78);
    \u0275\u0275text(1, "No images found");
    \u0275\u0275elementEnd();
  }
}
function ProductDetailsComponent_div_4_div_18_div_11_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 81);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_4_div_18_div_11_button_1_Template_button_click_0_listener() {
      const image_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.selectGalleryImage(image_r13));
    });
    \u0275\u0275element(1, "img", 82);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const image_r13 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("src", image_r13.image_source, \u0275\u0275sanitizeUrl)("alt", image_r13.image_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getGalleryImageDisplayName(image_r13) || image_r13.image_name);
  }
}
function ProductDetailsComponent_div_4_div_18_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79);
    \u0275\u0275template(1, ProductDetailsComponent_div_4_div_18_div_11_button_1_Template, 4, 3, "button", 80);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.filteredProductImages);
  }
}
function ProductDetailsComponent_div_4_div_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_4_div_18_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeImageGallery());
    });
    \u0275\u0275elementStart(1, "div", 69);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_4_div_18_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r11);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 70)(3, "h3");
    \u0275\u0275text(4, "Images");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 71);
    \u0275\u0275listener("ngModelChange", function ProductDetailsComponent_div_4_div_18_Template_input_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.filterGalleryImages($event));
    })("input", function ProductDetailsComponent_div_4_div_18_Template_input_input_5_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onGallerySearchInput($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 72);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_4_div_18_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeImageGallery());
    });
    \u0275\u0275element(7, "i", 66);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 73);
    \u0275\u0275template(9, ProductDetailsComponent_div_4_div_18_p_9_Template, 2, 0, "p", 74)(10, ProductDetailsComponent_div_4_div_18_p_10_Template, 2, 0, "p", 74)(11, ProductDetailsComponent_div_4_div_18_div_11_Template, 2, 1, "div", 75);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 76)(13, "button", 77);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_4_div_18_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeImageGallery());
    });
    \u0275\u0275text(14, "Close");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(5, _c2))("ngModel", ctx_r1.gallerySearch);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.galleryLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.galleryLoading && ctx_r1.filteredProductImages.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.galleryLoading);
  }
}
function ProductDetailsComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 41)(2, "div", 42)(3, "h3", 43);
    \u0275\u0275text(4, " UPLOAD IMAGES ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 44);
    \u0275\u0275element(6, "i", 45);
    \u0275\u0275elementStart(7, "div", 46)(8, "button", 47);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_4_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(!ctx_r1.isViewMode && ctx_r1.openImageGallery());
    });
    \u0275\u0275template(9, ProductDetailsComponent_div_4_ng_container_9_Template, 2, 1, "ng-container", 48)(10, ProductDetailsComponent_div_4_ng_container_10_Template, 3, 0, "ng-container", 48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 49, 0);
    \u0275\u0275listener("change", function ProductDetailsComponent_div_4_Template_input_change_11_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onFileUpload($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "p", 50);
    \u0275\u0275text(14, "Maximum file size 2MB, Dimensions: 500 x 500px | (jpg, jpeg, png, pdf)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "div", 51);
    \u0275\u0275template(16, ProductDetailsComponent_div_4_div_16_Template, 12, 15, "div", 52);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(17, ProductDetailsComponent_div_4_div_17_Template, 5, 1, "div", 53)(18, ProductDetailsComponent_div_4_div_18_Template, 15, 6, "div", 54);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275styleProp("cursor", ctx_r1.isViewMode ? "not-allowed" : "pointer");
    \u0275\u0275classProp("disabled", ctx_r1.isUploading || ctx_r1.allFilesUploaded() || ctx_r1.isViewMode);
    \u0275\u0275property("disabled", ctx_r1.isViewMode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isUploading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isUploading);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isViewMode);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r1.uploadedFiles);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isModalOpen);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isImageGalleryOpen);
  }
}
function ProductDetailsComponent_section_5_li_18_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 111)(1, "i", 112);
    \u0275\u0275listener("click", function ProductDetailsComponent_section_5_li_18_div_4_Template_i_click_1_listener($event) {
      \u0275\u0275restoreView(_r17);
      const category_r16 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.editCategory(category_r16, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "i", 113);
    \u0275\u0275listener("click", function ProductDetailsComponent_section_5_li_18_div_4_Template_i_click_2_listener($event) {
      \u0275\u0275restoreView(_r17);
      const category_r16 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteCategory(category_r16, $event));
    });
    \u0275\u0275elementEnd()();
  }
}
function ProductDetailsComponent_section_5_li_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "div", 108);
    \u0275\u0275listener("click", function ProductDetailsComponent_section_5_li_18_Template_div_click_1_listener() {
      const category_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectCategory(category_r16));
    });
    \u0275\u0275elementStart(2, "span", 109);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ProductDetailsComponent_section_5_li_18_div_4_Template, 3, 0, "div", 110);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const category_r16 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("title", category_r16.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(category_r16.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isViewMode);
  }
}
function ProductDetailsComponent_section_5_li_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "div", 114);
    \u0275\u0275text(2, " No categories found. ");
    \u0275\u0275elementEnd()();
  }
}
function ProductDetailsComponent_section_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 83)(1, "div", 84)(2, "h2", 43);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 85);
    \u0275\u0275listener("click", function ProductDetailsComponent_section_5_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.opencate());
    });
    \u0275\u0275text(5, "Add Category");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 86)(7, "div", 87)(8, "label", 88);
    \u0275\u0275text(9, "Category ");
    \u0275\u0275elementStart(10, "span", 89);
    \u0275\u0275text(11, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 90)(13, "button", 91)(14, "span", 92);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "i", 93);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "ul", 94);
    \u0275\u0275template(18, ProductDetailsComponent_section_5_li_18_Template, 5, 3, "li", 95)(19, ProductDetailsComponent_section_5_li_19_Template, 3, 0, "li", 48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 89);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 96)(23, "label", 88);
    \u0275\u0275text(24, "Item Name ");
    \u0275\u0275elementStart(25, "span", 89);
    \u0275\u0275text(26, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(27, "input", 97);
    \u0275\u0275elementStart(28, "div", 89);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "div", 86)(31, "div", 96)(32, "label", 88);
    \u0275\u0275text(33, "Price ");
    \u0275\u0275elementStart(34, "span", 89);
    \u0275\u0275text(35, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "input", 98);
    \u0275\u0275listener("keypress", function ProductDetailsComponent_section_5_Template_input_keypress_36_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.allowOnlyNumbers($event));
    })("input", function ProductDetailsComponent_section_5_Template_input_input_36_listener() {
      \u0275\u0275restoreView(_r14);
      return \u0275\u0275resetView(0);
    })("paste", function ProductDetailsComponent_section_5_Template_input_paste_36_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.allowOnlyNumbers($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div", 89);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "div", 96)(40, "label", 88);
    \u0275\u0275text(41, "Offer Price ");
    \u0275\u0275elementStart(42, "span", 89);
    \u0275\u0275text(43, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "input", 99);
    \u0275\u0275listener("keypress", function ProductDetailsComponent_section_5_Template_input_keypress_44_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.allowOnlyNumbers($event));
    })("input", function ProductDetailsComponent_section_5_Template_input_input_44_listener() {
      \u0275\u0275restoreView(_r14);
      return \u0275\u0275resetView(0);
    })("paste", function ProductDetailsComponent_section_5_Template_input_paste_44_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.allowOnlyNumbers($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div", 89);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(47, "div", 86)(48, "div", 96)(49, "label", 88);
    \u0275\u0275text(50, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275element(51, "textarea", 100);
    \u0275\u0275elementStart(52, "div", 89);
    \u0275\u0275text(53, "\xA0");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "div", 96)(55, "label", 88);
    \u0275\u0275text(56, "Food Type ");
    \u0275\u0275elementStart(57, "span", 89);
    \u0275\u0275text(58, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "div", 101)(60, "label", 102);
    \u0275\u0275element(61, "input", 103)(62, "span", 104);
    \u0275\u0275text(63, " Veg ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "label", 105);
    \u0275\u0275element(65, "input", 106)(66, "span", 107);
    \u0275\u0275text(67, " Non-Veg ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div", 89);
    \u0275\u0275text(69, "\xA0");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_8_0;
    let tmp_11_0;
    let tmp_13_0;
    let tmp_15_0;
    let tmp_17_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.isViewMode ? "VIEW MENU DETAILS" : "MENU DETAILS");
    \u0275\u0275advance();
    \u0275\u0275styleProp("cursor", ctx_r1.isViewMode ? "not-allowed" : "pointer")("opacity", ctx_r1.isViewMode ? 0.4 : 1);
    \u0275\u0275property("disabled", ctx_r1.isViewMode);
    \u0275\u0275advance(3);
    \u0275\u0275property("formGroup", ctx_r1.categoryForm);
    \u0275\u0275advance(5);
    \u0275\u0275classProp("disabled", ctx_r1.isViewMode || !ctx_r1.isEditMode && !ctx_r1.canAddOutlets || ctx_r1.isEditMode && !ctx_r1.canEditOutlets);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isViewMode || !ctx_r1.isEditMode && !ctx_r1.canAddOutlets || ctx_r1.isEditMode && !ctx_r1.canEditOutlets);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(((tmp_8_0 = ctx_r1.categoryForm.get("selectedCategory")) == null ? null : tmp_8_0.value == null ? null : tmp_8_0.value.name) || "Select Category");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.categories);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.categories || ctx_r1.categories.length === 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_11_0 = ctx_r1.categoryForm.get("selectedCategory")) == null ? null : tmp_11_0.touched) && ((tmp_11_0 = ctx_r1.categoryForm.get("selectedCategory")) == null ? null : tmp_11_0.invalid) ? "Category is required" : "\xA0", " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", ctx_r1.isViewMode || !ctx_r1.isEditMode && !ctx_r1.canAddOutlets || ctx_r1.isEditMode && !ctx_r1.canEditOutlets);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_13_0 = ctx_r1.companyForm.get("name")) == null ? null : tmp_13_0.touched) && ((tmp_13_0 = ctx_r1.companyForm.get("name")) == null ? null : tmp_13_0.invalid) ? "Item name is required" : "\xA0", " ");
    \u0275\u0275advance(7);
    \u0275\u0275property("disabled", ctx_r1.isViewMode || !ctx_r1.isEditMode && !ctx_r1.canAddOutlets || ctx_r1.isEditMode && !ctx_r1.canEditOutlets);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_15_0 = ctx_r1.companyForm.get("price")) == null ? null : tmp_15_0.touched) && ((tmp_15_0 = ctx_r1.companyForm.get("price")) == null ? null : tmp_15_0.invalid) ? "Price is required" : "\xA0", " ");
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", ctx_r1.isViewMode || !ctx_r1.isEditMode && !ctx_r1.canAddOutlets || ctx_r1.isEditMode && !ctx_r1.canEditOutlets);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ((tmp_17_0 = ctx_r1.companyForm.get("offer_price")) == null ? null : tmp_17_0.touched) && ((tmp_17_0 = ctx_r1.companyForm.get("offer_price")) == null ? null : tmp_17_0.invalid) ? "Offer price is required" : "\xA0", " ");
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r1.isViewMode || !ctx_r1.isEditMode && !ctx_r1.canAddOutlets || ctx_r1.isEditMode && !ctx_r1.canEditOutlets);
    \u0275\u0275advance(10);
    \u0275\u0275property("disabled", ctx_r1.isViewMode || !ctx_r1.isEditMode && !ctx_r1.canAddOutlets || ctx_r1.isEditMode && !ctx_r1.canEditOutlets);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r1.isViewMode || !ctx_r1.isEditMode && !ctx_r1.canAddOutlets || ctx_r1.isEditMode && !ctx_r1.canEditOutlets);
  }
}
function ProductDetailsComponent_section_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 115)(1, "h2", 43);
    \u0275\u0275text(2, "ITEM AVAILABILITY");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 116)(4, "span", 117);
    \u0275\u0275text(5, "Available");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "label", 118)(7, "input", 119);
    \u0275\u0275listener("change", function ProductDetailsComponent_section_6_Template_input_change_7_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleAvailability($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(8, "span", 120);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("checked", ctx_r1.isAvailable)("disabled", ctx_r1.isViewMode || !ctx_r1.isEditMode && !ctx_r1.canAddOutlets || ctx_r1.isEditMode && !ctx_r1.canEditOutlets);
    \u0275\u0275advance();
    \u0275\u0275classProp("disabled-slider", ctx_r1.isViewMode || !ctx_r1.isEditMode && !ctx_r1.canAddOutlets || ctx_r1.isEditMode && !ctx_r1.canEditOutlets);
  }
}
function ProductDetailsComponent_div_7_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 89);
    \u0275\u0275text(1, " Category is required ");
    \u0275\u0275elementEnd();
  }
}
function ProductDetailsComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 121);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_7_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal1());
    });
    \u0275\u0275elementStart(1, "div", 122);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_7_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r19);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 123)(3, "h2", 124);
    \u0275\u0275text(4, "Category :");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 125);
    \u0275\u0275text(6, "Enter Category ");
    \u0275\u0275elementStart(7, "span", 126);
    \u0275\u0275text(8, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(9, "input", 127);
    \u0275\u0275template(10, ProductDetailsComponent_div_7_div_10_Template, 2, 0, "div", 128);
    \u0275\u0275elementStart(11, "div", 129)(12, "button", 130);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_7_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeModal1());
    });
    \u0275\u0275text(13, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 131);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_7_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.createcat());
    });
    \u0275\u0275text(15, "Save");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.categoryForm);
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r1.isViewMode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_3_0 = ctx_r1.categoryForm.get("name")) == null ? null : tmp_3_0.touched) && ((tmp_3_0 = ctx_r1.categoryForm.get("name")) == null ? null : tmp_3_0.hasError("required")));
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("cursor", ctx_r1.isViewMode ? "not-allowed" : "pointer")("opacity", ctx_r1.isViewMode ? 0.4 : 1);
    \u0275\u0275property("disabled", ctx_r1.isViewMode);
  }
}
function ProductDetailsComponent_div_8_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 135);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_8_button_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSubmit());
    });
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275styleProp("cursor", !ctx_r1.isEditMode && !ctx_r1.canAddOutlets || ctx_r1.isEditMode && !ctx_r1.canEditOutlets ? "not-allowed" : "pointer")("opacity", !ctx_r1.isEditMode && !ctx_r1.canAddOutlets || ctx_r1.isEditMode && !ctx_r1.canEditOutlets ? 0.6 : 1);
    \u0275\u0275property("disabled", !ctx_r1.isEditMode && !ctx_r1.canAddOutlets || ctx_r1.isEditMode && !ctx_r1.canEditOutlets);
  }
}
function ProductDetailsComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 132)(1, "button", 133);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_8_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openExitModal());
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, ProductDetailsComponent_div_8_button_3_Template, 2, 5, "button", 134);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.isViewMode ? "Close" : "Cancel");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isViewMode);
  }
}
function ProductDetailsComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 136)(1, "div", 137)(2, "h2", 138);
    \u0275\u0275text(3, " Are you sure you want to exit? ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 139)(5, "button", 140);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_9_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeExitModal());
    });
    \u0275\u0275text(6, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 141);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_9_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmExit());
    });
    \u0275\u0275text(8, " Exit ");
    \u0275\u0275elementEnd()()()();
  }
}
function ProductDetailsComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 142)(1, "div", 137)(2, "h2", 138);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 139)(5, "button", 140);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_10_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDeleteCategoryModal());
    });
    \u0275\u0275text(6, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 141);
    \u0275\u0275listener("click", function ProductDetailsComponent_div_10_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r23);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmDeleteCategory());
    });
    \u0275\u0275text(8, " Delete ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Are you sure you want to delete category '", ctx_r1.categoryToDelete == null ? null : ctx_r1.categoryToDelete.name, "'? ");
  }
}
var ProductDetailsComponent = class _ProductDetailsComponent {
  fb;
  cdr;
  router;
  http;
  localService;
  productDetailService;
  alertService;
  route;
  permissionService;
  loaderService;
  companyForm;
  categoryForm;
  collectedId;
  valueofExisting;
  is_renewed = false;
  imgFile;
  isAvailable = false;
  brands = [
    { brandName: "", productCategory: "", qty: "", value: "", country: "" }
  ];
  // uploadedFiles = [
  //   { name: "Image 1", fileName: "", fileUrl: "", fileSelected: null },
  //   { name: "Image 2", fileName: "", fileUrl: "", fileSelected: null },
  //   { name: "Image 3", fileName: "", fileUrl: "", fileSelected: null },
  //   { name: "Image 4", fileName: "", fileUrl: "", fileSelected: null }
  // ];
  totalQuantity = 0;
  categories = [];
  totalValue = 0;
  isUploading = false;
  // Newly added
  is_available = true;
  isPaymentDone = false;
  newProduct = true;
  currentStage = 0;
  selectedImageUrl = null;
  isModalOpen = false;
  isImageGalleryOpen = false;
  galleryLoading = false;
  productImages = [];
  filteredProductImages = [];
  gallerySearch = "";
  galleryTargetIndex = null;
  uploadedFiles = [
    { name: "Image 1", fileName: "", fileUrl: "", fileSelected: null },
    { name: "Image 2", fileName: "", fileUrl: "", fileSelected: null },
    { name: "Image 3", fileName: "", fileUrl: "", fileSelected: null }
  ];
  allCategories = [];
  allProducts = [];
  customerId;
  // Product update
  isEditMode = false;
  productId;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  defaultImageUrl = "assets/images/guestezee/menu.jpg";
  outlet_id = 0;
  // File uploading
  fileInput;
  reuploadInput;
  isModalOpen1 = false;
  memberId;
  isExitModalOpen = false;
  allProductsData = [];
  currentPage = 1;
  pageSize = 10;
  // Show 10 roles per page
  totalProducts = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  isViewMode = false;
  isEditCategoryMode = false;
  selectedCategoryToEdit = null;
  isDeleteCategoryModalOpen = false;
  categoryToDelete = null;
  outletData;
  constructor(fb, cdr, router, http, localService, productDetailService, alertService, route, permissionService, loaderService) {
    this.fb = fb;
    this.cdr = cdr;
    this.router = router;
    this.http = http;
    this.localService = localService;
    this.productDetailService = productDetailService;
    this.alertService = alertService;
    this.route = route;
    this.permissionService = permissionService;
    this.loaderService = loaderService;
    this.companyForm = this.fb.group({
      name: ["", [this.noWhitespaceValidator.bind(this)]],
      // sku: ['', Validators.required],
      offer_price: ["", [this.noWhitespaceValidator.bind(this)]],
      price: ["", [this.noWhitespaceValidator.bind(this)]],
      description: [""],
      uploadedDocuments: [[]],
      // Placeholder for uploaded documents
      food_type: ["Veg", Validators.required]
    });
    this.categoryForm = this.fb.group({
      selectedCategory: ["", Validators.required],
      name: [""]
    });
  }
  ngOnInit() {
    this.customerId = Number(this.localService.get("UserId"));
    this.memberId = this.localService.get("MemberId");
    const navState = window.history.state;
    this.isViewMode = navState?.mode === "view";
    this.route.paramMap.subscribe((params) => {
      const outlet_id = params.get("outlet_id");
      const id = params.get("id");
      if (outlet_id) {
        this.outlet_id = Number(outlet_id);
        this.localService.set("outlet_id", outlet_id);
      } else if (id) {
        this.productId = Number(id);
        this.isEditMode = true;
        this.newProduct = false;
      } else {
        this.newProduct = false;
        this.isEditMode = false;
      }
      if (!this.outlet_id) {
        this.outlet_id = Number(this.localService.get("outlet_id"));
      }
      this.loadInitialData();
    });
    this.isPaymentDone = this.localService.get("isPaymentDone") == "true" ? true : false;
    if (this.isViewMode) {
      this.companyForm.disable({ emitEvent: false });
      this.categoryForm.disable({ emitEvent: false });
    }
  }
  get canReadOutlets() {
    const permission = this.permissionService.getModulePermission("OUTLETS");
    return permission?.has_read_permission ?? false;
  }
  get canAddOutlets() {
    const permission = this.permissionService.getModulePermission("OUTLETS");
    return permission?.has_add_permission ?? false;
  }
  get canEditOutlets() {
    const permission = this.permissionService.getModulePermission("OUTLETS");
    return permission?.has_edit_permission ?? false;
  }
  get canDeleteOutlets() {
    const permission = this.permissionService.getModulePermission("OUTLETS");
    return permission?.has_delete_permission ?? false;
  }
  // addProduct() {
  //   this.newProduct = false;
  // }
  cancelProduct() {
    this.categoryForm.reset();
    this.companyForm.reset();
    this.companyForm.patchValue({
      food_type: "Veg"
    });
    this.uploadedFiles = [
      { name: "Image 1", fileName: "", fileUrl: "", fileSelected: null },
      { name: "Image 2", fileName: "", fileUrl: "", fileSelected: null },
      { name: "Image 3", fileName: "", fileUrl: "", fileSelected: null }
    ];
    this.isAvailable = false;
    this.newProduct = true;
  }
  editProduct(id) {
    this.router.navigate(["/product-detail", id]);
  }
  viewProduct(id) {
    this.router.navigate(["/product-detail", id], { state: { mode: "view" } });
  }
  deleteProduct(id) {
    if (!this.canDeleteOutlets)
      return;
    this.loaderService.emitLoading();
    let requestBody = {
      "domain_name": "https://www.guestezee.com",
      "user_id": 1,
      "payload": {
        "delete_data": {},
        "variants": []
      },
      "extras": {
        "find": {
          "id": [id]
        }
      }
    };
    this.productDetailService.postApiCall1(requestBody, ENDPOINTS.DELETE_PRODUCT).subscribe((res) => {
      this.loaderService.emitComplete();
      if (res && res.success === 1) {
        this.alertService.success("Product deleted successfully!", this.options);
        this.getAllProducts();
      } else {
        this.alertService.error("Product deletion failed!", this.options);
      }
    }, (error) => {
      this.loaderService.emitComplete();
      this.alertService.error("Product deletion failed!", this.options);
    });
  }
  setInitialValues(id) {
    const product = this.allProducts.find((p) => p.id === id);
    if (product) {
      this.router.navigate(["/product-detail", id]);
      this.isEditMode = true;
      this.newProduct = false;
      this.companyForm.patchValue({
        name: product.name || "",
        // sku: product.sku || '',
        price: product?.pricing?.raw?.price || "",
        offer_price: product?.pricing?.raw?.sale_price || "",
        description: product?.description?.title || "",
        food_type: product.food_type
      });
      this.setAvailabilityToggle(product);
      const category = product?.categories?.[0];
      const matchedCategory = this.categories.find((c) => c.id === category?.id);
      this.categoryForm.patchValue({
        selectedCategory: matchedCategory || null
      });
      const assetsArray = product.assets || [];
      this.uploadedFiles = [];
      for (let i = 0; i < 3; i++) {
        if (i < assetsArray.length && assetsArray[i]) {
          const img = assetsArray[i];
          const decodedSource = img.image_source ? decodeURIComponent(img.image_source) : "";
          const fullName = decodedSource.split("/").pop() || "";
          const match = fullName.match(/^\d+\s*-\s*(.+)$/);
          const namePart = match ? match[1] : fullName || `Image ${i + 1}`;
          const hasImage = img.image_source && img.image_source.trim() !== "";
          this.uploadedFiles.push({
            name: `Image ${i + 1}`,
            fileName: hasImage ? namePart : "",
            fileUrl: hasImage ? img.image_source : "",
            fileSelected: null
          });
        } else {
          this.uploadedFiles.push({
            name: `Image ${i + 1}`,
            fileName: "",
            fileUrl: "",
            fileSelected: null
          });
        }
      }
    }
  }
  loadInitialData() {
    this.loaderService.emitLoading();
    const outletObservable = this.outlet_id ? this.productDetailService.postApiCall({
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          id: this.outlet_id,
          member_id: this.memberId
        }
      }
    }, ENDPOINTS.OUTLET_GETBYID) : of(null);
    outletObservable.subscribe({
      next: (resp) => {
        if (resp && resp.success === 1 && resp.result?.data?.[0]) {
          this.outletData = resp.result.data[0];
        }
        const resolvedOutletId = this.getResolvedOutletId();
        const categoriesObservable = this.productDetailService.getAllCategories({
          "domain_name": "https://www.guestezee.com",
          "user_id": 1,
          "extras": {
            "find": {
              outlet_id: resolvedOutletId
            },
            "pagination": false,
            /*  "paginationDetails": {
               "limit": 100,
               "pageSize": 1
             }, */
            "sorting": true,
            "sortingDetails": {
              "name": -1
            }
          }
        });
        const productsObservable = this.productDetailService.postApiCall1({
          "domain_name": "https://www.guestezee.com",
          "user_id": 1,
          "extras": {
            "find": {
              "outlet_id": resolvedOutletId,
              "member_id": this.localService.get("MemberId")
            }
          }
        }, ENDPOINTS.GET_ALL_PRODUCTS);
        const editProductObservable = this.isEditMode && this.productId ? this.productDetailService.postApiCall1({
          "domain_name": "https://www.guestezee.com",
          "user_id": 1,
          "extras": {
            "find": {
              "outlet_id": resolvedOutletId,
              "member_id": this.localService.get("MemberId")
            },
            "pagination": true,
            /*  "paginationDetails": {
               "limit": 10,
               "pageSize": 1
             }, */
            "sorting": true,
            "sortingDetails": {
              "id": -1
            }
          }
        }, ENDPOINTS.GET_ALL_PRODUCTS) : of(null);
        forkJoin([categoriesObservable, productsObservable, editProductObservable]).subscribe({
          next: ([catResp, prodResp, editProdResp]) => {
            if (catResp && catResp.success == 1) {
              this.categories = catResp.result.data;
            }
            if (prodResp && prodResp.success === 1) {
              this.allProducts = prodResp.result.data;
              this.totalProducts = this.allProducts.length;
              this.totalPages = Math.ceil(this.totalProducts / this.pageSize);
              this.updatePaginatedProducts();
            }
            if (editProdResp && editProdResp.success === 1) {
              this.allProducts = editProdResp.result.data;
              this.setInitialValues(this.productId);
            }
            this.loaderService.emitComplete();
          },
          error: (err) => {
            console.error("Error loading component data", err);
            this.loaderService.emitComplete();
          }
        });
      },
      error: (err) => {
        console.error("Error loading outlet details", err);
        this.loaderService.emitComplete();
      }
    });
  }
  getResolvedOutletId() {
    if (this.outletData) {
      const isExist = !!(this.outletData.is_third_party_outlet_id_exist || this.outletData.third_party_outlet_id || this.outletData.winhms_outlet_id);
      if (isExist) {
        const val = this.outletData.third_party_outlet_id || this.outletData.winhms_outlet_id;
        if (val) {
          return isNaN(Number(val)) ? val : Number(val);
        }
      }
    }
    return this.outlet_id;
  }
  noWhitespaceValidator(control) {
    const value = control.value;
    if (value === null || value === void 0) {
      return { "required": true };
    }
    const isWhitespace = value.toString().trim().length === 0;
    return isWhitespace ? { "required": true } : null;
  }
  getAllCategories() {
    this.loaderService.emitLoading();
    this.productDetailService.getAllCategories({
      "domain_name": "https://www.guestezee.com",
      "user_id": 1,
      "extras": {
        "find": {
          outlet_id: this.getResolvedOutletId()
        },
        "pagination": false,
        /*  "paginationDetails": {
           "limit": 100,
           "pageSize": 1
         }, */
        "sorting": true,
        "sortingDetails": {
          "name": -1
        }
      }
    }).subscribe((response) => {
      this.loaderService.emitComplete();
      if (response && response.success == 1) {
        this.categories = response.result.data;
      } else {
      }
    }, (error) => {
      this.loaderService.emitComplete();
    });
  }
  getAllProducts() {
    this.loaderService.emitLoading();
    let requestBody = {
      "domain_name": "https://www.guestezee.com",
      "user_id": 1,
      "extras": {
        "find": {
          "outlet_id": this.getResolvedOutletId(),
          // Newly added for getting member id for customer type
          // "customer_id": this.customerId,
          "member_id": this.localService.get("MemberId")
        }
        // "pagination": true,
        // "paginationDetails": {
        //   "limit": ,
        //   "page": this.currentPage   
        // },
        // "sorting": true,
        // "sortingDetails": {
        //   "id": 1
        // }
      }
    };
    this.productDetailService.postApiCall1(requestBody, ENDPOINTS.GET_ALL_PRODUCTS).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp && resp.success === 1) {
        this.allProducts = resp.result.data;
        this.totalProducts = this.allProducts.length;
        this.totalPages = Math.ceil(this.totalProducts / this.pageSize);
        this.updatePaginatedProducts();
      } else {
        console.error("Error fetching products", resp?.message);
      }
    }, (error) => {
      this.loaderService.emitComplete();
    });
  }
  triggerFileInput1(fileInput) {
    fileInput.click();
  }
  triggerFileInput() {
    if (!this.isUploading && this.fileInput) {
      this.fileInput.nativeElement.click();
    }
  }
  /** Opens the product-image gallery. No index uses the next empty upload slot. */
  openImageGallery(index) {
    if (this.isViewMode || this.isUploading) {
      return;
    }
    this.galleryTargetIndex = index ?? null;
    this.gallerySearch = "";
    this.isImageGalleryOpen = true;
    this.loadProductImages();
  }
  closeImageGallery() {
    this.isImageGalleryOpen = false;
    this.galleryTargetIndex = null;
  }
  loadProductImages() {
    this.galleryLoading = true;
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {}
      }
    };
    this.productDetailService.postApiCall(requestBody, ENDPOINTS.GET_PRODUCT_IMAGES).subscribe({
      next: (resp) => {
        this.galleryLoading = false;
        const images = resp?.result?.data || [];
        this.productImages = images.filter((img) => img?.image_source && img?.is_deleted !== true);
        this.filterGalleryImages();
      },
      error: () => {
        this.galleryLoading = false;
        this.productImages = [];
        this.filteredProductImages = [];
        this.alertService.error("Unable to load images. Please try again.", this.options);
      }
    });
  }
  filterGalleryImages(searchText) {
    if (searchText !== void 0) {
      this.gallerySearch = searchText;
    }
    const query = this.gallerySearch.trim().toLowerCase();
    if (!query) {
      this.filteredProductImages = [...this.productImages];
      return;
    }
    const tokens = query.split(/\s+/).filter(Boolean);
    this.filteredProductImages = this.productImages.filter((img) => {
      const searchable = this.getGalleryImageSearchText(img);
      return tokens.every((token) => searchable.includes(token));
    });
  }
  onGallerySearchInput(event) {
    const value = event.target.value;
    this.filterGalleryImages(value);
  }
  /** Human-readable product name for gallery labels and search. */
  getGalleryImageDisplayName(image) {
    const raw = this.decodeGalleryText(image?.image_name || "");
    if (!raw) {
      return "";
    }
    const fromPath = raw.includes("/") ? raw.split("/").pop() || raw : raw;
    const withoutExt = fromPath.replace(/\.(webp|png|jpe?g|gif|pdf)$/i, "");
    const dashParts = withoutExt.split(/\s*-\s*/);
    if (dashParts.length > 1 && /^\d+$/.test(dashParts[0].trim())) {
      return dashParts.slice(1).join(" - ").trim();
    }
    return withoutExt.replace(/_/g, " ").trim();
  }
  getGalleryImageSearchText(image) {
    const display = this.getGalleryImageDisplayName(image).toLowerCase();
    const rawName = this.decodeGalleryText(image?.image_name || "").toLowerCase();
    const source = this.decodeGalleryText(image?.image_source || "").toLowerCase();
    const sourceFile = source.split("/").pop() || "";
    return `${display} ${rawName} ${sourceFile}`.replace(/[_%]/g, " ");
  }
  decodeGalleryText(value) {
    try {
      return decodeURIComponent(String(value || ""));
    } catch {
      return String(value || "");
    }
  }
  selectGalleryImage(image) {
    if (!image?.image_source) {
      return;
    }
    let index = this.galleryTargetIndex;
    if (index === null || index === void 0) {
      index = this.uploadedFiles.findIndex((file) => !file.fileUrl || String(file.fileUrl).trim() === "");
    }
    if (index === -1 || index == null || !this.uploadedFiles[index]) {
      this.alertService.error("All image slots are filled.", this.options);
      return;
    }
    this.uploadedFiles[index].fileName = image.image_name || "Selected image";
    this.uploadedFiles[index].fileUrl = image.image_source;
    this.companyForm.patchValue({ uploadedDocuments: [...this.uploadedFiles] });
    const nextIndex = this.uploadedFiles.findIndex((file) => !file.fileUrl || String(file.fileUrl).trim() === "");
    this.currentStage = nextIndex === -1 ? this.uploadedFiles.length : nextIndex;
    this.alertService.success("Image selected. Please save the changes to reflect it.", this.options);
    this.closeImageGallery();
  }
  // To get the index of image name
  getNextUploadIndex() {
    return this.uploadedFiles.findIndex((file) => !file.fileName);
  }
  // To get the image name
  getNextUploadLabel() {
    const index = this.getNextUploadIndex();
    return index !== -1 ? this.uploadedFiles[index].name : "Image (All uploaded)";
  }
  // To upload the file
  /*   onFileUpload(event: any) {
      const file = event.target.files[0];
      if (!file) return;
      this.isUploading = true; // Show loader
      const allowedExtensions = ['pdf', 'jpeg', 'jpg', 'png'];
      const fileExtension = file.name.split('.').pop()?.toLowerCase();
      if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
        this.alertService.error("Invalid file type! Only PDF, JPEG, JPG, and PNG files are allowed.", this.options);
        this.isUploading = false;
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        this.alertService.error("File size exceeds 2MB. Please select a smaller file.", this.options);
        this.isUploading = false;
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        this.uploadedFiles[this.currentStage].fileName = file.name;
        this.imgFile = file;
        const formData = new FormData();
        formData.append('upload', this.imgFile);
        let headers = new HttpHeaders()
          .set("source", "Certificate")
          .set("domain_name", "https://www.guestezee.com");
        this.productDetailService.sendImage(formData, headers).subscribe(resp => {
          if (resp && resp.success === 1 && resp.status_code === 200) {
            let imgVariable = resp.result.data[0];
            let signImage = imgVariable.location;
            this.uploadedFiles[this.currentStage].fileUrl = signImage;
            this.companyForm.patchValue({ uploadedDocuments: [...this.uploadedFiles] });
            if (this.currentStage < this.uploadedFiles.length - 1) {
              this.currentStage++;
            }
          }
          this.isUploading = false; // Hide loader
        }, () => {
          this.isUploading = false; // Hide loader on error
        });
      };
      reader.readAsDataURL(file);
    }
  
    onIndividualFileUpload(event: any, index: number) {
      const file = event.target.files[0];
      let headers = new HttpHeaders()
        .set("source", "Certificate")
        .set("domain_name", "https://www.guestezee.com");
      if (!file) return;
      // Allowed file types
      const allowedExtensions = ['pdf', 'jpeg', 'jpg', 'png'];
      const fileExtension = file.name.split('.').pop()?.toLowerCase();
      if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
        this.alertService.error("Invalid file type! Only PDF, JPEG, JPG, and PNG files are allowed.", this.options);
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        this.alertService.error("File size exceeds 2MB. Please select a smaller file.", this.options);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        this.uploadedFiles[index].fileName = file.name;
        this.imgFile = file;
        let formData = new FormData();
        formData.append('upload', this.imgFile);
        this.productDetailService.sendImage(formData, headers).subscribe(resp => {
          if (resp && resp.success === 1 && resp.status_code === 200) {
            let uploadedData = resp.result.data[0];
            this.uploadedFiles[index].fileUrl = uploadedData.location;
            this.companyForm.patchValue({ uploadedDocuments: [...this.uploadedFiles] });
            // Update currentStage to next pending file
            const nextIndex = this.uploadedFiles.findIndex(f => !f.fileUrl);
            this.currentStage = nextIndex === -1 ? this.uploadedFiles.length : nextIndex;
          }
        });
      };
      reader.readAsDataURL(file);
    } */
  // To open the image(modal)/pdf(blank)
  openImageModal(fileUrl) {
    if (!fileUrl || fileUrl.trim() === "" || fileUrl === this.defaultImageUrl) {
      return;
    }
    if (fileUrl.toLowerCase().endsWith(".pdf")) {
      window.open(fileUrl, "_blank");
    } else {
      this.selectedImageUrl = fileUrl;
      this.isModalOpen = true;
    }
  }
  // To remove the uploaded file
  removeFile(index) {
    if (this.isViewMode)
      return;
    this.uploadedFiles[index].fileName = "";
    this.uploadedFiles[index].fileUrl = "";
    this.uploadedFiles[index].fileSelected = null;
    const nextEmpty = this.uploadedFiles.findIndex((f) => !f.fileUrl || f.fileUrl.trim() === "");
    this.currentStage = nextEmpty === -1 ? this.uploadedFiles.length : nextEmpty;
    this.companyForm.patchValue({ uploadedDocuments: [...this.uploadedFiles] });
    if (this.fileInput) {
      this.fileInput.nativeElement.value = "";
    }
    this.cdr.detectChanges();
  }
  closeModal() {
    this.isModalOpen = false;
  }
  opencate() {
    if (this.isViewMode)
      return;
    this.isEditCategoryMode = false;
    this.selectedCategoryToEdit = null;
    this.isModalOpen1 = true;
    this.categoryForm.get("name")?.setValidators([Validators.required]);
    this.categoryForm.get("name")?.updateValueAndValidity();
  }
  closeModal1() {
    this.isModalOpen1 = false;
    this.isEditCategoryMode = false;
    this.selectedCategoryToEdit = null;
    this.categoryForm.get("name")?.clearValidators();
    this.categoryForm.get("name")?.updateValueAndValidity();
    this.categoryForm.get("name")?.reset();
  }
  // uploadIndividualFile(index: number) {
  //   const file = this.uploadedFiles[index].fileSelected;
  //   if (!file) {
  //     alert("No file selected for upload.");
  //     return;
  //   }
  //   let headers = new HttpHeaders()
  //     .set("source", "Certificate")
  //     .set("domain_name", "https://www.guestezee.com");
  //   let formData = new FormData();
  //   formData.append('upload', file);
  //   this.appService.sendImage(formData, headers).subscribe(resp => {
  //     if (resp && resp.success === 1 && resp.status_code === 200) {
  //       let imgVariable = resp.result.data[0];
  //       this.uploadedFiles[index].fileUrl = imgVariable.location;
  //       this.uploadedFiles[index].fileSelected = null; // Reset selected file
  //       this.companyForm.patchValue({ uploadedDocuments: [...this.uploadedFiles] });
  //       alert("File uploaded successfully!");
  //     }
  //   });
  // }
  selectCategory(category) {
    this.categoryForm.get("selectedCategory")?.setValue(category);
    this.categoryForm.get("selectedCategory")?.markAsTouched();
  }
  editCategory(category, event) {
    event.stopPropagation();
    if (this.isViewMode)
      return;
    this.selectedCategoryToEdit = category;
    this.isEditCategoryMode = true;
    this.isModalOpen1 = true;
    this.categoryForm.get("name")?.setValue(category.name);
    this.categoryForm.get("name")?.setValidators([Validators.required]);
    this.categoryForm.get("name")?.updateValueAndValidity();
  }
  deleteCategory(category, event) {
    event.stopPropagation();
    if (this.isViewMode || !this.canDeleteOutlets)
      return;
    this.categoryToDelete = category;
    this.isDeleteCategoryModalOpen = true;
  }
  closeDeleteCategoryModal() {
    this.isDeleteCategoryModalOpen = false;
    this.categoryToDelete = null;
  }
  confirmDeleteCategory() {
    if (!this.categoryToDelete)
      return;
    this.loaderService.emitLoading();
    let requestBody = {
      "domain_name": "https://www.guestezee.com",
      "user_id": 1,
      "payload": {},
      "extras": {
        "find": {
          // "id": 26
          "id": this.categoryToDelete.id
        }
      }
    };
    this.productDetailService.postApiCall1(requestBody, ENDPOINTS.DELETE_CATEGORY).subscribe((res) => {
      this.loaderService.emitComplete();
      if (res && res.success === 1) {
        this.alertService.success("Category deleted successfully!", this.options);
        if (this.categoryForm.get("selectedCategory")?.value?.id === this.categoryToDelete.id) {
          this.categoryForm.get("selectedCategory")?.setValue("");
        }
        this.getAllCategories();
        this.closeDeleteCategoryModal();
      } else {
        this.alertService.error("Category deletion failed!", this.options);
        this.closeDeleteCategoryModal();
      }
    }, (error) => {
      this.loaderService.emitComplete();
      this.alertService.error("Category deletion failed or API not available", this.options);
      this.closeDeleteCategoryModal();
    });
  }
  createcat() {
    if (!this.categoryForm.value.name || this.categoryForm.value.name.trim() === "") {
      this.categoryForm.get("name")?.setErrors({ required: true });
      this.categoryForm.get("name")?.markAsTouched();
      return;
    }
    let orderDetails = this.categoryForm.value.name;
    this.loaderService.emitLoading();
    if (this.isEditCategoryMode && this.selectedCategoryToEdit) {
      let updateRequest = {
        domain_name: "https://www.guestezee.com",
        user_id: 1,
        payload: {
          category_updation: {
            "id": this.selectedCategoryToEdit.id,
            "name": this.categoryForm.value.name,
            "is_active": true
          }
        },
        extras: {
          find: {
            id: this.selectedCategoryToEdit.id
          }
        }
      };
      this.productDetailService.postApiCall1(updateRequest, ENDPOINTS.UPDATE_CATEGORY).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp && resp.success === 1) {
          this.alertService.success("Category Updated Successfully", this.options);
          this.getAllCategories();
          let selected = this.categoryForm.get("selectedCategory")?.value;
          if (selected && selected.id === this.selectedCategoryToEdit.id) {
            selected.name = this.categoryForm.value.name;
            this.categoryForm.get("selectedCategory")?.setValue(selected);
          }
          this.closeModal1();
        } else {
          this.alertService.error(resp?.message || "Update failed", this.options);
        }
      }, (error) => {
        this.loaderService.emitComplete();
        this.alertService.error("Category update failed or API not available", this.options);
      });
    } else {
      let jsonRequest = {
        domain_name: "https://www.guestezee.com",
        user_id: 1,
        payload: {
          category_creation: {
            "name": this.categoryForm.value.name,
            "path": "",
            "parent": [
              {
                "id": 0,
                "name": "No Parent Category"
              }
            ],
            "image": "",
            "imageName": "",
            "category_icon": "",
            "iconimageName": "",
            "vertical_name": [],
            "horizontal_name": [],
            "filter_name": [],
            "language": "EN",
            "outlet_id": this.getResolvedOutletId(),
            "tags": "",
            "column": "",
            "is_active": true,
            "sort_order": 1,
            "is_top": false,
            "meta_keywords": "",
            "meta_title": ""
          }
        }
      };
      this.productDetailService.addCategory(jsonRequest).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp && resp.success === 1 && resp.status_code == 200) {
          this.alertService.success("Category Created Successfully", this.options);
          this.getAllCategories();
          this.closeModal1();
        } else {
          this.alertService.error(resp.message, this.options);
        }
      }, (error) => {
        this.loaderService.emitComplete();
        this.alertService.error("Category creation failed or API not available", this.options);
      });
    }
  }
  toggleAvailability(event) {
    if (this.isViewMode)
      return;
    this.isAvailable = event.target.checked;
  }
  setAvailabilityToggle(product) {
    this.isAvailable = product?.stock_status === "Available" ? true : false;
  }
  onSubmit() {
    if (this.isViewMode)
      return;
    this.categoryForm.get("selectedCategory")?.markAsTouched();
    this.companyForm.markAllAsTouched();
    if (this.categoryForm.invalid || this.companyForm.invalid) {
      this.alertService.error("Please fill all mandatory fields", this.options);
      return;
    }
    const selected = this.categoryForm.get("selectedCategory")?.value;
    const productName = this.companyForm.get("name")?.value;
    const generatedSku = this.generateSku(productName);
    let orderDetails = {
      customer_id: this.customerId,
      member_id: this.memberId,
      outlet_id: this.getResolvedOutletId(),
      name: this.companyForm.get("name")?.value,
      product_type: "Simple",
      stock_status: this.isAvailable ? "Available" : "Out of Stock",
      sku: generatedSku,
      slug: "",
      sort_order: "",
      url: `/${this.companyForm.get("name")?.value}/`,
      quantity: 0,
      hsn: "",
      sac: "",
      is_active: true,
      barcode: null,
      manufacture_details: null,
      stock: null,
      categories: [
        {
          id: Number(selected?.id),
          categories: selected?.name,
          path: selected?.path
        }
      ],
      brand: {
        id: 0,
        name: "",
        image: ""
      },
      description: {
        language: "EN",
        is_title_as_name: true,
        title: this.companyForm.get("description")?.value,
        short_desc: this.companyForm.get("description")?.value,
        description: this.companyForm.get("description")?.value,
        bullet_points: "",
        instruction_title: "",
        instruction_description: "",
        other_description: this.companyForm.get("description")?.value,
        is_desc_as_meta_desc: false,
        tags: "",
        meta_title: "",
        meta_description: "",
        meta_keywords: ""
      },
      assets: this.uploadedFiles.map((file) => ({
        image_source: file.fileUrl,
        image_width: 0,
        image_height: 0
      })),
      videos: [],
      pricing: {
        currency: [
          {
            iso2: "IN",
            currency_code: "INR"
          }
        ],
        tax_class_name: "Default Tax Class",
        tax_class_id: 1,
        raw: {
          cost: Number(this.companyForm.get("price")?.value),
          msrp: Number(this.companyForm.get("offer_price")?.value),
          price: Number(this.companyForm.get("price")?.value),
          sale_price: Number(this.companyForm.get("offer_price")?.value),
          base_price: 0,
          fixed_price: 0,
          percentage: 0,
          total_price: 0,
          minimumorderquantity: 0,
          incrementvalue: 0,
          decrementvalue: 0,
          price_range_from: 0,
          price_range_to: 0,
          tax_class: [
            {
              id: 1,
              name: "Default Tax Class"
            }
          ]
        }
      },
      attributes: [],
      shipping: {
        fixed_shipping_price: 0,
        free_shipping: false,
        weight: 0,
        height: 0,
        width: 0,
        depth: 0,
        product_weight: "",
        product_width: "",
        product_height: "",
        product_length: "",
        diameter: 0,
        material: "",
        weight_to_consider: ""
      },
      bundle_products: {
        include_in_bundle: null,
        make_bundle: null,
        no_of_products: null,
        products: [],
        chargable: null
      },
      customise_products: {
        customisedProducts: [],
        customised: null,
        include_in_customisation: null
      },
      related_products: [],
      is_featured_products: false,
      is_new_arrival: false,
      additional_info: {
        how_to_store: null,
        ingredients: null,
        license_no: null,
        shelf_life: null,
        shelf_life_description: null,
        manufacture: null
      },
      food_type: this.companyForm.get("food_type")?.value
    };
    this.loaderService.emitLoading();
    if (!this.isEditMode) {
      let requestData = {
        domain_name: "https://www.guestezee.com",
        user_id: 1,
        payload: {
          product_creation: orderDetails
        }
      };
      this.productDetailService.postApiCall1(requestData, ENDPOINTS.ADD_PRODUCT).subscribe((respData) => {
        this.loaderService.emitComplete();
        if (respData?.success === 1) {
          this.alertService.success("Product added successfully", this.options);
          setTimeout(() => {
            this.categoryForm.reset();
            this.companyForm.reset();
            this.companyForm.patchValue({
              food_type: "Veg"
            });
            this.uploadedFiles = [
              { name: "Image 1", fileName: "", fileUrl: "", fileSelected: null },
              { name: "Image 2", fileName: "", fileUrl: "", fileSelected: null },
              { name: "Image 3", fileName: "", fileUrl: "", fileSelected: null }
            ];
            this.isAvailable = false;
            this.router.navigate([`/product-list`, Number(this.localService.get("outlet_id"))]);
            this.getAllProducts();
            this.newProduct = true;
          }, 1e3);
        } else {
          this.alertService.error(respData?.message, this.options);
        }
      }, (error) => {
        this.loaderService.emitComplete();
        this.alertService.error("Product addition failed", this.options);
      });
    } else {
      let requestData = {
        domain_name: "https://www.guestezee.com",
        user_id: 1,
        extras: {
          find: {
            id: this.productId
          }
        },
        payload: {
          productUpdate: orderDetails
        }
      };
      this.productDetailService.postApiCall1(requestData, ENDPOINTS.UPDATE_PRODUCT).subscribe((respData) => {
        this.loaderService.emitComplete();
        if (respData?.success === 1) {
          this.alertService.success("Product updated successfully", this.options);
          setTimeout(() => {
            this.categoryForm.reset();
            this.companyForm.reset();
            this.companyForm.patchValue({
              food_type: "Veg"
            });
            this.uploadedFiles = [
              { name: "Image 1", fileName: "", fileUrl: "", fileSelected: null },
              { name: "Image 2", fileName: "", fileUrl: "", fileSelected: null },
              { name: "Image 3", fileName: "", fileUrl: "", fileSelected: null }
            ];
            this.isAvailable = false;
            this.router.navigate([`/product-list`, Number(this.localService.get("outlet_id"))]);
            this.getAllProducts();
            this.newProduct = true;
          }, 1e3);
        } else {
          this.alertService.error(respData?.message, this.options);
        }
      }, (error) => {
        this.loaderService.emitComplete();
        this.alertService.error("Product update failed", this.options);
      });
    }
  }
  generateSku(productName) {
    const baseName = productName.trim().replace(/\s+/g, "-");
    const matchingSkus = this.allProducts.filter((p) => p.name?.toLowerCase() === productName.toLowerCase()).map((p) => p.sku);
    let nextNumber = 1;
    const existingNumbers = matchingSkus.map((sku) => {
      const match = sku?.match(/-(\d+)$/);
      return match ? Number(match[1]) : 0;
    });
    if (existingNumbers.length > 0) {
      nextNumber = Math.max(...existingNumbers) + 1;
    }
    const paddedNumber = nextNumber.toString().padStart(2, "0");
    return `${baseName}-${paddedNumber}`;
  }
  addProduct1() {
    if (!this.canAddOutlets)
      return;
    this.router.navigate(["/add-menu", Number(this.localService.get("outlet_id"))]);
    this.newProduct = false;
    this.isEditMode = false;
  }
  // Newly added
  getAllProductsList(productId) {
    this.loaderService.emitLoading();
    let requestBody = {
      "domain_name": "https://www.guestezee.com",
      "user_id": 1,
      "extras": {
        "find": {
          "outlet_id": this.getResolvedOutletId(),
          // Newly added for getting member id for customer type
          // "customer_id": this.customerId,
          "member_id": this.localService.get("MemberId")
        },
        "pagination": false,
        /*   "paginationDetails": {
            "limit": 10,
            "pageSize": 1
          }, */
        "sorting": true,
        "sortingDetails": {
          "id": -1
        }
      }
    };
    this.productDetailService.postApiCall1(requestBody, ENDPOINTS.GET_ALL_PRODUCTS).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp && resp.success === 1) {
        this.allProducts = resp.result.data;
        this.setInitialValues(this.productId);
      } else {
        console.error("Error fetching products", resp?.message);
      }
    }, (error) => {
      this.loaderService.emitComplete();
    });
  }
  onFileUpload(event) {
    if (this.isViewMode)
      return;
    const file = event.target.files[0];
    if (!file)
      return;
    event.target.value = "";
    this.isUploading = true;
    const allowedExtensions = ["pdf", "jpeg", "jpg", "png"];
    const fileExtension = file.name.split(".").pop()?.toLowerCase();
    if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
      this.alertService.error("Invalid file type! Only PDF, JPEG, JPG, and PNG files are allowed.", this.options);
      this.isUploading = false;
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      this.alertService.error("File size exceeds 2MB. Please select a smaller file.", this.options);
      this.isUploading = false;
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        if (img.width !== 500 || img.height !== 500) {
          this.alertService.error("Invalid image dimensions! Only 500 x 500px images are allowed.", this.options);
          this.isUploading = false;
          return;
        }
        this.uploadedFiles[this.currentStage].fileName = file.name;
        this.imgFile = file;
        const formData = new FormData();
        formData.append("upload", this.imgFile);
        let headers = new HttpHeaders().set("source", "Certificate").set("domain_name", "https://www.guestezee.com");
        this.productDetailService.sendImage(formData, headers).subscribe({
          next: (resp) => {
            if (resp && resp.success === 1 && resp.status_code === 200) {
              const uploadedData = resp.result.data[0];
              this.uploadedFiles[this.currentStage].fileUrl = uploadedData.location;
              this.companyForm.patchValue({ uploadedDocuments: [...this.uploadedFiles] });
              this.alertService.success(`File uploaded successfully! Please save the changes to reflect it.`, this.options);
              const nextIndex = this.uploadedFiles.findIndex((f) => !f.fileUrl || f.fileUrl.trim() === "");
              this.currentStage = nextIndex === -1 ? this.uploadedFiles.length : nextIndex;
            } else {
              this.alertService.error(`Upload failed. Please try again.`, this.options);
            }
            this.isUploading = false;
          },
          error: () => {
            this.isUploading = false;
            this.alertService.error(`Upload failed. Please try again.`, this.options);
          }
        });
      };
      img.onerror = () => {
        this.alertService.error("Could not read image dimensions. Please try another image file.", this.options);
        this.isUploading = false;
      };
      img.src = reader.result;
    };
    reader.onerror = () => {
      this.alertService.error("Error reading file.", this.options);
      this.isUploading = false;
    };
    reader.readAsDataURL(file);
  }
  onIndividualFileUpload(event, index) {
    if (this.isViewMode)
      return;
    const file = event.target.files[0];
    if (!file)
      return;
    event.target.value = "";
    this.isUploading = true;
    const allowedExtensions = ["pdf", "jpeg", "jpg", "png"];
    const fileExtension = file.name.split(".").pop()?.toLowerCase();
    if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
      this.alertService.error("Invalid file type! Only PDF, JPEG, JPG, and PNG files are allowed.", this.options);
      this.isUploading = false;
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      this.alertService.error("File size exceeds 2MB. Please select a smaller file.", this.options);
      this.isUploading = false;
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        if (img.width !== 500 || img.height !== 500) {
          this.alertService.error("Invalid image dimensions! Only 500 x 500px images are allowed.", this.options);
          this.isUploading = false;
          return;
        }
        this.uploadedFiles[index].fileName = file.name;
        this.imgFile = file;
        const formData = new FormData();
        formData.append("upload", this.imgFile);
        const headers = new HttpHeaders().set("source", "Certificate").set("domain_name", "https://www.guestezee.com");
        this.productDetailService.sendImage(formData, headers).subscribe({
          next: (resp) => {
            if (resp && resp.success === 1 && resp.status_code === 200) {
              const uploadedData = resp.result.data[0];
              this.uploadedFiles[index].fileUrl = uploadedData.location;
              this.companyForm.patchValue({ uploadedDocuments: [...this.uploadedFiles] });
              this.alertService.success(`File uploaded successfully! Please save the changes to reflect it.`, this.options);
              const nextIndex = this.uploadedFiles.findIndex((f) => !f.fileUrl);
              this.currentStage = nextIndex === -1 ? this.uploadedFiles.length : nextIndex;
            } else {
              this.alertService.error(`Upload failed. Please try again.`, this.options);
            }
            this.isUploading = false;
          },
          error: () => {
            this.isUploading = false;
            this.alertService.error(`Upload failed. Please try again.`, this.options);
          }
        });
      };
      img.onerror = () => {
        this.alertService.error("Could not read image dimensions. Please try another image file.", this.options);
        this.isUploading = false;
      };
      img.src = reader.result;
    };
    reader.onerror = () => {
      this.alertService.error("Error reading file.", this.options);
      this.isUploading = false;
    };
    reader.readAsDataURL(file);
  }
  // Get the name of the next file to upload
  getUploadButtonText() {
    const nextFile = this.uploadedFiles.find((file) => !file.fileUrl || file.fileUrl.trim() === "");
    return nextFile ? `Upload ${nextFile.name}` : "All files uploaded";
  }
  // Checks if all files have been uploaded
  allFilesUploaded() {
    return this.uploadedFiles.every((file) => file.fileUrl && file.fileUrl.trim() !== "");
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.getAllProducts();
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.getAllProducts();
    }
  }
  updatePaginatedProducts() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allProductsData = this.allProducts.slice(startIndex, endIndex);
  }
  addProduct() {
    if (!this.canAddOutlets)
      return;
    this.router.navigate(["/add-product"]);
  }
  navigateToList() {
    this.localService.remove("outlet_id");
    this.router.navigateByUrl("outlet-list");
  }
  allowOnlyNumbers(event) {
    const charCode = event.which ? event.which : event.keyCode;
    if (event.type === "keypress") {
      if (charCode < 48 || charCode > 57) {
        event.preventDefault();
        return false;
      }
    }
    if (event.type === "paste") {
      const pasteData = event.clipboardData.getData("text");
      if (!/^\d+$/.test(pasteData)) {
        event.preventDefault();
        return false;
      }
    }
    return true;
  }
  openExitModal() {
    if (this.isViewMode) {
      this.navigateToProduct();
      return;
    }
    this.isExitModalOpen = true;
  }
  closeExitModal() {
    this.isExitModalOpen = false;
  }
  confirmExit() {
    this.isExitModalOpen = false;
    this.navigateToProduct();
  }
  navigateToProduct() {
    this.router.navigate(["/product-list", Number(this.localService.get("outlet_id"))]);
  }
  getVegStatus(product) {
    return product.food_type;
  }
  static \u0275fac = function ProductDetailsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProductDetailsComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(ProductDetailService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(LoaderService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductDetailsComponent, selectors: [["app-product-details"]], viewQuery: function ProductDetailsComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
      \u0275\u0275viewQuery(_c1, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.fileInput = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.reuploadInput = _t.first);
    }
  }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 11, vars: 11, consts: [["fileInput", ""], [1, "main"], [1, "company-details-form", 3, "formGroup"], ["class", "section", 4, "ngIf"], ["class", "section products", 4, "ngIf"], ["class", "section availability", 4, "ngIf"], ["class", "modal-overlay1", 3, "formGroup", "click", 4, "ngIf"], ["class", "form-actions", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;\n           background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center;", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;\n           background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 10000;", 4, "ngIf"], [1, "section"], [1, "add-btn-section"], [1, "back-btn", "submit", "mr-2", 3, "click"], [1, "add-btn", "submit", 3, "click", "disabled"], [1, "container", "mt-4"], ["class", "row", 4, "ngIf"], [1, "row"], [1, "text-center", "mt-2", 2, "font-size", "13px"], ["class", "col-md-3 mb-4", 4, "ngFor", "ngForOf"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "value"], [1, "col-md-3", "mb-4"], [1, "card", "h-100", "shadow-sm", "product-card"], [1, "d-flex", "justify-content-between"], [1, "product-price"], [1, "price", "original-price"], [1, "price", "sale-price"], [1, "product-actions"], ["title", "View", 1, "fa", "fa-eye", "me-3", "cursor-pointer", "view-icon", 3, "click"], ["title", "Edit", 1, "fa", "fa-edit", "me-3", "cursor-pointer", "edit-icon", 3, "click"], ["title", "Delete", 1, "fa", "fa-trash", "cursor-pointer", "delete-icon", 3, "click"], [1, "product-image", "mt-2"], ["alt", "Product Image", 1, "card-img", "product-image", 3, "src"], [1, "card-body", "text-center"], [1, "card-title", "product-name", "d-flex", "align-items-center", "justify-content-center"], ["class", "veg-dot-icon", "title", "Vegetarian", 4, "ngIf"], ["class", "nonveg-dot-icon", "title", "Non-Vegetarian", 4, "ngIf"], ["title", "Vegetarian", 1, "veg-dot-icon"], [1, "dot"], ["title", "Non-Vegetarian", 1, "nonveg-dot-icon"], [1, "upload-section"], [2, "width", "55%", "border-right", "1.5px solid #e7e7e7", "padding-right", "20px"], [2, "font-size", "16px"], [1, "upload-box", 2, "display", "grid"], [1, "fa", "fa-file-arrow-up", 2, "-webkit-text-fill-color", "white", "-webkit-text-stroke", "1px #883a01", "font-size", "25px"], [2, "display", "flex", "justify-content", "center"], [1, "upload-btn", 3, "click", "disabled"], [4, "ngIf"], ["type", "file", "accept", "image/png, image/jpeg, image/jpg, image/pdf", "hidden", "", 3, "change", "disabled"], [2, "font-size", "11px", "color", "#777777"], [1, "file-list"], ["class", "file-item", 4, "ngFor", "ngForOf"], ["class", "modal-overlay", 4, "ngIf"], ["class", "modal-overlay", 3, "click", 4, "ngIf"], [1, "fa", "fa-spinner", "fa-spin"], [1, "file-item"], [1, "file-name", "fw-medium", 2, "font-size", "13px", "color", "#0a0a0a"], [1, "file-size", 2, "font-size", "12px", "color", "#848484"], [1, "file-actions"], [1, "fa", "fa-eye", 2, "-webkit-text-fill-color", "white", "-webkit-text-stroke", "1px #39c97c", "font-size", "12px", 3, "click"], [1, "fa", "fa-upload", 2, "-webkit-text-fill-color", "white", "-webkit-text-stroke", "1px #883a01", "font-size", "12px", 3, "click"], [1, "fa", "fa-trash", 2, "-webkit-text-fill-color", "white", "-webkit-text-stroke", "1px #888888", "font-size", "12px", 3, "click"], [1, "modal-overlay"], [1, "modal-content", 3, "click"], [1, "close-btn", 3, "click"], [1, "fa", "fa-times"], ["alt", "Document Preview", 1, "modal-image", 3, "src"], [1, "modal-overlay", 3, "click"], [1, "image-gallery-modal", 3, "click"], [1, "image-gallery-header"], ["type", "text", "placeholder", "Search by product name", 1, "image-gallery-search", 3, "ngModelChange", "input", "ngModelOptions", "ngModel"], ["type", "button", 1, "gallery-close", 3, "click"], [1, "image-gallery-body"], ["class", "gallery-status", 4, "ngIf"], ["class", "image-gallery-grid", 4, "ngIf"], [1, "image-gallery-footer"], ["type", "button", 1, "gallery-close-btn", 3, "click"], [1, "gallery-status"], [1, "image-gallery-grid"], ["type", "button", "class", "gallery-card", 3, "click", 4, "ngFor", "ngForOf"], ["type", "button", 1, "gallery-card", 3, "click"], ["loading", "lazy", 3, "src", "alt"], [1, "section", "products"], [2, "display", "flex", "justify-content", "space-between"], [1, "submit", "fw-semibold", 3, "click", "disabled"], [1, "form-row"], [1, "form-group", 3, "formGroup"], [2, "font-size", "15px"], [1, "required"], [1, "dropdown", "custom-dropdown", "w-100"], ["type", "button", "data-bs-toggle", "dropdown", "aria-expanded", "false", 1, "form-control", "text-start", "d-flex", "justify-content-between", "align-items-center", 2, "background-color", "white", "font-size", "14px", "color", "#333", "box-shadow", "none", 3, "disabled"], [1, "text-truncate"], [1, "fa", "fa-angle-down", "ms-2", 2, "font-size", "14px"], [1, "dropdown-menu", "w-100", "p-0", "shadow-sm", 2, "max-height", "250px", "overflow-y", "auto", "background-color", "#ffffff", "border", "1px solid #ccc", "border-radius", "4px"], [4, "ngFor", "ngForOf"], [1, "form-group"], ["type", "text", "formControlName", "name", "placeholder", "Enter item name", 1, "custom-input", 3, "disabled"], ["type", "text", "formControlName", "price", "placeholder", "Enter price", 1, "custom-input", 3, "keypress", "input", "paste", "disabled"], ["type", "text", "formControlName", "offer_price", "placeholder", "Enter offer price", 1, "custom-input", 3, "keypress", "input", "paste", "disabled"], ["rows", "3", "formControlName", "description", "placeholder", "Enter description", 1, "custom-input", 3, "disabled"], [1, "food-type-selection"], [1, "radio-label"], ["type", "radio", "formControlName", "food_type", "value", "Veg", 3, "disabled"], [1, "custom-radio", "veg-radio"], [1, "radio-label", "ms-4"], ["type", "radio", "formControlName", "food_type", "value", "Non-Veg", 3, "disabled"], [1, "custom-radio", "nonveg-radio"], [1, "dropdown-item", "d-flex", "justify-content-between", "align-items-center", "custom-option", 3, "click"], [1, "text-truncate", 2, "flex", "1", 3, "title"], ["class", "action-icons ms-2", 4, "ngIf"], [1, "action-icons", "ms-2"], ["title", "Edit", 1, "fa", "fa-edit", "me-3", "edit-cat-icon", 2, "color", "#883a01", 3, "click"], ["title", "Delete", 1, "fa", "fa-trash", "delete-cat-icon", 2, "color", "#883a01", 3, "click"], [1, "dropdown-item", "text-center", "text-muted", "disabled", "py-2", 2, "font-size", "13px"], [1, "section", "availability"], [2, "display", "flex", "align-items", "center"], [1, "label-text"], [1, "switch", "mb-0"], ["type", "checkbox", 3, "change", "checked", "disabled"], [1, "slider", "round"], [1, "modal-overlay1", 3, "click", "formGroup"], [1, "modal-content1", 3, "click"], [2, "display", "flex"], [2, "font-size", "16px", "text-align", "left"], [2, "font-size", "15px", "text-align", "left"], [1, "required", "fw-semibold"], ["type", "text", "formControlName", "name", "placeholder", "Enter category name", 1, "custom-input1", 3, "disabled"], ["class", "required", 4, "ngIf"], [1, "form-actions", "category-btn-actions"], ["type", "button", 1, "cancel1", 3, "click"], ["type", "button", 1, "submit1", 3, "click", "disabled"], [1, "form-actions"], ["type", "button", 1, "cancel", 3, "click"], ["type", "submit", "class", "submit", 3, "disabled", "cursor", "opacity", "click", 4, "ngIf"], ["type", "submit", 1, "submit", 3, "click", "disabled"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center"], [2, "background", "white", "padding", "30px", "border-radius", "15px", "width", "450px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [2, "margin-bottom", "10px", "font-size", "20px", "font-weight", "bold"], [2, "display", "flex", "justify-content", "space-around", "margin-top", "25px"], [2, "padding", "12px", "background", "#E1E2EB", "color", "black", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"], [2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center", "z-index", "10000"]], template: function ProductDetailsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 2);
      \u0275\u0275template(3, ProductDetailsComponent_div_3_Template, 9, 7, "div", 3)(4, ProductDetailsComponent_div_4_Template, 19, 11, "div", 3)(5, ProductDetailsComponent_section_5_Template, 70, 23, "section", 4)(6, ProductDetailsComponent_section_6_Template, 9, 4, "section", 5)(7, ProductDetailsComponent_div_7_Template, 16, 8, "div", 6)(8, ProductDetailsComponent_div_8_Template, 4, 2, "div", 7);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(9, ProductDetailsComponent_div_9_Template, 9, 0, "div", 8)(10, ProductDetailsComponent_div_10_Template, 9, 1, "div", 9);
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275classProp("empty-state", ctx.newProduct && !(ctx.allProductsData == null ? null : ctx.allProductsData.length));
      \u0275\u0275property("formGroup", ctx.companyForm);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.newProduct);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.newProduct);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.newProduct);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.newProduct);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isModalOpen1);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.newProduct);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isExitModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isDeleteCategoryModalOpen);
    }
  }, dependencies: [ReactiveFormsModule, DefaultValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, CommonModule, NgForOf, NgIf, AlertsComponent, FormsModule, NgModel], styles: ['\n\n.main[_ngcontent-%COMP%] {\n  background-color: #ffffff !important;\n  min-height: 100vh;\n}\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist !important;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: bold;\n  margin-bottom: 10px;\n}\n.company-details-form[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  padding: 20px 5px;\n  background-color: #ffffff !important;\n  padding-bottom: 20px;\n  border-radius: 8px;\n}\n.company-details-form.empty-state[_ngcontent-%COMP%] {\n  padding-top: 10px;\n  background-color: #ffffff !important;\n}\n.company-details-form.empty-state[_ngcontent-%COMP%]   .section[_ngcontent-%COMP%] {\n  background: #ffffff !important;\n  padding-top: 10px;\n  box-shadow: none;\n}\n.tabs[_ngcontent-%COMP%] {\n  display: flex;\n  margin-bottom: 2px;\n  padding: 6px;\n  border-radius: 10px;\n  background-color: #eaeaea;\n}\n.tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 10px 20px;\n  border: none;\n  background: #eaeaea;\n  color: #757575;\n  font-size: 14px;\n  cursor: pointer;\n  border-radius: 4px;\n  transition: background 0.3s;\n  margin-right: 5%;\n}\n.tabs[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background: #883a01;\n  color: #fff;\n}\n.tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background: #883a01;\n  color: #fff;\n}\n.product-price[_ngcontent-%COMP%] {\n  font-size: 13px;\n  margin-left: -15%;\n  background: #883a01;\n  color: white;\n  display: inline-block;\n  padding-left: 10px;\n  clip-path: polygon(10px 50%, 0 0, 100% 0, 100% 100%, 0 100%);\n}\n.product-image[_ngcontent-%COMP%] {\n  height: 200px;\n  object-fit: cover;\n  width: 100%;\n  border-radius: 10px;\n}\n.product-card[_ngcontent-%COMP%] {\n  padding: 6% 12% 5% 12%;\n  background: #F6F6F6;\n}\n.card-body[_ngcontent-%COMP%] {\n  padding-top: 10px !important;\n  padding: 0;\n}\n.card-body[_ngcontent-%COMP%]   .card-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n}\n.product-actions[_ngcontent-%COMP%] {\n  margin-right: -10%;\n}\n.product-actions[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #883a01;\n}\n.price[_ngcontent-%COMP%] {\n  font-weight: 600;\n  margin-right: 6px;\n  padding: 2px 5px;\n  border-radius: 4px;\n}\n.original-price[_ngcontent-%COMP%] {\n  text-decoration: line-through;\n  opacity: 0.8;\n  font-size: 12px;\n}\n.sale-price[_ngcontent-%COMP%] {\n  color: #ffeb3b;\n  font-size: 14px;\n}\n.cursor-pointer[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.brand-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 10px;\n}\ninput[_ngcontent-%COMP%], \nselect[_ngcontent-%COMP%] {\n  padding: 8px;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  flex: 1;\n  background-color: white;\n}\noption[_ngcontent-%COMP%] {\n  font-size: 14px;\n  background-color: white;\n}\n.remove-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: red;\n  font-size: 18px;\n  cursor: pointer;\n}\n.add-btn[_ngcontent-%COMP%]:hover {\n  background-color: #6A2E0A;\n}\n.addBrand[_ngcontent-%COMP%] {\n  background: #883a01;\n  color: white;\n  padding: 10px 15px;\n  border: none;\n  height: 35px;\n  margin-top: 10px;\n  border-radius: 4px;\n  font-size: 12px;\n  cursor: pointer;\n}\n.submit[_ngcontent-%COMP%] {\n  background: #883a01;\n  color: white;\n  padding: 10px 20px;\n  border: none;\n  border-radius: 4px;\n  font-size: 14px;\n  cursor: pointer;\n  font-weight: 500;\n}\n.submit[_ngcontent-%COMP%]:disabled {\n  background: #bdbdbd;\n  cursor: not-allowed;\n}\n.cancel[_ngcontent-%COMP%] {\n  background: #ccc;\n  color: #000;\n  margin-right: 10px;\n  padding: 10px 15px;\n  border: none;\n  border-radius: 4px;\n  font-size: 14px;\n  cursor: pointer;\n  font-weight: 500;\n}\n.cancel[_ngcontent-%COMP%]:hover {\n  background: #aaa;\n}\n.submit1[_ngcontent-%COMP%] {\n  background: #883a01;\n  color: white;\n  padding: 9px 30px;\n  border: none;\n  height: 35px;\n  border-radius: 4px;\n  font-size: 14px;\n  cursor: pointer;\n  font-weight: 500;\n}\n.submit1[_ngcontent-%COMP%]:disabled {\n  background: #bdbdbd;\n  cursor: not-allowed;\n}\n.cancel1[_ngcontent-%COMP%] {\n  background: #ccc;\n  color: #000;\n  margin-right: 20px;\n  padding: 10px 30px;\n  height: 35px;\n  border: none;\n  border-radius: 4px;\n  font-size: 14px;\n  cursor: pointer;\n  font-weight: 500;\n}\n.cancel1[_ngcontent-%COMP%]:hover {\n  background: #aaa;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: end;\n  margin-top: 20px;\n}\n@media (max-width: 768px) {\n  .brand-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  input[_ngcontent-%COMP%], \n   select[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.certificates[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n}\n.certificates[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 14px;\n}\n.section[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 20px;\n  border-radius: 8px;\n  margin-bottom: 20px;\n}\n.upload-section[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  margin-top: 20px;\n}\n.upload-box[_ngcontent-%COMP%] {\n  border: 2px dashed #ccc;\n  padding: 50px 20px;\n  text-align: center;\n  border-radius: 8px;\n}\n.upload-box[_ngcontent-%COMP%]   .upload-btn[_ngcontent-%COMP%] {\n  background: #883a01;\n  color: white;\n  border: none;\n  padding: 10px;\n  cursor: pointer;\n  margin-top: 10px;\n  border-radius: 5px;\n}\n.file-list[_ngcontent-%COMP%] {\n  flex-grow: 1;\n}\n.file-item[_ngcontent-%COMP%] {\n  box-shadow: 1px 2px 3px rgba(0, 0, 0, 0.2);\n  display: flex;\n  align-items: center;\n  background: #f9f9f9;\n  padding: 10px;\n  border-radius: 5px;\n  margin-bottom: 5px;\n}\n.file-item[_ngcontent-%COMP%]   .file-type[_ngcontent-%COMP%] {\n  background: orange;\n  color: white;\n  padding: 5px;\n  margin-right: 10px;\n  border-radius: 3px;\n}\n.file-actions[_ngcontent-%COMP%] {\n  margin-left: auto;\n  display: flex;\n  gap: 20px;\n  cursor: pointer;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 9999;\n}\n.modal-overlay1[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 9999;\n}\n.image-gallery-modal[_ngcontent-%COMP%] {\n  background: #fff;\n  width: min(980px, 94vw);\n  max-height: 86vh;\n  border-radius: 8px;\n  display: flex;\n  flex-direction: column;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);\n}\n.image-gallery-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 16px 18px 10px;\n  border-bottom: 1px solid #eee;\n}\n.image-gallery-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  min-width: 80px;\n}\n.image-gallery-search[_ngcontent-%COMP%] {\n  flex: 1;\n  max-width: 280px;\n  border: 1px solid #d9d9d9;\n  border-radius: 4px;\n  padding: 6px 10px;\n  font-size: 14px;\n  outline: none;\n}\n.gallery-close[_ngcontent-%COMP%] {\n  margin-left: auto;\n  border: none;\n  background: transparent;\n  font-size: 16px;\n  cursor: pointer;\n}\n.image-gallery-body[_ngcontent-%COMP%] {\n  padding: 14px 18px;\n  overflow: auto;\n  min-height: 240px;\n}\n.gallery-status[_ngcontent-%COMP%] {\n  text-align: center;\n  color: #777;\n  margin: 24px 0;\n}\n.image-gallery-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));\n  gap: 12px;\n}\n.gallery-card[_ngcontent-%COMP%] {\n  border: 1px solid #eee;\n  background: #fff;\n  padding: 6px;\n  cursor: pointer;\n  text-align: center;\n}\n.gallery-card[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 110px;\n  object-fit: cover;\n  display: block;\n}\n.gallery-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 6px;\n  font-size: 11px;\n  color: #555;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.gallery-card[_ngcontent-%COMP%]:hover {\n  border-color: #883a01;\n}\n.image-gallery-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  padding: 10px 18px 14px;\n}\n.gallery-close-btn[_ngcontent-%COMP%] {\n  border: 1px solid #ccc;\n  background: #fff;\n  border-radius: 4px;\n  padding: 6px 16px;\n  cursor: pointer;\n}\n.modal-content[_ngcontent-%COMP%] {\n  background: white;\n  padding: 20px;\n  border-radius: 5px;\n  position: relative;\n  width: 600px;\n  max-width: 90vw;\n  text-align: center;\n  z-index: 10000;\n}\n.modal-content1[_ngcontent-%COMP%] {\n  background: white;\n  padding: 20px 15px;\n  border-radius: 15px;\n  position: relative;\n  width: 30%;\n  text-align: center;\n  z-index: 10000;\n}\n.category-btn-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n}\n.close-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -15px;\n  right: -15px;\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background: #ffffff;\n  color: #333333;\n  border: none;\n  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15), 0 1px 3px rgba(0, 0, 0, 0.1);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 16px;\n  cursor: pointer;\n  transition: all 0.2s ease-in-out;\n  z-index: 10005;\n}\n.close-btn[_ngcontent-%COMP%]:hover {\n  background: #f5f5f5;\n  color: #883a01;\n  transform: scale(1.08);\n}\n.modal-image[_ngcontent-%COMP%] {\n  max-width: 100%;\n  max-height: 80vh;\n  border-radius: 5px;\n}\n.form-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.form-group[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-weight: 600;\n  margin-bottom: 0.5rem;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], \ntextarea[_ngcontent-%COMP%] {\n  padding: 0.5rem;\n  border: 1px solid #ccc;\n  border-radius: 6px;\n  font-size: 13px;\n}\n.custom-input[_ngcontent-%COMP%]::placeholder {\n  font-size: 13px;\n  color: #999;\n  opacity: 1;\n}\n.custom-input1[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.label-text[_ngcontent-%COMP%] {\n  margin-left: 60px;\n  font-weight: 500;\n  color: #333;\n}\n.switch[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n  width: 44px;\n  height: 22px;\n  margin-left: 10px;\n}\n.switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.slider[_ngcontent-%COMP%] {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #ccc;\n  transition: 0.4s;\n  border-radius: 34px;\n}\n.slider[_ngcontent-%COMP%]:before {\n  position: absolute;\n  content: "";\n  height: 16px;\n  width: 16px;\n  left: 3px;\n  bottom: 3px;\n  background-color: white;\n  transition: 0.4s;\n  border-radius: 50%;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);\n}\ninput[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%] {\n  background-color: #219653;\n}\ninput[_ngcontent-%COMP%]:checked    + .slider[_ngcontent-%COMP%]:before {\n  transform: translateX(22px);\n}\n.label-text[_ngcontent-%COMP%] {\n  font-size: 14px;\n  margin-left: 0px;\n  vertical-align: middle;\n}\n.add-btn-section[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: end;\n}\n.add-btn-section[_ngcontent-%COMP%]   .add-btn[_ngcontent-%COMP%], \n.add-btn-section[_ngcontent-%COMP%]   .back-btn[_ngcontent-%COMP%] {\n  border-radius: 5px;\n  background: #883a01;\n  color: white;\n  font-weight: 600;\n  padding: 10px 20px;\n  cursor: pointer;\n  border: none;\n  font-size: 14px;\n}\n.required[_ngcontent-%COMP%] {\n  color: red;\n  font-size: 13px;\n  font-weight: 400;\n  margin-top: 1%;\n  text-align: start;\n}\n.category-dropdown[_ngcontent-%COMP%] {\n  background-color: white !important;\n  cursor: pointer;\n  appearance: auto !important;\n}\n.upload-btn.disabled[_ngcontent-%COMP%] {\n  opacity: 0.3;\n  cursor: not-allowed;\n}\ni.disabled[_ngcontent-%COMP%] {\n  opacity: 0.3;\n  cursor: not-allowed;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: end;\n  align-items: center;\n  gap: 8px;\n  float: right;\n  margin-top: 2%;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px !important;\n  outline: none;\n  background-color: transparent !important;\n  flex: none !important;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n.view-icon[_ngcontent-%COMP%], \n.edit-icon[_ngcontent-%COMP%], \n.delete-icon[_ngcontent-%COMP%] {\n  cursor: pointer;\n  transition: opacity 0.2s;\n}\n.view-icon[style*="cursor: not-allowed"][_ngcontent-%COMP%], \n.edit-icon[style*="cursor: not-allowed"][_ngcontent-%COMP%], \n.delete-icon[style*="cursor: not-allowed"][_ngcontent-%COMP%] {\n  cursor: not-allowed;\n}\n.form-control[_ngcontent-%COMP%]:disabled, \ninput[disabled][_ngcontent-%COMP%], \nselect[disabled][_ngcontent-%COMP%], \ntextarea[disabled][_ngcontent-%COMP%], \n.custom-input[_ngcontent-%COMP%]:disabled, \n.custom-input1[_ngcontent-%COMP%]:disabled {\n  background-color: #f5f5f5 !important;\n  cursor: not-allowed;\n  opacity: 0.8;\n}\ninput[type=file][_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\ninput[type=checkbox][_ngcontent-%COMP%]:disabled    + .slider[_ngcontent-%COMP%] {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.disabled-slider[_ngcontent-%COMP%] {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.upload-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.3;\n  cursor: not-allowed;\n}\n.custom-dropdown[_ngcontent-%COMP%] {\n}\n.custom-dropdown[_ngcontent-%COMP%]   .dropdown-menu[_ngcontent-%COMP%] {\n  padding: 0;\n  margin: 0;\n  border-radius: 4px;\n  min-width: 100%;\n  background-color: #ffffff !important;\n  border: 1px solid #ccc;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n}\n.custom-dropdown[_ngcontent-%COMP%]   .custom-option[_ngcontent-%COMP%] {\n  padding: 6px 12px;\n  cursor: pointer;\n  font-size: 14px;\n  color: #333;\n  transition: none;\n  border-bottom: none;\n  background-color: transparent;\n}\n.custom-dropdown[_ngcontent-%COMP%]   .custom-option[_ngcontent-%COMP%]:hover, \n.custom-dropdown[_ngcontent-%COMP%]   .custom-option[_ngcontent-%COMP%]:focus {\n  background-color: #1a73e8 !important;\n  color: white !important;\n}\n.custom-dropdown[_ngcontent-%COMP%]   .custom-option[_ngcontent-%COMP%]:hover   .edit-cat-icon[_ngcontent-%COMP%], \n.custom-dropdown[_ngcontent-%COMP%]   .custom-option[_ngcontent-%COMP%]:hover   .delete-cat-icon[_ngcontent-%COMP%] {\n  color: white !important;\n}\n.veg-dot-icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 14px;\n  height: 14px;\n  border: 1.5px solid #219653;\n  border-radius: 2px;\n  background-color: white;\n  margin-right: 6px;\n  vertical-align: middle;\n}\n.veg-dot-icon[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  background-color: #219653;\n  border-radius: 50%;\n  display: block;\n}\n.nonveg-dot-icon[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 14px;\n  height: 14px;\n  border: 1.5px solid #c93b2b;\n  border-radius: 2px;\n  background-color: white;\n  margin-right: 6px;\n  vertical-align: middle;\n}\n.nonveg-dot-icon[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  background-color: #c93b2b;\n  border-radius: 50%;\n  display: block;\n}\n.food-type-selection[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  margin-top: 5px;\n  padding: 8px 12px;\n  background-color: #f9f9f9;\n  border-radius: 6px;\n  border: 1px solid #ccc;\n  width: fit-content;\n}\n.food-type-selection[_ngcontent-%COMP%]   .radio-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  font-size: 14px;\n  font-weight: 500;\n  cursor: pointer;\n  margin-bottom: 0;\n}\n.food-type-selection[_ngcontent-%COMP%]   .radio-label[_ngcontent-%COMP%]   input[type=radio][_ngcontent-%COMP%] {\n  display: none;\n}\n.food-type-selection[_ngcontent-%COMP%]   .radio-label[_ngcontent-%COMP%]   .custom-radio[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border: 2px solid #ccc;\n  border-radius: 4px;\n  margin-right: 8px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  position: relative;\n  background-color: #fff;\n  transition: all 0.2s ease;\n}\n.food-type-selection[_ngcontent-%COMP%]   .radio-label[_ngcontent-%COMP%]   .custom-radio[_ngcontent-%COMP%]::after {\n  content: "";\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  display: block;\n  opacity: 0;\n  transition: opacity 0.2s ease;\n}\n.food-type-selection[_ngcontent-%COMP%]   .radio-label[_ngcontent-%COMP%]   .veg-radio[_ngcontent-%COMP%] {\n  border-color: #219653;\n}\n.food-type-selection[_ngcontent-%COMP%]   .radio-label[_ngcontent-%COMP%]   .veg-radio[_ngcontent-%COMP%]::after {\n  background-color: #219653;\n}\n.food-type-selection[_ngcontent-%COMP%]   .radio-label[_ngcontent-%COMP%]   .nonveg-radio[_ngcontent-%COMP%] {\n  border-color: #c93b2b;\n}\n.food-type-selection[_ngcontent-%COMP%]   .radio-label[_ngcontent-%COMP%]   .nonveg-radio[_ngcontent-%COMP%]::after {\n  background-color: #c93b2b;\n}\n.food-type-selection[_ngcontent-%COMP%]   .radio-label[_ngcontent-%COMP%]   input[type=radio][_ngcontent-%COMP%]:checked    + .custom-radio[_ngcontent-%COMP%]::after {\n  opacity: 1;\n}\n.food-type-selection[_ngcontent-%COMP%]   .radio-label[style*="cursor: not-allowed"][_ngcontent-%COMP%], \n.food-type-selection[_ngcontent-%COMP%]   input[disabled][_ngcontent-%COMP%]    + .custom-radio[_ngcontent-%COMP%] {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n/*# sourceMappingURL=product-details.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductDetailsComponent, { className: "ProductDetailsComponent", filePath: "src\\app\\product\\product-details.component.ts", lineNumber: 28 });
})();

// src/app/product/product-details-routing.ts
var routes = [
  // { path: 'menu-detail', component: ProductDetailsComponent },
  // { path: 'menu-detail/:id', component: ProductDetailsComponent },
  // { path: 'menu-list/:id', component: ProductDetailsComponent },
  // { path: 'product-detail/:id', component: ProductDetailsComponent },
  // { path: 'product-detail', component: ProductDetailsComponent },
  // { path: 'add-menu', component: ProductDetailsComponent },
  // Newly added
  { path: "product-list/:outlet_id", component: ProductDetailsComponent },
  { path: "add-product", component: ProductDetailsComponent },
  { path: "product-detail/:id", component: ProductDetailsComponent }
];
var ProductDetailRoutingModule = class _ProductDetailRoutingModule {
  static \u0275fac = function ProductDetailRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProductDetailRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ProductDetailRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/product/product-detail.module.ts
var ProductDetailModule = class _ProductDetailModule {
  static \u0275fac = function ProductDetailModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProductDetailModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ProductDetailModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ProductDetailRoutingModule
  ] });
};
export {
  ProductDetailModule
};
//# sourceMappingURL=chunk-B7EX24E3.js.map
