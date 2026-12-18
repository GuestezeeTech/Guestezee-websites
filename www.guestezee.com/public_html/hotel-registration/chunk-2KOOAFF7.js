import {
  ReportComponent
} from "./chunk-2TTPMOMU.js";
import {
  BookingsService
} from "./chunk-5IDI5PWY.js";
import "./chunk-NOLYRA5W.js";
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
import "./chunk-FHF2VVDQ.js";
import {
  HotelListService
} from "./chunk-UOBIZS2T.js";
import {
  DOMAIN_NAME,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  CommonModule,
  DatePipe,
  ElementRef,
  NgForOf,
  NgIf,
  NgStyle,
  Router,
  RouterModule,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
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
  ɵɵpureFunction1,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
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

// src/app/bookings/bookings.component.ts
var _c0 = (a0) => ({ color: a0 });
function BookingsComponent_span_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 20);
  }
}
function BookingsComponent_div_15_i_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 24);
  }
}
function BookingsComponent_div_15_i_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 24);
  }
}
function BookingsComponent_div_15_i_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 24);
  }
}
function BookingsComponent_div_15_i_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 24);
  }
}
function BookingsComponent_div_15_i_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 24);
  }
}
function BookingsComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 22);
    \u0275\u0275listener("click", function BookingsComponent_div_15_Template_div_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onStatusFilterChange(""));
    });
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "All Statuses");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, BookingsComponent_div_15_i_4_Template, 1, 0, "i", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 22);
    \u0275\u0275listener("click", function BookingsComponent_div_15_Template_div_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onStatusFilterChange("Reserved"));
    });
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7, "Reserved");
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, BookingsComponent_div_15_i_8_Template, 1, 0, "i", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 22);
    \u0275\u0275listener("click", function BookingsComponent_div_15_Template_div_click_9_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onStatusFilterChange("Check-in"));
    });
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11, "Check-in");
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, BookingsComponent_div_15_i_12_Template, 1, 0, "i", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 22);
    \u0275\u0275listener("click", function BookingsComponent_div_15_Template_div_click_13_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onStatusFilterChange("Checked-out"));
    });
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15, "Checked-out");
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, BookingsComponent_div_15_i_16_Template, 1, 0, "i", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 22);
    \u0275\u0275listener("click", function BookingsComponent_div_15_Template_div_click_17_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onStatusFilterChange("Cancelled"));
    });
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19, "Cancelled");
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, BookingsComponent_div_15_i_20_Template, 1, 0, "i", 23);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("selected", ctx_r1.selectedStatusFilter === "");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.selectedStatusFilter === "");
    \u0275\u0275advance();
    \u0275\u0275classProp("selected", ctx_r1.selectedStatusFilter === "Reserved");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.selectedStatusFilter === "Reserved");
    \u0275\u0275advance();
    \u0275\u0275classProp("selected", ctx_r1.selectedStatusFilter === "Check-in");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.selectedStatusFilter === "Check-in");
    \u0275\u0275advance();
    \u0275\u0275classProp("selected", ctx_r1.selectedStatusFilter === "Checked-out");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.selectedStatusFilter === "Checked-out");
    \u0275\u0275advance();
    \u0275\u0275classProp("selected", ctx_r1.selectedStatusFilter === "Cancelled");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.selectedStatusFilter === "Cancelled");
  }
}
function BookingsComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Status: ", ctx_r1.mewsReservationStatus, " ");
  }
}
function BookingsComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27)(2, "div", 28)(3, "span", 29);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 30);
    \u0275\u0275text(6, "Loading bookings...");
    \u0275\u0275elementEnd()()();
  }
}
function BookingsComponent_table_22_tr_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 34);
    \u0275\u0275text(2, "No guest logs found");
    \u0275\u0275elementEnd()();
  }
}
function BookingsComponent_table_22_tr_21_div_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275element(1, "div", 41);
    \u0275\u0275elementStart(2, "div", 42);
    \u0275\u0275listener("click", function BookingsComponent_table_22_tr_21_div_19_Template_div_click_2_listener() {
      \u0275\u0275restoreView(_r5);
      const guest_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.viewGuest(guest_r4.id));
    });
    \u0275\u0275element(3, "i", 43);
    \u0275\u0275elementStart(4, "span", 44);
    \u0275\u0275text(5, "View");
    \u0275\u0275elementEnd()()();
  }
}
function BookingsComponent_table_22_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 35)(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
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
    \u0275\u0275pipe(11, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 36);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 37)(18, "i", 38);
    \u0275\u0275listener("click", function BookingsComponent_table_22_tr_21_Template_i_click_18_listener() {
      const guest_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleDropdown(guest_r4.id));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, BookingsComponent_table_22_tr_21_div_19_Template, 6, 0, "div", 39);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const guest_r4 = ctx.$implicit;
    const i_r6 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", i_r6 + 1, ".");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(guest_r4.Guest_detail[0].First_Name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(guest_r4.Room_No);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(guest_r4.Adult_Pax + guest_r4.Child_Pax);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(11, 9, guest_r4.Arrival_Date, "dd MMM yyyy, hh:mm a"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 12, guest_r4.Departure_Date, "dd MMM yyyy, hh:mm a"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngStyle", \u0275\u0275pureFunction1(15, _c0, guest_r4.Event === "Check-in" || guest_r4.Event === "Reserved" || guest_r4.Event === "In-house(Amend)" || guest_r4.Event === "Reserved(Amend)" ? "#009F13" : "#FF6E27"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getEventStatus(guest_r4.Event), "");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.dropdownVisibleId === guest_r4.id);
  }
}
function BookingsComponent_table_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 31)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "S.No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Guest Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Room No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "No.Of Guests");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Check-in");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Check-out");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Room Occupancy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(19, "tbody");
    \u0275\u0275template(20, BookingsComponent_table_22_tr_20_Template, 3, 0, "tr", 32)(21, BookingsComponent_table_22_tr_21_Template, 20, 17, "tr", 33);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(20);
    \u0275\u0275property("ngIf", !ctx_r1.allBookings || ctx_r1.allBookings.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.allBookings);
  }
}
function BookingsComponent_div_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 45)(1, "button", 46);
    \u0275\u0275listener("click", function BookingsComponent_div_23_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.previousPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 47);
    \u0275\u0275twoWayListener("ngModelChange", function BookingsComponent_div_23_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.currentPage, $event) || (ctx_r1.currentPage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 46);
    \u0275\u0275listener("click", function BookingsComponent_div_23_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nextPage());
    });
    \u0275\u0275text(5, " Next ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.currentPage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.currentPage === ctx_r1.totalPages);
  }
}
function BookingsComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48)(1, "div", 49)(2, "h2", 50);
    \u0275\u0275text(3, "Are you sure you want to delete?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 51);
    \u0275\u0275text(5, "This action cannot be undone.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 52)(7, "button", 53);
    \u0275\u0275listener("click", function BookingsComponent_div_24_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDeleteModal());
    });
    \u0275\u0275text(8, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 54);
    \u0275\u0275listener("click", function BookingsComponent_div_24_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deleteSelectedGuests());
    });
    \u0275\u0275text(10, " Delete ");
    \u0275\u0275elementEnd()()()();
  }
}
var BookingsComponent = class _BookingsComponent {
  alertService;
  routeUrl;
  bookingService;
  localStorageService;
  hotelListService;
  elementRef;
  // Guests data
  guests = [
    {
      id: 1,
      name: "John Doe",
      roomNo: "101",
      noOfGuests: 2,
      checkIn: "25/04/10",
      checkInTime: "12:00 PM",
      checkOut: "25/04/12",
      checkOutTime: "11:00 AM",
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
      checkInTime: "01:00 PM",
      checkOut: "25/04/13",
      checkOutTime: "10:30 AM",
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
      checkInTime: "02:00 PM",
      checkOut: "25/04/14",
      checkOutTime: "11:30 AM",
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
      checkInTime: "12:15 PM",
      checkOut: "25/04/11",
      checkOutTime: "11:00 AM",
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
      checkInTime: "03:00 PM",
      checkOut: "25/04/15",
      checkOutTime: "12:00 PM",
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
      checkInTime: "01:30 PM",
      checkOut: "25/04/14",
      checkOutTime: "11:00 AM",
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
      checkInTime: "02:30 PM",
      checkOut: "25/04/13",
      checkOutTime: "10:00 AM",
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
      checkInTime: "12:00 PM",
      checkOut: "25/04/12",
      checkOutTime: "11:00 AM",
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
      checkInTime: "01:00 PM",
      checkOut: "25/04/13",
      checkOutTime: "10:30 AM",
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
      checkInTime: "02:00 PM",
      checkOut: "25/04/14",
      checkOutTime: "11:00 AM",
      roomOccupancy: "Staying",
      image: "assets/images/guestezee/guestRoom.png",
      imageType: "Silver",
      actions: "View/Edit"
    }
  ];
  filteredGuests = [...this.guests];
  // initialize with all guests
  // For deleting guests
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  selectedGuestIds = [];
  isDeleteModalOpen = false;
  // For viewing guest details
  dropdownVisibleId = null;
  // For showing filter
  showFilterDropdown = false;
  searchTerm = "";
  // allBookings: any[] = [];
  hotelId;
  memberId;
  currentPage = 1;
  pageSize = 10;
  // Show 10 per page
  totalTasks = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  // bookings: any[] = [];
  // Newly added for room filter
  roomSearchTerm = "";
  masterBookings = [];
  // all records (complete)
  bookings = [];
  // filtered data for pagination
  allBookings = [];
  // current page data for table
  // Newly added for loader
  isLoading = false;
  constructor(alertService, routeUrl, bookingService, localStorageService, hotelListService, elementRef) {
    this.alertService = alertService;
    this.routeUrl = routeUrl;
    this.bookingService = bookingService;
    this.localStorageService = localStorageService;
    this.hotelListService = hotelListService;
    this.elementRef = elementRef;
  }
  onClickOutside(event) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.showStatusDropdown = false;
    } else {
      const clickedInsideDropdown = event.target.closest(".filter-dropdown-container");
      if (!clickedInsideDropdown) {
        this.showStatusDropdown = false;
      }
    }
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.memberId = this.localStorageService.get("MemberId");
      if (this.memberId !== void 0 && this.memberId !== null && this.memberId !== "" && this.memberId !== "undefined" && this.memberId !== "null") {
        const customer = yield this.getCustomerById(this.memberId);
      }
    });
  }
  toggleFilterDropdown() {
    this.showFilterDropdown = !this.showFilterDropdown;
  }
  // For storing selected guest ids
  toggleSelection(event, guestId) {
    if (event.target.checked) {
      this.selectedGuestIds.push(guestId);
    } else {
      this.selectedGuestIds = this.selectedGuestIds.filter((id) => id !== guestId);
    }
  }
  deleteSelectedGuests() {
    this.isDeleteModalOpen = false;
  }
  // This function opens the delete modal & deletes the selected guests
  openDeleteModal() {
    if (this.selectedGuestIds.length == 0) {
      this.alertService.error("Please select at least one user to delete.", this.options);
    } else {
      this.isDeleteModalOpen = true;
    }
  }
  // This function closes the delete modal
  closeDeleteModal() {
    this.isDeleteModalOpen = false;
  }
  toggleDropdown(id) {
    this.dropdownVisibleId = this.dropdownVisibleId === id ? null : id;
  }
  viewGuest(guestId) {
    this.routeUrl.navigate(["/bookings-management", guestId]);
  }
  filterGuests() {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredGuests = [...this.guests];
      return;
    }
    this.filteredGuests = this.guests.filter((guest) => guest.name.toLowerCase().includes(term) || guest.roomNo.toLowerCase().includes(term));
  }
  // getCustomerById(hotelId: any): Promise<any> {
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
      this.hotelListService.getSignupAllCustomers(requestBody).subscribe({
        next: (resp) => {
          if (resp.success === 1 && resp.status_code === 200) {
            const userData = resp.result.data[0];
            this.getAllBookings(this.memberId);
            resolve(userData);
          } else {
            reject("Customer not found");
          }
        },
        error: reject
      });
    });
  }
  getAllBookings(memberId) {
    this.isLoading = true;
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": {
          // "member_id": "BINM00071"
          "member_id": memberId
        },
        "pagination": true,
        "paginationDetails": {
          "limit": 0,
          "pageSize": 10
        },
        "sorting": true,
        "sortingDetails": {
          "email": -1
        }
      }
    };
    this.bookingService.getAllBookings(requestBody).subscribe((resp) => {
      if (resp) {
        const rawBookings = resp.result.data;
        this.masterBookings = rawBookings;
        this.applyFilters();
      }
      this.isLoading = false;
    }, (err) => {
      if (err.error.statusCode === 403) {
        this.alertService.error("Session Time Out! Please login Again", this.options);
        this.routeUrl.navigate([`/login`], { skipLocationChange: false });
      } else if (err.error.message) {
        this.alertService.error(err.error.message, this.options);
      } else {
        this.alertService.error("Something bad happened. Please try again!", this.options);
      }
      this.isLoading = false;
    });
  }
  // Newly added - function to get event status
  getEventStatus(event) {
    if (event.toLowerCase() === "reserved" || event.toLowerCase() === "reserved(amend)") {
      return "Reserved";
    }
    if (event.toLowerCase() === "check-in" || event.toLowerCase() === "in-house(amend)") {
      return "Checked-in";
    }
    if (event.toLowerCase() === "checked-out") {
      return "Checked-out";
    }
    if (event.toLowerCase() === "cancelled") {
      return "Cancelled";
    }
    return event;
  }
  updatePaginatedTasks() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allBookings = this.bookings.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedTasks();
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedTasks();
    }
  }
  // Status filter variables
  selectedStatusFilter = "";
  showStatusDropdown = false;
  toggleStatusDropdown() {
    this.showStatusDropdown = !this.showStatusDropdown;
  }
  onStatusFilterChange(status) {
    this.selectedStatusFilter = status;
    this.applyFilters();
    this.showStatusDropdown = false;
  }
  applyFilters() {
    const searchValue = this.roomSearchTerm.trim().toLowerCase();
    const statusValue = this.selectedStatusFilter;
    this.bookings = this.masterBookings.filter((booking) => {
      let matchesSearch = true;
      if (searchValue) {
        const roomMatch = booking.Room_No?.toString().trim().toLowerCase().includes(searchValue);
        const nameMatch = booking.Guest_detail?.[0]?.First_Name?.toString().trim().toLowerCase().includes(searchValue);
        matchesSearch = roomMatch || nameMatch;
      }
      let matchesStatus = true;
      if (statusValue) {
        const event = booking.Event?.toLowerCase() || "";
        if (statusValue === "Reserved") {
          matchesStatus = event === "reserved" || event === "reserved(amend)";
        } else if (statusValue === "Check-in") {
          matchesStatus = event === "check-in" || event === "in-house(amend)";
        } else if (statusValue === "Late Checkout") {
          matchesStatus = event === "late checkout";
        } else if (statusValue === "Checked-out") {
          matchesStatus = event === "checked-out";
        } else if (statusValue === "Cancelled") {
          matchesStatus = event === "cancelled";
        }
      }
      return matchesSearch && matchesStatus;
    });
    this.totalTasks = this.bookings.length;
    this.totalPages = Math.ceil(this.totalTasks / this.pageSize);
    this.currentPage = 1;
    this.updatePaginatedTasks();
  }
  // Newly added for room filter
  onRoomSearchChange() {
    this.applyFilters();
  }
  isMewsReserving = false;
  mewsReservationStatus = "";
  onMewsReservationClick() {
    this.mewsReservationStatus = "Mews reservation clicked. Fetching profile settings...";
    const customerType = this.localStorageService.get("CustomerType");
    const hotelId = Number(this.localStorageService.get("UserId"));
    if (!hotelId) {
      this.mewsReservationStatus = "Error: User ID not found in session.";
      this.alertService.error("User ID not found in session.", this.options);
      return;
    }
    this.isMewsReserving = true;
    const customerPayload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        // find: customerType === 'Staff' ? { staff_id: hotelId } : { id: hotelId }
        find: { "customer_member_id": this.memberId }
      }
    };
    this.mewsReservationStatus = "Requesting profile details from 9526/customer/getbyid...";
    this.bookingService.getCustomerById(customerPayload).subscribe({
      next: (resp) => {
        this.mewsReservationStatus = "Customer response received. Processing details...";
        if (resp && resp.success === 1 && resp.status_code === 200 && resp.result?.data?.length > 0) {
          const userData = resp.result.data[0];
          const mobile = userData.phone_number || "";
          const customerMemberId = userData.customer_member_id || "";
          this.mewsReservationStatus = "Customer profile found (Mobile: " + mobile + ", ID: " + customerMemberId + "). Calculating reservation dates...";
          const now = /* @__PURE__ */ new Date();
          const year = now.getFullYear();
          const month = String(now.getMonth() + 1).padStart(2, "0");
          const day = String(now.getDate()).padStart(2, "0");
          const arrivalDate = `${year}-${month}-${day}T00:00:00Z`;
          const tomorrow = new Date(now);
          tomorrow.setDate(now.getDate() + 1);
          const tYear = tomorrow.getFullYear();
          const tMonth = String(tomorrow.getMonth() + 1).padStart(2, "0");
          const tDay = String(tomorrow.getDate()).padStart(2, "0");
          const departureDate = `${tYear}-${tMonth}-${tDay}T23:59:59Z`;
          const reservationPayload = {
            domain_name: DOMAIN_NAME,
            user_id: userData.id || hotelId,
            payload: {
              guest_detail: {
                Mobile: mobile,
                customer_member_id: customerMemberId,
                arrivalDate,
                departureDate
              }
            }
          };
          this.mewsReservationStatus = "Creating reservation on Mews API...";
          this.bookingService.createMewsReservation(reservationPayload).subscribe({
            next: (reserveResp) => {
              if (reserveResp && (reserveResp.success === 1 || reserveResp.status_code === 200)) {
                this.mewsReservationStatus = "Success! Mews Reservation created successfully.";
                this.alertService.success(reserveResp.message || "Mews Reservation created successfully.", this.options);
                this.getAllBookings(customerMemberId);
              } else {
                this.mewsReservationStatus = "Failed: " + (reserveResp.message || "API responded with failure status.");
                this.alertService.error(reserveResp.message || "Failed to create Mews Reservation.", this.options);
              }
              this.isMewsReserving = false;
            },
            error: (err) => {
              this.mewsReservationStatus = "Reservation API Error: " + (err.error?.message || err.message || "Unknown network error.");
              this.alertService.error(err.error?.message || "Error occurred while creating reservation.", this.options);
              this.isMewsReserving = false;
            }
          });
        } else {
          const detail = resp ? `success=${resp.success}, status_code=${resp.status_code}` : "response is empty";
          this.mewsReservationStatus = "Check failed: " + detail;
          this.alertService.error("Customer details could not be retrieved.", this.options);
          this.isMewsReserving = false;
        }
      },
      error: (err) => {
        this.mewsReservationStatus = "Get Customer API Error: " + (err.error?.message || err.message || "Unknown network error.");
        this.alertService.error("Failed to retrieve customer details.", this.options);
        this.isMewsReserving = false;
      }
    });
  }
  static \u0275fac = function BookingsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BookingsComponent)(\u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(BookingsService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(HotelListService), \u0275\u0275directiveInject(ElementRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BookingsComponent, selectors: [["app-bookings"]], hostBindings: function BookingsComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("click", function BookingsComponent_click_HostBindingHandler($event) {
        return ctx.onClickOutside($event);
      }, false, \u0275\u0275resolveDocument);
    }
  }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 25, vars: 13, consts: [[1, "main"], [1, "centered-container"], [1, "container", "user", "p-0"], [2, "display", "flex", "justify-content", "flex-end", "align-items", "center", "gap", "12px"], [1, "fw-semibold", 2, "background-color", "#800020", "font-weight", "500", "color", "white", "padding", "10px 20px", "border-radius", "5px", "font-size", "14px", "border", "none", "cursor", "pointer", "display", "flex", "align-items", "center", "gap", "8px", 3, "click", "disabled"], ["class", "spinner-border spinner-border-sm", "role", "status", "aria-hidden", "true", "style", "margin-right: 5px;", 4, "ngIf"], [1, "filter-dropdown-container"], [1, "filter-btn", 3, "click"], [1, "fas", "fa-filter"], [1, "fas", "fa-chevron-down"], ["class", "dropdown-menu-custom", 4, "ngIf"], [1, "d-flex", "align-items-center", 2, "border-radius", "10px", "box-shadow", "0 0 5px rgba(0, 0, 0, 0.2)", "width", "20%"], ["type", "text", "placeholder", "Room no/Name", 1, "form-control", "border-0", "bg-white", 2, "box-shadow", "none", "color", "black", "font-size", "14px", 3, "ngModelChange", "input", "ngModel"], [1, "px-2"], [1, "fas", "fa-search", 2, "color", "gray", "font-size", "15px"], ["style", "color: #800020; font-size: 13px; font-weight: 500; margin-top: 10px; margin-bottom: 10px; text-align: right; width: 100%;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "table", "style", "margin-top: 3%;", 4, "ngIf"], ["class", "pagination-container", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center;", 4, "ngIf"], ["role", "status", "aria-hidden", "true", 1, "spinner-border", "spinner-border-sm", 2, "margin-right", "5px"], [1, "dropdown-menu-custom"], [1, "dropdown-item-custom", 3, "click"], ["class", "fas fa-check", 4, "ngIf"], [1, "fas", "fa-check"], [2, "color", "#800020", "font-size", "13px", "font-weight", "500", "margin-top", "10px", "margin-bottom", "10px", "text-align", "right", "width", "100%"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "table", 2, "margin-top", "3%"], [4, "ngIf"], ["style", "background-color: white;", 4, "ngFor", "ngForOf"], ["colspan", "7", 1, "text-center", "text-muted"], [2, "background-color", "white"], [3, "ngStyle"], [1, "position-relative"], [1, "fa", "fa-ellipsis-h", 2, "color", "#868686", "cursor", "pointer", 3, "click"], ["class", "position-absolute mt-2 shadow-sm", "style", "background: white; padding: 5px 15px; border-radius: 10px; z-index: 1000; min-width: 10%; top: 60%;", 4, "ngIf"], [1, "position-absolute", "mt-2", "shadow-sm", 2, "background", "white", "padding", "5px 15px", "border-radius", "10px", "z-index", "1000", "min-width", "10%", "top", "60%"], [2, "position", "absolute", "top", "-10px", "right", "12px", "width", "0", "height", "0", "border-left", "8px solid transparent", "border-right", "8px solid transparent", "border-bottom", "10px solid white"], [1, "d-flex", "align-items-center", 2, "cursor", "pointer", 3, "click"], [1, "fa", "fa-eye", "me-2", 2, "font-size", "10px"], [2, "font-weight", "500", "font-size", "11px"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center"], [2, "background", "white", "padding", "30px", "border-radius", "15px", "width", "450px", "text-align", "center", "box-shadow", "0px 0px 10px rgba(0, 0, 0, 0.2)"], [2, "margin-bottom", "10px", "font-size", "20px", "font-weight", "bold"], [2, "font-size", "16px", "margin-bottom", "20px"], [2, "display", "flex", "justify-content", "space-around"], [2, "padding", "12px", "background", "#E1E2EB", "color", "black", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"], [2, "padding", "12px", "background", "#800020", "color", "white", "border", "none", "cursor", "pointer", "width", "45%", "border-radius", "8px", 3, "click"]], template: function BookingsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 1)(3, "div", 2)(4, "div", 3)(5, "button", 4);
      \u0275\u0275listener("click", function BookingsComponent_Template_button_click_5_listener() {
        return ctx.onMewsReservationClick();
      });
      \u0275\u0275template(6, BookingsComponent_span_6_Template, 1, 0, "span", 5);
      \u0275\u0275elementStart(7, "span");
      \u0275\u0275text(8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 6)(10, "button", 7);
      \u0275\u0275listener("click", function BookingsComponent_Template_button_click_10_listener() {
        return ctx.toggleStatusDropdown();
      });
      \u0275\u0275element(11, "i", 8);
      \u0275\u0275elementStart(12, "span");
      \u0275\u0275text(13);
      \u0275\u0275elementEnd();
      \u0275\u0275element(14, "i", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275template(15, BookingsComponent_div_15_Template, 21, 15, "div", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "div", 11)(17, "input", 12);
      \u0275\u0275twoWayListener("ngModelChange", function BookingsComponent_Template_input_ngModelChange_17_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.roomSearchTerm, $event) || (ctx.roomSearchTerm = $event);
        return $event;
      });
      \u0275\u0275listener("input", function BookingsComponent_Template_input_input_17_listener() {
        return ctx.onRoomSearchChange();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "span", 13);
      \u0275\u0275element(19, "i", 14);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(20, BookingsComponent_div_20_Template, 2, 1, "div", 15)(21, BookingsComponent_div_21_Template, 7, 0, "div", 16)(22, BookingsComponent_table_22_Template, 22, 2, "table", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275template(23, BookingsComponent_div_23_Template, 6, 3, "div", 18);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(24, BookingsComponent_div_24_Template, 11, 0, "div", 19);
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", ctx.isMewsReserving);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isMewsReserving);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.isMewsReserving ? "Reserving..." : "Mews Reservation");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.selectedStatusFilter !== "");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.selectedStatusFilter ? ctx.selectedStatusFilter : "Filter by Status");
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.showStatusDropdown);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("ngModel", ctx.roomSearchTerm);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.mewsReservationStatus);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isDeleteModalOpen);
    }
  }, dependencies: [AlertsComponent, CommonModule, NgForOf, NgIf, NgStyle, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\ntable[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #F2F2F2;\n  color: #800020;\n  text-align: center;\n  font-size: 14px;\n  border-bottom: 2px solid #dee2e6;\n}\ntable[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 13px;\n  text-align: center;\n  font-weight: 500;\n}\n.table[_ngcontent-%COMP%] {\n  border: 1px solid #dedede;\n}\ninput[type=checkbox][_ngcontent-%COMP%] {\n  accent-color: #800020;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: end;\n  gap: 8px;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n.filter-dropdown-container[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n}\n.filter-dropdown-container[_ngcontent-%COMP%]   .filter-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background-color: white;\n  color: #333;\n  border: 1px solid #ced4da;\n  border-radius: 10px;\n  padding: 8px 16px;\n  font-size: 14px;\n  font-weight: 500;\n  cursor: pointer;\n  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);\n  transition: all 0.2s ease-in-out;\n}\n.filter-dropdown-container[_ngcontent-%COMP%]   .filter-btn[_ngcontent-%COMP%]:hover {\n  border-color: #800020;\n  background-color: #fcf8f9;\n}\n.filter-dropdown-container[_ngcontent-%COMP%]   .filter-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #6c757d;\n}\n.filter-dropdown-container[_ngcontent-%COMP%]   .filter-btn[_ngcontent-%COMP%]   .fa-chevron-down[_ngcontent-%COMP%] {\n  font-size: 11px;\n}\n.filter-dropdown-container[_ngcontent-%COMP%]   .filter-btn.active[_ngcontent-%COMP%] {\n  border-color: #800020;\n  color: #800020;\n  background-color: #fdf5f6;\n}\n.filter-dropdown-container[_ngcontent-%COMP%]   .filter-btn.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #800020;\n}\n.filter-dropdown-container[_ngcontent-%COMP%]   .dropdown-menu-custom[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 105%;\n  right: 0;\n  z-index: 1000;\n  min-width: 180px;\n  background-color: white;\n  border: 1px solid rgba(0, 0, 0, 0.1);\n  border-radius: 8px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n  padding: 6px 0;\n  animation: _ngcontent-%COMP%_fadeIn 0.15s ease-out;\n}\n.filter-dropdown-container[_ngcontent-%COMP%]   .dropdown-menu-custom[_ngcontent-%COMP%]   .dropdown-item-custom[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  font-size: 13px;\n  color: #333;\n  cursor: pointer;\n  transition: all 0.15s ease;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.filter-dropdown-container[_ngcontent-%COMP%]   .dropdown-menu-custom[_ngcontent-%COMP%]   .dropdown-item-custom[_ngcontent-%COMP%]:hover {\n  background-color: #f8f9fa;\n  color: #800020;\n}\n.filter-dropdown-container[_ngcontent-%COMP%]   .dropdown-menu-custom[_ngcontent-%COMP%]   .dropdown-item-custom.selected[_ngcontent-%COMP%] {\n  background-color: #fcf0f2;\n  color: #800020;\n  font-weight: 600;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-5px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=bookings.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BookingsComponent, { className: "BookingsComponent", filePath: "src\\app\\bookings\\bookings.component.ts", lineNumber: 20 });
})();

// src/app/bookings/bookings-routing.module.ts
var routes = [
  { path: "bookings", component: BookingsComponent },
  // Default route for this module
  { path: "reports-data", component: ReportComponent }
  // Default route for this module
];
var BookingsRoutingModule = class _BookingsRoutingModule {
  static \u0275fac = function BookingsRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BookingsRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _BookingsRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/bookings/bookings.module.ts
var BookingsModule = class _BookingsModule {
  static \u0275fac = function BookingsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BookingsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _BookingsModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    BookingsRoutingModule
  ] });
};
export {
  BookingsModule
};
//# sourceMappingURL=chunk-2KOOAFF7.js.map
