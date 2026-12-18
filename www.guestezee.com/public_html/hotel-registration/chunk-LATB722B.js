import {
  FirestoreListenerService
} from "./chunk-4RXEXRQJ.js";
import {
  StaffListingService
} from "./chunk-RNKRYWAI.js";
import "./chunk-VJ7FPPXV.js";
import {
  PermissionService
} from "./chunk-FLXFRSRE.js";
import {
  StaffService
} from "./chunk-EHD75IIW.js";
import "./chunk-FHYLZMO2.js";
import "./chunk-ZSFAFRC2.js";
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
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-RCNFPG3S.js";
import {
  __async
} from "./chunk-QAWDIRWS.js";

// src/app/user-access/staff-listing/staff-listing.component.ts
function StaffListingComponent_tr_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 15)(1, "td", 16)(2, "input", 17);
    \u0275\u0275listener("change", function StaffListingComponent_tr_27_Template_input_change_2_listener($event) {
      const staff_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleSelection($event, staff_r2.id));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "td", 16);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 16);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 16);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 16);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 16);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 16)(14, "i", 18);
    \u0275\u0275listener("click", function StaffListingComponent_tr_27_Template_i_click_14_listener() {
      const staff_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.viewStaff(staff_r2.id));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "i", 19);
    \u0275\u0275listener("click", function StaffListingComponent_tr_27_Template_i_click_15_listener() {
      const staff_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setInitialValues(staff_r2.id));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const staff_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("id", staff_r2.full_name)("name", staff_r2.full_name)("value", staff_r2.full_name)("checked", ctx_r2.selectedStaffIds.includes(staff_r2.id))("disabled", !ctx_r2.canDeleteUserAccess);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(staff_r2.staff_employee_number);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(staff_r2.full_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(staff_r2.phone_number);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.getRoomLabels(staff_r2));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (staff_r2.hierarchy == null ? null : staff_r2.hierarchy.length) ? (staff_r2.hierarchy[0] == null ? null : staff_r2.hierarchy[0].designation) + " - " + (staff_r2.hierarchy[0] == null ? null : staff_r2.hierarchy[0].department) + (staff_r2.hierarchy.length > 1 ? ", ..." : "") : "N/A", "");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("opacity", ctx_r2.canReadUserAccess ? 1 : 0.4)("cursor", ctx_r2.canReadUserAccess ? "pointer" : "not-allowed");
    \u0275\u0275advance();
    \u0275\u0275styleProp("opacity", ctx_r2.canEditUserAccess ? 1 : 0.4)("cursor", ctx_r2.canEditUserAccess ? "pointer" : "not-allowed");
  }
}
function StaffListingComponent_tr_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 20);
    \u0275\u0275text(2, "No staff found");
    \u0275\u0275elementEnd()();
  }
}
function StaffListingComponent_div_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 22)(2, "h2", 23);
    \u0275\u0275text(3, "Are you sure you want to delete?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 24);
    \u0275\u0275text(5, "This action cannot be undone.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 25)(7, "button", 26);
    \u0275\u0275listener("click", function StaffListingComponent_div_35_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDeleteModal());
    });
    \u0275\u0275text(8, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 27);
    \u0275\u0275listener("click", function StaffListingComponent_div_35_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.deleteSelectedStaves());
    });
    \u0275\u0275text(10, " Delete ");
    \u0275\u0275elementEnd()()()();
  }
}
function StaffListingComponent_div_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 28)(2, "h2", 23);
    \u0275\u0275text(3, "Staff member holds a higher position. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 29);
    \u0275\u0275text(5, " Move the staff under this member to another member and delete.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 30)(7, "button", 31);
    \u0275\u0275listener("click", function StaffListingComponent_div_36_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDeleteStaffModal());
    });
    \u0275\u0275text(8, "OK");
    \u0275\u0275elementEnd()()()();
  }
}
function StaffListingComponent_div_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 33)(2, "p", 34);
    \u0275\u0275text(3, "New task from the guest");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 25)(5, "button", 35);
    \u0275\u0275listener("click", function StaffListingComponent_div_37_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.navigateToTaskManagement());
    });
    \u0275\u0275text(6, " Ok ");
    \u0275\u0275elementEnd()()()();
  }
}
var StaffListingComponent = class _StaffListingComponent {
  alertService;
  routeUrl;
  staffListingService;
  localStorageService;
  firestoreListenerService;
  staffService;
  hotelenrollmentservice;
  loaderService;
  permissionService;
  selectedStaffIds = [];
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  isDeleteModalOpen = false;
  isDeleteStaffModalOpen = false;
  staves = [];
  allStaves = [];
  isApiModal = false;
  currentPage = 1;
  pageSize = 10;
  // Show 10 roles per page
  totalStaves = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  hotelId;
  memberId;
  constructor(alertService, routeUrl, staffListingService, localStorageService, firestoreListenerService, staffService, hotelenrollmentservice, loaderService, permissionService) {
    this.alertService = alertService;
    this.routeUrl = routeUrl;
    this.staffListingService = staffListingService;
    this.localStorageService = localStorageService;
    this.firestoreListenerService = firestoreListenerService;
    this.staffService = staffService;
    this.hotelenrollmentservice = hotelenrollmentservice;
    this.loaderService = loaderService;
    this.permissionService = permissionService;
  }
  ngOnInit() {
    this.firestoreListenerService.listenToHitServiceChange();
    this.firestoreListenerService.hitServiceChanged$.subscribe((changed) => {
      if (changed) {
        this.isApiModal = true;
        this.firestoreListenerService.resetHitServiceChangeFlag();
      }
    });
    this.hotelId = Number(this.localStorageService.get("UserId"));
    this.getCustomerById().then(() => {
      this.getAllStaves();
    }).catch((err) => {
      console.error("Error in getting customer by ID:", err);
    });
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
  getCustomerById() {
    return new Promise((resolve, reject) => {
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // Newly added for getting member id for customer type
            "customer_member_id": this.localStorageService.get("MemberId")
            // "id": this.hotelId
          }
        }
      };
      this.loaderService.emitLoading();
      this.hotelenrollmentservice.getLoginCustomerById(requestBody).subscribe((resp) => {
        if (resp) {
          const customerdata = resp.result.data[0];
          this.memberId = customerdata.customer_member_id;
          resolve();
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
        reject(err);
      });
    });
  }
  getAllStaves() {
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": {
          "member_id": this.localStorageService.get("MemberId")
        },
        "pagination": true,
        "sorting": true,
        "sortingDetails": {
          "id": -1
        }
      }
    };
    this.loaderService.emitLoading();
    this.staffListingService.getAllStaves(requestBody).subscribe({
      next: (response) => {
        this.loaderService.emitComplete();
        if (response?.success) {
          this.staves = response.result.data;
          this.allStaves = response.result.data;
          this.totalStaves = this.staves.length;
          this.totalPages = Math.ceil(this.totalStaves / this.pageSize);
          this.updatePaginatedStaves();
        } else {
        }
      },
      error: (err) => {
        this.loaderService.emitComplete();
      }
    });
  }
  updatePaginatedStaves() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allStaves = this.staves.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedStaves();
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedStaves();
    }
  }
  toggleSelection(event, staffId) {
    if (event.target.checked) {
      this.selectedStaffIds.push(staffId);
    } else {
      this.selectedStaffIds = this.selectedStaffIds.filter((id) => id !== staffId);
    }
  }
  // To navigate to role page with id
  setInitialValues(staffId) {
    if (!this.canEditUserAccess)
      return;
    this.localStorageService.set("isFirstStaff", false);
    this.routeUrl.navigate(["/staff", staffId]);
  }
  viewStaff(staffId) {
    if (!this.canReadUserAccess)
      return;
    this.localStorageService.set("isFirstStaff", false);
    this.routeUrl.navigate(["/staff", staffId], { state: { mode: "view" } });
  }
  openDeleteModal() {
    if (!this.canDeleteUserAccess) {
      this.alertService.error("You do not have permission to delete staff.", this.options);
      return;
    }
    const blockedStaffIds = this.allStaves.filter((staff) => staff.higher_level_officer && this.selectedStaffIds.includes(staff.higher_level_officer.id)).map((staff) => staff.higher_level_officer.id);
    if (this.selectedStaffIds.length == 0) {
      this.alertService.error("Please select at least one staff to delete.", this.options);
    } else {
      this.isDeleteModalOpen = true;
    }
  }
  // This function closes the delete modal
  closeDeleteModal() {
    this.selectedStaffIds = [];
    this.isDeleteModalOpen = false;
  }
  closeDeleteStaffModal() {
    this.selectedStaffIds = [];
    this.isDeleteStaffModalOpen = false;
  }
  deleteSelectedStaves() {
    this.isDeleteModalOpen = false;
    if (this.selectedStaffIds.length === 0) {
      this.alertService.error("Please select at least one staff to delete.", this.options);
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
          id: this.selectedStaffIds
        }
      }
    };
    this.loaderService.emitLoading();
    this.staffListingService.deleteStaff(jsonObj).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp.success === 0 && resp.status_code === 200 && resp.message === "Record not deleted") {
        this.isDeleteStaffModalOpen = true;
        this.selectedStaffIds = [];
        return;
      }
      if (resp.success === 1) {
        this.alertService.success("Staff deleted successfully!", this.options);
        this.selectedStaffIds = [];
        this.getAllStaves();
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
  navigateToTaskManagement() {
    this.isApiModal = false;
    this.routeUrl.navigate(["/task-management"]);
  }
  // To navigate to role page with id
  // toggleAddStaff() {
  //   this.routeUrl.navigate(['/staff']);
  // }
  // To handle first staff creation
  toggleAddStaff() {
    return __async(this, null, function* () {
      if (!this.allStaves || this.allStaves.length === 0) {
        yield this.staffService.getDefaultHierarchyForFirstStaff();
      } else {
        this.staffService.defaultHierarchy = null;
        this.staffService.isFirstStaff = false;
        this.localStorageService.set("isFirstStaff", this.staffService.isFirstStaff);
      }
      this.routeUrl.navigate(["/staff"]);
    });
  }
  getRoomLabels(staff) {
    if (!staff.room_no || staff.room_no.length === 0) {
      return "";
    }
    return staff.room_no.map((r) => r.label).join(", ");
  }
  static \u0275fac = function StaffListingComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffListingComponent)(\u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(StaffListingService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(FirestoreListenerService), \u0275\u0275directiveInject(StaffService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(PermissionService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StaffListingComponent, selectors: [["app-staff-listing"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 38, vars: 10, consts: [[1, "main"], [1, "centered-container"], [1, "container", "staff"], [2, "display", "flex", "justify-content", "space-between"], [1, "fw-semibold", 2, "background-color", "#800020", "font-weight", "500", "color", "white", "padding", "10px 20px", "border-radius", "5px", "font-size", "14px", "border", "none", 3, "click", "disabled"], [1, "fw-semibold", 2, "background-color", "#800020", "color", "white", "padding", "10px 20px", "border-radius", "5px", "font-size", "14px", "border", "none", 3, "click", "disabled"], [1, "table", 2, "margin-top", "3%"], ["type", "checkbox", "disabled", ""], ["style", "background-color: white;", 4, "ngFor", "ngForOf"], [4, "ngIf"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center;", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 1050", 4, "ngIf"], [2, "background-color", "white"], [2, "text-align", "center"], ["type", "checkbox", 2, "cursor", "pointer", 3, "change", "id", "name", "value", "checked", "disabled"], ["title", "View", 1, "fa", "fa-eye", "me-3", 2, "color", "#800020", "cursor", "pointer", 3, "click"], ["title", "Edit", 1, "fa", "fa-pen-to-square", 2, "color", "#800020", "cursor", "pointer", 3, "click"], ["colspan", "7", 1, "text-center"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center"], [2, "background", "white", "padding", "30px", "border-radius", "15px", "width", "450px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [2, "margin-bottom", "10px", "font-size", "20px", "font-weight", "bold"], [2, "font-size", "16px", "margin-bottom", "20px"], [2, "display", "flex", "justify-content", "space-around"], [2, "padding", "12px", "background", "#E1E2EB", "color", "black", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"], [2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"], [2, "background", "white", "padding", "25px", "border-radius", "15px", "width", "500px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [2, "font-size", "16px", "margin-bottom", "10px"], [1, "modal-actions"], [1, "cancel-btn", 2, "padding", "5px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "20%", "border-radius", "8px", 3, "click"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center", "z-index", "1050"], [2, "background", "white", "padding", "20px", "border-radius", "15px", "width", "25%", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [1, "fw-bold", 2, "font-size", "18px", "margin-bottom", "10px"], [2, "padding", "5px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "30%", "border-radius", "8px", 3, "click"]], template: function StaffListingComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 1)(3, "div", 2)(4, "div", 3)(5, "button", 4);
      \u0275\u0275listener("click", function StaffListingComponent_Template_button_click_5_listener() {
        return ctx.openDeleteModal();
      });
      \u0275\u0275text(6, " Delete Selected ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "button", 5);
      \u0275\u0275listener("click", function StaffListingComponent_Template_button_click_7_listener() {
        return ctx.toggleAddStaff();
      });
      \u0275\u0275text(8, " Add Staff ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "table", 6)(10, "thead")(11, "tr")(12, "th");
      \u0275\u0275element(13, "input", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "th");
      \u0275\u0275text(15, "Employee Id");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "th");
      \u0275\u0275text(17, "Staff Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "th");
      \u0275\u0275text(19, "Phone Number");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "th");
      \u0275\u0275text(21, "Room No");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "th");
      \u0275\u0275text(23, "Hierarchy Level");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "th");
      \u0275\u0275text(25, "Action");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(26, "tbody");
      \u0275\u0275template(27, StaffListingComponent_tr_27_Template, 16, 18, "tr", 8)(28, StaffListingComponent_tr_28_Template, 3, 0, "tr", 9);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "div", 10)(30, "button", 11);
      \u0275\u0275listener("click", function StaffListingComponent_Template_button_click_30_listener() {
        return ctx.previousPage();
      });
      \u0275\u0275text(31, " Previous ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "input", 12);
      \u0275\u0275twoWayListener("ngModelChange", function StaffListingComponent_Template_input_ngModelChange_32_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.currentPage, $event) || (ctx.currentPage = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "button", 11);
      \u0275\u0275listener("click", function StaffListingComponent_Template_button_click_33_listener() {
        return ctx.nextPage();
      });
      \u0275\u0275text(34, " Next ");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(35, StaffListingComponent_div_35_Template, 11, 0, "div", 13)(36, StaffListingComponent_div_36_Template, 9, 0, "div", 13)(37, StaffListingComponent_div_37_Template, 7, 0, "div", 14);
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", !ctx.canDeleteUserAccess);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", !ctx.canAddUserAccess);
      \u0275\u0275advance(20);
      \u0275\u0275property("ngForOf", ctx.allStaves);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.allStaves.length === 0);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.currentPage === 1);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("ngModel", ctx.currentPage);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.currentPage === ctx.totalPages);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.isDeleteModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isDeleteStaffModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isApiModal);
    }
  }, dependencies: [AlertsComponent, CommonModule, NgForOf, NgIf, ReactiveFormsModule, DefaultValueAccessor, NgControlStatus, FormsModule, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px 0px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.staff[_ngcontent-%COMP%] {\n}\n.staff[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #F2F2F2;\n  color: #800020;\n  text-align: center;\n  border-bottom: 2px solid #dee2e6;\n}\n.staff[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 14px;\n}\n.staff[_ngcontent-%COMP%]   .table[_ngcontent-%COMP%] {\n  border: 1px solid #dedede;\n}\n.staff[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  accent-color: #800020;\n}\n.staff[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.staff[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  float: right;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n/*# sourceMappingURL=staff-listing.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StaffListingComponent, { className: "StaffListingComponent", filePath: "src\\app\\user-access\\staff-listing\\staff-listing.component.ts", lineNumber: 24 });
})();

// src/app/user-access/staff-listing/staff-listing-routing.module.ts
var routes = [
  { path: "staff-list", component: StaffListingComponent }
];
var StaffListingRoutingModule = class _StaffListingRoutingModule {
  static \u0275fac = function StaffListingRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffListingRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _StaffListingRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/user-access/staff-listing/staff-listing.module.ts
var StaffListingModule = class _StaffListingModule {
  static \u0275fac = function StaffListingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffListingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _StaffListingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    StaffListingRoutingModule
  ] });
};
export {
  StaffListingModule
};
//# sourceMappingURL=chunk-LATB722B.js.map
