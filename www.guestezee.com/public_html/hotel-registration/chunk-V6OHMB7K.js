import {
  BookingsService
} from "./chunk-5IDI5PWY.js";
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
  DOMAIN_NAME,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  ActivatedRoute,
  CommonModule,
  DatePipe,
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
  ɵɵlistener,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-RCNFPG3S.js";
import {
  __async
} from "./chunk-QAWDIRWS.js";

// src/app/late-checkout/late-checkout.component.ts
function LateCheckoutComponent_tr_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 31);
    \u0275\u0275text(2, "No guest logs found");
    \u0275\u0275elementEnd()();
  }
}
function LateCheckoutComponent_tr_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 27);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const log_r1 = ctx.$implicit;
    const i_r2 = ctx.index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", i_r2 + 1, ".");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(log_r1.Guest_detail[0].First_Name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 5, log_r1.created_on, "yyyy-MM-dd"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 8, log_r1.created_on, "HH:mm:ss"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(log_r1.Event);
  }
}
function LateCheckoutComponent_tr_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 32);
    \u0275\u0275text(2, "No guest tasks found");
    \u0275\u0275elementEnd()();
  }
}
function LateCheckoutComponent_tr_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 27);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const task_r3 = ctx.$implicit;
    const i_r4 = ctx.index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", i_r4 + 1, ".");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r3.guest_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r3.service.service_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r3.order_date);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r3.order_time);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r3.status);
  }
}
var LateCheckoutComponent = class _LateCheckoutComponent {
  routerUrl;
  alerts;
  localStorageService;
  bookingService;
  route;
  hotellistService;
  taskManagementService;
  constructor(routerUrl, alerts, localStorageService, bookingService, route, hotellistService, taskManagementService) {
    this.routerUrl = routerUrl;
    this.alerts = alerts;
    this.localStorageService = localStorageService;
    this.bookingService = bookingService;
    this.route = route;
    this.hotellistService = hotellistService;
    this.taskManagementService = taskManagementService;
  }
  // Table data
  // guestLogs = [
  //   {
  //     name: 'Peter Parker',
  //     dateTime: '16/01/2024 12:05 hrs',
  //     reason: 'Checked in',
  //     status: 'Occupied'
  //   },
  //   {
  //     name: 'Lois Lane',
  //     dateTime: '16/01/2024 12:30 hrs',
  //     reason: 'Guest leave',
  //     status: 'Dirty'
  //   },
  //   {
  //     name: 'Housekeeping staff',
  //     dateTime: '16/01/2024 12:35 hrs',
  //     reason: 'Cleaning starts',
  //     status: 'In-service'
  //   },
  //   {
  //     name: 'Eve Adams',
  //     dateTime: '16/01/2024 18:20 hrs',
  //     reason: 'Guest enters',
  //     status: 'Occupied'
  //   },
  //   {
  //     name: 'Housekeeping staff',
  //     dateTime: '16/01/2024 13:00 hrs',
  //     reason: 'Cleaning completed',
  //     status: 'In-service'
  //   }
  // ];
  guestLogs = [];
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  // Stores the guest data 
  guestId;
  guestData = {};
  hotelId;
  memberId;
  allGuestTask;
  ngOnInit() {
    return __async(this, null, function* () {
      this.memberId = this.localStorageService.get("MemberId");
      try {
        if (this.memberId !== void 0 && this.memberId !== null && this.memberId !== "" && this.memberId !== "undefined" && this.memberId !== "null") {
          const customer = yield this.getCustomerById(this.memberId);
        }
        this.route.paramMap.subscribe((params) => {
          const id = params.get("id");
          if (id) {
            this.guestId = Number(id);
            this.getBookingsById(this.guestId);
          }
        });
      } catch (error) {
        console.error("Error fetching customer:", error);
      }
    });
  }
  navigateToManagement() {
    this.routerUrl.navigate([`/bookings-management/${this.guestData.id}`]);
  }
  goBack() {
    this.routerUrl.navigate([`/bookings-management/${this.guestData.id}`]);
  }
  // getCustomerById(hotelId: any) {
  getCustomerById(memberId) {
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: {
        // id: hotelId
        "customer_member_id": memberId
      } }
    };
    return new Promise((resolve, reject) => {
      this.hotellistService.getSignupAllCustomers(requestBody).subscribe({
        next: (resp) => {
          if (resp.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
            const userData = resp.result.data[0];
            resolve(userData);
          } else {
            reject("Customer not found");
          }
        },
        error: reject
      });
    });
  }
  getBookingsById(guestId) {
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": {
          "id": guestId
          // "member_id": this.memberId
        }
      }
    };
    this.bookingService.getAllBookings(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.guestData = resp.result.data[0];
        this.getBookingStatus(this.guestData.Reserve_No);
        this.getAllTask(this.guestData.id);
      }
    }, (err) => {
      if (err.error.statusCode === 403) {
        this.alerts.error("Session Time Out! Please login Again", this.options);
        this.routerUrl.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alerts.error(err.error.message, this.options);
      } else {
        this.alerts.error("Something bad happened. Please try again!", this.options);
      }
    });
  }
  getBookingStatus(reserveNo) {
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": {
          "Reserve_No": reserveNo
        }
      }
    };
    this.bookingService.getAllBookingStatus(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.guestLogs = resp.result.data;
      }
    }, (err) => {
      if (err.error.statusCode === 403) {
        this.alerts.error("Session Time Out! Please login Again", this.options);
        this.routerUrl.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alerts.error(err.error.message, this.options);
      } else {
        this.alerts.error("Something bad happened. Please try again!", this.options);
      }
    });
  }
  getAllTask(guestid) {
    let object = {
      // "member_id": this.memberId,
      "guest_id": guestid
    };
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": object,
        "pagination": false,
        "sorting": true,
        "sortingDetails": {
          "id": -1
        }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.allGuestTask = resp.result.data;
      }
    }, (err) => {
      if (err.error.statusCode === 403) {
        this.alerts.error("Session Time Out! Please login Again", this.options);
        this.routerUrl.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alerts.error(err.error.message, this.options);
      } else {
        this.alerts.error("Something bad happened. Please try again!", this.options);
      }
    });
  }
  getRoomType(memberId) {
    if (!memberId)
      return "";
    const firstChar = memberId.charAt(0).toUpperCase();
    switch (firstChar) {
      case "S":
        return "Silver";
      case "B":
        return "Bronze";
      case "P":
        return "Platinum";
      case "G":
        return "Gold";
      default:
        return "";
    }
  }
  static \u0275fac = function LateCheckoutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LateCheckoutComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(BookingsService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(HotelListService), \u0275\u0275directiveInject(TaskManagementService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LateCheckoutComponent, selectors: [["app-late-checkout"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 86, vars: 25, consts: [[1, "main"], [1, "centered-container"], [1, "container"], [1, "d-flex", "align-items-center", "mb-3", "w-100"], [1, "w-100"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-2"], [1, "btn", "btn-light", "fw-semibold", 2, "padding", "2px 10px", 3, "click"], [1, "fw-bold"], [1, "d-flex", "justify-content-between", "guest-info"], [1, "mb-0"], [1, "card", "mb-4", "shadow-sm", "bg-white"], [1, "row"], [1, "col-md-4"], ["src", "assets/images/guestezee/room.jpg", "alt", "Room Image", 1, "img-fluid", "rounded-start", 2, "height", "100%", "object-fit", "cover"], [1, "col-md-8", "p-3"], [1, "row", "guest-info-details"], [1, "mb-3"], [1, "ps-4"], [1, "ps-2"], [2, "padding-left", "7.5%"], [1, ""], [2, "padding-left", "6%"], [1, "table-responsive", "mb-4"], [2, "border", "1px solid #dee2e6", "border-radius", "12px", "overflow", "hidden"], [1, "table", "text-center", "align-middle", "mb-0"], [1, "table-light"], [1, "text-nowrap"], [1, "text-start"], [4, "ngIf"], [4, "ngFor", "ngForOf"], [1, "table-responsive"], ["colspan", "4", 1, "text-center", "text-muted"], ["colspan", "5", 1, "text-center", "text-muted"]], template: function LateCheckoutComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 1)(3, "div", 2)(4, "div", 3)(5, "div", 4)(6, "div", 5)(7, "button", 6);
      \u0275\u0275listener("click", function LateCheckoutComponent_Template_button_click_7_listener() {
        return ctx.goBack();
      });
      \u0275\u0275text(8, "Back");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "h5", 7);
      \u0275\u0275text(10);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "div", 8)(12, "p", 9);
      \u0275\u0275text(13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "p", 9);
      \u0275\u0275text(15);
      \u0275\u0275pipe(16, "date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "p", 9);
      \u0275\u0275text(18);
      \u0275\u0275pipe(19, "date");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(20, "div", 10)(21, "div", 11)(22, "div", 12);
      \u0275\u0275element(23, "img", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "div", 14)(25, "div", 15)(26, "div", 16);
      \u0275\u0275text(27, "Guest name :");
      \u0275\u0275elementStart(28, "span", 17);
      \u0275\u0275text(29);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "div", 16);
      \u0275\u0275text(31, "Room number :");
      \u0275\u0275elementStart(32, "span", 18);
      \u0275\u0275text(33);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "div", 16);
      \u0275\u0275text(35, "Room name :");
      \u0275\u0275elementStart(36, "span", 17);
      \u0275\u0275text(37);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(38, "div", 16);
      \u0275\u0275text(39, "Check in :");
      \u0275\u0275elementStart(40, "span", 19);
      \u0275\u0275text(41);
      \u0275\u0275pipe(42, "date");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "div", 20);
      \u0275\u0275text(44, "Check out :");
      \u0275\u0275elementStart(45, "span", 21);
      \u0275\u0275text(46);
      \u0275\u0275pipe(47, "date");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(48, "div", 22)(49, "div", 23)(50, "table", 24)(51, "thead", 25)(52, "tr", 26)(53, "th");
      \u0275\u0275text(54, "S.No");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "th", 27);
      \u0275\u0275text(56, "Guest name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(57, "th");
      \u0275\u0275text(58, "Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "th");
      \u0275\u0275text(60, "Time");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "th");
      \u0275\u0275text(62, "Room status");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(63, "tbody");
      \u0275\u0275template(64, LateCheckoutComponent_tr_64_Template, 3, 0, "tr", 28)(65, LateCheckoutComponent_tr_65_Template, 13, 11, "tr", 29);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(66, "div", 30)(67, "div", 23)(68, "table", 24)(69, "thead", 25)(70, "tr", 26)(71, "th");
      \u0275\u0275text(72, "S.No");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(73, "th", 27);
      \u0275\u0275text(74, "Guest name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "th");
      \u0275\u0275text(76, "Requested Service");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(77, "th");
      \u0275\u0275text(78, "Service Date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "th");
      \u0275\u0275text(80, "Service Time");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(81, "th");
      \u0275\u0275text(82, "Service status");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(83, "tbody");
      \u0275\u0275template(84, LateCheckoutComponent_tr_84_Template, 3, 0, "tr", 28)(85, LateCheckoutComponent_tr_85_Template, 13, 6, "tr", 29);
      \u0275\u0275elementEnd()()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate1("Room no : ", ctx.guestData.Room_No, "");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("Guest name : ", ctx.guestData.Guest_detail[0].First_Name, "");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("Check in : ", \u0275\u0275pipeBind2(16, 13, ctx.guestData.Arrival_Date, "yyyy-MM-dd HH:mm:ss"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("Check out : ", \u0275\u0275pipeBind2(19, 16, ctx.guestData.Departure_Date, "yyyy-MM-dd HH:mm:ss"), " ");
      \u0275\u0275advance(11);
      \u0275\u0275textInterpolate(ctx.guestData.Guest_detail[0].First_Name);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.guestData.Room_No);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.getRoomType(ctx.guestData.member_id));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(42, 19, ctx.guestData.Arrival_Date, "yyyy-MM-dd HH:mm:ss"), " ");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(47, 22, ctx.guestData.Departure_Date, "yyyy-MM-dd HH:mm:ss"), " ");
      \u0275\u0275advance(18);
      \u0275\u0275property("ngIf", !ctx.guestLogs || ctx.guestLogs.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.guestLogs);
      \u0275\u0275advance(19);
      \u0275\u0275property("ngIf", !ctx.allGuestTask || ctx.allGuestTask.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.allGuestTask);
    }
  }, dependencies: [AlertsComponent, CommonModule, NgForOf, NgIf, DatePipe], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.guest-info[_ngcontent-%COMP%] {\n  font-weight: 500;\n  font-size: 15px;\n}\n.guest-info-details[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #5E6366;\n  font-weight: 500;\n}\n.guest-info-details[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #181818;\n}\n.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #EBEBEE;\n  color: #800020 !important;\n  border-bottom: none !important;\n  font-size: 14px;\n  padding: 1%;\n}\n.table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white !important;\n  font-weight: 500;\n  font-size: 13px;\n  padding: 1%;\n  border: none !important;\n}\n/*# sourceMappingURL=late-checkout.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LateCheckoutComponent, { className: "LateCheckoutComponent", filePath: "src\\app\\late-checkout\\late-checkout.component.ts", lineNumber: 21 });
})();

// src/app/late-checkout/late-checkout-routing.module.ts
var routes = [
  { path: "late-checkout", component: LateCheckoutComponent },
  { path: "late-checkout/:id", component: LateCheckoutComponent }
];
var LateCheckoutRoutingModule = class _LateCheckoutRoutingModule {
  static \u0275fac = function LateCheckoutRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LateCheckoutRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LateCheckoutRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/late-checkout/late-checkout.module.ts
var LateCheckoutModule = class _LateCheckoutModule {
  static \u0275fac = function LateCheckoutModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LateCheckoutModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LateCheckoutModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    LateCheckoutRoutingModule
  ] });
};
export {
  LateCheckoutModule
};
//# sourceMappingURL=chunk-V6OHMB7K.js.map
