import {
  focusFirstInvalidField
} from "./chunk-QI53ZYLH.js";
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
  CommonModule,
  ElementRef,
  HttpClient,
  HttpHeaders,
  NgClass,
  NgForOf,
  NgIf,
  NgStyle,
  Observable,
  Router,
  RouterModule,
  of,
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
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-RCNFPG3S.js";
import "./chunk-QAWDIRWS.js";

// src/app/user-access/user/user.service.ts
var UserService = class _UserService {
  http;
  authTokenService;
  router;
  route;
  constructor(http, authTokenService, router, route) {
    this.http = http;
    this.authTokenService = authTokenService;
    this.router = router;
    this.route = route;
  }
  // SET HEADERS
  httpOptions = new HttpHeaders().set("Content-Type", "application/json");
  // httpOptions = new HttpHeaders().set('Content-Type', 'application/json').set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken())
  // MAKE API SERVICE CALLS HERE...
  // API CALLS
  // POST
  postApiCall(dataObj, api_endpoint) {
    return this.http.post(api_endpoint, dataObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
  }
  // GET
  getApiCall(jsonObj, api_endpoint) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(api_endpoint, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  // LOGIN SERVICE
  login(loginObj) {
    return this.http.post(ENDPOINTS.LOGIN_TWO, loginObj, { headers: new HttpHeaders().set("Content-Type", "application/json") });
  }
  getToken(tokenObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GETNEWACCESSTOKEN, tokenObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  data = new BehaviorSubject("");
  currentData = this.data.asObservable();
  clearAdminFormEvent() {
    this.data.observers.pop();
  }
  clearEvent() {
    this.data = new BehaviorSubject("");
    this.currentData = this.data.asObservable();
  }
  updateAdminFormEvent(item) {
    this.data.next(item);
  }
  //add user
  addUser(userObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    } else {
      return this.http.post(ENDPOINTS.ADD_USERS, userObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  //update user
  updateUser(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    } else {
      return this.http.post(ENDPOINTS.UPDATE_USER, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  getAllRoles(memberId) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate(["/login"], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    }
    return this.http.post(ENDPOINTS.GET_ALL_ROLES, {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": {
          "member_id": memberId
        },
        "pagination": true,
        "paginationDetails": {
          "limit": 0,
          "pageSize": 1
        },
        "sorting": true,
        "sortingDetails": {
          "id": -1
        }
      }
    }, {
      headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
    });
  }
  // get users by id
  getUserById(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    } else {
      return this.http.post(ENDPOINTS.GET_USERS_BY_ID, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  static \u0275fac = function UserService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(ActivatedRoute));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UserService, factory: _UserService.\u0275fac, providedIn: "root" });
};

// src/app/user-access/user/user.component.ts
var _c0 = (a0, a1, a2) => ({ "cursor": a0, "font-size": "25px", "margin-left": "8px", "color": a1, "opacity": a2 });
var _c1 = (a0, a1) => ({ cursor: a0, opacity: a1 });
function UserComponent_div_14_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Please enter email");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_14_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Invalid email");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_14_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Email length exceeded");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275template(1, UserComponent_div_14_div_1_Template, 2, 0, "div", 42)(2, UserComponent_div_14_div_2_Template, 2, 0, "div", 42)(3, UserComponent_div_14_div_3_Template, 2, 0, "div", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["email"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["email"].errors["pattern"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["email"].errors["maxlength"]);
  }
}
function UserComponent_small_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 43);
    \u0275\u0275text(1, " Type a new password to change it, or leave it empty to keep your current password. ");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_21_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Please enter password ");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_21_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, " Password should be at least 6 characters ");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275template(1, UserComponent_div_21_div_1_Template, 2, 0, "div", 42)(2, UserComponent_div_21_div_2_Template, 2, 0, "div", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_3_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_2_0 = ctx_r1.usersForm.get("password")) == null ? null : tmp_2_0.errors == null ? null : tmp_2_0.errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (tmp_3_0 = ctx_r1.usersForm.get("password")) == null ? null : tmp_3_0.errors == null ? null : tmp_3_0.errors["minlength"]);
  }
}
function UserComponent_div_26_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Please enter first name");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_26_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Invalid first name. Special Characters and Numbers are not allowed");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_26_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "First name is too short");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_26_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Maximum length exceeded");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275template(1, UserComponent_div_26_div_1_Template, 2, 0, "div", 42)(2, UserComponent_div_26_div_2_Template, 2, 0, "div", 42)(3, UserComponent_div_26_div_3_Template, 2, 0, "div", 42)(4, UserComponent_div_26_div_4_Template, 2, 0, "div", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["first_name"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["first_name"].errors["pattern"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["first_name"].errors["minlength"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["first_name"].errors["maxlength"]);
  }
}
function UserComponent_div_32_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Please enter last name");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_32_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Invalid last name. Special Characters and Numbers are not allowed");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_32_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Last name is too short");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_32_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Maximum length exceeded");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275template(1, UserComponent_div_32_div_1_Template, 2, 0, "div", 42)(2, UserComponent_div_32_div_2_Template, 2, 0, "div", 42)(3, UserComponent_div_32_div_3_Template, 2, 0, "div", 42)(4, UserComponent_div_32_div_4_Template, 2, 0, "div", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["last_name"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["last_name"].errors["pattern"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["last_name"].errors["minlength"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["last_name"].errors["maxlength"]);
  }
}
function UserComponent_div_37_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Please enter phone number");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_37_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Invalid phone number");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_37_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Maximum 10 digits allowed");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275template(1, UserComponent_div_37_div_1_Template, 2, 0, "div", 42)(2, UserComponent_div_37_div_2_Template, 2, 0, "div", 42)(3, UserComponent_div_37_div_3_Template, 2, 0, "div", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["phone_number"].errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["phone_number"].errors["pattern"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["phone_number"].errors["maxlength"]);
  }
}
function UserComponent_option_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 44);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const list_r3 = ctx.$implicit;
    \u0275\u0275property("value", list_r3.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(list_r3.name);
  }
}
function UserComponent_div_45_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Please select a role");
    \u0275\u0275elementEnd();
  }
}
function UserComponent_div_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275template(1, UserComponent_div_45_div_1_Template, 2, 0, "div", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.f["role_name"].errors["required"]);
  }
}
function UserComponent_div_66_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "button", 45);
    \u0275\u0275listener("click", function UserComponent_div_66_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.sendData());
    });
    \u0275\u0275text(2, "Save");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isViewMode)("ngStyle", \u0275\u0275pureFunction2(2, _c1, ctx_r1.isViewMode ? "not-allowed" : "pointer", ctx_r1.isViewMode ? 0.6 : 1));
  }
}
function UserComponent_div_67_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "button", 45);
    \u0275\u0275listener("click", function UserComponent_div_67_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.sendData());
    });
    \u0275\u0275text(2, "Save Changes");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isViewMode)("ngStyle", \u0275\u0275pureFunction2(2, _c1, ctx_r1.isViewMode ? "not-allowed" : "pointer", ctx_r1.isViewMode ? 0.8 : 1));
  }
}
function UserComponent_div_68_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 46)(1, "div", 47)(2, "h2", 48);
    \u0275\u0275text(3, "Are you sure you want to exit?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 49);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 50)(7, "button", 51);
    \u0275\u0275listener("click", function UserComponent_div_68_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeExitModal());
    });
    \u0275\u0275text(8, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 52);
    \u0275\u0275listener("click", function UserComponent_div_68_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.togglCloseAddUser());
    });
    \u0275\u0275text(10, " Exit ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.enableEdit ? "Any unsaved changes will be lost." : "Entered details will be lost.");
  }
}
var UserComponent = class _UserComponent {
  formBuilder;
  userService;
  alertService;
  loaderService;
  router;
  routeUrl;
  authTokenService;
  localService;
  hotelenrollmenttabviewService;
  hotelListService;
  eRef;
  users = [];
  showAddUserForm = false;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  editScreen = false;
  inventoryId;
  editorConfig;
  roleList = [];
  usersForm;
  validateForm = false;
  intialValue = false;
  showalertmsg = true;
  enableEdit = false;
  isExitModalOpen = false;
  roleId;
  // Newly added
  memberId;
  // View-only mode (when opened from eye icon)
  isViewMode = false;
  constructor(formBuilder, userService, alertService, loaderService, router, routeUrl, authTokenService, localService, hotelenrollmenttabviewService, hotelListService, eRef) {
    this.formBuilder = formBuilder;
    this.userService = userService;
    this.alertService = alertService;
    this.loaderService = loaderService;
    this.router = router;
    this.routeUrl = routeUrl;
    this.authTokenService = authTokenService;
    this.localService = localService;
    this.hotelenrollmenttabviewService = hotelenrollmenttabviewService;
    this.hotelListService = hotelListService;
    this.eRef = eRef;
  }
  ngOnInit() {
    let req_body = { "domain_name": "https://www.guestezee.com", "user_id": 1, "extras": { "find": {} } };
    this.userService.clearEvent();
    const navState = window.history.state;
    this.isViewMode = navState?.mode === "view";
    this.showalertmsg = true;
    if (this.router.snapshot.params["id"] !== void 0) {
      this.inventoryId = this.router.snapshot.params["id"];
      this.enableEdit = true;
      this.setInitialValues(this.inventoryId);
    } else {
      this.editScreen = false;
    }
    this.editScreen = this.enableEdit;
    this.usersForm = new FormGroup({
      // email: this.formBuilder.control('', [Validators.required, Validators.email]),
      email: this.formBuilder.control("", [Validators.required, Validators.pattern(/^[a-zA-Z0-9%+_-]+(?:\.[a-zA-Z0-9%+_-]+)*@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/)]),
      role_name: this.formBuilder.control("", [Validators.required]),
      phone_number: this.formBuilder.control("", [Validators.required, Validators.required, Validators.maxLength(10), Validators.pattern(/^[1-9][0-9]{9}$/)]),
      created_by_name: this.formBuilder.control(this.localService.get("Name")),
      role_id: this.formBuilder.control(""),
      is_locked: this.formBuilder.control(false),
      is_active: this.formBuilder.control(false),
      // Newly added & commented
      first_name: this.formBuilder.control("", [Validators.required, Validators.pattern(/^[a-zA-Z]+( [a-zA-Z]+)*$/)]),
      last_name: this.formBuilder.control("", [Validators.required, Validators.pattern(/^[a-zA-Z]+( [a-zA-Z]+)*$/)])
      // name: this.formBuilder.control('', [Validators.maxLength(80)])
      // Ended
    });
    this.usersForm.addControl("password", this.formBuilder.control(""));
    if (!this.enableEdit) {
      this.usersForm.addControl("db_schema", this.formBuilder.control(this.localService.get("db_schema")));
      this.usersForm.addControl("last_login", this.formBuilder.control(""));
      this.usersForm.addControl("is_password_reset_next_login", this.formBuilder.control(false));
      this.usersForm.get("password")?.setValidators([Validators.required, Validators.minLength(6)]);
    }
    this.usersForm.get("password")?.updateValueAndValidity();
    this.usersForm.get("role_name")?.valueChanges.subscribe((roleName) => {
      const role = this.roleList.find((r) => r.name === roleName);
      this.usersForm.patchValue({ role_id: role?.id || null });
    });
    this.memberId = this.localService.get("MemberId");
    if (this.memberId) {
      this.getRoles();
    } else {
      console.warn("Member ID not found \u2014 not fetching roles");
    }
    if (this.isViewMode) {
      this.usersForm.disable({ emitEvent: false });
    }
  }
  getRoles() {
    this.loaderService.emitLoading();
    this.userService.getAllRoles(this.memberId).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp && resp.success === 1 && resp.status_code === 200) {
        this.roleList = (resp.result?.data || []).filter((role) => role.is_active === true);
      } else {
        this.roleList = [];
        if (resp && resp.message) {
          this.alertService.error(resp.message, this.options);
        }
      }
    }, (err) => {
      this.loaderService.emitComplete();
      if (err.error.statusCode === 403) {
        this.alertService.error("Session Time Out! Please login Again", this.options);
        this.routeUrl.navigate([`/login`], { skipLocationChange: false });
      }
      if (err.error.message) {
        this.alertService.error(err.error.message, this.options);
      } else {
        this.alertService.error("Something bad happened while loading roles. Please try again!", this.options);
      }
    });
  }
  get f() {
    return this.usersForm.controls;
  }
  /* sendData() {
      //this.alertService.clear();
      this.editScreen = this.enableEdit;
      //console.log('Edit screen:', this.editScreen, this.roleList)
      this.showalertmsg = true;
      //console.log(this.usersForm, "this.usersForm.valid")
      //console.log(this.usersForm.valid, "this.usersForm.valid", this.usersForm.errors);
      Object.keys(this.usersForm.controls).forEach(field => {
        const control = this.usersForm.get(field);
        // console.log(`Field: ${field}, Valid: ${control?.valid}, Errors:`, control?.errors);
      });
      this.validateForm = true;
      this.usersForm.markAllAsTouched();
      if (this.usersForm.invalid) {
        this.alertService.error("Please fill all mandatory fields correctly", this.options);
        return;
      }
      if (this.usersForm.valid) {
        this.loaderService.emitLoading();
        this.validateForm = false;
        var form_value = {} as Record<string, any>;
        form_value["phone_number"] = this.usersForm.value.phone_number
        form_value["created_by_name"] = this.localService.get('Name')
        form_value["role_id"] = this.usersForm.value.role_id;
        form_value["email"] = this.usersForm.value.email
        form_value["role_name"] = this.usersForm.value.role_name
        form_value["is_locked"] = this.usersForm.value.is_locked
        form_value["is_active"] = this.usersForm.value.is_active
        // Newly added & commented
        form_value["username"] = this.usersForm.value.email
        form_value["name"] = this.usersForm.value.name
        form_value["member_id"] = this.memberId
        // form_value["name"] = this.usersForm.value.first_name + " " + this.usersForm.value.last_name;
        // form_value["first_name"] = this.usersForm.value.first_name
        // form_value["last_name"] = this.usersForm.value.last_name
        // if (!this.enableEdit) {
        // form_value["password"] = this.usersForm.value.password;
        // Send password only if user typed something in edit mode
        if (this.editScreen) {
          form_value["password"] = this.usersForm.value.password ? this.usersForm.value.password : "";
        }
        else {
          // In add mode always send password
          form_value["password"] = this.usersForm.value.password;
        }
        form_value["created_by_id"] = this.localService.get('UserId');
        form_value["db_schema"] = 'GuestEzee';
        form_value["last_login"] = '';
        form_value["is_password_reset_next_login"] = false
        // }
        // Ended
        // console.log('Form value of user:', form_value);
        //UPDATE CALL
        if (this.editScreen) {
          //console.log('Edit1:', this.editScreen)
          let formatJson = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: { users: form_value },
            extras: {
              find: {
                id: Number(this.inventoryId)
              }
            }
          }
          this.userService.updateUser(formatJson).subscribe(resp => {
            this.loaderService.emitComplete();
            if (resp) {
              if (resp.success === 1 && resp.status_code === 200) {
                this.alertService.success(resp.message, this.options);
                setTimeout(() => this.routeUrl.navigate(['/user-list'], { state: { result: resp.message }, relativeTo: this.router, skipLocationChange: false }), 1000)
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
            else {
              this.alertService.error('Something bad happened. Please try again!', this.options);
            }
          },
            err => {
              this.loaderService.emitComplete();
              if (err.error.statusCode === 403) {
                this.alertService.error('Session Time Out! Please login Again', this.options)
                this.routeUrl.navigate([`/login`], { skipLocationChange: false });
              }
              else if (err.error.message) {
  
                this.alertService.error(err.error.message, this.options)
              }
              else {
                this.alertService.error('Something bad happened. Please try again!', this.options);
              }
            })
        }
        else {
          //console.log()
          let formatJson = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: {
              user_creation: form_value
            }
          }
          //console.log(formatJson)
          this.userService.addUser(formatJson).subscribe(resp => {
            this.loaderService.emitComplete();
            if (resp) {
              if (resp.success === 1 && resp.status_code === 200) {
                this.alertService.success(resp.message, this.options);
                setTimeout(() => this.routeUrl.navigate(['/user-list'], { state: { result: resp.message }, relativeTo: this.router, skipLocationChange: false }), 1000)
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
            else {
              this.alertService.error('Something bad happened. Please try again!', this.options);
            }
          },
            err => {
              this.loaderService.emitComplete();
              if (err.error.statusCode === 403) {
                this.alertService.error('Session Time Out! Please login Again', this.options)
                this.routeUrl.navigate([`/login`], { skipLocationChange: false });
              }
  
              else if (err.error.message) {
  
                this.alertService.error(err.error.message, this.options)
              }
              else {
                this.alertService.error('Something bad happened. Please try again!', this.options);
              }
            })
        }
      }
      else {
        this.validateForm = true;
      }
    } */
  /*   sendData() {
      //this.alertService.clear();
      this.editScreen = this.enableEdit;
      //console.log('Edit screen:', this.editScreen, this.roleList)
      this.showalertmsg = true;
      //console.log(this.usersForm, "this.usersForm.valid")
      //console.log(this.usersForm.valid, "this.usersForm.valid", this.usersForm.errors);
      Object.keys(this.usersForm.controls).forEach(field => {
        const control = this.usersForm.get(field);
        // console.log(`Field: ${field}, Valid: ${control?.valid}, Errors:`, control?.errors);
      });
      this.validateForm = true;
      this.usersForm.markAllAsTouched();
      if (this.usersForm.invalid) {
        this.alertService.error("Please fill all mandatory fields correctly", this.options);
        return;
      }
      if (this.usersForm.valid) {
        this.loaderService.emitLoading();
        this.validateForm = false;
        var form_value = {} as Record<string, any>;
        form_value["phone_number"] = this.usersForm.value.phone_number
        form_value["created_by_name"] = this.localService.get('Name')
        form_value["role_id"] = this.usersForm.value.role_id;
        form_value["email"] = this.usersForm.value.email
        form_value["role_name"] = this.usersForm.value.role_name
        form_value["is_locked"] = this.usersForm.value.is_locked
        form_value["is_active"] = this.usersForm.value.is_active
        // Newly added & commented
        // form_value["username"] = this.usersForm.value.email
        // form_value["name"] = this.usersForm.value.name
        form_value["member_id"] = this.memberId
        // form_value["name"] = this.usersForm.value.first_name + " " + this.usersForm.value.last_name;
        form_value["first_name"] = this.usersForm.value.first_name
        form_value["last_name"] = this.usersForm.value.last_name
        // if (!this.enableEdit) {
        // form_value["password"] = this.usersForm.value.password;
        // Send password only if user typed something in edit mode
        if (this.editScreen) {
          form_value["password"] = this.usersForm.value.password ? this.usersForm.value.password : "";
        }
        else {
          // In add mode always send password
          form_value["password"] = this.usersForm.value.password;
        }
        form_value["created_by_id"] = this.localService.get('UserId');
        form_value["db_schema"] = 'GuestEzee';
        form_value["last_login"] = '';
        form_value["is_password_reset_next_login"] = false
        // }
        // Ended
        // console.log('Form value of user:', form_value);
        //UPDATE CALL
        if (this.editScreen) {
          //console.log('Edit1:', this.editScreen)
          let formatJson = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: { users: form_value },
            extras: {
              find: {
                id: Number(this.inventoryId)
              }
            }
          }
          this.hotelenrollmenttabviewService.updateCustomerFcm(formatJson).subscribe(resp => {
            this.loaderService.emitComplete();
            if (resp) {
              if (resp.success === 1 && resp.status_code === 200) {
                this.alertService.success(resp.message, this.options);
                setTimeout(() => this.routeUrl.navigate(['/user-list'], { state: { result: resp.message }, relativeTo: this.router, skipLocationChange: false }), 1000)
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
            else {
              this.alertService.error('Something bad happened. Please try again!', this.options);
            }
          },
            err => {
              this.loaderService.emitComplete();
              if (err.error.statusCode === 403) {
                this.alertService.error('Session Time Out! Please login Again', this.options)
                this.routeUrl.navigate([`/login`], { skipLocationChange: false });
              }
              else if (err.error.message) {
  
                this.alertService.error(err.error.message, this.options)
              }
              else {
                this.alertService.error('Something bad happened. Please try again!', this.options);
              }
            })
        }
        else {
          //console.log()
          let formatJson = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: {
              user_creation: form_value
            }
          }
          //console.log(formatJson)
          this.hotelenrollmenttabviewService.addCustomerSignup(formatJson).subscribe((resp: any) => {
            this.loaderService.emitComplete();
            if (resp) {
              if (resp.success === 1 && resp.status_code === 200) {
                this.alertService.success(resp.message, this.options);
                setTimeout(() => this.routeUrl.navigate(['/user-list'], { state: { result: resp.message }, relativeTo: this.router, skipLocationChange: false }), 1000)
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
            else {
              this.alertService.error('Something bad happened. Please try again!', this.options);
            }
          },
            err => {
              this.loaderService.emitComplete();
              if (err.error.statusCode === 403) {
                this.alertService.error('Session Time Out! Please login Again', this.options)
                this.routeUrl.navigate([`/login`], { skipLocationChange: false });
              }
              else if (err.error.message) {
                this.alertService.error(err.error.message, this.options)
              }
              else {
                this.alertService.error('Something bad happened. Please try again!', this.options);
              }
            })
        }
      }
      else {
        this.validateForm = true;
      }
    } */
  /* setInitialValues(inventory_id: any) {
      this.editScreen = true
      let jsonObj = {
        "domain_name": DOMAIN_NAME,
        "user_id": USER_ID,
        "extras": {
          "find": {
            "id": parseInt(inventory_id)
          }
        }
      }
      this.userService.getUserById(jsonObj).subscribe(resp => {
        if (resp.success === 1 && resp.status_code === 200) {
          let respData = resp.result.data[0];
          //console.log('Active:', respData.is_active);
          //console.log('Locked:', respData.is_locked);
          //console.log(respData)
          this.usersForm.patchValue({
            name: respData.name,
            phone_number: respData.phone_number,
            email: respData.email,
            role_name: respData.role_name,
            created_by_name: respData.created_by_name,
            is_locked: respData.is_locked,
            is_active: respData.is_active,
            role_id: respData.role_id,
            // is_password_reset_next_login: respData.is_password_reset_next_login,
            password: '',
            // first_name: respData.first_name,
            // last_name: respData.last_name,
          })
        }
        else {
          this.alertService.error('Something bad happened. Please try again!', this.options);
        }
      },
        err => {
          if (err.error.statusCode === 403) {
            this.alertService.error('Session Time Out! Please login Again', this.options)
            this.routeUrl.navigate([`/login`], { skipLocationChange: false });
          }
          else if (err.error.message) {
            this.alertService.error(err.error.message, this.options)
          }
          else {
            this.alertService.error('Something bad happened. Please try again!', this.options);
          }
        })
  
    } */
  setInitialValues(inventory_id) {
    this.editScreen = true;
    let jsonObj = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": {
          "id": parseInt(inventory_id)
        }
      }
    };
    this.hotelenrollmenttabviewService.getLoginCustomerById(jsonObj).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        let respData = resp.result.data[0];
        this.usersForm.patchValue({
          // name: respData.name,
          phone_number: respData.phone_number,
          email: respData.email,
          role_name: respData.role_name,
          created_by_name: respData.created_by_name,
          is_locked: false,
          // Force false by default
          is_active: respData.is_active,
          role_id: respData.role_id,
          // is_password_reset_next_login: respData.is_password_reset_next_login,
          password: "",
          first_name: respData.first_name,
          last_name: respData.last_name
        });
      } else {
        this.alertService.error("Something bad happened. Please try again!", this.options);
      }
    }, (err) => {
      if (err.error.statusCode === 403) {
        this.alertService.error("Session Time Out! Please login Again", this.options);
        this.routeUrl.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alertService.error(err.error.message, this.options);
      } else {
        this.alertService.error("Something bad happened. Please try again!", this.options);
      }
    });
  }
  // cancelData(){
  //   this.routeUrl.navigate(['/user'], { skipLocationChange: false })
  //   // if(!confirm("Do you want to cancel the changes?"))
  //   // {
  //   //   return
  //   // }
  //   if(!this.editScreen){,
  //   this.usersForm.reset(
  //     {
  //     username: '',
  //     password: '',
  //     first_name:'',
  //     last_name:'',
  //     email:'',
  //     role_name: '',
  //     role_id:'',
  //     is_password_reset_next_login:false,
  //     is_locked:false,
  //     is_active:false,
  //     }
  //   );
  //   }
  //   else{
  //     this.setInitialValues(this.inventoryId);
  //   }
  //   this.getRoles();
  //   this.validateForm = false;
  // }
  // resetData(){
  //   // if(!confirm("Do you want to reset the changes?"))
  //   // {
  //   //   return
  //   // }
  //   this.usersForm.reset(
  //     {
  //     username: '',
  //     password: '',
  //     first_name:'',
  //     last_name:'',
  //     email:'',
  //     role_name: '',
  //     role_id:'',
  //     is_password_reset_next_login:false,
  //     is_locked:false,
  //     is_active:false,
  //     }
  //   )
  // }
  handleRoles(evt) {
    if (evt.target.value === "") {
      this.usersForm.controls["role_name"].setValue("");
      this.usersForm.controls["role_id"].setValue("");
    } else {
      let target_value = evt.target.value.split(",");
      this.usersForm.controls["role_name"].setValue(target_value[0]);
      this.usersForm.controls["role_id"].setValue(target_value[1]);
    }
  }
  toggleAddUser() {
    this.showAddUserForm = true;
  }
  togglCloseAddUser() {
    this.routeUrl.navigate(["/user-list"]);
  }
  openExitModal() {
    if (this.isViewMode) {
      this.routeUrl.navigate(["/user-list"]);
      return;
    }
    this.isExitModalOpen = true;
  }
  closeExitModal() {
    this.isExitModalOpen = false;
  }
  validatePhoneNumber(event) {
    let value = event.target.value;
    value = value.replace(/[^0-9]/g, "");
    if (value.startsWith("0")) {
      value = value.substring(1);
    }
    if (value.length > 10) {
      value = value.slice(0, 10);
    }
    event.target.value = value;
    this.usersForm.get("phone_number")?.setValue(value);
  }
  // Newly commanding & updating for port change
  /*  sendData() {
      this.showalertmsg = true;
      this.validateForm = true;
      this.usersForm.markAllAsTouched();
      if (this.usersForm.invalid) {
        this.alertService.error("Please fill all mandatory fields correctly", this.options);
        return;
      }
      const inputMemberId = this.localService.get('MemberId');
      // console.log('Input member id:', inputMemberId);
      this.loaderService.emitLoading();
      // Step 1: Fetch customers by member_id
      const formatJsonMemberId = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: { find: { member_id: inputMemberId } }
      };
      // console.log('Format json(1):', formatJsonMemberId);
      this.hotelListService.getSignupAllCustomers(formatJsonMemberId).subscribe(resp1 => {
        const list1 = resp1?.result?.data || [];
        console.log('List(1):', list1);
        // Step 2: Fetch customers by customer_member_id
        const formatJsonCustomerMemberId = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          extras: { find: { customer_member_id: inputMemberId } }
        };
        // console.log('Format json(2):', formatJsonCustomerMemberId);
        this.hotelListService.getSignupAllCustomers(formatJsonCustomerMemberId).subscribe(resp2 => {
          const list2 = resp2?.result?.data || [];
          // console.log('List(2):', list2);
          const customersList = [...list1, ...list2];
          // console.log('Customers List:', customersList);
          // Determine which user to update (existing duplicate or explicit edit)
          let existingCustomer = null;
          if (this.editScreen) {
            // Edit mode → always update current inventoryId
            existingCustomer = { id: Number(this.inventoryId) };
          }
          else {
            // Add mode → check duplicates by email or phone
            existingCustomer = customersList.find(cust =>
              cust.email === this.usersForm.value.email || cust.phone_number === this.usersForm.value.phone_number
            );
          }
          //  if(existingCustomer){
          //   console.log('Existing customer id:', existingCustomer.id);
          //  }
          // Check if existing customer has staff_employee_number or customer_member_id
          let hasStaffOrCustomerId = false;
          if (existingCustomer && existingCustomer.id) {
            const existingCustomerData = customersList.find(cust => cust.id === existingCustomer.id);
            if (existingCustomerData) {
              hasStaffOrCustomerId = !!(existingCustomerData.staff_employee_number || existingCustomerData.customer_member_id);
            }
          }
          // console.log('Has staff or customer id:', hasStaffOrCustomerId);
          // Build form value
          const form_value: Record<string, any> = {
            phone_number: this.usersForm.value.phone_number,
            created_by_name: this.localService.get('Name'),
            role_id: this.usersForm.value.role_id,
            email: this.usersForm.value.email,
            role_name: this.usersForm.value.role_name,
            is_locked: this.usersForm.value.is_locked,
            is_active: this.usersForm.value.is_active,
            first_name: this.usersForm.value.first_name,
            last_name: this.usersForm.value.last_name,
            // Newly added & commented
            // password: this.editScreen
            //   ? this.usersForm.value.password ? this.usersForm.value.password : ""
            //   : this.usersForm.value.password,
            // password_to_customer: this.editScreen
            //   ? this.usersForm.value.password ? this.usersForm.value.password : ""
            //   : this.usersForm.value.password,
            // Ended
            created_by_id: this.localService.get('UserId'),
            db_schema: 'GuestEzee',
            last_login: '',
            is_password_reset_next_login: false,
            member_id: inputMemberId
          };
  
          // Newly added
          if (this.editScreen) {
            if (this.usersForm.value.password) {
              form_value['password'] = this.usersForm.value.password;
              form_value['password_to_customer'] = this.usersForm.value.password;
            }
          } else {
            form_value['password'] = this.usersForm.value.password;
            form_value['password_to_customer'] = this.usersForm.value.password;
          }
          // Ended
          // Add status: "approved" only for customers (not for staff or hotel customers)
          // Customers are identified by NOT having staff_employee_number or customer_member_id keys
          if (!hasStaffOrCustomerId) {
            form_value['status'] = 'approved';
          }
          // if (existingCustomer) {
          //   // UPDATE EXISTING CUSTOMER
          //   const formatJson = {
          //     domain_name: DOMAIN_NAME,
          //     user_id: USER_ID,
          //     payload: { users: form_value },
          //     extras: { find: { id: existingCustomer.id } }
          //   };
          //   this.hotelenrollmenttabviewService.updateUserCustomer(formatJson).subscribe(
          //     resp => {
          //       this.loaderService.emitComplete();
          //       if (resp && resp.success === 1 && resp.status_code === 200) {
          //         this.alertService.success('User updated successfully', this.options);
          //         setTimeout(() =>
          //           this.routeUrl.navigate(['/user-list'], { state: { result: resp.message }, relativeTo: this.router, skipLocationChange: false }), 1000
          //         );
          //       } else {
          //         this.alertService.error(resp.message || 'Something bad happened. Please try again!', this.options);
          //       }
          //     },
          //     err => {
          //       this.loaderService.emitComplete();
          //       if (err.error?.statusCode === 403) {
          //         this.alertService.error('Session Time Out! Please login Again', this.options);
          //         this.routeUrl.navigate(['/login'], { skipLocationChange: false });
          //       } else {
          //         this.alertService.error(err.error?.message || 'Something bad happened. Please try again!', this.options);
          //       }
          //     }
          //   );
          // }
          // else {
          // ADD NEW CUSTOMER
          const formatJson = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: { user_creation: form_value }
          };
          this.hotelenrollmenttabviewService.addUserCustomer(formatJson).subscribe(
            (resp: any) => {
              this.loaderService.emitComplete();
              if (resp && resp.success === 1 && resp.status_code === 200) {
                this.alertService.success('User created successfully', this.options);
                setTimeout(() =>
                  this.routeUrl.navigate(['/user-list'], { state: { result: resp.message }, relativeTo: this.router, skipLocationChange: false }), 1000
                );
              } else {
                this.alertService.error(resp.message || 'Something bad happened. Please try again!', this.options);
              }
            },
            err => {
              this.loaderService.emitComplete();
              if (err.error?.statusCode === 403) {
                this.alertService.error('Session Time Out! Please login Again', this.options);
                this.routeUrl.navigate(['/login'], { skipLocationChange: false });
              } else {
                this.alertService.error(err.error?.message || 'Something bad happened. Please try again!', this.options);
              }
            }
          );
          // }
        }, err2 => {
          this.loaderService.emitComplete();
          this.alertService.error('Failed to fetch customers by customer_member_id.', this.options);
        });
  
      }, err1 => {
        this.loaderService.emitComplete();
        this.alertService.error('Failed to fetch customers by member_id.', this.options);
      });
    } */
  syncFormValuesFromDOM() {
    const inputs = this.eRef.nativeElement.querySelectorAll("input[formControlName]");
    inputs.forEach((input) => {
      const controlName = input.getAttribute("formControlName");
      if (controlName) {
        const control = this.usersForm.get(controlName);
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
  sendData() {
    this.syncFormValuesFromDOM();
    this.showalertmsg = true;
    this.validateForm = true;
    this.usersForm.markAllAsTouched();
    if (this.usersForm.invalid) {
      this.alertService.error("Please fill all mandatory fields correctly", this.options);
      focusFirstInvalidField(this.eRef.nativeElement);
      return;
    }
    const inputMemberId = this.localService.get("MemberId");
    this.loaderService.emitLoading();
    const formatJsonMemberId = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: { member_id: inputMemberId } }
    };
    this.hotelListService.getSignupAllCustomers(formatJsonMemberId).subscribe((resp1) => {
      const list1 = resp1?.result?.data || [];
      const formatJsonCustomerMemberId = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: { find: { customer_member_id: inputMemberId } }
      };
      this.hotelListService.getSignupAllCustomers(formatJsonCustomerMemberId).subscribe((resp2) => {
        const list2 = resp2?.result?.data || [];
        const customersList = [...list1, ...list2];
        let existingCustomer = null;
        if (this.editScreen) {
          existingCustomer = { id: Number(this.inventoryId) };
        }
        let hasStaffOrCustomerId = false;
        if (existingCustomer && existingCustomer.id) {
          const existingCustomerData = customersList.find((cust) => cust.id === existingCustomer.id);
          if (existingCustomerData) {
            hasStaffOrCustomerId = !!(existingCustomerData.staff_employee_number || existingCustomerData.customer_member_id);
          }
        }
        const form_value = {
          phone_number: this.usersForm.value.phone_number,
          created_by_name: this.localService.get("Name"),
          role_id: this.usersForm.value.role_id,
          email: this.usersForm.value.email,
          role_name: this.usersForm.value.role_name,
          is_locked: this.usersForm.value.is_locked,
          is_active: this.usersForm.value.is_active,
          first_name: this.usersForm.value.first_name,
          last_name: this.usersForm.value.last_name,
          created_by_id: this.localService.get("UserId"),
          db_schema: "GuestEzee",
          last_login: "",
          is_password_reset_next_login: false,
          member_id: inputMemberId
        };
        if (this.editScreen) {
          if (this.usersForm.value.password) {
            form_value["password"] = this.usersForm.value.password;
            form_value["password_to_customer"] = this.usersForm.value.password;
          }
        } else {
          form_value["password"] = this.usersForm.value.password;
          form_value["password_to_customer"] = this.usersForm.value.password;
        }
        if (!hasStaffOrCustomerId) {
          form_value["status"] = "approved";
        }
        if (existingCustomer) {
          const formatJson = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: { users: form_value },
            extras: {
              find: {
                id: existingCustomer.id
              }
            }
          };
          this.hotelenrollmenttabviewService.updateUserCustomer(formatJson).subscribe((resp) => {
            this.loaderService.emitComplete();
            if (resp && resp.success === 1 && resp.status_code === 200) {
              this.alertService.success("User updated successfully", this.options);
              setTimeout(() => this.routeUrl.navigate(["/user-list"], { state: { result: resp.message }, relativeTo: this.router, skipLocationChange: false }), 1e3);
            } else {
              this.alertService.error(resp.message || "Something bad happened. Please try again!", this.options);
            }
          }, (err) => {
            this.loaderService.emitComplete();
            if (err.error?.statusCode === 403) {
              this.alertService.error("Session Time Out! Please login Again", this.options);
              this.routeUrl.navigate(["/login"], { skipLocationChange: false });
            } else {
              this.alertService.error(err.error?.message || "Something bad happened. Please try again!", this.options);
            }
          });
        } else {
          const formatJson = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: { user_creation: form_value }
          };
          this.hotelenrollmenttabviewService.addUserCustomer(formatJson).subscribe((resp) => {
            this.loaderService.emitComplete();
            if (resp && resp.success === 1 && resp.status_code === 200) {
              this.alertService.success("User created successfully", this.options);
              setTimeout(() => this.routeUrl.navigate(["/user-list"], { state: { result: resp.message }, relativeTo: this.router, skipLocationChange: false }), 1e3);
            } else {
              this.alertService.error(resp.message || "Something bad happened. Please try again!", this.options);
            }
          }, (err) => {
            this.loaderService.emitComplete();
            if (err.error?.statusCode === 403) {
              this.alertService.error("Session Time Out! Please login Again", this.options);
              this.routeUrl.navigate(["/login"], { skipLocationChange: false });
            } else {
              this.alertService.error(err.error?.message || "Something bad happened. Please try again!", this.options);
            }
          });
        }
      }, (err2) => {
        this.loaderService.emitComplete();
        this.alertService.error("Failed to fetch customers by customer_member_id.", this.options);
      });
    }, (err1) => {
      this.loaderService.emitComplete();
      this.alertService.error("Failed to fetch customers by member_id.", this.options);
    });
  }
  static \u0275fac = function UserComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(UserService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(HotelListService), \u0275\u0275directiveInject(ElementRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserComponent, selectors: [["app-user"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 69, vars: 33, consts: [["isActiveCheckbox", ""], [1, "main"], [1, "centered-container"], [1, "container"], [1, "fw-bolder", 2, "margin-bottom", "0"], [2, "color", "#9E9E9E", "font-size", "14px", "margin-bottom", "1%"], [3, "formGroup"], [1, "row"], [1, "col-md-4", "form-group"], [1, "fw-semibold", 2, "font-size", "15px"], ["type", "text", "formControlName", "email", 1, "form-control"], ["class", "invalid-feedback", 4, "ngIf"], [1, "fw-semibold", 2, "font-size", "14px", "white-space", "nowrap"], [1, "input-group"], ["type", "text", "placeholder", "********", "formControlName", "password", 1, "form-control"], ["class", "text-muted d-block mt-1", "style", "font-size: 11.5px; line-height: 1.3;", 4, "ngIf"], [1, "fw-semibold", 2, "font-size", "14px"], ["type", "text", "formControlName", "first_name", 1, "form-control"], [1, "row", "mt-3", "border-bottom"], ["type", "text", "formControlName", "last_name", 1, "form-control"], ["type", "tel", "placeholder", "+91", "formControlName", "phone_number", "maxlength", "10", 1, "form-control", 3, "input"], [1, "col-md-4", "mb-4", "form-group"], ["formControlName", "role_name", 1, "form-control", 2, "appearance", "auto"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], [1, "fw-bolder", "mt-2", 2, "margin-bottom", "0"], [1, "row", "border-bottom"], [1, "col-md-4"], [1, "fw-semibold", "mt-3", 2, "font-size", "14px"], ["type", "text", "formControlName", "created_by_name", 1, "form-control", "mb-4", 2, "color", "#8F9899", "font-size", "14px", 3, "readonly"], [1, "row", "mt-4", "form-group"], [1, "col-md-2"], [2, "display", "flex", "align-items", "center", "border", "1px solid #ddd", "padding", "5px 10px", "border-radius", "10px"], [2, "font-weight", "600", "font-size", "15px"], ["type", "checkbox", "formControlName", "is_active", "hidden", ""], [3, "click", "ngClass", "ngStyle"], [1, "row", "my-4", "me-1"], [1, "col-md-12", "d-flex", "justify-content-end"], [1, "btn", "w-100", "fw-semibold", 2, "color", "#4E4E4E", "background-color", "#C6C6C6", 3, "click"], ["class", "col-md-2", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center;", 4, "ngIf"], [1, "invalid-feedback"], [4, "ngIf"], [1, "text-muted", "d-block", "mt-1", 2, "font-size", "11.5px", "line-height", "1.3"], [3, "value"], [1, "btn", "w-100", "ms-2", "fw-semibold", 2, "color", "white", "background-color", "#800020", 3, "click", "disabled", "ngStyle"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center"], [2, "background", "white", "padding", "30px", "border-radius", "15px", "width", "450px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [2, "margin-bottom", "10px", "font-size", "20px", "font-weight", "bold"], [2, "font-size", "16px", "margin-bottom", "20px"], [2, "display", "flex", "justify-content", "space-around"], [2, "padding", "12px", "background", "#E1E2EB", "color", "black", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"], [2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"]], template: function UserComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "h5", 4);
      \u0275\u0275text(5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 5);
      \u0275\u0275text(7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "form", 6)(9, "div", 7)(10, "div", 8)(11, "label", 9);
      \u0275\u0275text(12, "Email");
      \u0275\u0275elementEnd();
      \u0275\u0275element(13, "input", 10);
      \u0275\u0275template(14, UserComponent_div_14_Template, 4, 3, "div", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 8)(16, "label", 12);
      \u0275\u0275text(17, " Password ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "div", 13);
      \u0275\u0275element(19, "input", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275template(20, UserComponent_small_20_Template, 2, 0, "small", 15)(21, UserComponent_div_21_Template, 3, 2, "div", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "div", 8)(23, "label", 16);
      \u0275\u0275text(24, "First Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(25, "input", 17);
      \u0275\u0275template(26, UserComponent_div_26_Template, 5, 4, "div", 11);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "div", 18)(28, "div", 8)(29, "label", 16);
      \u0275\u0275text(30, "Last Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(31, "input", 19);
      \u0275\u0275template(32, UserComponent_div_32_Template, 5, 4, "div", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "div", 8)(34, "label", 16);
      \u0275\u0275text(35, "Phone Number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "input", 20);
      \u0275\u0275listener("input", function UserComponent_Template_input_input_36_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.validatePhoneNumber($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(37, UserComponent_div_37_Template, 4, 3, "div", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "div", 21)(39, "label", 16);
      \u0275\u0275text(40, "Role");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "select", 22)(42, "option", 23);
      \u0275\u0275text(43, "Please select");
      \u0275\u0275elementEnd();
      \u0275\u0275template(44, UserComponent_option_44_Template, 2, 2, "option", 24);
      \u0275\u0275elementEnd();
      \u0275\u0275template(45, UserComponent_div_45_Template, 2, 1, "div", 11);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(46, "h5", 25);
      \u0275\u0275text(47, "Created Details");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "div", 26)(49, "div", 27)(50, "label", 28);
      \u0275\u0275text(51, "Created By");
      \u0275\u0275elementEnd();
      \u0275\u0275element(52, "input", 29);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(53, "div", 30)(54, "div", 31)(55, "div", 32)(56, "span", 33);
      \u0275\u0275text(57, "Active");
      \u0275\u0275elementEnd();
      \u0275\u0275element(58, "input", 34, 0);
      \u0275\u0275elementStart(60, "i", 35);
      \u0275\u0275listener("click", function UserComponent_Template_i_click_60_listener() {
        \u0275\u0275restoreView(_r1);
        const isActiveCheckbox_r4 = \u0275\u0275reference(59);
        return \u0275\u0275resetView(!ctx.isViewMode && isActiveCheckbox_r4.click());
      });
      \u0275\u0275elementEnd()()()()()()();
      \u0275\u0275elementStart(61, "div", 36)(62, "div", 37)(63, "div", 31)(64, "button", 38);
      \u0275\u0275listener("click", function UserComponent_Template_button_click_64_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.openExitModal());
      });
      \u0275\u0275text(65, "Cancel");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(66, UserComponent_div_66_Template, 3, 5, "div", 39)(67, UserComponent_div_67_Template, 3, 5, "div", 39);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(68, UserComponent_div_68_Template, 11, 1, "div", 40);
    }
    if (rf & 2) {
      let tmp_6_0;
      let tmp_8_0;
      const isActiveCheckbox_r4 = \u0275\u0275reference(59);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", ctx.isViewMode ? "View User" : ctx.enableEdit ? "Edit User" : "Add User", " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.isViewMode ? "View User Details" : ctx.enableEdit ? "Update User" : "Create User", " ");
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.usersForm);
      \u0275\u0275advance(5);
      \u0275\u0275classProp("is-invalid", ctx.validateForm && ctx.f["email"].errors);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.f["email"].errors);
      \u0275\u0275advance(5);
      \u0275\u0275classProp("is-invalid", ctx.validateForm && ((tmp_6_0 = ctx.usersForm.get("password")) == null ? null : tmp_6_0.invalid));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isViewMode && ctx.enableEdit);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.validateForm && ((tmp_8_0 = ctx.usersForm.get("password")) == null ? null : tmp_8_0.invalid));
      \u0275\u0275advance(4);
      \u0275\u0275classProp("is-invalid", ctx.validateForm && ctx.f["first_name"].errors);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.f["first_name"].errors);
      \u0275\u0275advance(5);
      \u0275\u0275classProp("is-invalid", ctx.validateForm && ctx.f["last_name"].errors);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.f["last_name"].errors);
      \u0275\u0275advance(4);
      \u0275\u0275classProp("is-invalid", ctx.validateForm && ctx.f["phone_number"].errors);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.f["phone_number"].errors);
      \u0275\u0275advance(4);
      \u0275\u0275classProp("is-invalid", ctx.validateForm && ctx.f["role_name"].errors);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngForOf", ctx.roleList);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.f["role_name"].errors);
      \u0275\u0275advance(7);
      \u0275\u0275property("readonly", ctx.enableEdit);
      \u0275\u0275advance(8);
      \u0275\u0275property("ngClass", isActiveCheckbox_r4.checked ? "bi bi-toggle-on" : "bi bi-toggle-off")("ngStyle", \u0275\u0275pureFunction3(29, _c0, ctx.isViewMode ? "not-allowed" : "pointer", isActiveCheckbox_r4.checked ? "#1AA080" : "rgb(212, 14, 14)", ctx.isViewMode ? 0.6 : 1));
      \u0275\u0275advance(6);
      \u0275\u0275property("ngIf", !ctx.enableEdit);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.enableEdit);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isExitModalOpen);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, NgStyle, ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, FormGroupDirective, FormControlName, AlertsComponent], styles: ["\n\n.nav-tabs[_ngcontent-%COMP%] {\n  background-color: rgba(53, 55, 81, 0.1019607843);\n  border-radius: 10px;\n}\n.nav-link[_ngcontent-%COMP%] {\n  color: rgba(26, 26, 26, 0.6);\n  font-size: 16px;\n  font-weight: 600;\n  font-family: urbanist;\n}\n.nav-link[_ngcontent-%COMP%]:hover {\n  background-color: #800020;\n  border-radius: 10px;\n  padding: 10px 10px;\n  color: white;\n}\n.nav-link.active[_ngcontent-%COMP%] {\n  color: white;\n  background-color: #800020;\n  border-color: #800020;\n  border-radius: 10px;\n  padding: 10px 10px;\n}\n.tab-content[_ngcontent-%COMP%] {\n  padding: 15px;\n  border-top: none;\n  margin-top: 3%;\n  border-top: 1px solid #ddd;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 14px;\n}\ninput[_ngcontent-%COMP%], \noption[_ngcontent-%COMP%], \nselect[_ngcontent-%COMP%] {\n  font-size: 14px !important;\n}\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: #800020;\n}\n.bt_active[_ngcontent-%COMP%] {\n  color: #30A75F;\n  background-color: #d5efdb;\n  border-radius: 10px;\n  border: none;\n  font-weight: 500;\n  padding-left: 10px;\n  padding-right: 10px;\n}\n.table[_ngcontent-%COMP%] {\n  border: 1px solid #dedede;\n}\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.table[_ngcontent-%COMP%] {\n  border: 1px solid #dedede;\n}\n.form-control[_ngcontent-%COMP%] {\n  background-color: white;\n}\n.form-control[_ngcontent-%COMP%]:disabled, \ninput[disabled][_ngcontent-%COMP%], \nselect[disabled][_ngcontent-%COMP%], \ntextarea[disabled][_ngcontent-%COMP%] {\n  background-color: #f5f5f5;\n  cursor: not-allowed;\n  opacity: 0.8;\n}\n.btn[_ngcontent-%COMP%]:disabled {\n  background-color: #b35a78 !important;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\ninput[_ngcontent-%COMP%]::placeholder {\n  color: #9E9E9E;\n  font-size: 13px;\n}\n/*# sourceMappingURL=user.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserComponent, { className: "UserComponent", filePath: "src\\app\\user-access\\user\\user.component.ts", lineNumber: 28 });
})();

// src/app/user-access/user/user-routing.module.ts
var routes = [
  { path: "user", component: UserComponent },
  { path: "user/:id", component: UserComponent }
];
var UserRoutingModule = class _UserRoutingModule {
  static \u0275fac = function UserRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _UserRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/user-access/user/user.module.ts
var UserModule = class _UserModule {
  static \u0275fac = function UserModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _UserModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    UserRoutingModule
  ] });
};
export {
  UserModule
};
//# sourceMappingURL=chunk-PFVM4WP2.js.map
