import {
  PermissionService
} from "./chunk-FLXFRSRE.js";
import {
  RoleListingService
} from "./chunk-GFA2OBYL.js";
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
  AuthTokenService,
  DOMAIN_NAME,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  CommonModule,
  NgForOf,
  NgIf,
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
import "./chunk-QAWDIRWS.js";

// src/app/user-access/role-listing/role-listing.component.ts
function RoleListingComponent_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 15)(1, "td", 16)(2, "input", 17);
    \u0275\u0275listener("change", function RoleListingComponent_tr_21_Template_input_change_2_listener($event) {
      const role_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleSelection($event, role_r2.id));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 16);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 16)(8, "i", 18);
    \u0275\u0275listener("click", function RoleListingComponent_tr_21_Template_i_click_8_listener() {
      const role_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.viewRole(role_r2.id));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "i", 19);
    \u0275\u0275listener("click", function RoleListingComponent_tr_21_Template_i_click_9_listener() {
      const role_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setInitialValues(role_r2.id));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const role_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("id", role_r2.name)("name", role_r2.name)("value", role_r2.name)("disabled", !ctx_r2.canDeleteUserAccess);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(role_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(role_r2.is_active);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("opacity", ctx_r2.canReadUserAccess ? 1 : 0.4)("cursor", ctx_r2.canReadUserAccess ? "pointer" : "not-allowed");
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r2.canEditUserAccess ? 1 : 0.4)("cursor", ctx_r2.canEditUserAccess ? "pointer" : "not-allowed");
  }
}
function RoleListingComponent_tr_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 20);
    \u0275\u0275text(2, "No roles found");
    \u0275\u0275elementEnd()();
  }
}
function RoleListingComponent_div_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 22)(2, "h2", 23);
    \u0275\u0275text(3, "Are you sure you want to delete?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 24);
    \u0275\u0275text(5, "This action cannot be undone.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 25)(7, "button", 26);
    \u0275\u0275listener("click", function RoleListingComponent_div_29_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDeleteModal());
    });
    \u0275\u0275text(8, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 27);
    \u0275\u0275listener("click", function RoleListingComponent_div_29_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.deleteSelectedRoles());
    });
    \u0275\u0275text(10, " Delete ");
    \u0275\u0275elementEnd()()()();
  }
}
var RoleListingComponent = class _RoleListingComponent {
  roleListingService;
  alertService;
  routeUrl;
  authTokenService;
  localStorageService;
  permissionService;
  loaderService;
  roles = [];
  allRoles = [];
  isStandardRole = true;
  isActive = true;
  showAddRoleForm = false;
  enableEdit = false;
  editScreen = false;
  roleId;
  selectedRoleIds = [];
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  isDeleteModalOpen = false;
  currentPage = 1;
  pageSize = 10;
  // Show 10 roles per page
  totalRoles = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  // Newly added
  memberId;
  constructor(roleListingService, alertService, routeUrl, authTokenService, localStorageService, permissionService, loaderService) {
    this.roleListingService = roleListingService;
    this.alertService = alertService;
    this.routeUrl = routeUrl;
    this.authTokenService = authTokenService;
    this.localStorageService = localStorageService;
    this.permissionService = permissionService;
    this.loaderService = loaderService;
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
  ngOnInit() {
    this.memberId = this.localStorageService.get("MemberId");
    if (this.memberId) {
      this.getAllRoles();
    } else {
      console.warn("Member ID not found \u2014 not fetching roles");
    }
  }
  // To navigate to role page with id
  toggleAddRole() {
    if (!this.canAddUserAccess)
      return;
    this.routeUrl.navigate(["/role"]);
  }
  // To navigate to role page with id
  setInitialValues(roleId) {
    if (!this.canEditUserAccess)
      return;
    this.routeUrl.navigate(["/role", roleId]);
  }
  // View-only navigation for role (all fields disabled)
  viewRole(roleId) {
    if (!this.canReadUserAccess)
      return;
    this.routeUrl.navigate(["/role", roleId], { state: { mode: "view" } });
  }
  // To get all role data's
  getAllRoles() {
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": {
          "member_id": this.localStorageService.get("MemberId")
        },
        "pagination": false,
        // "paginationDetails": {
        //   limit: 10,
        //   pageSize: 1
        // },
        "sorting": true,
        "sortingDetails": {
          "id": -1
        }
      }
    };
    this.loaderService.emitLoading();
    this.roleListingService.getAllRoles(requestBody).subscribe({
      next: (response) => {
        this.loaderService.emitComplete();
        if (response?.success) {
          this.roles = response.result.data;
          this.allRoles = response.result.data;
          this.totalRoles = this.roles.length;
          this.totalPages = Math.ceil(this.totalRoles / this.pageSize);
          this.updatePaginatedRoles();
        } else {
        }
      },
      error: (err) => {
        this.loaderService.emitComplete();
      }
    });
  }
  updatePaginatedRoles() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allRoles = this.roles.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedRoles();
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedRoles();
    }
  }
  toggleSelection(event, roleId) {
    if (event.target.checked) {
      this.selectedRoleIds.push(roleId);
    } else {
      this.selectedRoleIds = this.selectedRoleIds.filter((id) => id !== roleId);
    }
  }
  // This function opens the delete modal
  openDeleteModal() {
    if (!this.canDeleteUserAccess) {
      this.alertService.error("You do not have permission to delete roles.", this.options);
      return;
    }
    if (!this.allRoles || this.allRoles.length === 0) {
      this.alertService.error("No roles to delete.", this.options);
      return;
    }
    if (!this.selectedRoleIds || this.selectedRoleIds.length === 0) {
      this.alertService.error("Please select at least one role to delete.", this.options);
      return;
    } else {
      this.isDeleteModalOpen = true;
    }
  }
  // This function closes the delete modal
  closeDeleteModal() {
    this.isDeleteModalOpen = false;
  }
  deleteSelectedRoles() {
    this.isDeleteModalOpen = false;
    if (this.selectedRoleIds.length === 0) {
      this.alertService.error("Please select at least one role to delete.", this.options);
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
          id: this.selectedRoleIds
        }
      }
    };
    this.loaderService.emitLoading();
    this.roleListingService.deleteRole(jsonObj).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp.success === 1) {
        this.alertService.success("Roles deleted successfully!", this.options);
        this.selectedRoleIds = [];
        this.getAllRoles();
      } else if (resp.success === 0 && resp.status_code === 200) {
        this.alertService.error(resp.message, this.options);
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
  static \u0275fac = function RoleListingComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RoleListingComponent)(\u0275\u0275directiveInject(RoleListingService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(LoaderService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RoleListingComponent, selectors: [["app-role-listing"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 30, vars: 8, consts: [[1, "main"], [1, "centered-container"], [1, "container", "role"], [2, "display", "flex", "justify-content", "space-between"], [1, "fw-semibold", 2, "background-color", "#800020", "font-weight", "500", "color", "white", "padding", "10px 20px", "border-radius", "5px", "font-size", "14px", "border", "none", 3, "click", "disabled"], [1, "fw-semibold", 2, "background-color", "#800020", "color", "white", "padding", "10px 20px", "border-radius", "5px", "font-size", "14px", "border", "none", 3, "click", "disabled"], [1, "table", 2, "margin-top", "3%"], ["type", "checkbox", "disabled", ""], [2, "text-align", "start"], ["style", "background-color: white;", 4, "ngFor", "ngForOf"], [4, "ngIf"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center;", 4, "ngIf"], [2, "background-color", "white"], [2, "text-align", "center"], ["type", "checkbox", 3, "change", "id", "name", "value", "disabled"], ["title", "View", 1, "fa", "fa-eye", "me-3", 2, "color", "#800020", "cursor", "pointer", 3, "click"], ["title", "Edit", 1, "fa", "fa-pen-to-square", 2, "color", "#800020", "cursor", "pointer", 3, "click"], ["colspan", "5", 1, "text-center"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center"], [2, "background", "white", "padding", "30px", "border-radius", "15px", "width", "450px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [2, "margin-bottom", "10px", "font-size", "20px", "font-weight", "bold"], [2, "font-size", "16px", "margin-bottom", "20px"], [2, "display", "flex", "justify-content", "space-around"], [2, "padding", "12px", "background", "#E1E2EB", "color", "black", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"], [2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"]], template: function RoleListingComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 1)(3, "div", 2)(4, "div", 3)(5, "button", 4);
      \u0275\u0275listener("click", function RoleListingComponent_Template_button_click_5_listener() {
        return ctx.openDeleteModal();
      });
      \u0275\u0275text(6, " Delete Selected ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "button", 5);
      \u0275\u0275listener("click", function RoleListingComponent_Template_button_click_7_listener() {
        return ctx.toggleAddRole();
      });
      \u0275\u0275text(8, " Add Role ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "table", 6)(10, "thead")(11, "tr")(12, "th");
      \u0275\u0275element(13, "input", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "th", 8);
      \u0275\u0275text(15, "Role Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "th");
      \u0275\u0275text(17, "Active");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "th");
      \u0275\u0275text(19, "Action");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(20, "tbody");
      \u0275\u0275template(21, RoleListingComponent_tr_21_Template, 10, 14, "tr", 9)(22, RoleListingComponent_tr_22_Template, 3, 0, "tr", 10);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "div", 11)(24, "button", 12);
      \u0275\u0275listener("click", function RoleListingComponent_Template_button_click_24_listener() {
        return ctx.previousPage();
      });
      \u0275\u0275text(25, " Previous ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "input", 13);
      \u0275\u0275twoWayListener("ngModelChange", function RoleListingComponent_Template_input_ngModelChange_26_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.currentPage, $event) || (ctx.currentPage = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "button", 12);
      \u0275\u0275listener("click", function RoleListingComponent_Template_button_click_27_listener() {
        return ctx.nextPage();
      });
      \u0275\u0275text(28, " Next ");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(29, RoleListingComponent_div_29_Template, 11, 0, "div", 14);
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", !ctx.canDeleteUserAccess);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", !ctx.canAddUserAccess);
      \u0275\u0275advance(14);
      \u0275\u0275property("ngForOf", ctx.allRoles);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.allRoles.length === 0);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.currentPage === 1);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("ngModel", ctx.currentPage);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.currentPage === ctx.totalPages);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.isDeleteModalOpen);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, ReactiveFormsModule, DefaultValueAccessor, NgControlStatus, AlertsComponent, FormsModule, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.role[_ngcontent-%COMP%] {\n}\n.role[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #F2F2F2;\n  color: #800020;\n  text-align: center;\n  border-bottom: 2px solid #dee2e6;\n}\n.role[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 14px;\n}\n.role[_ngcontent-%COMP%]   .table[_ngcontent-%COMP%] {\n  border: 1px solid #dedede;\n}\n.role[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  accent-color: #800020;\n}\n.role[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.role[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  float: right;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n/*# sourceMappingURL=role-listing.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RoleListingComponent, { className: "RoleListingComponent", filePath: "src\\app\\user-access\\role-listing\\role-listing.component.ts", lineNumber: 24 });
})();

// src/app/user-access/role-listing/role-listing-routing.module.ts
var routes = [{ path: "role-list", component: RoleListingComponent }];
var RoleListingRoutingModule = class _RoleListingRoutingModule {
  static \u0275fac = function RoleListingRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RoleListingRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _RoleListingRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/user-access/role-listing/role-listing.module.ts
var RoleListingModule = class _RoleListingModule {
  static \u0275fac = function RoleListingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RoleListingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _RoleListingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    RoleListingRoutingModule
  ] });
};
export {
  RoleListingModule
};
//# sourceMappingURL=chunk-4CWRYYZ4.js.map
