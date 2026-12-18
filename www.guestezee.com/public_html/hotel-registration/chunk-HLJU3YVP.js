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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-RCNFPG3S.js";
import {
  __async
} from "./chunk-QAWDIRWS.js";

// src/app/bookings-management/bookings-management.component.ts
function BookingsManagementComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 9)(2, "div", 10)(3, "button", 11);
    \u0275\u0275listener("click", function BookingsManagementComponent_div_4_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275text(4, "Back");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h5", 12);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 13)(8, "p", 14);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 14);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 14);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("Room no : ", ctx_r1.guestData == null ? null : ctx_r1.guestData.Room_No, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Guest name : ", ctx_r1.guestData == null ? null : ctx_r1.guestData.Guest_detail == null ? null : ctx_r1.guestData.Guest_detail[0] == null ? null : ctx_r1.guestData.Guest_detail[0].First_Name, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Check in : ", \u0275\u0275pipeBind2(12, 4, ctx_r1.guestData == null ? null : ctx_r1.guestData.Arrival_Date, "dd-MM-yyyy, hh:mm:ss a"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Check out : ", \u0275\u0275pipeBind2(15, 7, ctx_r1.guestData == null ? null : ctx_r1.guestData.Departure_Date, "dd-MM-yyyy, hh:mm:ss a"), " ");
  }
}
function BookingsManagementComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 16)(2, "div", 17);
    \u0275\u0275element(3, "img", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 19)(5, "div", 20)(6, "div", 21);
    \u0275\u0275text(7, "Guest name :");
    \u0275\u0275elementStart(8, "span", 22);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 21);
    \u0275\u0275text(11, "Room number :");
    \u0275\u0275elementStart(12, "span", 23);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 21);
    \u0275\u0275text(15, "Room name :");
    \u0275\u0275elementStart(16, "span", 22);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 21);
    \u0275\u0275text(19, "Check in :");
    \u0275\u0275elementStart(20, "span", 24);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "div", 25);
    \u0275\u0275text(24, "Check out :");
    \u0275\u0275elementStart(25, "span", 26);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "date");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.guestData == null ? null : ctx_r1.guestData.Guest_detail == null ? null : ctx_r1.guestData.Guest_detail[0] == null ? null : ctx_r1.guestData.Guest_detail[0].First_Name);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.guestData == null ? null : ctx_r1.guestData.Room_No);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getRoomType(ctx_r1.guestData == null ? null : ctx_r1.guestData.member_id));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(22, 5, ctx_r1.guestData == null ? null : ctx_r1.guestData.Arrival_Date, "yyyy-MM-dd HH:mm:ss"), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(27, 8, ctx_r1.guestData == null ? null : ctx_r1.guestData.Departure_Date, "yyyy-MM-dd HH:mm:ss"), " ");
  }
}
function BookingsManagementComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "div", 28)(2, "div", 29)(3, "span", 30);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 31);
    \u0275\u0275text(6, "Loading booking details...");
    \u0275\u0275elementEnd()()();
  }
}
function BookingsManagementComponent_div_7_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 28)(2, "div", 37)(3, "span", 30);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 38);
    \u0275\u0275text(6, "Loading guest logs...");
    \u0275\u0275elementEnd()()();
  }
}
function BookingsManagementComponent_div_7_table_3_tr_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 45);
    \u0275\u0275text(2, "No guest logs found");
    \u0275\u0275elementEnd()();
  }
}
function BookingsManagementComponent_div_7_table_3_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 42);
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
    const log_r3 = ctx.$implicit;
    const i_r4 = ctx.index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", i_r4 + 1, ".");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(log_r3 == null ? null : log_r3.Guest_detail == null ? null : log_r3.Guest_detail[0] == null ? null : log_r3.Guest_detail[0].First_Name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 5, log_r3.created_on, "yyyy-MM-dd"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 8, log_r3.created_on, "HH:mm:ss"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(log_r3.Event);
  }
}
function BookingsManagementComponent_div_7_table_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 39)(1, "thead", 40)(2, "tr", 41)(3, "th");
    \u0275\u0275text(4, "S.No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th", 42);
    \u0275\u0275text(6, "Guest name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Room status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "tbody");
    \u0275\u0275template(14, BookingsManagementComponent_div_7_table_3_tr_14_Template, 3, 0, "tr", 43)(15, BookingsManagementComponent_div_7_table_3_tr_15_Template, 13, 11, "tr", 44);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(14);
    \u0275\u0275property("ngIf", !ctx_r1.guestLogs || ctx_r1.guestLogs.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.guestLogs);
  }
}
function BookingsManagementComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 33);
    \u0275\u0275template(2, BookingsManagementComponent_div_7_div_2_Template, 7, 0, "div", 34)(3, BookingsManagementComponent_div_7_table_3_Template, 16, 2, "table", 35);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isLoadingGuestLogs);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoadingGuestLogs);
  }
}
function BookingsManagementComponent_div_8_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 28)(2, "div", 37)(3, "span", 30);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 38);
    \u0275\u0275text(6, "Loading tasks...");
    \u0275\u0275elementEnd()()();
  }
}
function BookingsManagementComponent_div_8_table_3_tr_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 47);
    \u0275\u0275text(2, "No guest tasks found");
    \u0275\u0275elementEnd()();
  }
}
function BookingsManagementComponent_div_8_table_3_tr_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 42);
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
    const task_r5 = ctx.$implicit;
    const i_r6 = ctx.index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", i_r6 + 1, ".");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((task_r5 == null ? null : task_r5.guest_name) || (task_r5 == null ? null : task_r5.task_created_by));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r5 == null ? null : task_r5.service == null ? null : task_r5.service.service_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r5 == null ? null : task_r5.order_date);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r5 == null ? null : task_r5.order_time);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r5 == null ? null : task_r5.status);
  }
}
function BookingsManagementComponent_div_8_table_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 39)(1, "thead", 40)(2, "tr", 41)(3, "th");
    \u0275\u0275text(4, "S.No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th", 42);
    \u0275\u0275text(6, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Requested Service");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Service Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Service Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Service status");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "tbody");
    \u0275\u0275template(16, BookingsManagementComponent_div_8_table_3_tr_16_Template, 3, 0, "tr", 43)(17, BookingsManagementComponent_div_8_table_3_tr_17_Template, 13, 6, "tr", 44);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(16);
    \u0275\u0275property("ngIf", !ctx_r1.allGuestTask || ctx_r1.allGuestTask.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.allGuestTask);
  }
}
function BookingsManagementComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "div", 33);
    \u0275\u0275template(2, BookingsManagementComponent_div_8_div_2_Template, 7, 0, "div", 34)(3, BookingsManagementComponent_div_8_table_3_Template, 18, 2, "table", 35);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isLoadingTasks);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isLoadingTasks);
  }
}
var BookingsManagementComponent = class _BookingsManagementComponent {
  route;
  alerts;
  routeUrl;
  localStorageService;
  bookingService;
  hotellistService;
  taskManagementService;
  // Guests data
  guests = [
    {
      id: 1,
      name: "John Doe",
      roomNo: "101",
      noOfGuests: 2,
      checkIn: "25/04/10",
      checkInTime: "12:00hrs",
      checkOut: "25/04/12",
      checkOutTime: "11:00hrs",
      roomOccupancy: "Stayed",
      image: "assets/images/guestezee/guestRoom.png",
      imageType: "Platinum",
      actions: "View/Edit"
    },
    {
      id: 2,
      name: "Alice Smith",
      roomNo: "102",
      noOfGuests: 1,
      checkIn: "25/04/11",
      checkInTime: "01:00hrs",
      checkOut: "25/04/13",
      checkOutTime: "10:30hrs",
      roomOccupancy: "Staying",
      image: "assets/images/guestezee/guestRoom.png",
      imageType: "Bronze",
      actions: "View/Edit"
    },
    {
      id: 3,
      name: "Bob Johnson",
      roomNo: "103",
      noOfGuests: 3,
      checkIn: "25/04/09",
      checkInTime: "02:00hrs",
      checkOut: "25/04/14",
      checkOutTime: "11:30hrs",
      roomOccupancy: "Stayed",
      image: "assets/images/guestezee/guestRoom.png",
      imageType: "Gold",
      actions: "View/Edit"
    },
    {
      id: 4,
      name: "Eve Adams",
      roomNo: "104",
      noOfGuests: 2,
      checkIn: "25/04/10",
      checkInTime: "12:15hrs",
      checkOut: "25/04/11",
      checkOutTime: "11:00hrs",
      roomOccupancy: "Staying",
      image: "assets/images/guestezee/guestRoom.png",
      imageType: "Silver",
      actions: "View/Edit"
    },
    {
      id: 5,
      name: "Charlie White",
      roomNo: "105",
      noOfGuests: 4,
      checkIn: "25/04/12",
      checkInTime: "03:00hrs",
      checkOut: "25/04/15",
      checkOutTime: "12:00hrs",
      roomOccupancy: "Stayed",
      image: "assets/images/guestezee/guestRoom.png",
      imageType: "Platinum",
      actions: "View/Edit"
    },
    {
      id: 6,
      name: "Diana Prince",
      roomNo: "106",
      noOfGuests: 2,
      checkIn: "25/04/13",
      checkInTime: "01:30hrs",
      checkOut: "25/04/14",
      checkOutTime: "11:00hrs",
      roomOccupancy: "Stayed",
      image: "assets/images/guestezee/guestRoom.png",
      imageType: "Gold",
      actions: "View/Edit"
    },
    {
      id: 7,
      name: "Bruce Wayne",
      roomNo: "107",
      noOfGuests: 1,
      checkIn: "25/04/11",
      checkInTime: "02:30hrs",
      checkOut: "25/04/13",
      checkOutTime: "10:00hrs",
      roomOccupancy: "Staying",
      image: "assets/images/guestezee/guestRoom.png",
      imageType: "Bronze",
      actions: "View/Edit"
    },
    {
      id: 8,
      name: "Clark Kent",
      roomNo: "108",
      noOfGuests: 2,
      checkIn: "25/04/10",
      checkInTime: "12:00hrs",
      checkOut: "25/04/12",
      checkOutTime: "11:00hrs",
      roomOccupancy: "Stayed",
      image: "assets/images/guestezee/guestRoom.png",
      imageType: "Silver",
      actions: "View/Edit"
    },
    {
      id: 9,
      name: "Lois Lane",
      roomNo: "109",
      noOfGuests: 2,
      checkIn: "25/04/12",
      checkInTime: "01:00hrs",
      checkOut: "25/04/13",
      checkOutTime: "10:30hrs",
      roomOccupancy: "Stayed",
      image: "assets/images/guestezee/guestRoom.png",
      imageType: "Gold",
      actions: "View/Edit"
    },
    {
      id: 10,
      name: "Peter Parker",
      roomNo: "110",
      noOfGuests: 1,
      checkIn: "25/04/13",
      checkInTime: "02:00hrs",
      checkOut: "25/04/14",
      checkOutTime: "11:00hrs",
      roomOccupancy: "Staying",
      image: "assets/images/guestezee/guestRoom.png",
      imageType: "Silver",
      actions: "View/Edit"
    }
  ];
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
  // Gets the id from url and stores it in a variable
  guestId = null;
  guestData = {};
  // guestBooking: any;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  hotelId;
  memberId;
  allGuestTask;
  // Newly added for loader
  isLoading = true;
  isLoadingGuestLogs = true;
  isLoadingTasks = true;
  constructor(route, alerts, routeUrl, localStorageService, bookingService, hotellistService, taskManagementService) {
    this.route = route;
    this.alerts = alerts;
    this.routeUrl = routeUrl;
    this.localStorageService = localStorageService;
    this.bookingService = bookingService;
    this.hotellistService = hotellistService;
    this.taskManagementService = taskManagementService;
  }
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
          } else {
            this.isLoading = false;
            this.isLoadingGuestLogs = false;
            this.isLoadingTasks = false;
          }
        });
      } catch (error) {
        console.error("Error fetching customer:", error);
        this.isLoading = false;
        this.isLoadingGuestLogs = false;
        this.isLoadingTasks = false;
      }
    });
  }
  navigateToCheckout(guestId) {
    this.localStorageService.set("guestData", JSON.stringify(this.guestData));
    this.routeUrl.navigate(["/late-checkout", guestId]);
  }
  goBack() {
    this.routeUrl.navigate(["/bookings"]);
  }
  // getCustomerById(hotelId: any) {
  getCustomerById(memberId) {
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          // id: hotelId 
          "customer_member_id": memberId
        }
      }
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
    this.isLoading = true;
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
        this.getAllTask(this.guestData.guest_ids);
        this.isLoading = false;
      } else {
        this.isLoading = false;
      }
    }, (err) => {
      if (err.error.statusCode === 403) {
        this.alerts.error("Session Time Out! Please login Again", this.options);
        this.routeUrl.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alerts.error(err.error.message, this.options);
      } else {
        this.alerts.error("Something bad happened. Please try again!", this.options);
      }
      this.isLoading = false;
    });
  }
  getBookingStatus(reserveNo) {
    this.isLoadingGuestLogs = true;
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
      this.isLoadingGuestLogs = false;
    }, (err) => {
      if (err.error.statusCode === 403) {
        this.alerts.error("Session Time Out! Please login Again", this.options);
        this.routeUrl.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alerts.error(err.error.message, this.options);
      } else {
        this.alerts.error("Something bad happened. Please try again!", this.options);
      }
      this.isLoadingGuestLogs = false;
    });
  }
  getAllTask(guestid) {
    this.isLoadingTasks = true;
    let object = {
      "member_id": this.memberId,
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
      this.isLoadingTasks = false;
    }, (err) => {
      if (err.error.statusCode === 403) {
        this.alerts.error("Session Time Out! Please login Again", this.options);
        this.routeUrl.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alerts.error(err.error.message, this.options);
      } else {
        this.alerts.error("Something bad happened. Please try again!", this.options);
      }
      this.isLoadingTasks = false;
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
  static \u0275fac = function BookingsManagementComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BookingsManagementComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(BookingsService), \u0275\u0275directiveInject(HotelListService), \u0275\u0275directiveInject(TaskManagementService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BookingsManagementComponent, selectors: [["app-bookings-management"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 9, vars: 5, consts: [[1, "main"], [1, "centered-container"], [1, "container"], ["class", "d-flex align-items-center mb-3 w-100", 4, "ngIf"], ["class", "card mb-4 shadow-sm bg-white", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "table-responsive mb-4", 4, "ngIf"], ["class", "table-responsive", 4, "ngIf"], [1, "d-flex", "align-items-center", "mb-3", "w-100"], [1, "w-100"], [1, "d-flex", "justify-content-between", "mb-2"], [1, "btn", "btn-light", "fw-semibold", 2, "padding", "2px 10px", 3, "click"], [1, "mb-1", "fw-bold"], [1, "d-flex", "justify-content-between", "guest-info"], [1, "mb-0"], [1, "card", "mb-4", "shadow-sm", "bg-white"], [1, "row"], [1, "col-md-4"], ["src", "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/room.webp", "alt", "Room Image", 1, "img-fluid", "rounded-start", 2, "height", "100%", "object-fit", "cover"], [1, "col-md-8", "p-3"], [1, "row", "guest-info-details"], [1, "mb-3"], [1, "ps-4"], [1, "ps-2"], [2, "padding-left", "7.5%"], [1, ""], [2, "padding-left", "6%"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "table-responsive", "mb-4"], [2, "border", "1px solid #dee2e6", "border-radius", "12px", "overflow", "hidden"], ["class", "d-flex justify-content-center align-items-center py-5", 4, "ngIf"], ["class", "table text-center align-middle mb-0", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", "py-5"], ["role", "status", 1, "spinner-border", "spinner-border-sm", 2, "color", "#800020"], [1, "mt-2", "text-muted", 2, "font-size", "14px"], [1, "table", "text-center", "align-middle", "mb-0"], [1, "table-light"], [1, "text-nowrap"], [1, "text-start"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["colspan", "5", 1, "text-center", "text-muted"], [1, "table-responsive"], ["colspan", "6", 1, "text-center", "text-muted"]], template: function BookingsManagementComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 1)(3, "div", 2);
      \u0275\u0275template(4, BookingsManagementComponent_div_4_Template, 16, 10, "div", 3)(5, BookingsManagementComponent_div_5_Template, 28, 11, "div", 4)(6, BookingsManagementComponent_div_6_Template, 7, 0, "div", 5)(7, BookingsManagementComponent_div_7_Template, 4, 2, "div", 6)(8, BookingsManagementComponent_div_8_Template, 4, 2, "div", 7);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
    }
  }, dependencies: [AlertsComponent, CommonModule, NgForOf, NgIf, DatePipe], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.guest-info[_ngcontent-%COMP%] {\n  font-weight: 500;\n  font-size: 15px;\n}\n.guest-info-details[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #5E6366;\n  font-weight: 500;\n}\n.guest-info-details[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #181818;\n}\n.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #EBEBEE !important;\n  color: #800020 !important;\n  border-bottom: none !important;\n  font-size: 14px;\n  padding: 1%;\n}\n.table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white !important;\n  font-weight: 500;\n  font-size: 13px;\n  padding: 1%;\n  border: none !important;\n}\n/*# sourceMappingURL=bookings-management.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BookingsManagementComponent, { className: "BookingsManagementComponent", filePath: "src\\app\\bookings-management\\bookings-management.component.ts", lineNumber: 21 });
})();

// src/app/bookings-management/bookings-management-routing.module.ts
var routes = [
  { path: "bookings-management", component: BookingsManagementComponent },
  { path: "bookings-management/:id", component: BookingsManagementComponent }
];
var BookingsManagementRoutingModule = class _BookingsManagementRoutingModule {
  static \u0275fac = function BookingsManagementRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BookingsManagementRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _BookingsManagementRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/bookings-management/bookings-management.module.ts
var BookingsManagementModule = class _BookingsManagementModule {
  static \u0275fac = function BookingsManagementModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BookingsManagementModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _BookingsManagementModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    BookingsManagementRoutingModule
  ] });
};
export {
  BookingsManagementModule
};
//# sourceMappingURL=chunk-HLJU3YVP.js.map
