import {
  PermissionService
} from "./chunk-FLXFRSRE.js";
import {
  HotelEnrollmentTabviewService
} from "./chunk-VIKVXB47.js";
import {
  LoaderService
} from "./chunk-6NCVMJYT.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  ReactiveFormsModule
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
  CommonModule,
  HttpClient,
  HttpHeaders,
  NgForOf,
  NgIf,
  Router,
  RouterModule,
  of,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-RCNFPG3S.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/user-access/user-listing/user-listing.service.ts
var UserListingService = class _UserListingService {
  http;
  authTokenService;
  router;
  constructor(http, authTokenService, router) {
    this.http = http;
    this.authTokenService = authTokenService;
    this.router = router;
  }
  getAllUsers(requestBody) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    } else {
      return this.http.post(ENDPOINTS.GET_ALL_USERS, requestBody, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  //delete user
  deleteUser(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return of({ success: 0, result: { data: [] }, message: "Session Expired" });
    } else {
      return this.http.post(ENDPOINTS.DELETE_USER, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  static \u0275fac = function UserListingService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserListingService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UserListingService, factory: _UserListingService.\u0275fac, providedIn: "root" });
};

// src/app/user-access/user-listing/user-listing.component.ts
function UserListingComponent_tr_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 15)(1, "td")(2, "input", 16);
    \u0275\u0275listener("change", function UserListingComponent_tr_23_Template_input_change_2_listener($event) {
      const user_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleSelection($event, user_r2.id));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td")(10, "i", 17);
    \u0275\u0275listener("click", function UserListingComponent_tr_23_Template_i_click_10_listener() {
      const user_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.viewUser(user_r2.id));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "i", 18);
    \u0275\u0275listener("click", function UserListingComponent_tr_23_Template_i_click_11_listener() {
      const user_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setInitialValues(user_r2.id));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const user_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("id", user_r2.fullName)("name", user_r2.fullName)("value", user_r2.fullName)("disabled", !ctx_r2.canDeleteUserAccess);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r2.email);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r2.first_name + " " + user_r2.last_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r2.role_name);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("opacity", ctx_r2.canReadUserAccess ? 1 : 0.4)("cursor", ctx_r2.canReadUserAccess ? "pointer" : "not-allowed");
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r2.canEditUserAccess ? 1 : 0.4)("cursor", ctx_r2.canEditUserAccess ? "pointer" : "not-allowed");
  }
}
function UserListingComponent_tr_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 19);
    \u0275\u0275text(2, "No users found");
    \u0275\u0275elementEnd()();
  }
}
function UserListingComponent_div_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "div", 21)(2, "h2", 22);
    \u0275\u0275text(3, "Are you sure you want to delete?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 23);
    \u0275\u0275text(5, "This action cannot be undone.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 24)(7, "button", 25);
    \u0275\u0275listener("click", function UserListingComponent_div_31_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDeleteModal());
    });
    \u0275\u0275text(8, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 26);
    \u0275\u0275listener("click", function UserListingComponent_div_31_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.deleteSelectedUsers());
    });
    \u0275\u0275text(10, " Delete ");
    \u0275\u0275elementEnd()()()();
  }
}
var UserListingComponent = class _UserListingComponent {
  userListingService;
  alertService;
  routeUrl;
  authTokenService;
  localStorageService;
  hotelenrollmenttabviewService;
  hotellistService;
  permissionService;
  loaderService;
  users = [];
  allUsers = [];
  showAddUserForm = false;
  enableEdit = false;
  editScreen = false;
  userId;
  selectedUserIds = [];
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  isDeleteModalOpen = false;
  currentPage = 1;
  pageSize = 10;
  // Show 10 roles per page
  totalUsers = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  // Newly added
  usersWithRoles = [];
  constructor(userListingService, alertService, routeUrl, authTokenService, localStorageService, hotelenrollmenttabviewService, hotellistService, permissionService, loaderService) {
    this.userListingService = userListingService;
    this.alertService = alertService;
    this.routeUrl = routeUrl;
    this.authTokenService = authTokenService;
    this.localStorageService = localStorageService;
    this.hotelenrollmenttabviewService = hotelenrollmenttabviewService;
    this.hotellistService = hotellistService;
    this.permissionService = permissionService;
    this.loaderService = loaderService;
  }
  ngOnInit() {
    this.getAllUsers();
  }
  // Permission helpers for USER ACCESS
  get canReadUserAccess() {
    const permission = this.permissionService.getModulePermission("USER ACCESS");
    return permission?.has_read_permission ?? false;
  }
  get canAddUserAccess() {
    const permission = this.permissionService.getModulePermission("USER ACCESS");
    return permission?.has_add_permission ?? false;
  }
  get canEditUserAccess() {
    const permission = this.permissionService.getModulePermission("USER ACCESS");
    return permission?.has_edit_permission ?? false;
  }
  get canDeleteUserAccess() {
    const permission = this.permissionService.getModulePermission("USER ACCESS");
    return permission?.has_delete_permission ?? false;
  }
  // To navigate to role page with id
  toggleAddUser() {
    if (!this.canAddUserAccess)
      return;
    this.routeUrl.navigate(["/user"]);
  }
  // To navigate to role page with id
  setInitialValues(userId) {
    if (!this.canEditUserAccess)
      return;
    this.routeUrl.navigate(["/user", userId]);
  }
  viewUser(userId) {
    if (!this.canReadUserAccess)
      return;
    this.routeUrl.navigate(["/user", userId], { state: { mode: "view" } });
  }
  // To get all role data's
  // getAllUsers() {
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": {
  //         "member_id": this.localStorageService.get('MemberId')
  //       },
  //       "pagination": true,
  //       "paginationDetails": {
  //         "limit": 0,
  //         "pageSize": 1
  //       },
  //       "sorting": true,
  //       "sortingDetails": {
  //         "id": -1
  //       }
  //     }
  //   }
  //   this.userListingService.getAllUsers(requestBody).subscribe({
  //     next: (response) => {
  //       if (response?.success) {
  //         this.users = response.result.data;
  //         // console.log('All users:', this.users);
  //         this.allUsers = response.result.data; //For pagination
  //         this.totalUsers = this.users.length;
  //         //console.log('Total Staves:', this.totalUsers);
  //         this.totalPages = Math.ceil(this.totalUsers / this.pageSize);
  //         //console.log('Total Pages:', this.totalPages);
  //         this.updatePaginatedUsers();
  //       } else {
  //         //console.error('No users found:', response?.message);
  //       }
  //     },
  //     error: (err) => {
  //       //console.error('API Error:', err);
  //     }
  //   });
  // }
  getAllUsers() {
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": {
          "member_id": this.localStorageService.get("MemberId")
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
    };
    this.loaderService.emitLoading();
    this.hotellistService.getSignupAllCustomers(requestBody).subscribe({
      next: (response) => {
        this.loaderService.emitComplete();
        if (response?.success) {
          this.users = response.result.data;
          this.usersWithRoles = this.users.filter((u) => u.role_id && u.role_name).map((u) => __spreadProps(__spreadValues({}, u), {
            role_id: u.role_id,
            role_name: u.role_name
          }));
          this.allUsers = this.usersWithRoles;
          this.totalUsers = this.usersWithRoles.length;
          this.totalPages = Math.ceil(this.totalUsers / this.pageSize);
          this.updatePaginatedUsers();
        } else {
        }
      },
      error: (err) => {
        this.loaderService.emitComplete();
      }
    });
  }
  updatePaginatedUsers() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allUsers = this.usersWithRoles.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedUsers();
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedUsers();
    }
  }
  toggleSelection(event, userId) {
    if (event.target.checked) {
      this.selectedUserIds.push(userId);
    } else {
      this.selectedUserIds = this.selectedUserIds.filter((id) => id !== userId);
    }
  }
  // This function opens the delete modal
  openDeleteModal() {
    if (this.selectedUserIds.length == 0) {
      this.alertService.error("Please select at least one user to delete.", this.options);
    } else {
      this.isDeleteModalOpen = true;
    }
  }
  // This function closes the delete modal
  closeDeleteModal() {
    this.isDeleteModalOpen = false;
  }
  deleteSelectedUsers() {
    this.isDeleteModalOpen = false;
    if (this.selectedUserIds.length === 0) {
      this.alertService.error("Please select at least one user to delete.", this.options);
      return;
    }
    let jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        delete_data: {},
        variants: []
      },
      extras: {
        find: {
          id: this.selectedUserIds
        }
      }
    };
    this.loaderService.emitLoading();
    this.hotellistService.deleteUserCustomer(jsonObj).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp.success === 1) {
        this.alertService.success("Users deleted successfully!", this.options);
        this.selectedUserIds = [];
        this.getAllUsers();
      } else {
        this.alertService.error("Something went wrong. Please try again!", this.options);
      }
    }, (err) => {
      this.loaderService.emitComplete();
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
  static \u0275fac = function UserListingComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserListingComponent)(\u0275\u0275directiveInject(UserListingService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(HotelListService), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(LoaderService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserListingComponent, selectors: [["app-usering"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 32, vars: 8, consts: [[1, "main"], [1, "centered-container"], [1, "container", "user"], [2, "display", "flex", "justify-content", "space-between"], [1, "fw-semibold", 2, "background-color", "#800020", "font-weight", "500", "color", "white", "padding", "10px 20px", "border-radius", "5px", "font-size", "14px", "border", "none", 3, "click", "disabled"], [1, "fw-semibold", 2, "background-color", "#800020", "color", "white", "padding", "10px 20px", "border-radius", "5px", "font-size", "14px", "border", "none", 3, "click", "disabled"], [1, "table", 2, "margin-top", "3%"], [2, "text-align", "center"], ["type", "checkbox", "disabled", ""], ["style", "background-color: white;", 4, "ngFor", "ngForOf"], [4, "ngIf"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center;", 4, "ngIf"], [2, "background-color", "white"], ["type", "checkbox", 2, "cursor", "pointer", 3, "change", "id", "name", "value", "disabled"], ["title", "View", 1, "fa", "fa-eye", "me-3", 2, "color", "#800020", "cursor", "pointer", 3, "click"], ["title", "Edit", 1, "fa", "fa-pen-to-square", 2, "color", "#800020", "cursor", "pointer", 3, "click"], ["colspan", "6", 1, "text-center"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center"], [2, "background", "white", "padding", "30px", "border-radius", "15px", "width", "450px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [2, "margin-bottom", "10px", "font-size", "20px", "font-weight", "bold"], [2, "font-size", "16px", "margin-bottom", "20px"], [2, "display", "flex", "justify-content", "space-around"], [2, "padding", "12px", "background", "#E1E2EB", "color", "black", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"], [2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"]], template: function UserListingComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 1)(3, "div", 2)(4, "div", 3)(5, "button", 4);
      \u0275\u0275listener("click", function UserListingComponent_Template_button_click_5_listener() {
        return ctx.openDeleteModal();
      });
      \u0275\u0275text(6, " Delete Selected ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "button", 5);
      \u0275\u0275listener("click", function UserListingComponent_Template_button_click_7_listener() {
        return ctx.toggleAddUser();
      });
      \u0275\u0275text(8, " Add User ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "table", 6)(10, "thead")(11, "tr")(12, "th", 7);
      \u0275\u0275element(13, "input", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "th");
      \u0275\u0275text(15, "Email");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "th");
      \u0275\u0275text(17, "Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "th");
      \u0275\u0275text(19, "Role Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "th");
      \u0275\u0275text(21, "Action");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(22, "tbody");
      \u0275\u0275template(23, UserListingComponent_tr_23_Template, 12, 15, "tr", 9)(24, UserListingComponent_tr_24_Template, 3, 0, "tr", 10);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "div", 11)(26, "button", 12);
      \u0275\u0275listener("click", function UserListingComponent_Template_button_click_26_listener() {
        return ctx.previousPage();
      });
      \u0275\u0275text(27, " Previous ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "input", 13);
      \u0275\u0275twoWayListener("ngModelChange", function UserListingComponent_Template_input_ngModelChange_28_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.currentPage, $event) || (ctx.currentPage = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "button", 12);
      \u0275\u0275listener("click", function UserListingComponent_Template_button_click_29_listener() {
        return ctx.nextPage();
      });
      \u0275\u0275text(30, " Next ");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(31, UserListingComponent_div_31_Template, 11, 0, "div", 14);
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", !ctx.canDeleteUserAccess);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", !ctx.canAddUserAccess);
      \u0275\u0275advance(16);
      \u0275\u0275property("ngForOf", ctx.usersWithRoles);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.usersWithRoles.length === 0);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.currentPage === 1);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("ngModel", ctx.currentPage);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.currentPage === ctx.totalPages);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.isDeleteModalOpen);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, ReactiveFormsModule, DefaultValueAccessor, NgControlStatus, AlertsComponent, FormsModule, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.user[_ngcontent-%COMP%] {\n}\n.user[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #F2F2F2;\n  color: #800020;\n  text-align: center;\n  border-bottom: 2px solid #dee2e6;\n}\n.user[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 14px;\n  text-align: center;\n}\n.user[_ngcontent-%COMP%]   .table[_ngcontent-%COMP%] {\n  border: 1px solid #dedede;\n}\n.user[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  accent-color: #800020;\n}\n.user[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.user[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  float: right;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n/*# sourceMappingURL=user-listing.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserListingComponent, { className: "UserListingComponent", filePath: "src\\app\\user-access\\user-listing\\user-listing.component.ts", lineNumber: 28 });
})();

// src/app/user-access/user-listing/user-listing-routing.module.ts
var routes = [
  { path: "user-list", component: UserListingComponent }
];
var UserListingRoutingModule = class _UserListingRoutingModule {
  static \u0275fac = function UserListingRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserListingRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _UserListingRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/user-access/user-listing/user-listing.module.ts
var UserListingModule = class _UserListingModule {
  static \u0275fac = function UserListingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserListingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _UserListingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    UserListingRoutingModule
  ] });
};
export {
  UserListingModule
};
//# sourceMappingURL=chunk-VBUOUMSM.js.map
