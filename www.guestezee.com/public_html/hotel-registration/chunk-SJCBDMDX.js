import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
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
  DomSanitizer,
  HttpClient,
  HttpHeaders,
  NgForOf,
  NgIf,
  Observable,
  Router,
  RouterModule,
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
  ɵɵsanitizeResourceUrl,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-RCNFPG3S.js";
import {
  __async
} from "./chunk-QAWDIRWS.js";

// src/app/guests/guests-list.service.ts
var GuestsListService = class _GuestsListService {
  http;
  authTokenService;
  router;
  constructor(http, authTokenService, router) {
    this.http = http;
    this.authTokenService = authTokenService;
    this.router = router;
  }
  getAllGuests(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_ALL_GUESTS, jsonObj, {
        headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
      });
    }
  }
  static \u0275fac = function GuestsListService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GuestsListService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _GuestsListService, factory: _GuestsListService.\u0275fac, providedIn: "root" });
};

// src/app/guests/guests-list.component.ts
function GuestsListComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "div", 15)(2, "div", 16)(3, "span", 17);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 18);
    \u0275\u0275text(6, "Loading guests list...");
    \u0275\u0275elementEnd()()();
  }
}
function GuestsListComponent_div_13_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 23);
    \u0275\u0275text(2, "No guests found");
    \u0275\u0275elementEnd()();
  }
}
function GuestsListComponent_div_13_tr_16_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function GuestsListComponent_div_13_tr_16_button_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const guest_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.viewKyc(guest_r2.kyc_document));
    });
    \u0275\u0275text(1, " View KYC ");
    \u0275\u0275elementEnd();
  }
}
function GuestsListComponent_div_13_tr_16_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1, "No Document");
    \u0275\u0275elementEnd();
  }
}
function GuestsListComponent_div_13_tr_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 24);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275template(10, GuestsListComponent_div_13_tr_16_button_10_Template, 2, 0, "button", 25)(11, GuestsListComponent_div_13_tr_16_span_11_Template, 2, 0, "span", 26);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const guest_r2 = ctx.$implicit;
    const i_r4 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", (ctx_r2.currentPage - 1) * ctx_r2.pageSize + i_r4 + 1, ".");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", guest_r2.First_Name, " ", guest_r2.Last_Name, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(guest_r2.Mobile || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(guest_r2.Email || "-");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", guest_r2.kyc_document);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !guest_r2.kyc_document);
  }
}
function GuestsListComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "table", 20)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "S.No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Guest Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Mobile");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th");
    \u0275\u0275text(11, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "KYC Document");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275template(15, GuestsListComponent_div_13_tr_15_Template, 3, 0, "tr", 21)(16, GuestsListComponent_div_13_tr_16_Template, 12, 7, "tr", 22);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275property("ngIf", ctx_r2.allGuests.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.allGuests);
  }
}
function GuestsListComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29)(1, "button", 30);
    \u0275\u0275listener("click", function GuestsListComponent_div_14_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.previousPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 31);
    \u0275\u0275twoWayListener("ngModelChange", function GuestsListComponent_div_14_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.currentPage, $event) || (ctx_r2.currentPage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 32);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 30);
    \u0275\u0275listener("click", function GuestsListComponent_div_14_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextPage());
    });
    \u0275\u0275text(7, " Next ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.currentPage);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("of ", ctx_r2.totalPages, "");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === ctx_r2.totalPages);
  }
}
function GuestsListComponent_div_15_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 15)(2, "div", 43)(3, "span", 17);
    \u0275\u0275text(4, "Loading document...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 44);
    \u0275\u0275text(6, "Preparing Document Preview...");
    \u0275\u0275elementEnd()()();
  }
}
function GuestsListComponent_div_15_iframe_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "iframe", 45);
    \u0275\u0275listener("load", function GuestsListComponent_div_15_iframe_10_Template_iframe_load_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onDocumentLoad());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r2.selectedKycUrl, \u0275\u0275sanitizeResourceUrl);
  }
}
function GuestsListComponent_div_15_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 46)(1, "img", 47);
    \u0275\u0275listener("load", function GuestsListComponent_div_15_div_11_Template_img_load_1_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onDocumentLoad());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r2.originalKycUrl, \u0275\u0275sanitizeUrl);
  }
}
function GuestsListComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 34);
    \u0275\u0275listener("click", function GuestsListComponent_div_15_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 35)(3, "h4");
    \u0275\u0275text(4, "KYC Document Preview");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 36)(6, "button", 37);
    \u0275\u0275listener("click", function GuestsListComponent_div_15_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeKycModal());
    });
    \u0275\u0275text(7, "\xD7");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 38);
    \u0275\u0275template(9, GuestsListComponent_div_15_div_9_Template, 7, 0, "div", 39)(10, GuestsListComponent_div_15_iframe_10_Template, 1, 1, "iframe", 40)(11, GuestsListComponent_div_15_div_11_Template, 2, 1, "div", 41);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275property("ngIf", ctx_r2.isDocumentLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.isKycPdf);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.isKycPdf);
  }
}
var GuestsListComponent = class _GuestsListComponent {
  guestsListService;
  alertsService;
  router;
  localService;
  hotelListService;
  domSanitizer;
  isLoading = false;
  guests = [];
  masterGuests = [];
  allGuests = [];
  // current page data
  currentPage = 1;
  pageSize = 10;
  totalGuests = 0;
  totalPages = 0;
  searchQuery = "";
  selectedKycUrl = null;
  originalKycUrl = "";
  isKycPdf = false;
  isKycModalOpen = false;
  isDocumentLoading = false;
  memberId = "";
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  constructor(guestsListService, alertsService, router, localService, hotelListService, domSanitizer) {
    this.guestsListService = guestsListService;
    this.alertsService = alertsService;
    this.router = router;
    this.localService = localService;
    this.hotelListService = hotelListService;
    this.domSanitizer = domSanitizer;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      const customerType = this.localService.get("CustomerType");
      if (customerType === "Staff") {
        const staffData = JSON.parse(this.localService.get("StaffData") || "{}");
        this.memberId = staffData.member_id;
        this.getGuestsList(this.memberId);
      } else {
        const userId = this.localService.get("UserId");
        try {
          const customerData = yield this.getCustomerById(userId);
          if (customerData) {
            if (customerData.member_id) {
              this.memberId = customerData.member_id;
            } else {
              this.memberId = customerData.customer_member_id;
            }
          } else {
            this.memberId = this.localService.get("MemberId");
          }
        } catch (error) {
          console.error("Error fetching customer details:", error);
          this.memberId = this.localService.get("MemberId");
        }
        this.getGuestsList(this.memberId);
      }
    });
  }
  ngOnDestroy() {
    document.body.style.overflow = "";
  }
  getCustomerById(userId) {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          id: Number(userId)
        }
      }
    };
    return new Promise((resolve) => {
      this.hotelListService.getSignupAllCustomers(requestBody).subscribe({
        next: (resp) => {
          if (resp.success === 1 && resp.status_code === 200 && resp.result?.data?.length > 0) {
            resolve(resp.result.data[0]);
          } else {
            resolve(null);
          }
        },
        error: () => {
          resolve(null);
        }
      });
    });
  }
  getGuestsList(memberId) {
    this.isLoading = true;
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: memberId
        }
      }
    };
    this.guestsListService.getAllGuests(requestBody).subscribe({
      next: (resp) => {
        if (resp && resp.success === 1 && resp.status_code === 200) {
          this.masterGuests = resp.result.data || [];
          this.applyFilters();
        } else {
          this.masterGuests = [];
          this.applyFilters();
          if (resp && resp.message) {
          }
        }
        this.isLoading = false;
      },
      error: (err) => {
        if (err.error?.statusCode === 403) {
          this.alertsService.error("Session Time Out! Please login Again", this.options);
          this.router.navigate([`/login`], { skipLocationChange: false });
        } else if (err.error?.message) {
          this.alertsService.error(err.error.message, this.options);
        } else {
          this.alertsService.error("Failed to load guests data. Please try again later.", this.options);
        }
        this.isLoading = false;
      }
    });
  }
  applyFilters() {
    const search = this.searchQuery.trim().toLowerCase();
    this.guests = this.masterGuests.filter((guest) => {
      let matchesSearch = true;
      if (search) {
        const firstName = (guest.First_Name || "").toLowerCase();
        const lastName = (guest.Last_Name || "").toLowerCase();
        const email = (guest.Email || "").toLowerCase();
        const mobile = (guest.Mobile || "").toLowerCase();
        matchesSearch = firstName.includes(search) || lastName.includes(search) || email.includes(search) || mobile.includes(search);
      }
      return matchesSearch;
    });
    this.totalGuests = this.guests.length;
    this.totalPages = Math.ceil(this.totalGuests / this.pageSize);
    this.currentPage = 1;
    this.updatePaginatedGuests();
  }
  updatePaginatedGuests() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allGuests = this.guests.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedGuests();
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedGuests();
    }
  }
  viewKyc(url) {
    this.isDocumentLoading = true;
    this.originalKycUrl = url;
    const lowercaseUrl = url.toLowerCase();
    if (lowercaseUrl.includes(".pdf")) {
      this.isKycPdf = true;
      const googleDocsUrl = `https://docs.google.com/gview?url=${encodeURIComponent(url)}&embedded=true`;
      this.selectedKycUrl = this.domSanitizer.bypassSecurityTrustResourceUrl(googleDocsUrl);
    } else {
      this.isKycPdf = false;
      this.selectedKycUrl = this.domSanitizer.bypassSecurityTrustResourceUrl(url);
    }
    this.isKycModalOpen = true;
    document.body.style.overflow = "hidden";
  }
  onDocumentLoad() {
    this.isDocumentLoading = false;
  }
  exportGuests() {
    if (!this.guests.length) {
      this.alertsService.error("No guests to export.", this.options);
      return;
    }
    const headers = ["S.No", "Guest Name", "Mobile", "Email", "KYC Document"];
    const rows = this.guests.map((guest, index) => [
      String(index + 1),
      `${guest.First_Name || ""} ${guest.Last_Name || ""}`.trim(),
      guest.Mobile || "",
      guest.Email || "",
      guest.kyc_document || ""
    ]);
    const escapeXml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const headerXml = headers.map((header) => `<Cell><Data ss:Type="String">${escapeXml(header)}</Data></Cell>`).join("");
    const bodyXml = rows.map((row) => `<Row>${row.map((cell) => `<Cell><Data ss:Type="String">${escapeXml(cell)}</Data></Cell>`).join("")}</Row>`).join("");
    const workbook = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Worksheet ss:Name="Guests">
  <Table>
   <Row>${headerXml}</Row>
   ${bodyXml}
  </Table>
 </Worksheet>
</Workbook>`;
    const blob = new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "guests-list.xls";
    link.click();
    URL.revokeObjectURL(url);
  }
  closeKycModal() {
    this.selectedKycUrl = null;
    this.originalKycUrl = "";
    this.isKycModalOpen = false;
    this.isDocumentLoading = false;
    document.body.style.overflow = "";
  }
  static \u0275fac = function GuestsListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GuestsListComponent)(\u0275\u0275directiveInject(GuestsListService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(HotelListService), \u0275\u0275directiveInject(DomSanitizer));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GuestsListComponent, selectors: [["app-guests-list"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 16, vars: 6, consts: [[1, "main"], [1, "centered-container"], [1, "container", "user", "p-0"], [2, "display", "flex", "justify-content", "flex-end", "align-items", "center", "gap", "12px", "margin-bottom", "20px"], ["type", "button", 1, "export-btn", 3, "click", "disabled"], [1, "fas", "fa-file-excel"], [1, "d-flex", "align-items-center", 2, "border-radius", "10px", "box-shadow", "0 0 5px rgba(0, 0, 0, 0.2)", "width", "25%"], ["type", "text", "placeholder", "Search by name, mobile, email...", 1, "form-control", "border-0", "bg-white", 2, "box-shadow", "none", "color", "black", "font-size", "14px", 3, "ngModelChange", "input", "ngModel"], [1, "px-2"], [1, "fas", "fa-search", 2, "color", "gray", "font-size", "15px"], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], ["class", "pagination-container", 4, "ngIf"], ["class", "view-modal-backdrop", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "table-responsive"], [1, "table", "align-middle"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["colspan", "8", 1, "text-center", "text-muted", "py-2"], [1, "fw-semibold"], ["type", "button", "class", "kyc-badge border-0", 3, "click", 4, "ngIf"], ["class", "kyc-badge no-document", 4, "ngIf"], ["type", "button", 1, "kyc-badge", "border-0", 3, "click"], [1, "kyc-badge", "no-document"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], [1, "text-muted", 2, "font-size", "13px"], [1, "view-modal-backdrop"], [1, "view-modal-content", 2, "width", "80% !important", "max-width", "1000px", "height", "85vh", "display", "flex", "flex-direction", "column", 3, "click"], [1, "view-modal-header"], [2, "display", "flex", "align-items", "center", "gap", "15px"], ["type", "button", 1, "close-btn", 3, "click"], [1, "view-modal-body", 2, "flex", "1", "padding", "10px", "display", "flex", "flex-direction", "column", "overflow", "hidden", "background-color", "#f7f7f7", "position", "relative"], ["class", "d-flex justify-content-center align-items-center", "style", "position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(247, 247, 247, 0.85); z-index: 10;", 4, "ngIf"], ["style", "width: 100%; height: 100%; border: none; flex: 1; border-radius: 8px;", 3, "src", "load", 4, "ngIf"], ["style", "width: 100%; height: 100%; overflow: auto; display: flex; align-items: center; justify-content: center;", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "position", "absolute", "top", "0", "left", "0", "right", "0", "bottom", "0", "background", "rgba(247, 247, 247, 0.85)", "z-index", "10"], ["role", "status", 1, "spinner-border", 2, "color", "#800020", "width", "3rem", "height", "3rem"], [1, "mt-3", "text-muted", "fw-semibold", 2, "font-size", "13px"], [2, "width", "100%", "height", "100%", "border", "none", "flex", "1", "border-radius", "8px", 3, "load", "src"], [2, "width", "100%", "height", "100%", "overflow", "auto", "display", "flex", "align-items", "center", "justify-content", "center"], [2, "max-width", "100%", "max-height", "100%", "object-fit", "contain", "border-radius", "8px", "box-shadow", "0 4px 10px rgba(0,0,0,0.1)", 3, "load", "src"]], template: function GuestsListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 1)(3, "div", 2)(4, "div", 3)(5, "button", 4);
      \u0275\u0275listener("click", function GuestsListComponent_Template_button_click_5_listener() {
        return ctx.exportGuests();
      });
      \u0275\u0275element(6, "i", 5);
      \u0275\u0275text(7, " Export ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "div", 6)(9, "input", 7);
      \u0275\u0275twoWayListener("ngModelChange", function GuestsListComponent_Template_input_ngModelChange_9_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.searchQuery, $event) || (ctx.searchQuery = $event);
        return $event;
      });
      \u0275\u0275listener("input", function GuestsListComponent_Template_input_input_9_listener() {
        return ctx.applyFilters();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "span", 8);
      \u0275\u0275element(11, "i", 9);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(12, GuestsListComponent_div_12_Template, 7, 0, "div", 10)(13, GuestsListComponent_div_13_Template, 17, 2, "div", 11)(14, GuestsListComponent_div_14_Template, 8, 4, "div", 12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(15, GuestsListComponent_div_15_Template, 12, 3, "div", 13);
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", ctx.isLoading || ctx.guests.length === 0);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.searchQuery);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading && ctx.totalGuests > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isKycModalOpen && ctx.selectedKycUrl);
    }
  }, dependencies: [AlertsComponent, CommonModule, NgForOf, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.table-responsive[_ngcontent-%COMP%] {\n  border: 1px solid #dee2e6;\n  border-radius: 12px;\n  overflow: hidden;\n  margin-top: 20px;\n}\ntable[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-bottom: 0;\n}\ntable[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #F2F2F2;\n  color: #800020;\n  text-align: center;\n  font-size: 14px;\n  font-weight: 600;\n  padding: 5px 10px;\n  border-bottom: 2px solid #dee2e6;\n}\ntable[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  transition: background-color 0.2s;\n}\ntable[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background-color: #fcfcfc;\n}\ntable[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 13px;\n  text-align: center;\n  font-weight: 500;\n  padding: 5px 10px;\n  color: #333;\n  vertical-align: middle;\n}\n.kyc-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 6px 12px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 600;\n  text-decoration: none;\n  background-color: #800020;\n  color: white;\n  border: 1px solid #800020;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.kyc-badge[_ngcontent-%COMP%]:hover {\n  background-color: #9e0029;\n  border-color: #9e0029;\n  color: white;\n}\n.kyc-badge.no-document[_ngcontent-%COMP%] {\n  background-color: #f5f5f5;\n  color: #999;\n  border: 1px solid #d9d9d9;\n  cursor: not-allowed;\n}\n.export-btn[_ngcontent-%COMP%] {\n  background-color: #800020;\n  color: white;\n  border: none;\n  border-radius: 8px;\n  padding: 8px 16px;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  white-space: nowrap;\n}\n.export-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #cccccc;\n  cursor: not-allowed;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: end;\n  gap: 8px;\n  margin-top: 20px;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 35px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n  transition: background-color 0.2s;\n}\n.pagination-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: #e9ecef;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n.view-modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 1050;\n}\n.view-modal-content[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  width: 600px;\n  max-width: 90%;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);\n  animation: _ngcontent-%COMP%_zoomIn 0.2s ease-out;\n}\n.view-modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 24px;\n  border-bottom: 1px solid #eee;\n}\n.view-modal-header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #800020;\n  font-weight: 700;\n}\n.view-modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  font-size: 20px;\n  cursor: pointer;\n  color: #aaa;\n}\n.view-modal-header[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover {\n  color: #333;\n}\n.view-modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n@keyframes _ngcontent-%COMP%_zoomIn {\n  from {\n    opacity: 0;\n    transform: scale(0.95);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-5px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=guests-list.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GuestsListComponent, { className: "GuestsListComponent", filePath: "src\\app\\guests\\guests-list.component.ts", lineNumber: 21 });
})();

// src/app/guests/guests-list-routing.module.ts
var routes = [
  { path: "guests-list", component: GuestsListComponent }
];
var GuestsListRoutingModule = class _GuestsListRoutingModule {
  static \u0275fac = function GuestsListRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GuestsListRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _GuestsListRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/guests/guests-list.module.ts
var GuestsListModule = class _GuestsListModule {
  static \u0275fac = function GuestsListModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GuestsListModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _GuestsListModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    GuestsListRoutingModule,
    GuestsListComponent
  ] });
};
export {
  GuestsListModule
};
//# sourceMappingURL=chunk-SJCBDMDX.js.map
