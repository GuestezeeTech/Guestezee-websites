import "./chunk-NOTNOB54.js";
import {
  FirestoreListenerService
} from "./chunk-4RXEXRQJ.js";
import {
  StaffListingService
} from "./chunk-RNKRYWAI.js";
import {
  DepartmentListService
} from "./chunk-V4XB4OBJ.js";
import "./chunk-VJ7FPPXV.js";
import "./chunk-ZSFAFRC2.js";
import {
  HotelEnrollmentTabviewService
} from "./chunk-VIKVXB47.js";
import {
  ProfileService
} from "./chunk-YDAI2WXK.js";
import {
  ServiceDetailService
} from "./chunk-3KD4GMJ2.js";
import {
  LoaderService
} from "./chunk-6NCVMJYT.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  SelectControlValueAccessor,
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
  TaskManagementService
} from "./chunk-FHF2VVDQ.js";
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
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
  ElementRef,
  EventEmitter,
  HttpClient,
  NgClass,
  NgForOf,
  NgIf,
  NgStyle,
  Observable,
  Router,
  RouterModule,
  of,
  switchMap,
  tap,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵresetView,
  ɵɵresolveDocument,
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
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-RCNFPG3S.js";
import {
  __async,
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/task-management/task-category.util.ts
function shouldFilterByCategory(department) {
  return Array.isArray(department) ? !department.includes("Default") : department !== "Default" && !!department;
}

// src/app/task-management/asap-cart/asap-cart.component.ts
function AsapCartComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10)(2, "div", 11)(3, "span", 12);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 13);
    \u0275\u0275text(6, "Loading tasks...");
    \u0275\u0275elementEnd()()();
  }
}
function AsapCartComponent_table_1_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th");
    \u0275\u0275text(1, "Escalate Time");
    \u0275\u0275elementEnd();
  }
}
function AsapCartComponent_table_1_tr_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 17);
    \u0275\u0275text(2, "No guest tasks found");
    \u0275\u0275elementEnd()();
  }
}
function AsapCartComponent_table_1_tr_23_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", task_r2 == null ? null : task_r2.checkout_status, ")");
  }
}
function AsapCartComponent_table_1_tr_23_td_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.isBlinking(task_r2) ? "blink-orange" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(task_r2.remainingSeconds);
  }
}
function AsapCartComponent_table_1_tr_23_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.isBlinking(task_r2) ? "blink-orange" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r2.remainingSeconds, "");
  }
}
function AsapCartComponent_table_1_tr_23_td_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275text(1, " Approved");
    \u0275\u0275elementEnd();
  }
}
function AsapCartComponent_table_1_tr_23_button_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function AsapCartComponent_table_1_tr_23_button_21_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onAddAssignee(task_r2));
    });
    \u0275\u0275text(1, " Add Assignee ");
    \u0275\u0275elementEnd();
  }
}
function AsapCartComponent_table_1_tr_23_button_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r2.assigned_staff_name, " ");
  }
}
function AsapCartComponent_table_1_tr_23_button_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function AsapCartComponent_table_1_tr_23_button_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openModal(task_r2));
    });
    \u0275\u0275text(1, "Add Assignee ");
    \u0275\u0275elementEnd();
  }
}
function AsapCartComponent_table_1_tr_23_button_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275text(1, " Not Assigned ");
    \u0275\u0275elementEnd();
  }
}
function AsapCartComponent_table_1_tr_23_button_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r2.assigned_staff_name, " ");
  }
}
function AsapCartComponent_table_1_tr_23_button_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function AsapCartComponent_table_1_tr_23_button_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.initiateCheckout(task_r2));
    });
    \u0275\u0275text(1, " Initiate Checkout ");
    \u0275\u0275elementEnd();
  }
}
function AsapCartComponent_table_1_tr_23_div_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "button", 24);
    \u0275\u0275listener("click", function AsapCartComponent_table_1_tr_23_div_27_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openLateCheckoutModal(task_r2));
    });
    \u0275\u0275text(2, " Update ");
    \u0275\u0275elementEnd()();
  }
}
function AsapCartComponent_table_1_tr_23_button_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r2.checkout_status, " ");
  }
}
function AsapCartComponent_table_1_tr_23_button_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275text(1, " Not Approved ");
    \u0275\u0275elementEnd();
  }
}
function AsapCartComponent_table_1_tr_23_button_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r2.checkout_status, " ");
  }
}
function AsapCartComponent_table_1_tr_23_button_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function AsapCartComponent_table_1_tr_23_button_32_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openHelpServiceModal(task_r2));
    });
    \u0275\u0275text(1, " View Details ");
    \u0275\u0275elementEnd();
  }
}
function AsapCartComponent_table_1_tr_23_button_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 24);
    \u0275\u0275listener("click", function AsapCartComponent_table_1_tr_23_button_33_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.viewMenu(task_r2));
    });
    \u0275\u0275text(1, "View Menu ");
    \u0275\u0275elementEnd();
  }
}
function AsapCartComponent_table_1_tr_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 18);
    \u0275\u0275listener("click", function AsapCartComponent_table_1_tr_23_Template_td_click_1_listener() {
      const task_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.navigateToTimeline(task_r2.id));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275template(7, AsapCartComponent_table_1_tr_23_span_7_Template, 2, 1, "span", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, AsapCartComponent_table_1_tr_23_td_17_Template, 2, 2, "td", 19)(18, AsapCartComponent_table_1_tr_23_td_18_Template, 2, 2, "td", 19)(19, AsapCartComponent_table_1_tr_23_td_19_Template, 2, 0, "td", 15);
    \u0275\u0275elementStart(20, "td");
    \u0275\u0275template(21, AsapCartComponent_table_1_tr_23_button_21_Template, 2, 0, "button", 20)(22, AsapCartComponent_table_1_tr_23_button_22_Template, 2, 1, "button", 21)(23, AsapCartComponent_table_1_tr_23_button_23_Template, 2, 0, "button", 20)(24, AsapCartComponent_table_1_tr_23_button_24_Template, 2, 0, "button", 21)(25, AsapCartComponent_table_1_tr_23_button_25_Template, 2, 1, "button", 22)(26, AsapCartComponent_table_1_tr_23_button_26_Template, 2, 0, "button", 20)(27, AsapCartComponent_table_1_tr_23_div_27_Template, 3, 0, "div", 15)(28, AsapCartComponent_table_1_tr_23_button_28_Template, 2, 1, "button", 22)(29, AsapCartComponent_table_1_tr_23_button_29_Template, 2, 0, "button", 22)(30, AsapCartComponent_table_1_tr_23_button_30_Template, 2, 1, "button", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "td");
    \u0275\u0275template(32, AsapCartComponent_table_1_tr_23_button_32_Template, 2, 0, "button", 20)(33, AsapCartComponent_table_1_tr_23_button_33_Template, 2, 0, "button", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const task_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.guest_name || task_r2.task_created_by);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.room_no);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.service.service_name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.service.belongs_to === "Late checkout");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((task_r2.service == null ? null : task_r2.service.quantity) || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.service.category);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 23, task_r2.order_date, "dd-MM-yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r2.order_time);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.customerType == "Staff" && task_r2.service.belongs_to !== "Late checkout");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.customerType == "Staff" && task_r2.checkout_status === "Pending" && task_r2.service.belongs_to === "Late checkout");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.customerType == "Staff" && task_r2.checkout_status == "Approved" && task_r2.service.belongs_to === "Late checkout");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", task_r2.assigned_staff_name == void 0 && ctx_r2.customerType == "Staff" && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) !== "Late checkout" && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) !== "Checkout");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.assigned_staff_name != void 0 && ctx_r2.customerType == "Staff" && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) !== "Late checkout" && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) !== "Checkout");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.assigned_staff_name == void 0 && ctx_r2.customerType == "Staff" && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Checkout");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.assigned_staff_name == void 0 && ctx_r2.customerType == "Customer" && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) !== "Late checkout");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.assigned_staff_name != void 0 && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) !== "Late checkout" && ((task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Checkout" && task_r2.assigned_staff_id !== ctx_r2.selfStaffId));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.status === "Assigned" && task_r2.assigned_staff_name != void 0 && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Checkout" && task_r2.assigned_staff_id === ctx_r2.selfStaffId);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Late checkout" && ctx_r2.customerType === "Staff" && (task_r2 == null ? null : task_r2.checkout_status) === "Pending");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Late checkout" && ctx_r2.customerType === "Staff" && (task_r2 == null ? null : task_r2.checkout_status) !== "Pending");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.customerType == "Customer" && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) == "Late checkout" && (task_r2 == null ? null : task_r2.checkout_status) === "Pending");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.customerType == "Customer" && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) == "Late checkout" && (task_r2 == null ? null : task_r2.checkout_status) !== "Pending");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Help Service");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Menu Ordering");
  }
}
function AsapCartComponent_table_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 14)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Room No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Service");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Department");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Service Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Service Time");
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, AsapCartComponent_table_1_th_17_Template, 2, 0, "th", 15);
    \u0275\u0275elementStart(18, "th");
    \u0275\u0275text(19, "Action");
    \u0275\u0275elementEnd();
    \u0275\u0275element(20, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "tbody");
    \u0275\u0275template(22, AsapCartComponent_table_1_tr_22_Template, 3, 0, "tr", 15)(23, AsapCartComponent_table_1_tr_23_Template, 34, 26, "tr", 16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275property("ngIf", ctx_r2.customerType == "Staff");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", !ctx_r2.allTasks || ctx_r2.allTasks.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.allTasks);
  }
}
function AsapCartComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "button", 28);
    \u0275\u0275listener("click", function AsapCartComponent_div_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.previousPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 29);
    \u0275\u0275twoWayListener("ngModelChange", function AsapCartComponent_div_2_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.currentPage, $event) || (ctx_r2.currentPage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 28);
    \u0275\u0275listener("click", function AsapCartComponent_div_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextPage());
    });
    \u0275\u0275text(5, " Next ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.currentPage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === ctx_r2.totalPages);
  }
}
function AsapCartComponent_div_3_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275text(1, " Currently no staff available ");
    \u0275\u0275elementEnd();
  }
}
function AsapCartComponent_div_3_span_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 40);
    \u0275\u0275listener("click", function AsapCartComponent_div_3_span_9_Template_span_click_0_listener() {
      const staff_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selectStaff(staff_r12));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const staff_r12 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", ctx_r2.getCompleteStaffStyle(staff_r12));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", staff_r12.id == ctx_r2.selfStaffId ? "Self Assign" : staff_r12.full_name, " ");
  }
}
function AsapCartComponent_div_3_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41)(1, "button", 42);
    \u0275\u0275listener("click", function AsapCartComponent_div_3_div_10_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selfAssign());
    });
    \u0275\u0275text(2, "Assign Duty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 43);
    \u0275\u0275listener("click", function AsapCartComponent_div_3_div_10_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(4, "Cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r2.isStaffSelected);
  }
}
function AsapCartComponent_div_3_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 44);
    \u0275\u0275listener("click", function AsapCartComponent_div_3_ng_template_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(1, " Okay ");
    \u0275\u0275elementEnd();
  }
}
function AsapCartComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "div", 31)(2, "h5", 32);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 33)(5, "p", 34);
    \u0275\u0275text(6, "Select Assignee");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 35);
    \u0275\u0275template(8, AsapCartComponent_div_3_div_8_Template, 2, 0, "div", 36)(9, AsapCartComponent_div_3_span_9_Template, 2, 2, "span", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, AsapCartComponent_div_3_div_10_Template, 5, 1, "div", 38)(11, AsapCartComponent_div_3_ng_template_11_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const noStaffActions_r15 = \u0275\u0275reference(12);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Add Assignee to Room No: ", ctx_r2.selectedRoom, "");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r2.staves.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.staves);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.staves.length > 0)("ngIfElse", noStaffActions_r15);
  }
}
function AsapCartComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 45)(1, "div", 46)(2, "h5", 47);
    \u0275\u0275text(3, " Task Already Assigned ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 48);
    \u0275\u0275text(5, " This task is already assigned to ");
    \u0275\u0275elementStart(6, "span", 49);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, ". ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 50);
    \u0275\u0275listener("click", function AsapCartComponent_div_4_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeTaskUpdatedModal());
    });
    \u0275\u0275text(10, " Okay ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r2.assigningTask == null ? null : ctx_r2.assigningTask.assigned_staff_name);
  }
}
function AsapCartComponent_div_5_div_4_tr_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r18 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r18.itemName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r18.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 3, item_r18.price + item_r18.tax, "INR"));
  }
}
function AsapCartComponent_div_5_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "table", 54)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Item Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Price(Incl Tax)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "tbody");
    \u0275\u0275template(11, AsapCartComponent_div_5_div_4_tr_11_Template, 8, 6, "tr", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 55);
    \u0275\u0275text(13, " Total Amount: ");
    \u0275\u0275elementStart(14, "span", 56);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "currency");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275property("ngForOf", ctx_r2.selectedMenuItems);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 2, ctx_r2.selectedTotalAmount, "INR"));
  }
}
function AsapCartComponent_div_5_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 57);
    \u0275\u0275text(1, "No items found");
    \u0275\u0275elementEnd();
  }
}
function AsapCartComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30)(1, "div", 31)(2, "h5", 32);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, AsapCartComponent_div_5_div_4_Template, 17, 5, "div", 51)(5, AsapCartComponent_div_5_ng_template_5_Template, 2, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(7, "div", 52)(8, "button", 53);
    \u0275\u0275listener("click", function AsapCartComponent_div_5_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeMenuModal());
    });
    \u0275\u0275text(9, "Close");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const noItems_r19 = \u0275\u0275reference(6);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Room No: ", ctx_r2.selectedMenuRoom, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selectedMenuItems && ctx_r2.selectedMenuItems.length > 0)("ngIfElse", noItems_r19);
  }
}
function AsapCartComponent_div_6_div_24_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.amountError, " ");
  }
}
function AsapCartComponent_div_6_div_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "p", 65);
    \u0275\u0275text(2, "Enter Late Checkout Amount:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 66);
    \u0275\u0275twoWayListener("ngModelChange", function AsapCartComponent_div_6_div_24_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.enteredAmount, $event) || (ctx_r2.enteredAmount = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function AsapCartComponent_div_6_div_24_Template_input_input_3_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onAmountInputChange($event));
    })("keydown", function AsapCartComponent_div_6_div_24_Template_input_keydown_3_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.preventInvalidKeys($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, AsapCartComponent_div_6_div_24_div_4_Template, 2, 1, "div", 67);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.enteredAmount);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.amountError);
  }
}
function AsapCartComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 45)(1, "div", 58)(2, "h5", 59);
    \u0275\u0275text(3, "Late Checkout Request");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 60)(5, "strong");
    \u0275\u0275text(6, "Guest:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7);
    \u0275\u0275element(8, "br");
    \u0275\u0275elementStart(9, "strong");
    \u0275\u0275text(10, "Room No:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275element(12, "br");
    \u0275\u0275elementStart(13, "strong");
    \u0275\u0275text(14, "Requested From Date:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275pipe(17, "date");
    \u0275\u0275element(18, "br");
    \u0275\u0275elementStart(19, "strong");
    \u0275\u0275text(20, "Requested To Date:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "date");
    \u0275\u0275pipe(23, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, AsapCartComponent_div_6_div_24_Template, 5, 2, "div", 15);
    \u0275\u0275elementStart(25, "div", 61)(26, "button", 62);
    \u0275\u0275listener("click", function AsapCartComponent_div_6_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeLateCheckoutModal());
    });
    \u0275\u0275text(27, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "button", 63);
    \u0275\u0275listener("click", function AsapCartComponent_div_6_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.confirmLateCheckout("Price Updated"));
    });
    \u0275\u0275text(29, "Update Price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 64);
    \u0275\u0275listener("click", function AsapCartComponent_div_6_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.confirmLateCheckout("Rejected"));
    });
    \u0275\u0275text(31, "Reject");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", (ctx_r2.selectedTask == null ? null : ctx_r2.selectedTask.guest_name) || (ctx_r2.selectedTask == null ? null : ctx_r2.selectedTask.task_created_by), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.selectedTask == null ? null : ctx_r2.selectedTask.room_no, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(16, 8, ctx_r2.selectedTask == null ? null : ctx_r2.selectedTask.from_date, "yyyy-MM-dd"), " - ", \u0275\u0275pipeBind2(17, 11, ctx_r2.selectedTask == null ? null : ctx_r2.selectedTask.from_date, "hh:mm a"), "");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(22, 14, ctx_r2.selectedTask == null ? null : ctx_r2.selectedTask.to_date, "yyyy-MM-dd"), " - ", \u0275\u0275pipeBind2(23, 17, ctx_r2.selectedTask == null ? null : ctx_r2.selectedTask.to_date, "hh:mm a"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r2.showAmountInput);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r2.showAmountInput && !ctx_r2.isApproveEnabled);
  }
}
function AsapCartComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 69)(1, "div", 70)(2, "div", 71)(3, "h5", 72);
    \u0275\u0275text(4, "Help Service Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 73);
    \u0275\u0275listener("click", function AsapCartComponent_div_7_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(6, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 74)(8, "div", 75)(9, "strong", 56);
    \u0275\u0275text(10, "Guest:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 76)(14, "strong", 56);
    \u0275\u0275text(15, "Description:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 77);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 78)(19, "button", 79);
    \u0275\u0275listener("click", function AsapCartComponent_div_7_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(20, " Close ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate((ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.guest_name) || (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.task_created_by));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.help_remarks) || "No description provided", " ");
  }
}
var AsapCartComponent = class _AsapCartComponent {
  router;
  authService;
  profileService;
  alertService;
  firestoreListenerService;
  localService;
  taskManagementService;
  hotelListService;
  openAssigneeModal = new EventEmitter();
  escalatedCountChanged = new EventEmitter();
  intervalId;
  hotelId;
  tasks = [];
  allTasks = [];
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  isApiModal = false;
  isLessDuration = false;
  escalateSecondsMap = /* @__PURE__ */ new Map();
  adminUserData = {};
  // Newly added
  escalationTime;
  escalationHierarchy;
  currentPage = 1;
  pageSize = 10;
  // Show 10 roles per page
  totalTasks = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  // escalatedCount: number = 0;
  escalatedCount = 0;
  // Newly added - parentId
  at_desk;
  deskStaff = [];
  member_id;
  deskStavesIds = [];
  // Store desk staff IDs
  // Newly added for getting room number based on label
  labelRoomArray = [];
  customerSettings;
  customerType;
  // Newly added for memberId
  memberId;
  // Newly added for checkout
  taskUpdateModal = false;
  assigningTask;
  selectedStaff = {};
  isStaffSelected;
  isModalOpen = false;
  selectedService = "";
  //For service 
  selectedRoom = "";
  //For room no 
  serviceStaves;
  staves;
  selfStaffId;
  assignedStaff = {};
  isApproveModalOpen = false;
  isViewDetailsModalOpen = false;
  enteredAmount = null;
  isApproveEnabled = false;
  selectedTask = null;
  isLateCheckoutModalOpen = false;
  showAmountInput = false;
  amountError = null;
  // track error
  errorTimeout;
  // Newly added for loader
  isLoading = false;
  // Newly added - Menu
  isMenuModalOpen = false;
  selectedMenuItems = [];
  selectedTotalAmount = 0;
  selectedMenuRoom = "";
  // Newly added - Help Service
  isHelpServiceModalOpen = false;
  selectedHelpServiceTask = null;
  filteredTasks = [];
  searchRoomNo = "";
  userDepartment = [];
  deskStaffData = {};
  constructor(router, authService, profileService, alertService, firestoreListenerService, localService, taskManagementService, hotelListService) {
    this.router = router;
    this.authService = authService;
    this.profileService = profileService;
    this.alertService = alertService;
    this.firestoreListenerService = firestoreListenerService;
    this.localService = localService;
    this.taskManagementService = taskManagementService;
    this.hotelListService = hotelListService;
  }
  escalatedTaskIds = /* @__PURE__ */ new Set();
  ngOnInit() {
    return __async(this, null, function* () {
      this.customerType = this.localService.get("CustomerType");
      this.memberId = this.localService.get("MemberId");
      if (this.customerType == "Customer") {
        this.member_id = this.memberId;
        if (this.memberId !== void 0 && this.memberId !== null && this.memberId !== "" && this.memberId !== "undefined" && this.memberId !== "null") {
          yield this.getCustomerMemberId(this.memberId);
        }
      } else {
        this.member_id = this.localService.get("MemberId");
      }
      this.getAllAsapTask();
      const hierarchyString = this.localService.get("hierarchy");
      if (hierarchyString) {
        this.escalationHierarchy = JSON.parse(hierarchyString);
      } else {
        this.escalationHierarchy = [];
      }
      if (this.customerType === "Staff") {
        let userData = this.localService.get("StaffData");
        let userDataParse = JSON.parse(userData);
        this.userDepartment = userDataParse?.hierarchy?.map((item) => item.department) || [];
      }
      this.member_id = this.member_id;
      this.selfStaffId = Number(this.localService.get("UserId"));
      this.intervalId = setInterval(() => {
        this.getAllAsapTask();
      }, 1e4);
    });
  }
  ngOnDestroy() {
    clearInterval(this.intervalId);
  }
  refresh() {
    this.getAllAsapTask();
  }
  closeExitModal() {
    this.isApiModal = false;
  }
  // Newly commented for getting room number based on label
  // getAllAsapTask() {
  //   let customerType = this.localService.get('CustomerType');
  //   let object;
  //   if (customerType == 'Customer') {
  //     object = { "status": "ASAP" };
  //   }
  //   else {
  //     let staffData: any = this.localService.get('StaffData');
  //     let staffDataParse = JSON.parse(staffData);
  //     let staffRoomNo = staffDataParse.room_no;
  //     let hierarchy: any = this.localService.get('hierarchy');
  //     let hierarchyParse = JSON.parse(hierarchy)
  //     // let sequence = hierarchyParse?.sequence;
  //     // //console.log('Hierarchy Sequence:', sequence);
  //     let department = hierarchyParse?.department;
  //     //console.log('Hierarchy Department:', department);
  //     // Newly added - parentId
  //     this.at_desk = staffDataParse.at_desk;
  //     this.member_id = staffDataParse.member_id;
  //     // console.log('User Data:', this.at_desk);
  //     if (hierarchy.department == '') {
  //       object = {
  //         "status": "ASAP",
  //         // "sequence": sequence
  //       };
  //     }
  //     // else if (sequence == 2) {
  //     // Newly added - parentId
  //     else if (this.at_desk) {
  //       object = {
  //         "status": "ASAP",
  //         "service.category": department,
  //         "room_no": staffRoomNo
  //       };
  //     }
  //     else {
  //       // what staff? -- higher level staffs but having department
  //       if (staffRoomNo.length > 0) {
  //         object = {
  //           "status": "ASAP",
  //           "service.category": department,
  //           // Newly commented - parentId
  //           // "sequence": sequence,
  //           "room_no": staffRoomNo,
  //           "staff_id": Number(this.localService.get('UserId'))
  //         };
  //       } else {
  //         object = {
  //           "status": "ASAP",
  //           "service.category": department,
  //           // Newly commented - parentId
  //           // "sequence": sequence,
  //           "staff_id": Number(this.localService.get('UserId'))
  //         }
  //       }
  //     }
  //   }
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": object,
  //       "pagination": false,
  //       "sorting": true,
  //       "sortingDetails": {
  //         "id": -1
  //       }
  //     }
  //   }
  //   this.taskManagementService.getAllTask(requestBody).subscribe({
  //     next: (response) => {
  //       if (response?.success) {
  //         this.tasks = response.result.data.map((task: any) => ({
  //           ...task,
  //           remainingSeconds: undefined
  //         }));
  //         this.tasks.forEach(task => this.initializeTimer(task));
  //         this.totalTasks = this.tasks.length;
  //         //console.log('Total  Tasks:', this.totalTasks);
  //         this.totalPages = Math.ceil(this.totalTasks / this.pageSize);
  //         //console.log('Total Pages:', this.totalPages);
  //         this.updatePaginatedTasks(); // Sets first page
  //         // this.allTasks = response.result.data.map((task: any) => ({
  //         //   ...task,
  //         //   remainingSeconds: undefined
  //         // }));
  //         // this.allTasks.forEach(task => this.initializeTimer(task));
  //         // this.allTasks = response.result.data; //For pagination
  //       } else {
  //         //console.error('No tasks found:', response?.message);
  //       }
  //     },
  //     error: (err) => {
  //       //console.error('API Error:', err);
  //     }
  //   });
  // }
  // Newly added for getting room number based on label
  // getCustomerMemberId(hotelId: any): Promise<any> {
  getCustomerMemberId(memberId) {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // id: hotelId
            "customer_member_id": memberId
          }
        }
      };
      this.hotelListService.getSignupAllCustomers(requestBody).subscribe({
        next: (res) => {
          if (res && res.result.data.length > 0) {
            const customer = res.result.data[0];
            resolve(this.memberId);
          } else {
            reject("No customer found");
          }
        },
        error: (err) => {
          reject(err);
        }
      });
    });
  }
  // Hits task api
  getAllAsapTask() {
    this.customerType = this.localService.get("CustomerType");
    let memberId = this.member_id;
    if (this.customerType == "Customer") {
      this.callTaskApi({
        status: ["ASAP", "Assigned"],
        member_id: memberId
      });
    } else {
      this.getCustomerData(memberId);
    }
  }
  // Newly added & commented for staff getting based on room number
  // Gets customer data based on member id
  // getCustomerData(memberId: any) {
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": { "customer_member_id": memberId }
  //     }
  //   };
  //   this.hotelListService.getSignupAllCustomers(requestBody).subscribe((res: any) => {
  //     if (res && res.result.data.length > 0) {
  //       const customer = res.result.data[0];
  //       // console.log('Customer Data:', customer);
  //       if (customer && customer.settings?.room_range) {
  //         this.mapStaffRooms(customer.settings.room_range);
  //         // Now rooms are ready → hit task API
  //         this.prepareAndCallTaskApi();
  //       }
  //     }
  //   });
  // }
  getCustomerData(memberId) {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: { customer_member_id: memberId }
        }
      };
      this.hotelListService.getSignupAllCustomers(requestBody).subscribe({
        next: (res) => {
          if (res && res.result.data.length > 0) {
            const customer = res.result.data[0];
            if (customer && customer.settings?.room_range) {
              this.customerSettings = customer.settings;
              this.mapStaffRooms(customer.settings.room_range);
              this.prepareAndCallTaskApi();
            }
            resolve(customer);
          } else {
            resolve(null);
          }
        },
        error: (err) => {
          console.error("Error fetching customer data:", err);
          reject(err);
        }
      });
    });
  }
  // Ended
  // Gets room no based on label of staff from customer(hotel) settings
  mapStaffRooms(roomRange) {
    let staffData = this.localService.get("StaffData");
    let staffDataParse = JSON.parse(staffData);
    let staffRoomNo = staffDataParse.room_no;
    let finalRoomArray = [];
    staffRoomNo.forEach((staff) => {
      const matched = roomRange.find((r) => r.label === staff.label);
      if (matched) {
        finalRoomArray.push(`${matched.startRoom}-${matched.endRoom}`);
      }
    });
    this.labelRoomArray = finalRoomArray;
  }
  // Prepares object and hits task api
  prepareAndCallTaskApi() {
    let hierarchy = this.localService.get("hierarchy");
    let hierarchyParse = JSON.parse(hierarchy);
    let department = hierarchyParse?.map((item) => item.department);
    let staffData = this.localService.get("StaffData");
    let staffDataParse = JSON.parse(staffData);
    this.at_desk = staffDataParse.at_desk;
    this.member_id = staffDataParse.member_id;
    let object = { status: ["ASAP", "Assigned"] };
    let baseStaffIds = [];
    const storedIds = this.localService.get("baseStaffIds");
    if (storedIds) {
      try {
        baseStaffIds = JSON.parse(storedIds);
      } catch {
        baseStaffIds = storedIds.split(",").map((id) => Number(id.trim()));
      }
    }
    this.getAtDeskStaffIds().then((atDeskStaffIds) => {
      baseStaffIds.push(...atDeskStaffIds);
      baseStaffIds = baseStaffIds.filter((id) => !!id);
      baseStaffIds = [...new Set(baseStaffIds)];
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
      this.labelRoomArray.forEach((room) => {
        const value = String(room).trim();
        const alphaNumericRange = value.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)$/);
        if (alphaNumericRange) {
          const start = alphaNumericRange[1];
          const end = alphaNumericRange[2];
          if (!isNaN(Number(start)) && !isNaN(Number(end))) {
            for (let i = Number(start); i <= Number(end); i++) {
              roomList.push(String(i));
            }
          } else if (/^\d+[A-Z]+$/i.test(start) && /^\d+[A-Z]+$/i.test(end)) {
            const prefix = start.match(/^\d+/)[0];
            const startSuffix = start.slice(prefix.length);
            const endSuffix = end.slice(prefix.length);
            roomList.push(...expandAlphaRange(startSuffix.toUpperCase(), endSuffix.toUpperCase()).map((suffix) => `${prefix}${suffix}`));
          } else if (/^[A-Z]+\d+$/i.test(start) && /^[A-Z]+\d+$/i.test(end)) {
            const prefix = start.match(/^[A-Z]+/i)[0];
            const startNum = parseInt(start.slice(prefix.length));
            const endNum = parseInt(end.slice(prefix.length));
            for (let i = startNum; i <= endNum; i++) {
              roomList.push(`${prefix}${i}`);
            }
          } else if (/^[A-Z]+$/i.test(start) && /^[A-Z]+$/i.test(end)) {
            roomList.push(...expandAlphaRange(start.toUpperCase(), end.toUpperCase()));
          } else {
            roomList.push(value);
          }
        } else {
          roomList.push(value);
        }
      });
      const labelOption = this.customerSettings?.label_option;
      const customLabels = this.customerSettings?.custom_labels || {};
      if (labelOption === "different") {
        roomList = roomList.map((roomNum) => {
          const customVal = customLabels[roomNum];
          return customVal && customVal.trim() ? customVal.trim() : roomNum;
        });
      }
      this.labelRoomArray = roomList;
      if (this.at_desk) {
        object = {
          status: ["ASAP", "Assigned"],
          // "service.category": department,
          room_no: this.labelRoomArray,
          member_id: this.member_id
        };
      }
      this.tasks = [];
      this.filteredTasks = [];
      const findObject = shouldFilterByCategory(department) ? __spreadProps(__spreadValues({}, object), { "service.category": department }) : __spreadValues({}, object);
      this.callTaskApi(findObject);
      if (this.selfStaffId) {
        const selfObj = {
          status: ["ASAP", "Assigned"],
          member_id: this.member_id,
          assigned_staff_id: this.selfStaffId
        };
        const selfFindObject = shouldFilterByCategory(department) ? __spreadProps(__spreadValues({}, selfObj), { "service.category": department }) : __spreadValues({}, selfObj);
        this.callTaskApi(selfFindObject);
      }
      if (baseStaffIds.length > 0) {
        const belowStaffObj = {
          status: ["ASAP", "Assigned"],
          member_id: this.member_id,
          assigned_staff_id: baseStaffIds
        };
        const belowStaffFindObject = shouldFilterByCategory(department) ? __spreadProps(__spreadValues({}, belowStaffObj), { "service.category": department }) : __spreadValues({}, belowStaffObj);
        this.callTaskApi(belowStaffFindObject);
      }
    });
  }
  // Final call for api
  callTaskApi(findObject) {
    this.isLoading = true;
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": findObject,
        "pagination": false,
        "sorting": true,
        "sortingDetails": { id: -1 }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (response?.success) {
          const newTasks = (response.result.data || []).filter((task) => !task.scheduled_date && !task.scheduled_time).map((task) => {
            const isDefaultDept = Array.isArray(this.userDepartment) ? this.userDepartment.includes("Default") : this.userDepartment === "Default";
            let escalationTime = 0;
            if (isDefaultDept) {
              const defaultHierarchy = this.escalationHierarchy.find((h) => h.department?.toLowerCase() === "default") || this.escalationHierarchy[0];
              escalationTime = defaultHierarchy ? defaultHierarchy.escalationTime : 0;
            } else {
              const departmentToMatch = task.service?.category;
              const matchedHierarchy = this.escalationHierarchy.find((h) => h.department?.toLowerCase() === departmentToMatch?.toLowerCase());
              escalationTime = matchedHierarchy ? matchedHierarchy.escalationTime : 0;
            }
            return __spreadProps(__spreadValues({}, task), {
              remainingSeconds: void 0,
              escalationTime
            });
          });
          const taskMap = /* @__PURE__ */ new Map();
          this.tasks.forEach((task) => taskMap.set(task.id, task));
          newTasks.forEach((task) => taskMap.set(task.id, task));
          this.tasks = Array.from(taskMap.values());
          this.sortAsapTasksByMostRecent();
          this.filteredTasks = [...this.tasks];
          this.tasks.forEach((task) => this.initializeTimer(task));
          this.totalTasks = this.tasks.length;
          this.totalPages = Math.ceil(this.totalTasks / this.pageSize);
          this.updatePaginatedTasks();
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Task API Error:", err);
        this.isLoading = false;
      }
    });
  }
  // updatePaginatedTasks() {
  //   const startIndex = (this.currentPage - 1) * this.pageSize;
  //   const endIndex = startIndex + this.pageSize;
  //   // this.allTasks = this.tasks.slice(startIndex, endIndex);
  //   this.allTasks = this.filteredTasks.slice(startIndex, endIndex);
  // }
  updatePaginatedTasks() {
    const searchTerm = (this.searchRoomNo || "").trim().toLowerCase();
    const filtered = searchTerm ? this.tasks.filter((task) => (
      // task.room_no?.toString().toLowerCase().includes(searchTerm)
      task.room_no?.toString().toLowerCase().startsWith(searchTerm) || (task.guest_name || task.task_created_by)?.toString().toLowerCase().startsWith(searchTerm)
    )) : this.tasks;
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allTasks = filtered.slice(startIndex, endIndex);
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
  refreshData() {
    this.getAllAsapTask();
  }
  // initializeTimer(task: any) {
  //   const initialTime = task.actual_time_to_close_the_task * 60;
  //   //console.log('Initial Time in Seconds:', initialTime);
  //   const totalTimeMs = this.formatInitialTime(task.actual_time_to_close_the_task);
  //   //console.log('Total Time in Minutes Seconds:', totalTimeMs);
  //   const escalationTimeInSeconds = this.escalationHierarchy?.escalationTime * 60;
  //   //console.log('Escalation Time in Seconds:', escalationTimeInSeconds);
  //   const escalationThreshold = this.formatInitialTime(this.escalationTime);
  //   //console.log('Escalation Threshold in Minutes Seconds:', escalationThreshold);
  //   let remainingMs = escalationTimeInSeconds - 1;
  //   let time = remainingMs - escalationTimeInSeconds;
  //   //console.log('Time in Seconds:', time);
  //   const updateTime = () => {
  //     const remainingSeconds = remainingMs; // in seconds
  //     //console.log('Remaining in Minutes Seconds:', task.remainingSeconds);
  //     task.remainingSeconds = this.formatTime(remainingSeconds);
  //     //console.log('Remaining  in  Seconds:', remainingSeconds);
  //     remainingMs--;
  //     if (
  //       remainingMs == 0
  //     ) {
  //       // this.updateTaskStatus(task);
  //       alert('Task Escalated');
  //     }
  //   };
  //   updateTime(); // Initial call to set the time immediately
  //   setInterval(updateTime, 1000); // Updates every second
  // }
  initializeTimer(task) {
    const orderDateTime = /* @__PURE__ */ new Date(`${task.order_date}T${task.order_time}`);
    const escalationDurationInSeconds = task.escalationTime * 60;
    let interval;
    const updateTime = () => {
      if (task.assigned_staff_id) {
        clearInterval(interval);
        task.remainingSeconds = "Assigned";
        return;
      }
      const now = /* @__PURE__ */ new Date();
      const secondsSinceOrderTime = Math.floor((now.getTime() - orderDateTime.getTime()) / 1e3);
      const remainingSeconds = escalationDurationInSeconds - secondsSinceOrderTime;
      if (remainingSeconds >= 0) {
        task.remainingSeconds = this.formatTime(remainingSeconds);
      } else {
        task.remainingSeconds = "00:00";
        if (!this.escalatedTaskIds.has(task.id) && task.status !== "Escalated") {
          this.escalatedTaskIds.add(task.id);
        }
        clearInterval(interval);
      }
    };
    interval = setInterval(updateTime, 1e3);
  }
  // initializeTimer(task: any): void {
  //   // Get escalationTime for this task dynamically
  //   const escalationTimeInMinutes = this.getEscalationTime(task);
  //   const escalationDurationInSeconds = escalationTimeInMinutes * 60;
  //   let interval: any;
  //   const orderDateTime = new Date(`${task.order_date}T${task.order_time}`);
  //   const updateTime = () => {
  //     // Stop timer if task assigned
  //     if (task.assigned_staff_id) {
  //       clearInterval(interval);
  //       task.remainingSeconds = 'Assigned';
  //       return;
  //     }
  //     const now = new Date();
  //     const secondsSinceOrderTime = Math.floor((now.getTime() - orderDateTime.getTime()) / 1000);
  //     // Calculate remainingSeconds based on escalationTime per category
  //     const remainingSeconds = escalationDurationInSeconds - secondsSinceOrderTime;
  //     if (remainingSeconds > 0) {
  //       task.remainingSeconds = remainingSeconds;
  //     } else {
  //       task.remainingSeconds = 0;
  //       // mark escalated locally
  //       if (!this.escalatedTaskIds.has(task.id) && task.status !== 'Escalated') {
  //         this.escalatedTaskIds.add(task.id);
  //         // optional: call API to update escalation status
  //         // this.updateEscalatedTaskStatusFromDesk(task);
  //       }
  //       clearInterval(interval);
  //     }
  //   };
  //   updateTime(); // Call immediately to show timer instantly
  //   interval = setInterval(updateTime, 1000);
  // }
  // getEscalationTime(task: any): number {
  //   const hierarchyItem = this.escalationHierarchy?.find(
  //     (h: any) => h.department === task.service.category
  //   );
  //   return hierarchyItem ? hierarchyItem.escalationTime : 0; // in minutes
  // }
  isBlinking(task) {
    if (typeof task.remainingSeconds === "string" && /^\d{2}:\d{2}$/.test(task.remainingSeconds)) {
      const [minutes, seconds] = task.remainingSeconds.split(":").map(Number);
      const totalSeconds = minutes * 60 + seconds;
      return totalSeconds <= 30;
    }
    return false;
  }
  formatInitialTime(minutes) {
    const mins = Math.floor(minutes);
    const secs = 0;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  // formatTime(seconds: number | undefined): string {
  //   if (seconds == undefined) return '--:--'; // show placeholder if not initialized
  //   const mins = Math.floor(seconds / 60);
  //   const secs = seconds % 60;
  //   return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  // }
  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  // updateEscalatedTaskStatusFromDesk(task: any): void {
  //   const { remainingSeconds, ...taskWithoutRemaining } = task;
  //   if (task.status === 'Escalated') {
  //     return;
  //   }
  //   // console.log('Task to be escalated:', task);
  //   // Newly added - parentId
  //   const department = task?.service?.category;
  //   const roomNo = task?.room_no;
  //   const task_id = task.id;
  //   // this.getDeskDepartment(roomNo, department);
  //   // const updatedTask = {
  //   //   ...taskWithoutRemaining,
  //   //   status: 'Escalated'
  //   // };
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     payload: {
  //       update_task: {
  //         // status: "Escalated",
  //         // at_desk: task.at_desk,
  //         // Newly added - parentId
  //         // "sequence": 1,
  //         // "staff_id": this.deskStavesIds,
  //         // "logged_in_user_id": Number(this.localService.get('UserId'))
  //         // Newly added - parentId
  //         "hierarchy.department": department,
  //         "at_desk": true,
  //         "member_id": this.member_id,
  //         "room_no": roomNo,
  //         "task_id": task_id,
  //         "status": "Escalated"
  //       }
  //     },
  //     extras: {
  //       find: {
  //         id: task.id
  //       }
  //     }
  //   };
  //   //console.log("Final payload for task update:", requestBody);
  //   this.taskManagementService.updateTaskStatus(requestBody).subscribe(
  //     (resp: any) => {
  //       if (resp?.success === 1 && resp?.status_code === 200) {
  //         this.alertService.success('Task status updated to Escalated.', this.options);
  //         task.status = 'Escalated';
  //         this.escalatedCount += 1;
  //         this.escalatedCountChanged.emit(this.escalatedCount);
  //         this.localService.set('escalatedCount', this.escalatedCount.toString());
  //         // this.refreshData();
  //       } else {
  //         this.alertService.error(resp?.message || 'Update failed', this.options);
  //       }
  //     },
  //     (err: any) => {
  //       this.alertService.error(err?.error?.message || 'Something went wrong!', this.options);
  //     }
  //   );
  // }
  // Newly added - parentId
  // getDeskDepartment(roomNo: any, department: any) {
  //   const staffFindObject = {
  //     "hierarchy.department": department,
  //     "at_desk": true,
  //     "member_id": this.member_id,
  //     "room_no": roomNo
  //   };
  //   const staffRequestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: { find: staffFindObject }
  //   };
  //   this.taskManagementService.getAllStaves(staffRequestBody).subscribe(
  //     (resp: any) => {
  //       if (resp?.success === 1 && resp?.status_code === 200) {
  //         this.deskStaff = resp.result.data;
  //         //store only ids
  //         this.deskStavesIds = this.deskStaff.map((staff: any) => staff.id);
  //         // console.log('Desk Staff:', this.deskStaff);
  //       } else {
  //         this.deskStaff = [];
  //       }
  //     },
  //     () => {
  //       this.deskStaff = [];
  //     }
  //   );
  // }
  getEscalateStyles(order) {
    const seconds = this.escalateSecondsMap.get(order.name) || 0;
    if (order.countingUp) {
      return "escalation";
    } else if (seconds < 30) {
      return "blink-orange";
    } else {
      return "not-escalated";
    }
  }
  getUserDetails(userId, guestName) {
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: { id: this.hotelId } }
    };
    this.profileService.postApiCall(payload, ENDPOINTS.GET_LOGIN_CUSTOMER).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.adminUserData = resp.result.data[0];
      } else {
      }
    });
  }
  onAddAssignee(order) {
    this.openAssigneeModal.emit(order);
  }
  navigateToTimeline(taskId) {
    this.router.navigate(["/timeline", taskId]);
  }
  // async selfAssign(task: any) {
  //   try {
  //     const requestBody = {
  //       domain_name: DOMAIN_NAME,
  //       user_id: USER_ID,
  //       extras: {
  //         find: { id: task.id },
  //         pagination: false,
  //         sorting: true,
  //         sortingDetails: { id: -1 }
  //       }
  //     };
  //     // Convert observable to promise
  //     const response: any = await firstValueFrom(this.taskManagementService.getAllTask(requestBody));
  //     if (response?.success && response.result.data?.length) {
  //       this.assigningTask = response.result.data[0];
  //       // console.log('Assigning Task:', this.assigningTask);
  //       // Await getStaffById() since it already returns a Promise
  //       await this.getStaffById(this.staffId);
  //       // Continue logic after staff is fetched
  //       this.updateStaffDetailsInTask(this.assigningTask);
  //       this.refreshData();
  //       this.selectedStaff = {}; // reset
  //     } else {
  //       console.warn('No task found for given ID');
  //     }
  //   } catch (err) {
  //     console.error('Error fetching task details:', err);
  //     this.alertService.error('Something went wrong while assigning the task.', this.options);
  //   }
  // }
  // getStaffById(staffId: any): Promise<void> {
  //   return new Promise((resolve, reject) => {
  //     const requestBody = {
  //       domain_name: DOMAIN_NAME,
  //       user_id: USER_ID,
  //       extras: {
  //         find: {
  //           member_id: this.member_id,
  //           id: staffId
  //         }
  //       }
  //     };
  //     this.taskManagementService.getAllStaves(requestBody).subscribe(
  //       (resp: any) => {
  //         if (resp?.success === 1 && resp.status_code === 200) {
  //           this.assignedStaff = resp.result.data[0];
  //           // console.log('Staff:', this.assignedStaff);
  //           resolve(this.assignedStaff); // resolve with data
  //         } else {
  //           const message = resp?.message || 'Something bad happened. Please try again!';
  //           this.alertService.error(message, this.options);
  //           reject(message); // reject with error message
  //         }
  //       },
  //       (err: any) => {
  //         const errorMsg = err?.error?.message || 'Something bad happened. Please try again!';
  //         this.alertService.error(errorMsg, this.options);
  //         if (err?.error?.statusCode === 403) {
  //           this.router.navigate(['/login'], { skipLocationChange: false });
  //         }
  //         reject(errorMsg); // reject on error
  //       }
  //     );
  //   });
  // }
  // updateStaffDetailsInTask(task: any) {
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     payload: {
  //       update_task: {
  //         "status": "Assigned",
  //         "assigned_staff_id": this.assignedStaff.id,
  //         "assigned_staff_name": this.assignedStaff.full_name,
  //         "assigned_staff_employee_number": this.assignedStaff.staff_employee_number
  //       }
  //     },
  //     extras: {
  //       find: {
  //         id: task.id
  //       }
  //     }
  //   };
  //   //console.log("Final payload for task update:", requestBody);
  //   this.taskManagementService.updateTaskStatus(requestBody).subscribe(
  //     (resp: any) => {
  //       if (resp?.success === 1 && resp?.status_code === 200) {
  //         this.alertService.success('Task status updated with staff details.', this.options);
  //         try {
  //           this.refreshData();
  //         } catch (error) {
  //           console.error('Error refreshing components:', error);
  //         }
  //       } else {
  //         this.alertService.error(resp?.message || 'Update failed', this.options);
  //       }
  //     },
  //     (err: any) => {
  //       this.alertService.error(err?.error?.message || 'Something went wrong!', this.options);
  //     }
  //   );
  // }
  // Newly added - Menu
  viewMenu(task) {
    if (task && task.pms_order_summary?.items) {
      this.selectedMenuItems = task.pms_order_summary.items;
      this.selectedTotalAmount = task.pms_order_summary.totalAmount;
      this.selectedMenuRoom = task.room_no;
      this.isMenuModalOpen = true;
    } else {
      console.warn("No menu items found for this task.");
      this.selectedMenuItems = [];
      this.selectedTotalAmount = 0;
      this.selectedMenuRoom = task.room_no || "N/A";
      this.isMenuModalOpen = true;
    }
  }
  closeMenuModal() {
    this.isMenuModalOpen = false;
    this.selectedMenuItems = [];
    this.selectedTotalAmount = 0;
    this.selectedMenuRoom = "";
  }
  // Newly added - self assign - checkout
  // Get avaiable and total staves count
  getAssignableCount() {
    const staffList = this.serviceStaves[this.selectedService];
    if (!staffList)
      return 0;
    return staffList.filter((s) => s.status === "assigned" || s.status === "available").length;
  }
  getTotalStaffCount() {
    const staffList = this.serviceStaves[this.selectedService];
    return staffList ? staffList.length : 0;
  }
  getCompleteStaffStyle(staff) {
    let style = {};
    if (staff.is_available === true) {
      style.backgroundColor = "#D0FFC6";
      style.color = "#078338";
      style.cursor = "pointer";
    }
    if (this.selectedStaff?.id === staff.id) {
      style.border = "2px solid #078338";
      style.fontWeight = "600";
    }
    return style;
  }
  selectStaff(staff) {
    if (this.selectedStaff && this.selectedStaff.id === staff.id) {
      this.selectedStaff = {};
      this.isStaffSelected = false;
    } else {
      this.selectedStaff = staff;
      this.isStaffSelected = true;
    }
  }
  openModal(task) {
    this.isModalOpen = true;
    this.assigningTask = task;
    this.selectedRoom = task.room_no;
    this.getAllStaves(this.assigningTask);
  }
  closeModal() {
    this.isModalOpen = false;
    this.selectedStaff = {};
    this.isStaffSelected = false;
  }
  // getAllStaves(task: any): void {
  //   let object = {
  //     "hierarchy.department": task.service.category,
  //     "is_available": true,
  //     "at_desk": false,
  //     "higher_level_officer.id": Number(this.localService.get('UserId')),
  //     "member_id": this.member_id,
  //     // "room_no": this.labelRoomArray
  //   };
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     "extras": {
  //       "find": object
  //     }
  //   };
  //   this.taskManagementService.getAllStaves(requestBody).subscribe(
  //     (resp: any) => {
  //       if (resp?.success === 1 && resp.status_code === 200) {
  //         const allStaves = resp.result.data;
  //         // Collect all higher_level_officer ids
  //         const higherLevelIds = allStaves
  //           .map((staff: any) => staff.higher_level_officer?.id)
  //           .filter((id: any) => id !== null && id !== undefined);
  //         // console.log('Higher Level Officer IDs:', higherLevelIds);
  //         // Filter by higherLevel + room_no.label
  //         this.staves = allStaves.filter((staff: any) => {
  //           // exclude if already a higher_level_officer
  //           if (higherLevelIds.includes(staff.id)) {
  //             return false;
  //           }
  //           // if no room_no array, skip
  //           if (!staff.room_no || staff.room_no.length === 0) {
  //             return false;
  //           }
  //           // extract staff room labels
  //           const staffLabels = staff.room_no.map((r: any) => r.label);
  //           // check if any staff label exists in labelRoomArray
  //           return staffLabels.some((label: string) => this.labelRoomArray.includes(label));
  //         });
  //         // console.log('Filtered Staves:', this.staves);
  //         this.isModalOpen = true;
  //       } else {
  //         const message = resp?.message || 'Something bad happened. Please try again!';
  //         this.alertService.error(message, this.options);
  //       }
  //     },
  //     (err: any) => {
  //       const errorMsg = err?.error?.message || 'Something bad happened. Please try again!';
  //       this.alertService.error(errorMsg, this.options);
  //       if (err?.error?.statusCode === 403) {
  //         this.router.navigate(['/login'], { skipLocationChange: false });
  //       }
  //     }
  //   );
  // }
  getAllStaves(task) {
    return __async(this, null, function* () {
      const customerData = yield this.getCustomerData(this.member_id);
      const roomRanges = customerData.settings?.room_range || [];
      const labelToRoomsMap = {};
      roomRanges.forEach((range) => {
        const start = parseInt(range.startRoom);
        const end = parseInt(range.endRoom);
        const rooms = [];
        for (let i = start; i <= end; i++) {
          rooms.push(i.toString());
        }
        labelToRoomsMap[range.label] = rooms;
      });
      let taskRoomLabel = "";
      Object.keys(labelToRoomsMap).forEach((label) => {
        if (labelToRoomsMap[label].includes(task.room_no)) {
          taskRoomLabel = label;
        }
      });
      const currentUserId = Number(this.localService.get("UserId"));
      let object = {
        // "hierarchy.department": task.service.category,
        "is_available": true,
        // "at_desk": false,
        "member_id": this.member_id
      };
      object["hierarchy.department"] = task.service.category;
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        "extras": { "find": object }
      };
      this.taskManagementService.getAllStaves(requestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp.status_code === 200) {
          const allStaves = resp.result.data;
          const userRelatedStaves = allStaves.filter((staff) => {
            const higherOfficers = Array.isArray(staff.higher_level_officer) ? staff.higher_level_officer : [];
            const isHigherOfficer = higherOfficers.some((officer) => officer?.id === currentUserId);
            return isHigherOfficer || staff.id === currentUserId;
          });
          this.staves = userRelatedStaves;
          this.isModalOpen = true;
        } else {
          this.alertService.error(resp?.message || "Something bad happened. Please try again!", this.options);
        }
      }, (err) => {
        const errorMsg = err?.error?.message || "Something bad happened. Please try again!";
        this.alertService.error(errorMsg, this.options);
        if (err?.error?.statusCode === 403)
          this.router.navigate(["/login"]);
      });
    });
  }
  selfAssign() {
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: { id: this.assigningTask.id },
        // fetch only this task
        pagination: false,
        sorting: true,
        sortingDetails: { id: -1 }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (response?.success && response.result.data?.length) {
          this.assigningTask = response.result.data[0];
          if (this.isStaffSelected) {
            this.updateStaffDetailsInTask(this.assigningTask);
          }
          this.closeModal();
          this.selectedStaff = {};
        }
      },
      error: (err) => {
        console.error("Error fetching task details:", err);
      }
    });
  }
  closeTaskUpdatedModal() {
    this.taskUpdateModal = false;
  }
  updateStaffDetailsInTask(task) {
    return __async(this, null, function* () {
      let deskStaffId = Number(this.localService.get("UserId"));
      const servicePayload = {};
      if (task.service?.belongs_to != null)
        servicePayload.belongs_to = task.service.belongs_to;
      if (task.service?.category != null)
        servicePayload.category = task.service.category;
      if (task.service?.quantity != null)
        servicePayload.quantity = task.service.quantity;
      if (task.service?.service_description != null)
        servicePayload.service_description = task.service.service_description;
      if (task.service?.service_id != null)
        servicePayload.service_id = task.service.service_id;
      if (task.service?.service_name != null)
        servicePayload.service_name = task.service.service_name;
      if (task.service?.time_bound_value != null)
        servicePayload.time_bound_value = task.service.time_bound_value;
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        payload: {
          update_task: {
            "guest_id": task.guest_id,
            "staff_desk_id": deskStaffId,
            "status": "Assigned",
            "assigned_staff_id": this.selectedStaff.id,
            "assigned_staff_name": this.selectedStaff.full_name,
            "assigned_staff_employee_number": this.selectedStaff.staff_employee_number,
            "department": task.service.category
            // Newly added for sending time_bound_value
            // service: servicePayload
            // End of newly added for sending time_bound_value
          }
        },
        extras: {
          find: {
            id: task.id
          }
        }
      };
      this.taskManagementService.updateTaskStatus(requestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp?.status_code === 200) {
          this.alertService.success("Task status updated with staff details.", this.options);
          this.closeModal();
          this.refreshData();
        } else {
          this.alertService.error(resp?.message || "Update failed", this.options);
        }
      }, (err) => {
        this.alertService.error(err?.error?.message || "Something went wrong!", this.options);
      });
    });
  }
  // Newly added for late checkout
  updateStatus(task, event) {
    let deskStaffId = Number(this.localService.get("UserId"));
    const target = event.target;
    const status = target.value;
    const staffDataString = this.localService.get("StaffData");
    const staffData = staffDataString ? JSON.parse(staffDataString) : null;
    if (!status)
      return;
    const now = /* @__PURE__ */ new Date();
    const completed_time = now.toISOString().replace("Z", "");
    const servicePayload = {};
    if (task.service?.belongs_to != null)
      servicePayload.belongs_to = task.service.belongs_to;
    if (task.service?.category != null)
      servicePayload.category = task.service.category;
    if (task.service?.quantity != null)
      servicePayload.quantity = task.service.quantity;
    if (task.service?.service_description != null)
      servicePayload.service_description = task.service.service_description;
    if (task.service?.service_id != null)
      servicePayload.service_id = task.service.service_id;
    if (task.service?.service_name != null)
      servicePayload.service_name = task.service.service_name;
    if (task.service?.time_bound_value != null)
      servicePayload.time_bound_value = task.service.time_bound_value;
    const req = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        update_task: {
          guest_id: task.guest_id,
          staff_desk_id: deskStaffId,
          checkout_status: status,
          assigned_staff_id: staffData.staff_id,
          assigned_staff_name: staffData.full_name,
          asigned_staff_employee_number: staffData.staff_employee_number,
          status: "Completed",
          completed_time,
          department: task.service.category
          // Newly added for sending time_bound_value
          // service: servicePayload
          // End of newly added for sending time_bound_value
        }
      },
      extras: {
        find: {
          id: task.id,
          member_id: this.member_id
        }
      }
    };
    this.taskManagementService.updateTaskStatus(req).subscribe({
      next: (res) => {
        task.checkout_status = status;
        this.refreshData();
      },
      error: (err) => {
        console.error("Error updating status:", err);
      }
    });
  }
  // Handles selection from dropdown (Approved / Rejected)
  // onLateCheckoutSelect(task: any, event: Event) {
  //   const target = event.target as HTMLSelectElement;
  //   const status = target.value;
  //   if (status === 'Approved') {
  //     // Open amount entry modal
  //     this.openApproveModal(task);
  //   } else if (status === 'Rejected') {
  //     // Directly reject
  //     this.updateStatusAfterApproval(task, status, 0);
  //   }
  // }
  // // When Approve is confirmed from modal
  // confirmApprove() {
  //   if (!this.enteredAmount || this.enteredAmount <= 0) return;
  //   this.isApproveModalOpen = false;
  //   // Call API to update task with amount
  //   this.updateStatusAfterApproval(this.selectedTask, 'Approved', this.enteredAmount);
  // }
  // // Actual backend update call
  // updateStatusAfterApproval(task: any, status: string, amount: number) {
  //   const staffDataString = this.localService.get('StaffData');
  //   const staffData = staffDataString ? JSON.parse(staffDataString) : null;
  //   // Current time for completed_time
  //   const now = new Date();
  //   const completed_time = now.toISOString().replace('Z', '');
  //   const req = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     payload: {
  //       update_task: {
  //         checkout_status: status,
  //         assigned_staff_id: staffData?.staff_id,
  //         assigned_staff_name: staffData?.full_name,
  //         assigned_staff_employee_number: staffData?.staff_employee_number,
  //         status: 'Completed',
  //         completed_time: completed_time,
  //         checkout_amount: amount || null, // Only include amount if Approved
  //       }
  //     },
  //     extras: {
  //       find: {
  //         id: task.id,
  //         member_id: this.member_id
  //       }
  //     }
  //   };
  //   console.log('Final Approve/Reject Request:', req);
  //   this.taskManagementService.updateTaskStatus(req).subscribe({
  //     next: (res) => {
  //       // console.log('Checkout status updated successfully:', res);
  //       task.checkout_status = status;
  //       task.checkout_amount = amount;
  //       this.refreshData();
  //     },
  //     error: (err) => {
  //       console.error('Error updating checkout status:', err);
  //     }
  //   });
  // }
  // // Open View Details modal
  // openViewDetailsModal(task: any) {
  //   this.selectedTask = task;
  //   this.isViewDetailsModalOpen = true;
  // }
  // // Close View Details modal
  // closeViewDetailsModal() {
  //   this.isViewDetailsModalOpen = false;
  // }
  // // Open Approve modal
  // openApproveModal(task: any) {
  //   this.selectedTask = task;
  //   this.enteredAmount = null;
  //   this.isApproveEnabled = false;
  //   this.isApproveModalOpen = true;
  // }
  // // Close Approve modal
  // closeApproveModal() {
  //   this.isApproveModalOpen = false;
  // }
  // // Prevent typing invalid characters like '-', '+', 'e', etc.
  // preventInvalidInput(event: KeyboardEvent) {
  //   const invalidChars = ['-', '+', 'e', 'E'];
  //   if (invalidChars.includes(event.key)) {
  //     event.preventDefault();
  //   }
  // }
  // // Validate input and ensure minimum 1
  // onAmountInputChange(event: any) {
  //   let value = Number(event.target.value);
  //   if (isNaN(value) || value < 1) {
  //     this.enteredAmount = 1;
  //   } else {
  //     this.enteredAmount = value;
  //   }
  //   this.isApproveEnabled = this.enteredAmount >= 1;
  // }
  // Open Late Checkout Modal
  openLateCheckoutModal(task) {
    this.selectedTask = task;
    this.enteredAmount = null;
    this.isApproveEnabled = false;
    this.isLateCheckoutModalOpen = true;
    this.showAmountInput = true;
  }
  // Close Modal
  closeLateCheckoutModal() {
    this.isLateCheckoutModalOpen = false;
  }
  // Confirm Approval or Rejection
  // Approve or Reject
  confirmLateCheckout(status) {
    if (status === "Price Updated") {
      if (!this.enteredAmount || this.enteredAmount < 1) {
        this.amountError = "Amount must be 1 or greater";
        return;
      }
      this.updateLateCheckoutTask(this.selectedTask, status, this.enteredAmount);
    } else if (status === "Rejected") {
      this.updateLateCheckoutTask(this.selectedTask, status, null);
    }
    this.closeLateCheckoutModal();
  }
  // API call to update task
  updateLateCheckoutTask(task, status, amount) {
    let deskStaffId = Number(this.localService.get("UserId"));
    const staffDataString = this.localService.get("StaffData");
    const staffData = staffDataString ? JSON.parse(staffDataString) : null;
    const now = /* @__PURE__ */ new Date();
    const completed_time = now.toISOString().replace("Z", "");
    const servicePayload = {};
    if (task.service?.belongs_to != null)
      servicePayload.belongs_to = task.service.belongs_to;
    if (task.service?.category != null)
      servicePayload.category = task.service.category;
    if (task.service?.quantity != null)
      servicePayload.quantity = task.service.quantity;
    if (task.service?.service_description != null)
      servicePayload.service_description = task.service.service_description;
    if (task.service?.service_id != null)
      servicePayload.service_id = task.service.service_id;
    if (task.service?.service_name != null)
      servicePayload.service_name = task.service.service_name;
    if (task.service?.time_bound_value != null)
      servicePayload.time_bound_value = task.service.time_bound_value;
    const updateTaskPayload = {
      guest_id: task.guest_id,
      staff_desk_id: deskStaffId,
      checkout_status: status,
      assigned_staff_id: staffData?.staff_id,
      assigned_staff_name: staffData?.full_name,
      assigned_staff_employee_number: staffData?.staff_employee_number,
      status: "Completed",
      completed_time,
      department: task.service.category
      // Newly added for sending time_bound_value
      // service: servicePayload
      // End of newly added for sending time_bound_value
    };
    if (status === "Price Updated") {
      updateTaskPayload.late_checkout_amount = amount;
    }
    const req = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        update_task: updateTaskPayload
      },
      extras: {
        find: {
          id: task.id,
          member_id: this.member_id
        }
      }
    };
    this.taskManagementService.updateTaskStatus(req).subscribe({
      next: (res) => {
        task.checkout_status = status;
        task.late_checkout_amount = amount;
        this.refreshData();
      },
      error: (err) => console.error("Error updating late checkout:", err)
    });
  }
  // Prevent typing invalid characters
  preventInvalidKeys(event) {
    const invalidKeys = ["-", "+", "e", "E", ".", ","];
    if (invalidKeys.includes(event.key))
      event.preventDefault();
  }
  // Validate input value
  // Validate input value when typing
  onAmountInputChange(event) {
    const valueStr = event.target.value;
    let value = Number(valueStr);
    if (valueStr && !isNaN(value) && value >= 1) {
      this.enteredAmount = Math.floor(value);
      this.isApproveEnabled = true;
      this.clearAmountError();
    } else {
      this.enteredAmount = null;
      this.isApproveEnabled = false;
      this.showAmountError("Amount must be 1 or greater");
    }
  }
  // Show error with 2-second auto-clear
  showAmountError(msg) {
    this.amountError = msg;
    if (this.errorTimeout)
      clearTimeout(this.errorTimeout);
    this.errorTimeout = setTimeout(() => {
      this.amountError = null;
      this.errorTimeout = null;
    }, 2e3);
  }
  //clear error immediately (on valid input)
  clearAmountError() {
    this.amountError = null;
    if (this.errorTimeout) {
      clearTimeout(this.errorTimeout);
      this.errorTimeout = null;
    }
  }
  // Newly added - Help Service
  openHelpServiceModal(task) {
    this.selectedHelpServiceTask = task;
    this.isHelpServiceModalOpen = true;
  }
  closeHelpServiceModal() {
    this.isHelpServiceModalOpen = false;
    this.selectedHelpServiceTask = null;
  }
  filterByValue(term) {
    this.searchRoomNo = term.trim().toLowerCase();
    const searchTerm = term.trim().toLowerCase();
    if (!searchTerm) {
      this.filteredTasks = [...this.tasks];
    } else {
      this.filteredTasks = this.tasks.filter((task) => {
        const roomValue = task.room_no?.toString().trim().toLowerCase();
        const guestValue = (task.guest_name || task.task_created_by)?.toString().trim().toLowerCase();
        const roomMatch = roomValue?.startsWith(searchTerm);
        const guestMatch = guestValue?.startsWith(searchTerm);
        return roomMatch || guestMatch;
      });
    }
    this.currentPage = 1;
    this.totalTasks = this.filteredTasks.length;
    this.totalPages = Math.ceil(this.totalTasks / this.pageSize);
    this.updatePaginatedTasks();
  }
  // Newest ASAP tasks first (based on order_date + order_time)
  sortAsapTasksByMostRecent() {
    if (!Array.isArray(this.tasks))
      return;
    this.tasks.sort((a, b) => {
      const aTime = (/* @__PURE__ */ new Date(`${a?.order_date || ""} ${a?.order_time || ""}`)).getTime();
      const bTime = (/* @__PURE__ */ new Date(`${b?.order_date || ""} ${b?.order_time || ""}`)).getTime();
      return bTime - aTime;
    });
  }
  // formatSeconds(seconds: any): string {
  //   if (seconds === 'Assigned') return 'Assigned';
  //   const mins = Math.floor(seconds / 60);
  //   const secs = seconds % 60;
  //   return `${mins}:${secs < 10 ? '0' + secs : secs}`;
  // }
  // Newly added - checkout self assign(Initiate)
  initiateCheckout(task) {
    return __async(this, null, function* () {
      let deskStaffId = Number(this.localService.get("UserId"));
      const servicePayload = {};
      if (task.service?.belongs_to != null)
        servicePayload.belongs_to = task.service.belongs_to;
      if (task.service?.category != null)
        servicePayload.category = task.service.category;
      if (task.service?.quantity != null)
        servicePayload.quantity = task.service.quantity;
      if (task.service?.service_description != null)
        servicePayload.service_description = task.service.service_description;
      if (task.service?.service_id != null)
        servicePayload.service_id = task.service.service_id;
      if (task.service?.service_name != null)
        servicePayload.service_name = task.service.service_name;
      if (task.service?.time_bound_value != null)
        servicePayload.time_bound_value = task.service.time_bound_value;
      yield this.getDeskStaff(deskStaffId);
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        payload: {
          update_task: {
            "guest_id": task.guest_id,
            "staff_desk_id": deskStaffId,
            "status": "Processing",
            "assigned_staff_id": this.deskStaffData.id,
            "assigned_staff_name": this.deskStaffData.full_name,
            "department": task.service.category,
            // Newly added for sending time_bound_value
            "service": servicePayload
            // End of newly added for sending time_bound_value
          }
        },
        extras: {
          find: {
            id: task.id
          }
        }
      };
      this.taskManagementService.updateTaskStatus(requestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp?.status_code === 200) {
          this.alertService.success("Task status updated with staff details.", this.options);
          this.refreshData();
        } else {
          this.alertService.error(resp?.message || "Update failed", this.options);
        }
      }, (err) => {
        this.alertService.error(err?.error?.message || "Something went wrong!", this.options);
      });
    });
  }
  getDeskStaff(deskStaffId) {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      "extras": { "find": { "id": deskStaffId } }
    };
    return new Promise((resolve, reject) => {
      this.taskManagementService.getAllStaves(requestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp.status_code === 200) {
          this.deskStaffData = resp.result.data[0];
          resolve();
        } else {
          this.alertService.error(resp?.message || "Something bad happened. Please try again!", this.options);
          reject(resp);
        }
      }, (err) => {
        const errorMsg = err?.error?.message || "Something bad happened. Please try again!";
        this.alertService.error(errorMsg, this.options);
        if (err?.error?.statusCode === 403)
          this.router.navigate(["/login"]);
        reject(err);
      });
    });
  }
  // Get all at_desk staff IDs based on hierarchy (similar to baseStaffIds)
  getAtDeskStaffIds() {
    return new Promise((resolve) => {
      if (this.customerType !== "Staff") {
        resolve([]);
        return;
      }
      const hierarchy = this.localService.get("hierarchy");
      const hierarchyParse = JSON.parse(hierarchy || "[]");
      const department = hierarchyParse?.map((item) => item.department);
      const staffData = this.localService.get("StaffData");
      const staffDataParse = JSON.parse(staffData || "{}");
      const staffId = Number(staffDataParse?.staff_id);
      const memberId = this.member_id;
      if (!staffId || !memberId) {
        resolve([]);
        return;
      }
      const find = (Array.isArray(department) ? !department.includes("Default") : department !== "Default" && !!department) ? { member_id: memberId, "hierarchy.department": department } : { member_id: memberId };
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find
        }
      };
      this.taskManagementService.getAllStaves(requestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp.status_code === 200) {
          const allStaff = resp.result.data;
          const atDeskStaffIds = [];
          const loggedInStaff = allStaff.find((s) => s.id === staffId);
          if (loggedInStaff && loggedInStaff.at_desk === true) {
            atDeskStaffIds.push(loggedInStaff.id);
          }
          const traverse = (currentId) => {
            const children = allStaff.filter((s) => Array.isArray(s.higher_level_officer) && s.higher_level_officer.some((officer) => officer?.id === currentId));
            children.forEach((child) => {
              if (child.at_desk === true && !atDeskStaffIds.includes(child.id)) {
                atDeskStaffIds.push(child.id);
              }
              traverse(child.id);
            });
          };
          traverse(staffId);
          resolve(atDeskStaffIds);
        } else {
          resolve([]);
        }
      }, (err) => {
        console.error("Error fetching at_desk staff IDs:", err);
        resolve([]);
      });
    });
  }
  static \u0275fac = function AsapCartComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AsapCartComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(ProfileService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(FirestoreListenerService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(HotelListService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AsapCartComponent, selectors: [["app-asap-cart"]], outputs: { openAssigneeModal: "openAssigneeModal", escalatedCountChanged: "escalatedCountChanged" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 8, vars: 8, consts: [["noStaffActions", ""], ["noItems", ""], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "asap-cart-table table", 4, "ngIf"], ["class", "pagination-container", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top: 0; left: 0; width: 100%; z-index: 9999;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top: 0; left: 0; width: 100%; z-index: 10000;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top:0; left:0; width:100%; z-index:10000;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center", "style", "\n        position: fixed;\n        inset: 0;\n        background: rgba(0,0,0,0.45);\n        z-index: 1050;\n     ", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "asap-cart-table", "table"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["colspan", "10", 1, "text-center", "text-muted"], [2, "cursor", "pointer", 3, "click"], [3, "ngClass", 4, "ngIf"], ["style", "color: #545460; border: none !important; cursor: pointer; text-decoration: underline;", 3, "click", 4, "ngIf"], ["style", "color: #545460; border: none !important; cursor: not-allowed;", 4, "ngIf"], ["style", "color: #545460; border: none !important; cursor: pointer;", 4, "ngIf"], [3, "ngClass"], [2, "color", "#545460", "border", "none !important", "cursor", "pointer", "text-decoration", "underline", 3, "click"], [2, "color", "#545460", "border", "none !important", "cursor", "not-allowed"], [2, "color", "#545460", "border", "none !important", "cursor", "pointer"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], [1, "d-flex", "justify-content-center", "align-items-center", "staff-modal", 2, "height", "100vh", "background", "rgba(0,0,0,0.5)", "position", "fixed", "top", "0", "left", "0", "width", "100%", "z-index", "9999"], [1, "bg-white", "p-4", "rounded", 2, "width", "35%", "border-radius", "20px"], [1, "fw-bold", "mb-4", 2, "font-size", "18px"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-2"], [1, "fw-bold", "mb-0", 2, "font-size", "14px"], [1, "rounded", "p-3", "d-flex", "flex-wrap", "gap-2", 2, "border", "1px dashed #D5D5D5"], ["class", "text-muted fw-semibold", "style", "font-size: 13px;", 4, "ngIf"], ["class", "px-2 py-1 rounded", "style", "font-size: 13px", 3, "ngStyle", "click", 4, "ngFor", "ngForOf"], ["class", "mt-4", 4, "ngIf", "ngIfElse"], [1, "text-muted", "fw-semibold", 2, "font-size", "13px"], [1, "px-2", "py-1", "rounded", 2, "font-size", "13px", 3, "click", "ngStyle"], [1, "mt-4"], [1, "btn", "fw-bold", "w-100", "mb-2", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click", "disabled"], [1, "btn", "w-100", "shadow-none", 2, "background-color", "#C4C4C4", "color", "white", 3, "click"], [1, "btn", "w-100", "shadow-none", "mt-4", 2, "background-color", "#800020", "color", "white", 3, "click"], [1, "d-flex", "justify-content-center", "align-items-center", "staff-modal", 2, "height", "100vh", "background", "rgba(0,0,0,0.5)", "position", "fixed", "top", "0", "left", "0", "width", "100%", "z-index", "10000"], [1, "bg-white", "p-3", "rounded", 2, "width", "30%", "border-radius", "20px", "text-align", "center"], [1, "fw-bold", "mb-3", 2, "font-size", "18px", "color", "#800020"], [1, "mb-3", 2, "font-size", "16px", "color", "#545460"], [1, "fw-bold"], [1, "btn", "w-25", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click"], [4, "ngIf", "ngIfElse"], [1, "mt-4", "text-center"], [1, "btn", "fw-bold", "w-100", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click"], [1, "table", "table-bordered", "text-center", 2, "font-size", "14px", "background-color", "white"], [1, "text-end", "fw-bold", "mt-3", 2, "font-size", "15px"], [2, "color", "#800020"], [1, "text-center", "text-muted", "fw-semibold", "mt-3"], [1, "bg-white", "p-4", "rounded", 2, "width", "35%", "border-radius", "15px"], [1, "fw-bold", "mb-3", 2, "color", "#800020"], [2, "font-size", "14px", "color", "#545460"], [1, "d-flex", "justify-content-between", "mt-4"], [1, "btn", "w-30", "shadow-none", 2, "background-color", "#454242", "color", "white", 3, "click"], [1, "btn", "w-30", "shadow-none", 2, "background-color", "#004600", "color", "white", 3, "click", "disabled"], [1, "btn", "w-30", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click"], [2, "font-size", "14px", "color", "#545460", "margin-bottom", "3px"], ["type", "number", "placeholder", "Enter amount", 1, "form-control", "shadow-none", "mb-1", 2, "border-radius", "8px", "font-size", "14px", 3, "ngModelChange", "input", "keydown", "ngModel"], ["class", "text-danger fw-semibold", "style", "font-size:13px; margin-top:4px;", 4, "ngIf"], [1, "text-danger", "fw-semibold", 2, "font-size", "13px", "margin-top", "4px"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.45)", "z-index", "1050"], [2, "width", "400px", "background", "#ffffff", "border-radius", "12px", "box-shadow", "0 6px 18px rgba(0,0,0,0.15)", "font-family", "'Poppins', sans-serif", "animation", "fadeIn 0.25s ease"], [2, "background-color", "#800020", "color", "#fff", "padding", "10px 16px", "display", "flex", "justify-content", "space-between", "align-items", "center"], [2, "margin", "0", "font-weight", "600", "font-size", "16px"], [2, "background", "transparent", "border", "none", "color", "#fff", "font-size", "20px", "cursor", "pointer", "line-height", "1", 3, "click"], [2, "padding", "14px 18px", "color", "#333", "font-size", "14px", "line-height", "1.5"], [2, "margin-bottom", "4px"], [2, "margin-top", "6px"], [2, "margin-top", "3px", "font-size", "13.5px", "color", "#444", "white-space", "pre-wrap", "word-wrap", "break-word"], [2, "border-top", "1px solid #eee", "padding", "8px 0", "display", "flex", "justify-content", "center", "background", "#fafafa"], ["onmouseover", "this.style.backgroundColor='#a52a3d'", "onmouseout", "this.style.backgroundColor='#800020'", 2, "background-color", "#800020", "color", "white", "border", "none", "border-radius", "6px", "padding", "5px 26px", "font-size", "13.5px", "font-weight", "500", "transition", "all 0.3s ease", 3, "click"]], template: function AsapCartComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, AsapCartComponent_div_0_Template, 7, 0, "div", 2)(1, AsapCartComponent_table_1_Template, 24, 3, "table", 3)(2, AsapCartComponent_div_2_Template, 6, 3, "div", 4)(3, AsapCartComponent_div_3_Template, 13, 5, "div", 5)(4, AsapCartComponent_div_4_Template, 11, 1, "div", 6)(5, AsapCartComponent_div_5_Template, 10, 3, "div", 5)(6, AsapCartComponent_div_6_Template, 32, 20, "div", 7)(7, AsapCartComponent_div_7_Template, 21, 2, "div", 8);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.taskUpdateModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isMenuModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLateCheckoutModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isHelpServiceModalOpen);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, NgStyle, CurrencyPipe, DatePipe, FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.asap-cart-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6 !important;\n  border-right: 1px solid #dee2e6 !important;\n}\n.asap-cart-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #f2f2f2;\n  color: #800020;\n  text-align: center;\n  font-size: 14px;\n  border: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n}\n.asap-cart-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6;\n  border-right: 1px solid #dee2e6;\n}\n.asap-cart-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 13px;\n  text-align: center;\n  border-top: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n  font-weight: 600;\n}\n.escalated[_ngcontent-%COMP%] {\n  background-color: #FFC3C3 !important;\n}\n.not-escalated[_ngcontent-%COMP%] {\n  background-color: white !important;\n}\n.escalation[_ngcontent-%COMP%] {\n  color: #E70909;\n  background-color: #FFC3C3 !important;\n}\n.not-escalated[_ngcontent-%COMP%] {\n  color: #059956;\n}\n.blink-orange[_ngcontent-%COMP%] {\n  color: #E27F15;\n  animation: _ngcontent-%COMP%_blink 0.5s step-start 0s infinite;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: end;\n  gap: 8px;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n@keyframes _ngcontent-%COMP%_blink {\n  50% {\n    opacity: 0;\n  }\n}\ninput[type=number][_ngcontent-%COMP%]::-webkit-inner-spin-button, \ninput[type=number][_ngcontent-%COMP%]::-webkit-outer-spin-button {\n  -webkit-appearance: none;\n  margin: 0;\n}\ninput[type=number][_ngcontent-%COMP%] {\n  -moz-appearance: textfield;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=asap-cart.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AsapCartComponent, { className: "AsapCartComponent", filePath: "src\\app\\task-management\\asap-cart\\asap-cart.component.ts", lineNumber: 27 });
})();

// src/app/task-management/processing/processing.component.ts
function ProcessingComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 8)(2, "div", 9)(3, "span", 10);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 11);
    \u0275\u0275text(6, "Loading tasks...");
    \u0275\u0275elementEnd()()();
  }
}
function ProcessingComponent_table_1_tr_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 15);
    \u0275\u0275text(2, "No guest tasks found");
    \u0275\u0275elementEnd()();
  }
}
function ProcessingComponent_table_1_tr_25_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", task_r2 == null ? null : task_r2.checkout_status, ")");
  }
}
function ProcessingComponent_table_1_tr_25_button_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function ProcessingComponent_table_1_tr_25_button_23_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.toggleActionMenu(task_r2.id);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275text(1, " \u22EE ");
    \u0275\u0275elementEnd();
  }
}
function ProcessingComponent_table_1_tr_25_div_24_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function ProcessingComponent_table_1_tr_25_div_24_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const task_r2 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.openHelpServiceModal(task_r2);
      return \u0275\u0275resetView(ctx_r2.toggleActionMenu(task_r2.id));
    });
    \u0275\u0275text(1, " View Details ");
    \u0275\u0275elementEnd();
  }
}
function ProcessingComponent_table_1_tr_25_div_24_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function ProcessingComponent_table_1_tr_25_div_24_button_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const task_r2 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.viewMenu(task_r2);
      return \u0275\u0275resetView(ctx_r2.toggleActionMenu(task_r2.id));
    });
    \u0275\u0275text(1, " View Menu ");
    \u0275\u0275elementEnd();
  }
}
function ProcessingComponent_table_1_tr_25_div_24_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function ProcessingComponent_table_1_tr_25_div_24_button_3_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const task_r2 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.taskCompletionUpdate(task_r2);
      return \u0275\u0275resetView(ctx_r2.toggleActionMenu(task_r2.id));
    });
    \u0275\u0275text(1, " Completed ");
    \u0275\u0275elementEnd();
  }
}
function ProcessingComponent_table_1_tr_25_div_24_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function ProcessingComponent_table_1_tr_25_div_24_button_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const task_r2 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.openUpdateTimeModal(task_r2);
      return \u0275\u0275resetView(ctx_r2.toggleActionMenu(task_r2.id));
    });
    \u0275\u0275text(1, " Update Time ");
    \u0275\u0275elementEnd();
  }
}
function ProcessingComponent_table_1_tr_25_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275template(1, ProcessingComponent_table_1_tr_25_div_24_button_1_Template, 2, 0, "button", 23)(2, ProcessingComponent_table_1_tr_25_div_24_button_2_Template, 2, 0, "button", 23)(3, ProcessingComponent_table_1_tr_25_div_24_button_3_Template, 2, 0, "button", 24)(4, ProcessingComponent_table_1_tr_25_div_24_button_4_Template, 2, 0, "button", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Help Service");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Menu Ordering");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.assigned_staff_id == ctx_r2.selfStaffId);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.assigned_staff_id == ctx_r2.selfStaffId && (task_r2.service == null ? null : task_r2.service.belongs_to) === "Menu Ordering");
  }
}
function ProcessingComponent_table_1_tr_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 16);
    \u0275\u0275listener("click", function ProcessingComponent_table_1_tr_25_Template_td_click_1_listener() {
      const task_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.navigateToTimeline(task_r2.id));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275template(7, ProcessingComponent_table_1_tr_25_span_7_Template, 2, 1, "span", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td")(18, "div", 17);
    \u0275\u0275text(19, " Processing ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "td");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "td", 18);
    \u0275\u0275template(23, ProcessingComponent_table_1_tr_25_button_23_Template, 2, 0, "button", 19)(24, ProcessingComponent_table_1_tr_25_div_24_Template, 5, 4, "div", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const task_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.guest_name || task_r2.task_created_by);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.room_no);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.service.service_name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.service.belongs_to === "Late checkout");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((task_r2.service == null ? null : task_r2.service.quantity) || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 11, task_r2.order_date, "dd-MM-yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r2.order_time);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.expectedTimesMap[task_r2.id]);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(task_r2.assigned_staff_name);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && ((task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Help Service" || (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Menu Ordering") || task_r2.assigned_staff_id == ctx_r2.selfStaffId);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.openActionMenuId === task_r2.id);
  }
}
function ProcessingComponent_table_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 12)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Room No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Service");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Service Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Service Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Expected Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th");
    \u0275\u0275text(20, "Assignee");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "th");
    \u0275\u0275text(22, "Action");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "tbody");
    \u0275\u0275template(24, ProcessingComponent_table_1_tr_24_Template, 3, 0, "tr", 13)(25, ProcessingComponent_table_1_tr_25_Template, 25, 14, "tr", 14);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(24);
    \u0275\u0275property("ngIf", !ctx_r2.allProcessedTasks || ctx_r2.allProcessedTasks.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.allProcessedTasks);
  }
}
function ProcessingComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29)(1, "button", 30);
    \u0275\u0275listener("click", function ProcessingComponent_div_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.previousPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 31);
    \u0275\u0275twoWayListener("ngModelChange", function ProcessingComponent_div_2_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.currentPage, $event) || (ctx_r2.currentPage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 30);
    \u0275\u0275listener("click", function ProcessingComponent_div_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextPage());
    });
    \u0275\u0275text(5, " Next ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.currentPage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === ctx_r2.totalPages);
  }
}
function ProcessingComponent_div_3_div_4_tr_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r11.itemName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r11.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 3, item_r11.price + item_r11.tax, "INR"));
  }
}
function ProcessingComponent_div_3_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "table", 38)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Item Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Price");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "tbody");
    \u0275\u0275template(11, ProcessingComponent_div_3_div_4_tr_11_Template, 8, 6, "tr", 14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 39);
    \u0275\u0275text(13, " Total Amount: ");
    \u0275\u0275elementStart(14, "span", 40);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "currency");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275property("ngForOf", ctx_r2.selectedMenuItems);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 2, ctx_r2.selectedTotalAmount, "INR"));
  }
}
function ProcessingComponent_div_3_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 41);
    \u0275\u0275text(1, "No items found");
    \u0275\u0275elementEnd();
  }
}
function ProcessingComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 33)(2, "h5", 34);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ProcessingComponent_div_3_div_4_Template, 17, 5, "div", 35)(5, ProcessingComponent_div_3_ng_template_5_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(7, "div", 36)(8, "button", 37);
    \u0275\u0275listener("click", function ProcessingComponent_div_3_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeMenuModal());
    });
    \u0275\u0275text(9, "Close");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const noItems_r12 = \u0275\u0275reference(6);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Room No: ", ctx_r2.selectedMenuRoom, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selectedMenuItems && ctx_r2.selectedMenuItems.length > 0)("ngIfElse", noItems_r12);
  }
}
function ProcessingComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 43)(2, "div", 44)(3, "h5", 45);
    \u0275\u0275text(4, "Help Service Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 46);
    \u0275\u0275listener("click", function ProcessingComponent_div_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(6, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 47)(8, "div", 48)(9, "strong", 40);
    \u0275\u0275text(10, "Guest:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 49)(14, "strong", 40);
    \u0275\u0275text(15, "Description:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 50);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 51)(19, "button", 52);
    \u0275\u0275listener("click", function ProcessingComponent_div_4_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(20, " Close ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate((ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.guest_name) || (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.task_created_by));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.help_remarks) || "No description provided", " ");
  }
}
function ProcessingComponent_div_5_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.updateTimeError, " ");
  }
}
function ProcessingComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 53)(1, "div", 54)(2, "div", 55)(3, "h4", 56);
    \u0275\u0275text(4, "Update Time Bound Value");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 57);
    \u0275\u0275listener("click", function ProcessingComponent_div_5_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeUpdateTimeModal());
    });
    \u0275\u0275text(6, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 58)(8, "p", 59);
    \u0275\u0275text(9, "Update the expected time (in minutes) for this task.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 60)(11, "label", 61);
    \u0275\u0275text(12, "Expected Time (Mins):");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 62);
    \u0275\u0275twoWayListener("ngModelChange", function ProcessingComponent_div_5_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.additionalTimeInput, $event) || (ctx_r2.additionalTimeInput = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keypress", function ProcessingComponent_div_5_Template_input_keypress_13_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.preventInvalidChars($event));
    })("paste", function ProcessingComponent_div_5_Template_input_paste_13_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onPaste($event));
    })("ngModelChange", function ProcessingComponent_div_5_Template_input_ngModelChange_13_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onTimeInputChange());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, ProcessingComponent_div_5_div_14_Template, 2, 1, "div", 63);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 64)(16, "button", 65);
    \u0275\u0275listener("click", function ProcessingComponent_div_5_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeUpdateTimeModal());
    });
    \u0275\u0275text(17, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 66);
    \u0275\u0275listener("click", function ProcessingComponent_div_5_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.submitTimeUpdate());
    });
    \u0275\u0275text(19, " Update ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(13);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.additionalTimeInput);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.updateTimeError);
    \u0275\u0275advance(4);
    \u0275\u0275styleProp("opacity", !ctx_r2.additionalTimeInput || ctx_r2.updateTimeError !== "" ? 0.5 : 1)("cursor", !ctx_r2.additionalTimeInput || ctx_r2.updateTimeError !== "" ? "not-allowed" : "pointer");
    \u0275\u0275property("disabled", !ctx_r2.additionalTimeInput || ctx_r2.updateTimeError !== "");
  }
}
var ProcessingComponent = class _ProcessingComponent {
  taskManagementService;
  localService;
  alertsService;
  router;
  loaderService;
  hotelListService;
  serviceDetailService;
  // Processed orders data
  // processedOrders = [
  //   {
  //     name: 'Ava Green',
  //     roomNo: '101',
  //     service: 'Room Cleaning',
  //     orderTime: '10:00 AM',
  //     deliveredTime: '10:30 AM',
  //     assignedStaff: 'Elena'
  //   },
  //   {
  //     name: 'Liam Smith',
  //     roomNo: '202',
  //     service: 'Laundry',
  //     orderTime: '10:15 AM',
  //     deliveredTime: '10:45 AM',
  //     assignedStaff: 'Nathan'
  //   },
  //   {
  //     name: 'Isabella Brown',
  //     roomNo: '303',
  //     service: 'Food Delivery',
  //     orderTime: '10:40 AM',
  //     deliveredTime: '11:00 AM',
  //     assignedStaff: 'Sophia'
  //   },
  //   {
  //     name: 'Noah Wilson',
  //     roomNo: '404',
  //     service: 'Mini Bar Restock',
  //     orderTime: '11:00 AM',
  //     deliveredTime: '11:25 AM',
  //     assignedStaff: 'Lucas'
  //   },
  //   {
  //     name: 'Mia Taylor',
  //     roomNo: '505',
  //     service: 'Towel Replacement',
  //     orderTime: '11:20 AM',
  //     deliveredTime: '11:50 AM',
  //     assignedStaff: 'Grace'
  //   },
  //   {
  //     name: 'Oliver Johnson',
  //     roomNo: '606',
  //     service: 'Laundry',
  //     orderTime: '11:45 AM',
  //     deliveredTime: '12:10 PM',
  //     assignedStaff: 'Ethan'
  //   },
  //   {
  //     name: 'Emma Davis',
  //     roomNo: '707',
  //     service: 'Food Delivery',
  //     orderTime: '12:00 PM',
  //     deliveredTime: '12:30 PM',
  //     assignedStaff: 'Chloe'
  //   },
  //   {
  //     name: 'Jackson Lee',
  //     roomNo: '808',
  //     service: 'Room Cleaning',
  //     orderTime: '12:20 PM',
  //     deliveredTime: '12:50 PM',
  //     assignedStaff: 'Aiden'
  //   },
  //   {
  //     name: 'Amelia White',
  //     roomNo: '909',
  //     service: 'Laundry',
  //     orderTime: '12:40 PM',
  //     deliveredTime: '01:00 PM',
  //     assignedStaff: 'Zoe'
  //   },
  //   {
  //     name: 'Lucas Martin',
  //     roomNo: '1001',
  //     service: 'Food Delivery',
  //     orderTime: '01:00 PM',
  //     deliveredTime: '01:20 PM',
  //     assignedStaff: 'Lily'
  //   }
  // ];
  processedTasks = [];
  allProcessedTasks = [];
  escalationTime;
  escalationHierarchy;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  staff;
  assignedStaffId;
  expectedTime;
  expectedTimesMap = {};
  currentPage = 1;
  pageSize = 10;
  // Show 10 roles per page
  totalTasks = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  // Newly added - parentId
  at_desk;
  member_id;
  // Newly added for getting room number based on label
  labelRoomArray = [];
  customerSettings;
  customerType;
  hotelId;
  memberId;
  // Newly added - Menu
  isMenuModalOpen = false;
  selectedMenuItems = [];
  selectedTotalAmount = 0;
  selectedMenuRoom = "";
  // Newly added - Help Service
  isHelpServiceModalOpen = false;
  selectedHelpServiceTask = null;
  searchRoomNo = "";
  // Newly added for cancellation update
  intervalId;
  // Newly added for services list
  allServices = [];
  // Newly added for loader
  isLoading = false;
  openActionMenuId = null;
  toggleActionMenu(taskId) {
    if (this.openActionMenuId === taskId) {
      this.openActionMenuId = null;
    } else {
      this.openActionMenuId = taskId;
    }
  }
  // Newly added for self assigned tasks
  selfStaffId;
  isUpdateTimeModalOpen = false;
  selectedTaskForTimeUpdate = null;
  additionalTimeInput = null;
  updateTimeError = "";
  constructor(taskManagementService, localService, alertsService, router, loaderService, hotelListService, serviceDetailService) {
    this.taskManagementService = taskManagementService;
    this.localService = localService;
    this.alertsService = alertsService;
    this.router = router;
    this.loaderService = loaderService;
    this.hotelListService = hotelListService;
    this.serviceDetailService = serviceDetailService;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.customerType = this.localService.get("CustomerType");
      this.selfStaffId = Number(this.localService.get("UserId"));
      if (this.customerType == "Customer") {
        this.member_id = this.memberId;
        if (this.memberId !== void 0 && this.memberId !== null && this.memberId !== "" && this.memberId !== "undefined" && this.memberId !== "null") {
          yield this.getCustomerMemberId(this.memberId);
        }
      } else {
        this.member_id = this.localService.get("MemberId");
      }
      yield this.getAllServices();
      this.getAllProcessedTask();
      const hierarchyString = this.localService.get("hierarchy");
      if (hierarchyString) {
        this.escalationHierarchy = JSON.parse(hierarchyString);
      } else {
        this.escalationHierarchy = [];
      }
      this.intervalId = setInterval(() => {
        this.getAllProcessedTask();
      }, 1e4);
    });
  }
  // Newly added for cancellation update
  ngOnDestroy() {
    clearInterval(this.intervalId);
  }
  // getAllProcessedTask() {
  //   let customerType = this.localService.get('CustomerType');
  //   let object;
  //   if (customerType == 'Customer') {
  //     object = { "status": "Processing" };
  //   }
  //   else {
  //     let staffData: any = this.localService.get('StaffData');
  //     // //console.log('Staff Data:', staffData);
  //     let staffDataParse = JSON.parse(staffData);
  //     let staffRoomNo = staffDataParse.room_no;
  //     // //console.log('Staff Room No:', staffRoomNo)
  //     let hierarchy: any = this.localService.get('hierarchy');
  //     let hierarchyParse = JSON.parse(hierarchy)
  //     let sequence = hierarchyParse?.sequence;
  //     // //console.log('Hierarchy Sequence:', sequence);
  //     let department = hierarchyParse?.department;
  //     // //console.log('Hierarchy Department:', department);
  //     // Newly added - parentId
  //     this.at_desk = staffDataParse.at_desk;
  //     this.member_id = staffDataParse.member_id;
  //     if (hierarchy.department == '') {
  //       object = {
  //         "status": "Processing",
  //         // "sequence": sequence
  //       };
  //     }
  //     // else if (sequence == 2) {
  //     // Newly added - parentId
  //     else if (this.at_desk) {
  //       object = {
  //         "status": "Processing",
  //         "service.category": department,
  //         "room_no": staffRoomNo
  //       };
  //     }
  //     else {
  //       // what staff? -- higher level staffs but having department
  //       if (staffRoomNo.length > 0) {
  //         object = {
  //           "status": "Processing",
  //           "service.category": department,
  //           // Newly commented - parentId
  //           // "sequence": sequence,
  //           "room_no": staffRoomNo,
  //           "staff_id": Number(this.localService.get('UserId'))
  //         };
  //       } else {
  //         object = {
  //           "status": "Processing",
  //           "service.category": department,
  //           // Newly commented - parentId
  //           // "sequence": sequence,
  //           "staff_id": Number(this.localService.get('UserId'))
  //         }
  //       }
  //     }
  //   }
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": object,
  //       "pagination": false,
  //       "sorting": true,
  //       "sortingDetails": {
  //         "id": -1
  //       }
  //     }
  //   }
  //   this.taskManagementService.getAllTask(requestBody).subscribe({
  //     next: (response) => {
  //       if (response?.success) {
  //         this.processedTasks = response.result.data;
  //         //console.log('Processed Tasks:', this.processedTasks);
  //         this.allProcessedTasks = response.result.data; //For pagination
  //         this.totalTasks = this.allProcessedTasks.length;
  //         //console.log('Total Processed Tasks:', this.totalTasks);
  //         this.totalPages = Math.ceil(this.totalTasks / this.pageSize);
  //         //console.log('Total Pages:', this.totalPages);
  //         this.updatePaginatedProcessedTasks(); // Sets first page
  //         // Call getAllStaves for each processed task using assigned_staff_id
  //         this.processedTasks.forEach((task: any) => {
  //           const staffId = task.assigned_staff_id;
  //           if (staffId) {
  //             this.getAllStaves(staffId, task);
  //           }
  //         });
  //       } else {
  //         //console.error('No tasks found:', response?.message);
  //       }
  //     },
  //     error: (err) => {
  //       //console.error('API Error:', err);
  //     }
  //   });
  // }
  // getAllProcessedTask() {
  //   let customerType = this.localService.get('CustomerType');
  //   let object: any;
  //   if (customerType == 'Customer') {
  //     object = { "status": "Processing" };
  //   } else {
  //     let staffData: any = this.localService.get('StaffData');
  //     let staffDataParse = JSON.parse(staffData);
  //     let staffRoomNo = staffDataParse.room_no;   // Example: [{label:"Floor 1"}, {label:"Floor 3"}]
  //     let hierarchy: any = this.localService.get('hierarchy');
  //     let hierarchyParse = JSON.parse(hierarchy);
  //     let sequence = hierarchyParse?.sequence;
  //     let department = hierarchyParse?.department;
  //     this.at_desk = staffDataParse.at_desk;
  //     this.member_id = staffDataParse.member_id;
  //     // ✅ Map staff room labels → actual room ranges from customer settings
  //     let finalRoomArray: string[] = [];
  //     let customerData: any = this.localService.get('CustomerData');
  //     if (customerData) {
  //       let customerParse = JSON.parse(customerData);
  //       let roomRange = customerParse?.settings?.room_range;
  //       if (roomRange && staffRoomNo?.length) {
  //         staffRoomNo.forEach((staff: any) => {
  //           const matched = roomRange.find((r: any) => r.label === staff.label);
  //           if (matched) {
  //             finalRoomArray.push(`${matched.startRoom}-${matched.endRoom}`);
  //           }
  //         });
  //       }
  //     }
  //     if (hierarchy.department == '') {
  //       object = {
  //         "status": "Processing"
  //       };
  //     } else if (this.at_desk) {
  //       object = {
  //         "status": "Processing",
  //         "service.category": department,
  //         "room_no": finalRoomArray   // ✅ Use mapped ranges
  //       };
  //     } else {
  //       if (finalRoomArray.length > 0) {
  //         object = {
  //           "status": "Processing",
  //           "service.category": department,
  //           "room_no": finalRoomArray,   // ✅ Use mapped ranges
  //           "staff_id": Number(this.localService.get('UserId'))
  //         };
  //       } else {
  //         object = {
  //           "status": "Processing",
  //           "service.category": department,
  //           "staff_id": Number(this.localService.get('UserId'))
  //         };
  //       }
  //     }
  //   }
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": object,
  //       "pagination": false,
  //       "sorting": true,
  //       "sortingDetails": {
  //         "id": -1
  //       }
  //     }
  //   };
  //   this.taskManagementService.getAllTask(requestBody).subscribe({
  //     next: (response) => {
  //       if (response?.success) {
  //         this.processedTasks = response.result.data;
  //         this.allProcessedTasks = response.result.data;
  //         this.totalTasks = this.allProcessedTasks.length;
  //         this.totalPages = Math.ceil(this.totalTasks / this.pageSize);
  //         this.updatePaginatedProcessedTasks();
  //         this.processedTasks.forEach((task: any) => {
  //           const staffId = task.assigned_staff_id;
  //           if (staffId) {
  //             this.getAllStaves(staffId, task);
  //           }
  //         });
  //       }
  //     },
  //     error: (err) => {
  //       //console.error('API Error:', err);
  //     }
  //   });
  // }
  // getCustomerMemberId(hotelId: any): Promise<any> {
  getCustomerMemberId(memberId) {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // id: hotelId 
            "customer_member_id": memberId
          }
        }
      };
      this.hotelListService.getSignupAllCustomers(requestBody).subscribe({
        next: (res) => {
          if (res && res.result.data.length > 0) {
            const customer = res.result.data[0];
            resolve(this.memberId);
          } else {
            reject("No customer found");
          }
        },
        error: (err) => {
          reject(err);
        }
      });
    });
  }
  getAllProcessedTask() {
    this.customerType = this.localService.get("CustomerType");
    let memberId = this.member_id;
    if (this.customerType === "Customer") {
      this.callProcessedTaskApi({
        status: "Processing",
        member_id: memberId
      });
    } else {
      this.getCustomerDataForProcessed(memberId);
    }
  }
  // Gets customer data based on member id
  getCustomerDataForProcessed(memberId) {
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": { "customer_member_id": memberId }
      }
    };
    this.hotelListService.getSignupAllCustomers(requestBody).subscribe((res) => {
      if (res && res.result.data.length > 0) {
        const customer = res.result.data[0];
        if (customer && customer.settings?.room_range) {
          this.customerSettings = customer.settings;
          this.mapStaffRooms(customer.settings.room_range);
          this.prepareAndCallProcessedTaskApi();
        }
      }
    });
  }
  // Uses same mapper 
  mapStaffRooms(roomRange) {
    let staffData = this.localService.get("StaffData");
    let staffDataParse = JSON.parse(staffData);
    let staffRoomNo = staffDataParse.room_no;
    let finalRoomArray = [];
    staffRoomNo.forEach((staff) => {
      const matched = roomRange.find((r) => r.label === staff.label);
      if (matched) {
        finalRoomArray.push(`${matched.startRoom}-${matched.endRoom}`);
      }
    });
    this.labelRoomArray = finalRoomArray;
  }
  // Prepares object and hits task api
  /*  prepareAndCallProcessedTaskApi() {
     // let hierarchy: any = this.localService.get('hierarchy');
     // let hierarchyParse = JSON.parse(hierarchy);
     // let department = hierarchyParse?.department;
     let staffData: any = this.localService.get('StaffData');
     let staffDataParse = JSON.parse(staffData);
     this.at_desk = staffDataParse?.at_desk;
     let object: any = { status: "Processing" };
     // Newly added for processing
     let baseStaffIds: number[] = [];
     const storedIds = this.localService.get('baseStaffIds');
     // console.log('Stored Base Staff Ids:', storedIds);
     if (storedIds) {
       try {
         baseStaffIds = JSON.parse(storedIds);  // works if stored properly
       } catch {
         // fallback: maybe it was stored as "389, 390"
         baseStaffIds = storedIds.split(',').map((id: string) => Number(id.trim()));
       }
     }
     // Newly added for initiate checkout
     const deskStaffId = Number(this.localService.get('UserId'));
     // If at_desk is true, also push deskStaffId (avoid duplicates)
     if (this.at_desk && !baseStaffIds.includes(deskStaffId)) {
       baseStaffIds.push(deskStaffId);
     }
     // Ended
     // console.log('Base Staff Ids:', baseStaffIds);
     // Convert labelRoomArray into a final room list
     // Newly added
     // this.labelRoomArray = ['1-100'];
     let roomList: string[] = [];
     const expandAlphaRange = (start: string, end: string): string[] => {
       const result: string[] = [];
       const toNumber = (str: string) => {
         let n = 0;
         for (let i = 0; i < str.length; i++) {
           n = n * 26 + (str.charCodeAt(i) - 65 + 1);
         }
         return n;
       };
       const toLetters = (num: number) => {
         let s = '';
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
     this.labelRoomArray.forEach((room: any) => {
       const value = String(room).trim();
       const alphaNumericRange = value.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)$/);
       if (alphaNumericRange) {
         const start = alphaNumericRange[1];
         const end = alphaNumericRange[2];
         // Numeric range: "1-100"
         if (!isNaN(Number(start)) && !isNaN(Number(end))) {
           for (let i = Number(start); i <= Number(end); i++) {
             roomList.push(String(i));
           }
         }
         // Numeric prefix + single-letter suffix: "1A-1Z"
         else if (/^\d+[A-Z]+$/i.test(start) && /^\d+[A-Z]+$/i.test(end)) {
           const prefix = start.match(/^\d+/)![0];
           const startSuffix = start.slice(prefix.length);
           const endSuffix = end.slice(prefix.length);
           roomList.push(
             ...expandAlphaRange(startSuffix.toUpperCase(), endSuffix.toUpperCase()).map(
               suffix => `${prefix}${suffix}`
             )
           );
         }
         // Letter prefix + numeric suffix: "A1-A5"
         else if (/^[A-Z]+\d+$/i.test(start) && /^[A-Z]+\d+$/i.test(end)) {
           const prefix = start.match(/^[A-Z]+/i)![0];
           const startNum = parseInt(start.slice(prefix.length));
           const endNum = parseInt(end.slice(prefix.length));
           for (let i = startNum; i <= endNum; i++) {
             roomList.push(`${prefix}${i}`);
           }
         }
         // Pure alphabetic range: "AA-AZ"
         else if (/^[A-Z]+$/i.test(start) && /^[A-Z]+$/i.test(end)) {
           roomList.push(...expandAlphaRange(start.toUpperCase(), end.toUpperCase()));
         }
         // Fallback: treat as single string
         else {
           roomList.push(value);
         }
       } else {
         roomList.push(value); // single room
       }
     });
     this.labelRoomArray = roomList;
     // console.log('Room Number:', this.labelRoomArray);
     // Ended
     if (this.customerType === 'Staff') {
       if (this.at_desk) {
         object = {
           status: "Processing",
           room_no: this.labelRoomArray,
           member_id: this.member_id,
           assigned_staff_id: baseStaffIds
           // "service.category": department,
         };
       } else {
         if (this.labelRoomArray.length > 0) {
           object = {
             status: "Processing",
             room_no: this.labelRoomArray,
             member_id: this.member_id,
             assigned_staff_ids: baseStaffIds
             // "service.category": department,
             // staff_id: Number(this.localService.get('UserId')),
           };
         } else {
           object = {
             status: "Processing",
             member_id: this.member_id,
             assigned_staff_ids: baseStaffIds
             // "service.category": department,
             // staff_id: Number(this.localService.get('UserId')),
           };
         }
       }
     }
     else {
       object = {
         status: "Processing",
         member_id: this.member_id
       }
     }
     this.callProcessedTaskApi(object);
   } */
  prepareAndCallProcessedTaskApi() {
    const staffData = this.localService.get("StaffData");
    const staffDataParse = JSON.parse(staffData || "{}");
    this.at_desk = staffDataParse?.at_desk;
    let object = { status: "Processing" };
    let baseStaffIds = [];
    const storedIds = this.localService.get("baseStaffIds");
    if (storedIds) {
      try {
        baseStaffIds = JSON.parse(storedIds);
      } catch {
        baseStaffIds = String(storedIds).split(",").map((id) => Number(id.trim()));
      }
    }
    if (this.at_desk && staffDataParse?.staff_id) {
      const currentStaffId = Number(staffDataParse.staff_id);
      if (!baseStaffIds.includes(currentStaffId)) {
        baseStaffIds.push(currentStaffId);
      }
    }
    baseStaffIds = baseStaffIds.filter((id) => !!id);
    baseStaffIds = [...new Set(baseStaffIds)];
    this.getAtDeskStaffIds().then((atDeskStaffIds) => {
      baseStaffIds.push(...atDeskStaffIds);
      baseStaffIds = baseStaffIds.filter((id) => !!id);
      baseStaffIds = [...new Set(baseStaffIds)];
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
            const rem = (num - 1) % 26;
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
      (this.labelRoomArray || []).forEach((room) => {
        const value = String(room).trim();
        const alphaNumericRange = value.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)$/);
        if (alphaNumericRange) {
          const start = alphaNumericRange[1];
          const end = alphaNumericRange[2];
          if (!isNaN(Number(start)) && !isNaN(Number(end))) {
            for (let i = Number(start); i <= Number(end); i++)
              roomList.push(String(i));
          } else if (/^\d+[A-Z]+$/i.test(start) && /^\d+[A-Z]+$/i.test(end)) {
            const prefix = start.match(/^\d+/)[0];
            const startSuffix = start.slice(prefix.length);
            const endSuffix = end.slice(prefix.length);
            roomList.push(...expandAlphaRange(startSuffix.toUpperCase(), endSuffix.toUpperCase()).map((suf) => `${prefix}${suf}`));
          } else if (/^[A-Z]+\d+$/i.test(start) && /^[A-Z]+\d+$/i.test(end)) {
            const prefix = start.match(/^[A-Z]+/i)[0];
            const sNum = parseInt(start.slice(prefix.length));
            const eNum = parseInt(end.slice(prefix.length));
            for (let i = sNum; i <= eNum; i++)
              roomList.push(`${prefix}${i}`);
          } else if (/^[A-Z]+$/i.test(start) && /^[A-Z]+$/i.test(end)) {
            roomList.push(...expandAlphaRange(start.toUpperCase(), end.toUpperCase()));
          } else {
            roomList.push(value);
          }
        } else {
          roomList.push(value);
        }
      });
      const labelOption = this.customerSettings?.label_option;
      const customLabels = this.customerSettings?.custom_labels || {};
      if (labelOption === "different") {
        roomList = roomList.map((roomNum) => {
          const customVal = customLabels[roomNum];
          return customVal && customVal.trim() ? customVal.trim() : roomNum;
        });
      }
      this.labelRoomArray = roomList;
      if (this.customerType === "Staff") {
        object = {
          status: "Processing",
          member_id: this.member_id,
          assigned_staff_id: baseStaffIds
        };
        if (this.labelRoomArray.length > 0) {
          object.room_no = this.labelRoomArray;
        }
      } else {
        object = {
          status: "Processing",
          member_id: this.member_id
        };
      }
      this.processedTasks = [];
      this.allProcessedTasks = [];
      this.totalTasks = 0;
      this.totalPages = 0;
      this.callProcessedTaskApi(object);
      if (this.selfStaffId) {
        const selfObj = {
          status: "Processing",
          member_id: this.member_id,
          assigned_staff_id: this.selfStaffId
        };
        this.callProcessedTaskApi(selfObj);
      }
      if (baseStaffIds.length > 0) {
        const belowStaffObj = {
          status: "Processing",
          member_id: this.member_id,
          assigned_staff_id: baseStaffIds
        };
        this.callProcessedTaskApi(belowStaffObj);
      }
    });
  }
  // Get all at_desk staff IDs based on hierarchy (similar to baseStaffIds)
  getAtDeskStaffIds() {
    return new Promise((resolve) => {
      if (this.customerType !== "Staff") {
        resolve([]);
        return;
      }
      const hierarchy = this.localService.get("hierarchy");
      const hierarchyParse = JSON.parse(hierarchy || "[]");
      const department = hierarchyParse?.map((item) => item.department);
      const staffData = this.localService.get("StaffData");
      const staffDataParse = JSON.parse(staffData || "{}");
      const staffId = Number(staffDataParse?.staff_id);
      const memberId = this.member_id;
      if (!staffId || !memberId) {
        resolve([]);
        return;
      }
      const find = (Array.isArray(department) ? !department.includes("Default") : department !== "Default" && !!department) ? { member_id: memberId, "hierarchy.department": department } : { member_id: memberId };
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find
        }
      };
      this.taskManagementService.getAllStaves(requestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp.status_code === 200) {
          const allStaff = resp.result.data;
          const atDeskStaffIds = [];
          const loggedInStaff = allStaff.find((s) => s.id === staffId);
          if (loggedInStaff && loggedInStaff.at_desk === true) {
            atDeskStaffIds.push(loggedInStaff.id);
          }
          const traverse = (currentId) => {
            const children = allStaff.filter((s) => Array.isArray(s.higher_level_officer) && s.higher_level_officer.some((officer) => officer?.id === currentId));
            children.forEach((child) => {
              if (child.at_desk === true && !atDeskStaffIds.includes(child.id)) {
                atDeskStaffIds.push(child.id);
              }
              traverse(child.id);
            });
          };
          traverse(staffId);
          resolve(atDeskStaffIds);
        } else {
          resolve([]);
        }
      }, (err) => {
        console.error("Error fetching at_desk staff IDs:", err);
        resolve([]);
      });
    });
  }
  // Final call for api
  callProcessedTaskApi(findObject) {
    this.isLoading = true;
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": findObject,
        "pagination": false,
        "sorting": true,
        "sortingDetails": { id: -1 }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (response?.success) {
          const newTasks = response.result.data || [];
          const taskMap = /* @__PURE__ */ new Map();
          this.processedTasks.forEach((task) => taskMap.set(task.id, task));
          newTasks.forEach((task) => taskMap.set(task.id, task));
          this.processedTasks = Array.from(taskMap.values());
          this.sortProcessedTasksByMostRecent();
          this.allProcessedTasks = [...this.processedTasks];
          this.totalTasks = this.allProcessedTasks.length;
          this.totalPages = Math.ceil(this.totalTasks / this.pageSize);
          this.updatePaginatedProcessedTasks();
          this.processedTasks.forEach((task) => {
            if (task.assigned_staff_id) {
              this.getAllStaves(task.assigned_staff_id, task);
            }
          });
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Processed API Error:", err);
        this.isLoading = false;
      }
    });
  }
  // updatePaginatedProcessedTasks() {
  //   const startIndex = (this.currentPage - 1) * this.pageSize;
  //   const endIndex = startIndex + this.pageSize;
  //   this.allProcessedTasks = this.processedTasks.slice(startIndex, endIndex);
  // }
  updatePaginatedProcessedTasks() {
    const searchTerm = (this.searchRoomNo || "").trim().toLowerCase();
    const filtered = searchTerm ? this.processedTasks.filter((task) => (
      // task.room_no?.toString().toLowerCase().includes(searchTerm)
      task.room_no?.toString().toLowerCase().startsWith(searchTerm) || (task.guest_name || task.task_created_by)?.toString().toLowerCase().startsWith(searchTerm)
    )) : this.processedTasks;
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allProcessedTasks = filtered.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedProcessedTasks();
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedProcessedTasks();
    }
  }
  refreshData() {
    this.getAllProcessedTask();
  }
  getAllStaves(assignedStaffId, task) {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      "extras": {
        "find": {
          "id": assignedStaffId
        }
      }
    };
    this.taskManagementService.getAllStaves(requestBody).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp?.success === 1 && resp.status_code === 200) {
        const staff = resp.result.data[0];
        if (task?.order_time && task?.service?.service_name) {
          const matchedService = this.allServices.find((service) => service.name?.toLowerCase() === task.service.service_name?.toLowerCase());
          const timeBoundValue = task?.service?.time_bound_value ?? matchedService?.time_bound_value;
          if (timeBoundValue !== void 0 && timeBoundValue !== null && !isNaN(Number(timeBoundValue)) && Number(timeBoundValue) > 0) {
            const today = /* @__PURE__ */ new Date();
            const [hours, minutes, seconds] = task.order_time.split(":").map(Number);
            const orderDate = new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours, minutes, seconds);
            const expectedDate = new Date(orderDate.getTime() + Number(timeBoundValue) * 6e4);
            const expectedHours = String(expectedDate.getHours()).padStart(2, "0");
            const expectedMinutes = String(expectedDate.getMinutes()).padStart(2, "0");
            const expectedSeconds = String(expectedDate.getSeconds()).padStart(2, "0");
            const expectedTime = `${expectedHours}:${expectedMinutes}:${expectedSeconds}`;
            this.expectedTimesMap[task.id] = expectedTime;
          } else {
            this.expectedTimesMap[task.id] = "-";
          }
        } else {
          this.expectedTimesMap[task.id] = "-";
        }
      } else {
        const message = resp?.message || "Something bad happened. Please try again!";
        this.alertsService.error(message, this.options);
      }
    }, (err) => {
      this.loaderService.emitComplete();
      const errorMsg = err?.error?.message || "Something bad happened. Please try again!";
      this.alertsService.error(errorMsg, this.options);
      if (err?.error?.statusCode === 403) {
        this.router.navigate(["/login"], { skipLocationChange: false });
      }
    });
  }
  navigateToTimeline(taskId) {
    this.router.navigate(["/timeline", taskId]);
  }
  // Newly added - Menu
  viewMenu(task) {
    if (task && task.pms_order_summary?.items) {
      this.selectedMenuItems = task.pms_order_summary.items;
      this.selectedTotalAmount = task.pms_order_summary.totalAmount;
      this.selectedMenuRoom = task.room_no;
      this.isMenuModalOpen = true;
    } else {
      console.warn("No menu items found for this task.");
      this.selectedMenuItems = [];
      this.selectedTotalAmount = 0;
      this.selectedMenuRoom = task.room_no || "N/A";
      this.isMenuModalOpen = true;
    }
  }
  closeMenuModal() {
    this.isMenuModalOpen = false;
    this.selectedMenuItems = [];
    this.selectedTotalAmount = 0;
    this.selectedMenuRoom = "";
  }
  // Newly added - Help Service
  openHelpServiceModal(task) {
    this.selectedHelpServiceTask = task;
    this.isHelpServiceModalOpen = true;
  }
  closeHelpServiceModal() {
    this.isHelpServiceModalOpen = false;
    this.selectedHelpServiceTask = null;
  }
  filterByValue(term) {
    this.searchRoomNo = term.trim().toLowerCase();
    if (!term || term.trim() === "") {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.allProcessedTasks = this.processedTasks.slice(startIndex, endIndex);
      this.totalTasks = this.processedTasks.length;
      this.totalPages = Math.ceil(this.totalTasks / this.pageSize);
    } else {
      const searchTerm = term.trim().toLowerCase();
      const filtered = this.processedTasks.filter((task) => {
        const roomValue = task.room_no?.toString().trim().toLowerCase();
        const guestValue = (task.guest_name || task.task_created_by)?.toString().trim().toLowerCase();
        const roomMatch = roomValue?.startsWith(searchTerm);
        const guestMatch = guestValue?.startsWith(searchTerm);
        return roomMatch || guestMatch;
      });
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.allProcessedTasks = filtered.slice(startIndex, endIndex);
      this.totalTasks = filtered.length;
      this.totalPages = Math.ceil(filtered.length / this.pageSize);
    }
  }
  // Newest processing tasks first (based on order_date + order_time)
  sortProcessedTasksByMostRecent() {
    if (!Array.isArray(this.processedTasks))
      return;
    this.processedTasks.sort((a, b) => {
      const aTime = (/* @__PURE__ */ new Date(`${a?.order_date || ""} ${a?.order_time || ""}`)).getTime();
      const bTime = (/* @__PURE__ */ new Date(`${b?.order_date || ""} ${b?.order_time || ""}`)).getTime();
      return bTime - aTime;
    });
  }
  // Fetch all services for time_bound_value lookup
  getAllServices() {
    return new Promise((resolve) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            member_id: this.member_id
          }
        }
      };
      this.serviceDetailService.getAllServices(requestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp?.status_code === 200) {
          this.allServices = resp.result.data || [];
        } else {
          this.allServices = [];
        }
        resolve();
      }, (err) => {
        console.error("Error fetching services:", err);
        this.allServices = [];
        resolve();
      });
    });
  }
  // Newly added for task allocation purpose
  onDocumentClick(event) {
    this.openActionMenuId = null;
  }
  preventInvalidChars(event) {
    const invalidChars = ["e", "E", "-", "+", "."];
    if (invalidChars.includes(event.key)) {
      event.preventDefault();
    }
  }
  onPaste(event) {
    const clipboardData = event.clipboardData;
    const pastedText = clipboardData?.getData("text") || "";
    if (/[^0-9]/.test(pastedText)) {
      event.preventDefault();
    }
  }
  onTimeInputChange() {
    this.updateTimeError = "";
    if (this.additionalTimeInput !== null && this.additionalTimeInput !== "") {
      const numValue = Number(this.additionalTimeInput);
      if (numValue < 1) {
        this.updateTimeError = "Time must be at least 1 minute.";
      }
    }
  }
  openUpdateTimeModal(task) {
    this.selectedTaskForTimeUpdate = task;
    this.additionalTimeInput = task.service?.time_bound_value || null;
    this.updateTimeError = "";
    this.isUpdateTimeModalOpen = true;
  }
  closeUpdateTimeModal() {
    this.isUpdateTimeModalOpen = false;
    this.selectedTaskForTimeUpdate = null;
    this.additionalTimeInput = null;
    this.updateTimeError = "";
  }
  submitTimeUpdate() {
    if (this.additionalTimeInput === null || this.additionalTimeInput === "") {
      this.updateTimeError = "Please enter a valid time.";
      return;
    }
    const numValue = Number(this.additionalTimeInput);
    if (numValue < 1) {
      this.updateTimeError = "Time must be at least 1 minute.";
      return;
    }
    const task = this.selectedTaskForTimeUpdate;
    if (!task)
      return;
    const newTime = Number(this.additionalTimeInput);
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        update_task: __spreadProps(__spreadValues({}, task), {
          service: __spreadProps(__spreadValues({}, task.service), {
            time_bound_value: newTime
          })
        })
      },
      extras: { find: { id: task.id } }
    };
    this.taskManagementService.updateTaskStatus(requestBody).subscribe((resp) => {
      if (resp?.success === 1 && resp?.status_code === 200) {
        this.alertsService.success("Expected time updated successfully!", this.options);
        this.closeUpdateTimeModal();
        this.getAllProcessedTask();
      } else {
        this.alertsService.error(resp?.message || "Failed to update time.", this.options);
      }
    }, (err) => {
      this.alertsService.error(err?.error?.message || "Something went wrong while updating time.", this.options);
    });
  }
  taskCompletionUpdate(task) {
    const now = /* @__PURE__ */ new Date();
    const completed_time = now.toISOString().replace("Z", "");
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        update_task: {
          status: "Completed",
          assigned_staff_id: task.assigned_staff_id,
          assigned_staff_name: task.assigned_staff_name,
          completed_time,
          guest_id: task.guest_id,
          staff_desk_id: Number(this.localService.get("UserId")),
          department: task.department || task.service?.category
        }
      },
      extras: {
        find: {
          id: task.id
        }
      }
    };
    this.taskManagementService.updateTaskStatus(requestBody).subscribe((resp) => {
      if (resp?.success === 1 && resp?.status_code === 200) {
        this.alertsService.success("Task status updated to Completed.", this.options);
        this.getAllProcessedTask();
      } else {
        this.alertsService.error(resp?.message || "Failed to update task status", this.options);
      }
    }, (err) => {
      this.alertsService.error(err?.error?.message || "Something went wrong", this.options);
    });
  }
  static \u0275fac = function ProcessingComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProcessingComponent)(\u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(HotelListService), \u0275\u0275directiveInject(ServiceDetailService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProcessingComponent, selectors: [["app-processing"]], hostBindings: function ProcessingComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("click", function ProcessingComponent_click_HostBindingHandler($event) {
        return ctx.onDocumentClick($event);
      }, false, \u0275\u0275resolveDocument);
    }
  }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 6, vars: 6, consts: [["noItems", ""], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "processing-table table", 4, "ngIf"], ["class", "pagination-container", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top: 0; left: 0; width: 100%; z-index: 9999;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center", "style", "\n        position: fixed;\n        inset: 0;\n        background: rgba(0,0,0,0.45);\n        z-index: 1050;\n     ", 4, "ngIf"], ["style", "\n  position: fixed;\n  top: 0; left: 0; right: 0; bottom: 0;\n  background: rgba(0,0,0,0.4);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 10000;\n  backdrop-filter: blur(2px);\n", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "processing-table", "table"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["colspan", "10", 1, "text-center", "text-muted"], [2, "cursor", "pointer", 3, "click"], [2, "color", "#30A75F", "background-color", "#c2f2cd", "border-radius", "50px", "padding", "4px 12px", "font-weight", "500", "font-size", "12px", "text-align", "center", "display", "inline-block"], [2, "position", "relative", "text-align", "center", "vertical-align", "middle"], ["style", "background: none; border: none; font-size: 20px; cursor: pointer; color: #545460; display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: 50%; transition: background-color 0.2s;", "onmouseover", "this.style.backgroundColor='#e9ecef'", "onmouseout", "this.style.backgroundColor='transparent'", 3, "click", 4, "ngIf"], ["style", "position: absolute; right: 75%; transform: translateX(55%); top: 75%; background: white; border: 1px solid #e0e0e0; border-radius: 6px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); z-index: 100; min-width: 100px; padding: 4px 0; display: flex; flex-direction: column;", 4, "ngIf"], ["onmouseover", "this.style.backgroundColor='#e9ecef'", "onmouseout", "this.style.backgroundColor='transparent'", 2, "background", "none", "border", "none", "font-size", "20px", "cursor", "pointer", "color", "#545460", "display", "inline-flex", "align-items", "center", "justify-content", "center", "width", "26px", "height", "26px", "border-radius", "50%", "transition", "background-color 0.2s", 3, "click"], [2, "position", "absolute", "right", "75%", "transform", "translateX(55%)", "top", "75%", "background", "white", "border", "1px solid #e0e0e0", "border-radius", "6px", "box-shadow", "0 4px 12px rgba(0,0,0,0.1)", "z-index", "100", "min-width", "100px", "padding", "4px 0", "display", "flex", "flex-direction", "column"], ["style", "width: 100%; padding: 5px 10px; text-align: center; background: none; border: none; cursor: pointer; font-size: 13px; color: #333; transition: background-color 0.2s; white-space: nowrap;", "onmouseover", "this.style.backgroundColor='#f5f5f5'", "onmouseout", "this.style.backgroundColor='transparent'", 3, "click", 4, "ngIf"], ["style", "width: 100%; padding: 5px 10px; text-align: center; background: none; border: none; cursor: pointer; font-size: 13px; color: #198754; font-weight: 600; transition: background-color 0.2s; white-space: nowrap;", "onmouseover", "this.style.backgroundColor='#f5f5f5'", "onmouseout", "this.style.backgroundColor='transparent'", 3, "click", 4, "ngIf"], ["style", "width: 100%; padding: 5px 10px; text-align: center; background: none; border: none; cursor: pointer; font-size: 13px; color: #800020; font-weight: 600; transition: background-color 0.2s; white-space: nowrap;", "onmouseover", "this.style.backgroundColor='#f5f5f5'", "onmouseout", "this.style.backgroundColor='transparent'", 3, "click", 4, "ngIf"], ["onmouseover", "this.style.backgroundColor='#f5f5f5'", "onmouseout", "this.style.backgroundColor='transparent'", 2, "width", "100%", "padding", "5px 10px", "text-align", "center", "background", "none", "border", "none", "cursor", "pointer", "font-size", "13px", "color", "#333", "transition", "background-color 0.2s", "white-space", "nowrap", 3, "click"], ["onmouseover", "this.style.backgroundColor='#f5f5f5'", "onmouseout", "this.style.backgroundColor='transparent'", 2, "width", "100%", "padding", "5px 10px", "text-align", "center", "background", "none", "border", "none", "cursor", "pointer", "font-size", "13px", "color", "#198754", "font-weight", "600", "transition", "background-color 0.2s", "white-space", "nowrap", 3, "click"], ["onmouseover", "this.style.backgroundColor='#f5f5f5'", "onmouseout", "this.style.backgroundColor='transparent'", 2, "width", "100%", "padding", "5px 10px", "text-align", "center", "background", "none", "border", "none", "cursor", "pointer", "font-size", "13px", "color", "#800020", "font-weight", "600", "transition", "background-color 0.2s", "white-space", "nowrap", 3, "click"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], [1, "d-flex", "justify-content-center", "align-items-center", "staff-modal", 2, "height", "100vh", "background", "rgba(0,0,0,0.5)", "position", "fixed", "top", "0", "left", "0", "width", "100%", "z-index", "9999"], [1, "bg-white", "p-4", "rounded", 2, "width", "35%", "border-radius", "20px"], [1, "fw-bold", "mb-4", 2, "font-size", "18px"], [4, "ngIf", "ngIfElse"], [1, "mt-4", "text-center"], [1, "btn", "fw-bold", "w-100", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click"], [1, "table", "table-bordered", "text-center", 2, "font-size", "14px", "background-color", "white"], [1, "text-end", "fw-bold", "mt-3", 2, "font-size", "15px"], [2, "color", "#800020"], [1, "text-center", "text-muted", "fw-semibold", "mt-3"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.45)", "z-index", "1050"], [2, "width", "400px", "background", "#ffffff", "border-radius", "12px", "box-shadow", "0 6px 18px rgba(0,0,0,0.15)", "font-family", "'Poppins', sans-serif", "animation", "fadeIn 0.25s ease"], [2, "background-color", "#800020", "color", "#fff", "padding", "10px 16px", "display", "flex", "justify-content", "space-between", "align-items", "center"], [2, "margin", "0", "font-weight", "600", "font-size", "16px"], [2, "background", "transparent", "border", "none", "color", "#fff", "font-size", "20px", "cursor", "pointer", "line-height", "1", 3, "click"], [2, "padding", "14px 18px", "color", "#333", "font-size", "14px", "line-height", "1.5"], [2, "margin-bottom", "4px"], [2, "margin-top", "6px"], [2, "margin-top", "3px", "font-size", "13.5px", "color", "#444", "white-space", "pre-wrap", "word-wrap", "break-word"], [2, "border-top", "1px solid #eee", "padding", "8px 0", "display", "flex", "justify-content", "center", "background", "#fafafa"], ["onmouseover", "this.style.backgroundColor='#a52a3d'", "onmouseout", "this.style.backgroundColor='#800020'", 2, "background-color", "#800020", "color", "white", "border", "none", "border-radius", "6px", "padding", "5px 26px", "font-size", "13.5px", "font-weight", "500", "transition", "all 0.3s ease", 3, "click"], [2, "position", "fixed", "top", "0", "left", "0", "right", "0", "bottom", "0", "background", "rgba(0,0,0,0.4)", "display", "flex", "align-items", "center", "justify-content", "center", "z-index", "10000", "backdrop-filter", "blur(2px)"], [2, "background", "white", "width", "100%", "max-width", "350px", "border-radius", "12px", "overflow", "hidden", "box-shadow", "0 10px 25px rgba(0,0,0,0.15)", "font-family", "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"], [2, "background", "#800020", "color", "white", "padding", "12px 18px", "display", "flex", "justify-content", "space-between", "align-items", "center"], [2, "margin", "0", "font-size", "15px", "font-weight", "600"], [2, "background", "none", "border", "none", "color", "white", "font-size", "18px", "cursor", "pointer", 3, "click"], [2, "padding", "18px", "color", "#333", "font-size", "14px", "line-height", "1.5", "text-align", "center"], [2, "margin-bottom", "12px", "font-size", "13.5px", "color", "#555"], [2, "display", "flex", "flex-direction", "column", "align-items", "center"], [2, "font-weight", "600", "color", "#800020", "margin-bottom", "6px", "font-size", "13px"], ["type", "number", "placeholder", "e.g. 10", 1, "form-control", 2, "width", "120px", "text-align", "center", "border-radius", "6px", "border", "1px solid #ccc", "padding", "6px", 3, "ngModelChange", "keypress", "paste", "ngModel"], ["style", "color: red; font-size: 12px; margin-top: 5px; max-width: 250px;", 4, "ngIf"], [2, "border-top", "1px solid #eee", "padding", "10px 0", "display", "flex", "justify-content", "space-evenly", "background", "#fafafa"], ["onmouseover", "this.style.backgroundColor='#eaeaea'", "onmouseout", "this.style.backgroundColor='transparent'", 2, "background-color", "transparent", "color", "#555", "border", "1px solid #ccc", "border-radius", "6px", "padding", "6px 20px", "font-size", "13.5px", "font-weight", "500", "transition", "all 0.2s ease", 3, "click"], ["onmouseover", "if(!this.disabled) this.style.backgroundColor='#a52a3d'", "onmouseout", "if(!this.disabled) this.style.backgroundColor='#800020'", 2, "background-color", "#800020", "color", "white", "border", "none", "border-radius", "6px", "padding", "6px 24px", "font-size", "13.5px", "font-weight", "500", "transition", "all 0.2s ease", 3, "click", "disabled"], [2, "color", "red", "font-size", "12px", "margin-top", "5px", "max-width", "250px"]], template: function ProcessingComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, ProcessingComponent_div_0_Template, 7, 0, "div", 1)(1, ProcessingComponent_table_1_Template, 26, 2, "table", 2)(2, ProcessingComponent_div_2_Template, 6, 3, "div", 3)(3, ProcessingComponent_div_3_Template, 10, 3, "div", 4)(4, ProcessingComponent_div_4_Template, 21, 2, "div", 5)(5, ProcessingComponent_div_5_Template, 20, 7, "div", 6);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isMenuModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isHelpServiceModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isUpdateTimeModalOpen);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, CurrencyPipe, DatePipe, FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.processing-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6 !important;\n  border-right: 1px solid #dee2e6 !important;\n}\n.processing-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #F2F2F2;\n  color: #800020;\n  text-align: center;\n  font-size: 14px;\n  border: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n}\n.processing-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6;\n  border-right: 1px solid #dee2e6;\n}\n.processing-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 13px;\n  text-align: center;\n  border-top: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n  font-weight: 600;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: end;\n  align-items: center;\n  gap: 8px;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n/*# sourceMappingURL=processing.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProcessingComponent, { className: "ProcessingComponent", filePath: "src\\app\\task-management\\processing\\processing.component.ts", lineNumber: 21 });
})();

// src/app/task-management/delivered/delivered.component.ts
function DeliveredComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8)(3, "span", 9);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 10);
    \u0275\u0275text(6, "Loading tasks...");
    \u0275\u0275elementEnd()()();
  }
}
function DeliveredComponent_table_1_tr_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 14);
    \u0275\u0275text(2, "No guest tasks found");
    \u0275\u0275elementEnd()();
  }
}
function DeliveredComponent_table_1_tr_24_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", task_r2 == null ? null : task_r2.checkout_status, ")");
  }
}
function DeliveredComponent_table_1_tr_24_button_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function DeliveredComponent_table_1_tr_24_button_24_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openHelpServiceModal(task_r2));
    });
    \u0275\u0275text(1, " View Details ");
    \u0275\u0275elementEnd();
  }
}
function DeliveredComponent_table_1_tr_24_button_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function DeliveredComponent_table_1_tr_24_button_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.viewMenu(task_r2));
    });
    \u0275\u0275text(1, "View Menu ");
    \u0275\u0275elementEnd();
  }
}
function DeliveredComponent_table_1_tr_24_button_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function DeliveredComponent_table_1_tr_24_button_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.viewInvoice(task_r2));
    });
    \u0275\u0275text(1, "View Invoice ");
    \u0275\u0275elementEnd();
  }
}
function DeliveredComponent_table_1_tr_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 15);
    \u0275\u0275listener("click", function DeliveredComponent_table_1_tr_24_Template_td_click_1_listener() {
      const task_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.navigateToTimeline(task_r2.id));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275template(7, DeliveredComponent_table_1_tr_24_span_7_Template, 2, 1, "span", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td");
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td")(19, "div", 16);
    \u0275\u0275text(20, " Delivered ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "td");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "td");
    \u0275\u0275template(24, DeliveredComponent_table_1_tr_24_button_24_Template, 2, 0, "button", 17)(25, DeliveredComponent_table_1_tr_24_button_25_Template, 2, 0, "button", 17)(26, DeliveredComponent_table_1_tr_24_button_26_Template, 2, 0, "button", 17);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const task_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.guest_name || task_r2.task_created_by);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.room_no);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.service.service_name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.service.belongs_to === "Late checkout");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((task_r2.service == null ? null : task_r2.service.quantity) || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 12, task_r2.order_date, "dd-MM-yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r2.order_time);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(17, 15, task_r2.delivered_time, "HH:mm:ss"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(task_r2.assigned_staff_name);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Help Service");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Menu Ordering");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Checkout" && (task_r2 == null ? null : task_r2.status) === "Delivered");
  }
}
function DeliveredComponent_table_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 11)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Room No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Service");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Service Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Service Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Delivered Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th");
    \u0275\u0275text(20, "Assignee");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "tbody");
    \u0275\u0275template(23, DeliveredComponent_table_1_tr_23_Template, 3, 0, "tr", 12)(24, DeliveredComponent_table_1_tr_24_Template, 27, 18, "tr", 13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(23);
    \u0275\u0275property("ngIf", !ctx_r2.allDeliveredTasks || ctx_r2.allDeliveredTasks.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.allDeliveredTasks);
  }
}
function DeliveredComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "button", 20);
    \u0275\u0275listener("click", function DeliveredComponent_div_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.previousPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 21);
    \u0275\u0275twoWayListener("ngModelChange", function DeliveredComponent_div_2_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.currentPage, $event) || (ctx_r2.currentPage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 20);
    \u0275\u0275listener("click", function DeliveredComponent_div_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextPage());
    });
    \u0275\u0275text(5, " Next ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.currentPage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === ctx_r2.totalPages);
  }
}
function DeliveredComponent_div_3_div_4_tr_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r9.itemName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r9.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 3, item_r9.price + item_r9.tax, "INR"));
  }
}
function DeliveredComponent_div_3_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "table", 28)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Item Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Price");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "tbody");
    \u0275\u0275template(11, DeliveredComponent_div_3_div_4_tr_11_Template, 8, 6, "tr", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 29);
    \u0275\u0275text(13, " Total Amount: ");
    \u0275\u0275elementStart(14, "span", 30);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "currency");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275property("ngForOf", ctx_r2.selectedMenuItems);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 2, ctx_r2.selectedTotalAmount, "INR"));
  }
}
function DeliveredComponent_div_3_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 31);
    \u0275\u0275text(1, "No items found");
    \u0275\u0275elementEnd();
  }
}
function DeliveredComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23)(2, "h5", 24);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, DeliveredComponent_div_3_div_4_Template, 17, 5, "div", 25)(5, DeliveredComponent_div_3_ng_template_5_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(7, "div", 26)(8, "button", 27);
    \u0275\u0275listener("click", function DeliveredComponent_div_3_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeMenuModal());
    });
    \u0275\u0275text(9, "Close");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const noItems_r10 = \u0275\u0275reference(6);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Room No: ", ctx_r2.selectedMenuRoom, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selectedMenuItems && ctx_r2.selectedMenuItems.length > 0)("ngIfElse", noItems_r10);
  }
}
function DeliveredComponent_div_4_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 45)(2, "span", 46);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 36)(5, "span", 47);
    \u0275\u0275text(6, "Taxable Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 48);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 36)(11, "span", 47);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 48);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 36)(17, "span", 47);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 48);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "number");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r12 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", item_r12.revenue_Name, " (", item_r12.revenue_Id, ")");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B9", \u0275\u0275pipeBind2(9, 7, item_r12.taxableAmount, "1.2-2"), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("CGST (", item_r12.cgstPercentage, "%)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B9", \u0275\u0275pipeBind2(15, 10, item_r12.cgstAmount, "1.2-2"), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("SGST (", item_r12.sgstPercentage, "%)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B9", \u0275\u0275pipeBind2(21, 13, item_r12.sgstAmount, "1.2-2"), "");
  }
}
function DeliveredComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 32)(2, "div", 33)(3, "h5", 34);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 35)(6, "div", 36)(7, "span", 37);
    \u0275\u0275text(8, "Reserve No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 36)(12, "span", 37);
    \u0275\u0275text(13, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 38)(18, "span", 37);
    \u0275\u0275text(19, "Customer");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(22, "hr");
    \u0275\u0275elementStart(23, "h6", 39);
    \u0275\u0275text(24, "Items");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 40);
    \u0275\u0275template(26, DeliveredComponent_div_4_div_26_Template, 22, 16, "div", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275element(27, "hr");
    \u0275\u0275elementStart(28, "div", 42)(29, "span");
    \u0275\u0275text(30, "Final Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "span", 30);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 26)(35, "button", 43);
    \u0275\u0275listener("click", function DeliveredComponent_div_4_Template_button_click_35_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeInvoiceModal());
    });
    \u0275\u0275text(36, " Close ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Invoice #", ctx_r2.invoice == null ? null : ctx_r2.invoice.invoiceDetails == null ? null : ctx_r2.invoice.invoiceDetails.invoiceNumber, "");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.invoice == null ? null : ctx_r2.invoice.invoiceDetails == null ? null : ctx_r2.invoice.invoiceDetails.Reserve_No);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 6, ctx_r2.invoice == null ? null : ctx_r2.invoice.invoiceDetails == null ? null : ctx_r2.invoice.invoiceDetails.invoiceDate, "yyyy-MM-dd HH:mm:ss"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r2.invoice == null ? null : ctx_r2.invoice.invoiceDetails == null ? null : ctx_r2.invoice.invoiceDetails.customerName);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r2.invoice == null ? null : ctx_r2.invoice.invoiceDetails == null ? null : ctx_r2.invoice.invoiceDetails.items);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("\u20B9", \u0275\u0275pipeBind2(33, 9, ctx_r2.getInvoiceTotal(), "1.2-2"), "");
  }
}
function DeliveredComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49)(1, "div", 50)(2, "div", 51)(3, "h5", 52);
    \u0275\u0275text(4, "Help Service Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 53);
    \u0275\u0275listener("click", function DeliveredComponent_div_5_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(6, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 54)(8, "div", 55)(9, "strong", 30);
    \u0275\u0275text(10, "Guest:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 56)(14, "strong", 30);
    \u0275\u0275text(15, "Description:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 57);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 58)(19, "button", 59);
    \u0275\u0275listener("click", function DeliveredComponent_div_5_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(20, " Close ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate((ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.guest_name) || (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.task_created_by));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.help_remarks) || "No description provided", " ");
  }
}
var DeliveredComponent = class _DeliveredComponent {
  localService;
  taskManagementService;
  alertsService;
  router;
  hotelListService;
  // Delivered orders data
  escalationTime;
  escalationHierarchy;
  deliveredTasks;
  allDeliveredTasks;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  currentPage = 1;
  pageSize = 10;
  // Show 10 roles per page
  totalDeliveredTasks = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  // Newly added - parentId
  at_desk;
  // Newly added for getting room number based on label
  labelRoomArray = [];
  customerSettings;
  // Newly added for find
  member_id;
  customerType;
  hotelId;
  memberId;
  // Newly added - Menu
  isMenuModalOpen = false;
  selectedMenuItems = [];
  selectedTotalAmount = 0;
  selectedMenuRoom = "";
  // Newly added - invoice
  invoice;
  isInvoiceModalOpen = false;
  // Newly added - Help Service
  isHelpServiceModalOpen = false;
  selectedHelpServiceTask = null;
  searchRoomNo = "";
  // Newly added for loader
  isLoading = false;
  selfStaffId;
  constructor(localService, taskManagementService, alertsService, router, hotelListService) {
    this.localService = localService;
    this.taskManagementService = taskManagementService;
    this.alertsService = alertsService;
    this.router = router;
    this.hotelListService = hotelListService;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.selfStaffId = Number(this.localService.get("UserId"));
      this.customerType = this.localService.get("CustomerType");
      this.memberId = this.localService.get("MemberId");
      if (this.customerType == "Customer") {
        this.member_id = this.memberId;
        if (this.memberId !== void 0 && this.memberId !== null && this.memberId !== "" && this.memberId !== "undefined" && this.memberId !== "null") {
          yield this.getCustomerMemberId(this.memberId);
        }
      } else {
        this.member_id = this.localService.get("MemberId");
      }
      this.getAllDeliveredTask();
      const hierarchyString = this.localService.get("hierarchy");
      if (hierarchyString) {
        this.escalationHierarchy = JSON.parse(hierarchyString);
      } else {
        this.escalationHierarchy = [];
      }
    });
  }
  // getAllDeliveredTask() {
  //   let customerType = this.localService.get('CustomerType');
  //   let object;
  //   if (customerType == 'Customer') {
  //     object = { "status": "Delivered" };
  //   }
  //   else {
  //     let staffData: any = this.localService.get('StaffData');
  //     // //console.log('Staff Data:', staffData);
  //     let staffDataParse = JSON.parse(staffData);
  //     let staffRoomNo = staffDataParse.room_no;
  //     // //console.log('Staff Room No:', staffRoomNo)
  //     let hierarchy: any = this.localService.get('hierarchy');
  //     let hierarchyParse = JSON.parse(hierarchy)
  //     let sequence = hierarchyParse?.sequence;
  //     // //console.log('Hierarchy Sequence:', sequence);
  //     let department = hierarchyParse?.department;
  //     // //console.log('Hierarchy Department:', department);
  //     // Newly added - parentId
  //     this.at_desk = staffDataParse?.at_desk;
  //     if (hierarchy.department == '') {
  //       object = {
  //         "status": "Delivered",
  //         // "sequence": sequence
  //       };
  //     }
  //     // Newly added - parentId
  //     // else if (sequence == 2) {
  //     else if (this.at_desk) {
  //       object = {
  //         "status": "Delivered",
  //         "service.category": department,
  //         "room_no": staffRoomNo
  //       };
  //     }
  //     else {
  //       // what staff? -- higher level staffs but having department
  //       if (staffRoomNo.length > 0) {
  //         object = {
  //           "status": "Delivered",
  //           "service.category": department,
  //           // "sequence": sequence,
  //           "room_no": staffRoomNo,
  //           "staff_id": Number(this.localService.get('UserId'))
  //         };
  //       } else {
  //         object = {
  //           "status": "Delivered",
  //           "service.category": department,
  //           // "sequence": sequence,
  //           "staff_id": Number(this.localService.get('UserId'))
  //         }
  //       }
  //     }
  //   }
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": object,
  //       "pagination": false,
  //       "sorting": true,
  //       "sortingDetails": {
  //         "id": -1
  //       }
  //     }
  //   }
  //   this.taskManagementService.getAllTask(requestBody).subscribe({
  //     next: (response) => {
  //       if (response?.success) {
  //         this.deliveredTasks = response.result.data;
  //         //console.log('Delivered Tasks:', this.deliveredTasks)
  //         this.allDeliveredTasks = response.result.data; //For pagination
  //         this.totalDeliveredTasks = this.deliveredTasks.length;
  //         //console.log('Total  Tasks:', this.totalDeliveredTasks);
  //         this.totalPages = Math.ceil(this.totalDeliveredTasks / this.pageSize);
  //         //console.log('Total Pages:', this.totalPages);
  //         this.updatePaginatedDeliveredTasks(); // Sets first page
  //       } else {
  //         //console.error('No tasks found:', response?.message);
  //       }
  //     },
  //     error: (err) => {
  //       //console.error('API Error:', err);
  //     }
  //   });
  // }
  // Newly added for getting room number based on label
  // getCustomerMemberId(hotelId: any): Promise<any> {
  getCustomerMemberId(memberId) {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // id: hotelId 
            "customer_member_id": memberId
          }
        }
      };
      this.hotelListService.getSignupAllCustomers(requestBody).subscribe({
        next: (res) => {
          if (res && res.result.data.length > 0) {
            const customer = res.result.data[0];
            resolve(this.memberId);
          } else {
            reject("No customer found");
          }
        },
        error: (err) => {
          reject(err);
        }
      });
    });
  }
  // Hits task api
  getAllDeliveredTask() {
    this.customerType = this.localService.get("CustomerType");
    let memberId = this.member_id;
    if (this.customerType === "Customer") {
      this.callDeliveredTaskApi({
        status: "Delivered",
        member_id: memberId
      });
    } else {
      this.getCustomerDataForDelivered(memberId);
    }
  }
  // Gets customer data based on member id
  getCustomerDataForDelivered(memberId) {
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": { "customer_member_id": memberId }
      }
    };
    this.hotelListService.getSignupAllCustomers(requestBody).subscribe((res) => {
      if (res && res.result.data.length > 0) {
        const customer = res.result.data[0];
        if (customer && customer.settings?.room_range) {
          this.customerSettings = customer.settings;
          this.mapStaffRooms(customer.settings.room_range);
          this.prepareAndCallDeliveredTaskApi();
        }
      }
    });
  }
  // Gets room no based on label of staff from customer(hotel) settings
  mapStaffRooms(roomRange) {
    let staffData = this.localService.get("StaffData");
    let staffDataParse = JSON.parse(staffData);
    let staffRoomNo = staffDataParse.room_no;
    let finalRoomArray = [];
    staffRoomNo.forEach((staff) => {
      const matched = roomRange.find((r) => r.label === staff.label);
      if (matched) {
        finalRoomArray.push(`${matched.startRoom}-${matched.endRoom}`);
      }
    });
    this.labelRoomArray = finalRoomArray;
  }
  // Prepares object and hits task api
  /*   prepareAndCallDeliveredTaskApi() {
      let hierarchy: any = this.localService.get('hierarchy');
      let hierarchyParse = JSON.parse(hierarchy);
      // Newly added & commented for combine - started
      // let department = hierarchyParse?.department;
      let department = hierarchyParse?.map((item: any) => item.department);
      // console.log('Staff department(Staff delivered):', department);
      // Ended
      let staffData: any = this.localService.get('StaffData');
      let staffDataParse = JSON.parse(staffData);
      this.at_desk = staffDataParse?.at_desk;
      let object: any = { status: "Delivered" };
      // Newly added for delivered
      let baseStaffIds: number[] = [];
      const storedIds = this.localService.get('baseStaffIds');
      // console.log('Stored Base Staff Ids:', storedIds);
      if (storedIds) {
        try {
          baseStaffIds = JSON.parse(storedIds);  // works if stored properly
        } catch {
          // fallback: maybe it was stored as "389, 390"
          baseStaffIds = storedIds.split(',').map((id: string) => Number(id.trim()));
        }
      }
      // console.log('Base Staff Ids:', baseStaffIds);
      // Convert labelRoomArray into a final room list
      // Newly added
      // this.labelRoomArray = ['1-100'];
      let roomList: string[] = [];
      const expandAlphaRange = (start: string, end: string): string[] => {
        const result: string[] = [];
        const toNumber = (str: string) => {
          let n = 0;
          for (let i = 0; i < str.length; i++) {
            n = n * 26 + (str.charCodeAt(i) - 65 + 1);
          }
          return n;
        };
        const toLetters = (num: number) => {
          let s = '';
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
      this.labelRoomArray.forEach((room: any) => {
        const value = String(room).trim();
        const alphaNumericRange = value.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)$/);
        if (alphaNumericRange) {
          const start = alphaNumericRange[1];
          const end = alphaNumericRange[2];
          // Numeric range: "1-100"
          if (!isNaN(Number(start)) && !isNaN(Number(end))) {
            for (let i = Number(start); i <= Number(end); i++) {
              roomList.push(String(i));
            }
          }
          // Numeric prefix + single-letter suffix: "1A-1Z"
          else if (/^\d+[A-Z]+$/i.test(start) && /^\d+[A-Z]+$/i.test(end)) {
            const prefix = start.match(/^\d+/)![0];
            const startSuffix = start.slice(prefix.length);
            const endSuffix = end.slice(prefix.length);
            roomList.push(
              ...expandAlphaRange(startSuffix.toUpperCase(), endSuffix.toUpperCase()).map(
                suffix => `${prefix}${suffix}`
              )
            );
          }
          // Letter prefix + numeric suffix: "A1-A5"
          else if (/^[A-Z]+\d+$/i.test(start) && /^[A-Z]+\d+$/i.test(end)) {
            const prefix = start.match(/^[A-Z]+/i)![0];
            const startNum = parseInt(start.slice(prefix.length));
            const endNum = parseInt(end.slice(prefix.length));
            for (let i = startNum; i <= endNum; i++) {
              roomList.push(`${prefix}${i}`);
            }
          }
          // Pure alphabetic range: "AA-AZ"
          else if (/^[A-Z]+$/i.test(start) && /^[A-Z]+$/i.test(end)) {
            roomList.push(...expandAlphaRange(start.toUpperCase(), end.toUpperCase()));
          }
          // Fallback: treat as single string
          else {
            roomList.push(value);
          }
        } else {
          roomList.push(value); // single room
        }
      });
      this.labelRoomArray = roomList;
      // console.log('Room Number:', this.labelRoomArray);
      // Ended
      if (this.at_desk) {
        object = {
          status: "Delivered",
          room_no: this.labelRoomArray,
          member_id: this.member_id,
          assigned_staff_id: baseStaffIds
          // "service.category": department,
        };
      } else {
        if (this.labelRoomArray.length > 0) {
          object = {
            status: "Delivered",
            room_no: this.labelRoomArray,
            member_id: this.member_id,
            assigned_staff_id: baseStaffIds
            // "service.category": department,
            // staff_id: Number(this.localService.get('UserId')),
          };
        } else {
          object = {
            status: "Delivered",
            member_id: this.member_id,
            assigned_staff_id: baseStaffIds
            // "service.category": department,
            // staff_id: Number(this.localService.get('UserId')),
          };
        }
      }
      // this.callDeliveredTaskApi(object);
      // Newly added & commented for combine - started
      // If FO department, add the desk staff ID dynamically
      // if (department === "FO" || department === 'Select') {
      //   this.getFoDeskStaff(department).subscribe({
      //     next: (deskStaffId: number | null) => {
      //       if (deskStaffId) {
      //         baseStaffIds.push(deskStaffId);
      //         object.assigned_staff_id = [...new Set(baseStaffIds)]; // avoid duplicates
      //       }
      //       this.callDeliveredTaskApi(object);
      //     },
      //     error: () => {
      //       // fallback even if FO desk fetch fails
      //       this.callDeliveredTaskApi(object);
      //     }
      //   });
      // }
      if (Array.isArray(department) && (department.includes('FO') || department.includes('Select'))) {
        // If 'FO' or 'Select' exists in the array
        this.getFoDeskStaff(department).subscribe({
          next: (deskStaffIds: number[]) => {
            if (deskStaffIds) {
              // baseStaffIds.push(deskStaffId);
              // object.assigned_staff_id = [...new Set(baseStaffIds)]; // avoid duplicates
              baseStaffIds.push(...deskStaffIds);
              baseStaffIds = [...new Set(baseStaffIds)];
            }
            this.callDeliveredTaskApi(object);
          },
          error: () => {
            // fallback even if FO desk fetch fails
            this.callDeliveredTaskApi(object);
          }
        });
      }
      // Ended
      else {
        this.callDeliveredTaskApi(object);
      }
    } */
  prepareAndCallDeliveredTaskApi() {
    let hierarchy = this.localService.get("hierarchy");
    let hierarchyParse = JSON.parse(hierarchy);
    let department = hierarchyParse?.map((item) => item.department);
    let staffData = this.localService.get("StaffData");
    let staffDataParse = JSON.parse(staffData);
    this.at_desk = staffDataParse?.at_desk;
    let object = { status: "Delivered" };
    let baseStaffIds = [];
    const storedIds = this.localService.get("baseStaffIds");
    if (storedIds) {
      try {
        baseStaffIds = JSON.parse(storedIds);
      } catch {
        baseStaffIds = storedIds.split(",").map((id) => Number(id.trim()));
      }
    }
    if (this.at_desk && staffDataParse?.staff_id) {
      const currentStaffId = Number(staffDataParse.staff_id);
      if (!baseStaffIds.includes(currentStaffId)) {
        baseStaffIds.push(currentStaffId);
      }
    }
    baseStaffIds = baseStaffIds.filter((id) => !!id);
    baseStaffIds = [...new Set(baseStaffIds)];
    this.getAtDeskStaffIds().then((atDeskStaffIds) => {
      baseStaffIds.push(...atDeskStaffIds);
      baseStaffIds = baseStaffIds.filter((id) => !!id);
      baseStaffIds = [...new Set(baseStaffIds)];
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
      this.labelRoomArray.forEach((room) => {
        const value = String(room).trim();
        const alphaNumericRange = value.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)$/);
        if (alphaNumericRange) {
          const start = alphaNumericRange[1];
          const end = alphaNumericRange[2];
          if (!isNaN(Number(start)) && !isNaN(Number(end))) {
            for (let i = Number(start); i <= Number(end); i++)
              roomList.push(String(i));
          } else if (/^\d+[A-Z]+$/i.test(start) && /^\d+[A-Z]+$/i.test(end)) {
            const prefix = start.match(/^\d+/)[0];
            const startSuffix = start.slice(prefix.length);
            const endSuffix = end.slice(prefix.length);
            roomList.push(...expandAlphaRange(startSuffix.toUpperCase(), endSuffix.toUpperCase()).map((suffix) => `${prefix}${suffix}`));
          } else if (/^[A-Z]+\d+$/i.test(start) && /^[A-Z]+\d+$/i.test(end)) {
            const prefix = start.match(/^[A-Z]+/i)[0];
            const startNum = parseInt(start.slice(prefix.length));
            const endNum = parseInt(end.slice(prefix.length));
            for (let i = startNum; i <= endNum; i++)
              roomList.push(`${prefix}${i}`);
          } else if (/^[A-Z]+$/i.test(start) && /^[A-Z]+$/i.test(end)) {
            roomList.push(...expandAlphaRange(start, end));
          } else {
            roomList.push(value);
          }
        } else {
          roomList.push(value);
        }
      });
      const labelOption = this.customerSettings?.label_option;
      const customLabels = this.customerSettings?.custom_labels || {};
      if (labelOption === "different") {
        roomList = roomList.map((roomNum) => {
          const customVal = customLabels[roomNum];
          return customVal && customVal.trim() ? customVal.trim() : roomNum;
        });
      }
      this.labelRoomArray = roomList;
      if (this.at_desk) {
        object = {
          status: "Delivered",
          room_no: this.labelRoomArray,
          member_id: this.member_id,
          assigned_staff_id: baseStaffIds
        };
      } else {
        if (this.labelRoomArray.length > 0) {
          object = {
            status: "Delivered",
            room_no: this.labelRoomArray,
            member_id: this.member_id,
            assigned_staff_id: baseStaffIds
          };
        } else {
          object = {
            status: "Delivered",
            member_id: this.member_id,
            assigned_staff_id: baseStaffIds
          };
        }
      }
      this.deliveredTasks = [];
      this.allDeliveredTasks = [];
      this.totalDeliveredTasks = 0;
      this.totalPages = 0;
      const findObject = shouldFilterByCategory(department) ? __spreadProps(__spreadValues({}, object), { "service.category": department }) : __spreadValues({}, object);
      this.callDeliveredTaskApi(findObject);
      if (this.selfStaffId) {
        const selfObj = {
          status: "Delivered",
          member_id: this.member_id,
          assigned_staff_id: this.selfStaffId
        };
        const selfFindObject = shouldFilterByCategory(department) ? __spreadProps(__spreadValues({}, selfObj), { "service.category": department }) : __spreadValues({}, selfObj);
        this.callDeliveredTaskApi(selfFindObject);
      }
      if (baseStaffIds.length > 0) {
        const belowStaffObj = {
          status: "Delivered",
          member_id: this.member_id,
          assigned_staff_id: baseStaffIds
        };
        const belowStaffFindObject = shouldFilterByCategory(department) ? __spreadProps(__spreadValues({}, belowStaffObj), { "service.category": department }) : __spreadValues({}, belowStaffObj);
        this.callDeliveredTaskApi(belowStaffFindObject);
      }
    });
  }
  // Get all at_desk staff IDs based on hierarchy (similar to baseStaffIds)
  getAtDeskStaffIds() {
    return new Promise((resolve) => {
      if (this.customerType !== "Staff") {
        resolve([]);
        return;
      }
      const hierarchy = this.localService.get("hierarchy");
      const hierarchyParse = JSON.parse(hierarchy || "[]");
      const department = hierarchyParse?.map((item) => item.department);
      const staffData = this.localService.get("StaffData");
      const staffDataParse = JSON.parse(staffData || "{}");
      const staffId = Number(staffDataParse?.staff_id);
      const memberId = this.member_id;
      if (!staffId || !memberId) {
        resolve([]);
        return;
      }
      const find = (Array.isArray(department) ? !department.includes("Default") : department !== "Default" && !!department) ? { member_id: memberId, "hierarchy.department": department } : { member_id: memberId };
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find
        }
      };
      this.taskManagementService.getAllStaves(requestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp.status_code === 200) {
          const allStaff = resp.result.data;
          const atDeskStaffIds = [];
          const loggedInStaff = allStaff.find((s) => s.id === staffId);
          if (loggedInStaff && loggedInStaff.at_desk === true) {
            atDeskStaffIds.push(loggedInStaff.id);
          }
          const traverse = (currentId) => {
            const children = allStaff.filter((s) => Array.isArray(s.higher_level_officer) && s.higher_level_officer.some((officer) => officer?.id === currentId));
            children.forEach((child) => {
              if (child.at_desk === true && !atDeskStaffIds.includes(child.id)) {
                atDeskStaffIds.push(child.id);
              }
              traverse(child.id);
            });
          };
          traverse(staffId);
          resolve(atDeskStaffIds);
        } else {
          resolve([]);
        }
      }, (err) => {
        console.error("Error fetching at_desk staff IDs:", err);
        resolve([]);
      });
    });
  }
  getFoDeskStaff(department) {
    return new Observable((observer) => {
      const findObject = {
        "hierarchy.department": department,
        "at_desk": true,
        "member_id": this.member_id
        // "higher_level_officer.id": ,
        // "room_no": this.labelRoomArray,
      };
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: { find: findObject }
      };
      this.taskManagementService.getAllStaves(requestBody).subscribe({
        next: (resp) => {
          if (resp?.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
            const deskStaffIds = resp.result.data.map((staff) => staff.id);
            observer.next(deskStaffIds);
          } else {
            observer.next([]);
          }
          observer.complete();
        },
        error: (err) => {
          console.error("Error fetching FO desk staff:", err);
          observer.next([]);
          observer.complete();
        }
      });
    });
  }
  // Final call for api
  // callDeliveredTaskApi(findObject: any) {
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": findObject,
  //       "pagination": false,
  //       "sorting": true,
  //       "sortingDetails": { id: -1 }
  //     }
  //   };
  //   this.taskManagementService.getAllTask(requestBody).subscribe({
  //     next: (response) => {
  //       if (response?.success) {
  //         this.deliveredTasks = response.result.data;
  //         this.allDeliveredTasks = response.result.data; // For pagination
  //         this.totalDeliveredTasks = this.deliveredTasks.length;
  //         this.totalPages = Math.ceil(this.totalDeliveredTasks / this.pageSize);
  //         this.updatePaginatedDeliveredTasks(); // Sets first page
  //       }
  //     },
  //     error: (err) => {
  //       console.error('Delivered API Error:', err);
  //     }
  //   });
  // }
  /*  callDeliveredTaskApi(findObject: any) {
     let requestBody = {
       domain_name: DOMAIN_NAME,
       user_id: USER_ID,
       extras: {
         find: findObject,
         pagination: false,
         sorting: true,
         sortingDetails: { id: -1 }
       }
     };
     this.taskManagementService.getAllTask(requestBody).subscribe({
       next: (response) => {
         if (response?.success) {
           const tasks = response.result.data || [];
           if (tasks.length === 0) {
             this.allDeliveredTasks = [];
             this.deliveredTasks = [];
             this.totalDeliveredTasks = 0;
             this.totalPages = 0;
             return;
           }
           let updatedTasks: any[] = [];
           let completedCount = 0;
           tasks.forEach((task: any) => {
             // console.log('Id:', task.id);
             const ratingRequestBody = {
               domain_name: DOMAIN_NAME,
               user_id: USER_ID,
               extras: {
                 find: {
                   task_id: task.id,
                   member_id: this.member_id
                 },
                 pagination: false,
                 sorting: true,
                 sortingDetails: { id: -1 }
               }
             };
             this.taskManagementService.getAllRatings(ratingRequestBody).subscribe({
               next: (ratingResponse) => {
                 if (ratingResponse?.success && ratingResponse.result.data.length > 0) {
                   task.rating = ratingResponse.result.data[0].rating;
                 } else {
                   task.rating = 0; // default if no rating
                 }
                 updatedTasks.push(task);
                 completedCount++;
                 // Once all rating calls are finished
                 if (completedCount === tasks.length) {
                   this.allDeliveredTasks = updatedTasks;
                   this.deliveredTasks = [...updatedTasks];
                   this.totalDeliveredTasks = this.deliveredTasks.length;
                   this.totalPages = Math.ceil(this.totalDeliveredTasks / this.pageSize);
                   this.updatePaginatedDeliveredTasks();
                 }
               },
               error: (err) => {
                 console.error("Delivered Ratings API Error:", err);
                 task.rating = 0;
                 updatedTasks.push(task);
                 completedCount++;
                 if (completedCount === tasks.length) {
                   this.allDeliveredTasks = updatedTasks;
                   this.deliveredTasks = [...updatedTasks];
                   this.totalDeliveredTasks = this.deliveredTasks.length;
                   this.totalPages = Math.ceil(this.totalDeliveredTasks / this.pageSize);
                   this.updatePaginatedDeliveredTasks();
                 }
               }
             });
           });
         }
       },
       error: (err) => {
         console.error("Delivered API Error:", err);
       }
     });
   } */
  callDeliveredTaskApi(findObject) {
    this.isLoading = true;
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: findObject,
        pagination: false,
        sorting: true,
        sortingDetails: { id: -1 }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (!response?.success) {
          this.isLoading = false;
          return;
        }
        const tasks = response.result.data || [];
        if (tasks.length === 0) {
          this.isLoading = false;
          return;
        }
        const taskMap = {};
        if (this.deliveredTasks && this.deliveredTasks.length > 0) {
          this.deliveredTasks.forEach((t) => taskMap[t.id] = t);
        }
        let completedCount = 0;
        tasks.forEach((task) => {
          if (!taskMap[task.id])
            taskMap[task.id] = task;
          const ratingRequestBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            extras: {
              find: { task_id: task.id, member_id: this.member_id },
              pagination: false,
              sorting: true,
              sortingDetails: { id: -1 }
            }
          };
          this.taskManagementService.getAllRatings(ratingRequestBody).subscribe({
            next: (ratingResponse) => {
              taskMap[task.id].rating = ratingResponse?.success && ratingResponse.result.data.length > 0 ? ratingResponse.result.data[0].rating : 0;
              completedCount++;
              if (completedCount === tasks.length) {
                this.deliveredTasks = Object.values(taskMap);
                this.sortDeliveredTasksByMostRecent();
                this.totalDeliveredTasks = this.deliveredTasks.length;
                this.totalPages = Math.ceil(this.totalDeliveredTasks / this.pageSize);
                this.updatePaginatedDeliveredTasks();
                this.isLoading = false;
              }
            },
            error: () => {
              taskMap[task.id].rating = 0;
              completedCount++;
              if (completedCount === tasks.length) {
                this.deliveredTasks = Object.values(taskMap);
                this.sortDeliveredTasksByMostRecent();
                this.totalDeliveredTasks = this.deliveredTasks.length;
                this.totalPages = Math.ceil(this.totalDeliveredTasks / this.pageSize);
                this.updatePaginatedDeliveredTasks();
                this.isLoading = false;
              }
            }
          });
        });
      },
      error: (err) => {
        console.error("Delivered API Error:", err);
        this.isLoading = false;
      }
    });
  }
  // Ensure newest tasks appear first in the table
  sortDeliveredTasksByMostRecent() {
    if (!Array.isArray(this.deliveredTasks))
      return;
    this.deliveredTasks.sort((a, b) => {
      const aTime = a?.delivered_time ? new Date(a.delivered_time).getTime() : (/* @__PURE__ */ new Date(`${a?.order_date || ""} ${a?.order_time || ""}`)).getTime();
      const bTime = b?.delivered_time ? new Date(b.delivered_time).getTime() : (/* @__PURE__ */ new Date(`${b?.order_date || ""} ${b?.order_time || ""}`)).getTime();
      return bTime - aTime;
    });
  }
  // updatePaginatedDeliveredTasks() {
  //   const startIndex = (this.currentPage - 1) * this.pageSize;
  //   const endIndex = startIndex + this.pageSize;
  //   this.allDeliveredTasks = this.deliveredTasks.slice(startIndex, endIndex);
  // }
  updatePaginatedDeliveredTasks() {
    const searchTerm = (this.searchRoomNo || "").trim().toLowerCase();
    const filtered = searchTerm ? this.deliveredTasks.filter((task) => (
      // task.room_no?.toString().toLowerCase().includes(searchTerm)
      task.room_no?.toString().toLowerCase().startsWith(searchTerm) || (task.guest_name || task.task_created_by)?.toString().toLowerCase().startsWith(searchTerm)
    )) : this.deliveredTasks;
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allDeliveredTasks = filtered.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedDeliveredTasks();
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedDeliveredTasks();
    }
  }
  // Ratings function
  getStarArray(rating) {
    return Array(5).fill(false).map((_, i) => i < rating);
  }
  refreshData() {
    this.getAllDeliveredTask();
  }
  navigateToTimeline(taskId) {
    this.router.navigate(["/timeline", taskId]);
  }
  // Newly added - Menu
  viewMenu(task) {
    if (task && task.pms_order_summary?.items) {
      this.selectedMenuItems = task.pms_order_summary.items;
      this.selectedTotalAmount = task.pms_order_summary.totalAmount;
      this.selectedMenuRoom = task.room_no;
      this.isMenuModalOpen = true;
    } else {
      console.warn("No menu items found for this task.");
      this.selectedMenuItems = [];
      this.selectedTotalAmount = 0;
      this.selectedMenuRoom = task.room_no || "N/A";
      this.isMenuModalOpen = true;
    }
  }
  closeMenuModal() {
    this.isMenuModalOpen = false;
    this.selectedMenuItems = [];
    this.selectedTotalAmount = 0;
    this.selectedMenuRoom = "";
  }
  viewInvoice(task) {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          "invoiceDetails.Reserve_No": task.Reserve_No
        }
      }
    };
    this.taskManagementService.getCheckOut(requestBody).subscribe({
      next: (res) => {
        if (res && res.result.data.length > 0) {
          this.invoice = res.result.data[0];
          this.isInvoiceModalOpen = true;
        } else {
          this.invoice = null;
          this.isInvoiceModalOpen = false;
        }
      },
      error: (err) => {
        console.error("Invoice API Error:", err);
        this.isInvoiceModalOpen = false;
      }
    });
  }
  closeInvoiceModal() {
    this.isInvoiceModalOpen = false;
  }
  getInvoiceTotal() {
    if (this.invoice?.invoiceDetails?.Bill_Amt) {
      return Number(this.invoice.invoiceDetails.Bill_Amt);
    }
    if (this.invoice?.invoiceDetails?.items?.length) {
      return this.invoice.invoiceDetails.items.reduce((sum, item) => sum + (parseFloat(item.totalAmount) || 0), 0);
    }
    return 0;
  }
  // Newly added - Help Service
  openHelpServiceModal(task) {
    this.selectedHelpServiceTask = task;
    this.isHelpServiceModalOpen = true;
  }
  closeHelpServiceModal() {
    this.isHelpServiceModalOpen = false;
    this.selectedHelpServiceTask = null;
  }
  filterByValue(term) {
    this.searchRoomNo = term.trim().toLowerCase();
    if (!term || term.trim() === "") {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.allDeliveredTasks = this.deliveredTasks.slice(startIndex, endIndex);
      this.totalDeliveredTasks = this.deliveredTasks.length;
      this.totalPages = Math.ceil(this.totalDeliveredTasks / this.pageSize);
    } else {
      const searchTerm = term.trim().toLowerCase();
      const filtered = this.deliveredTasks.filter((task) => {
        const roomValue = task.room_no?.toString().trim().toLowerCase();
        const guestValue = (task.guest_name || task.task_created_by)?.toString().trim().toLowerCase();
        const roomMatch = roomValue?.startsWith(searchTerm);
        const guestMatch = guestValue?.startsWith(searchTerm);
        return roomMatch || guestMatch;
      });
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.allDeliveredTasks = filtered.slice(startIndex, endIndex);
      this.totalDeliveredTasks = filtered.length;
      this.totalPages = Math.ceil(filtered.length / this.pageSize);
    }
  }
  static \u0275fac = function DeliveredComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeliveredComponent)(\u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(HotelListService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DeliveredComponent, selectors: [["app-delivered"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 6, vars: 6, consts: [["noItems", ""], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "delivered-table table", 4, "ngIf"], ["class", "pagination-container", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top: 0; left: 0; width: 100%; z-index: 9999;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center", "style", "\n        position: fixed;\n        inset: 0;\n        background: rgba(0,0,0,0.45);\n        z-index: 1050;\n     ", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "delivered-table", "table"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["colspan", "10", 1, "text-center", "text-muted"], [2, "cursor", "pointer", 3, "click"], [2, "color", "#30A75F", "background-color", "#c2f2cd", "border-radius", "50px", "padding", "4px 12px", "font-weight", "500", "font-size", "12px", "text-align", "center", "display", "inline-block"], ["style", "color: #545460; border: none !important; cursor: pointer; text-decoration: underline;", 3, "click", 4, "ngIf"], [2, "color", "#545460", "border", "none !important", "cursor", "pointer", "text-decoration", "underline", 3, "click"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], [1, "d-flex", "justify-content-center", "align-items-center", "staff-modal", 2, "height", "100vh", "background", "rgba(0,0,0,0.5)", "position", "fixed", "top", "0", "left", "0", "width", "100%", "z-index", "9999"], [1, "bg-white", "p-4", "rounded", 2, "width", "35%", "border-radius", "20px"], [1, "fw-bold", "mb-4", 2, "font-size", "18px"], [4, "ngIf", "ngIfElse"], [1, "mt-4", "text-center"], [1, "btn", "fw-bold", "w-100", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click"], [1, "table", "table-bordered", "text-center", 2, "font-size", "14px", "background-color", "white"], [1, "text-end", "fw-bold", "mt-3", 2, "font-size", "15px"], [2, "color", "#800020"], [1, "text-center", "text-muted", "fw-semibold", "mt-3"], [1, "bg-white", "p-4", "rounded", "shadow-sm", 2, "width", "35%", "max-width", "420px", "border-radius", "16px", "max-height", "90vh", "overflow-y", "auto"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-3"], [1, "fw-bold", "mb-0", 2, "font-size", "18px", "color", "#800020"], [2, "font-size", "14px", "line-height", "1.8"], [1, "d-flex", "justify-content-between"], [1, "fw-semibold"], [1, "d-flex", "justify-content-between", "mb-3"], [1, "fw-bold", "mb-3"], [1, "px-2", "py-1", "rounded", 2, "background-color", "#fff", "border", "1px solid #eee"], ["class", "mb-3 pb-2 border-bottom", "style", "border-color: #f0f0f0;", 4, "ngFor", "ngForOf"], [1, "d-flex", "justify-content-between", "align-items-center", "fw-bold", "mt-3", 2, "font-size", "16px"], [1, "btn", "fw-bold", "w-100", "shadow-none", 2, "background-color", "#800020", "color", "white", "border-radius", "8px", "padding", "10px", 3, "click"], [1, "mb-3", "pb-2", "border-bottom", 2, "border-color", "#f0f0f0"], [1, "d-flex", "justify-content-between", "mb-1"], [1, "fw-bold"], [1, "fw-semibold", 2, "font-size", "14px"], [2, "font-size", "14px"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.45)", "z-index", "1050"], [2, "width", "400px", "background", "#ffffff", "border-radius", "12px", "box-shadow", "0 6px 18px rgba(0,0,0,0.15)", "font-family", "'Poppins', sans-serif", "animation", "fadeIn 0.25s ease"], [2, "background-color", "#800020", "color", "#fff", "padding", "10px 16px", "display", "flex", "justify-content", "space-between", "align-items", "center"], [2, "margin", "0", "font-weight", "600", "font-size", "16px"], [2, "background", "transparent", "border", "none", "color", "#fff", "font-size", "20px", "cursor", "pointer", "line-height", "1", 3, "click"], [2, "padding", "14px 18px", "color", "#333", "font-size", "14px", "line-height", "1.5"], [2, "margin-bottom", "4px"], [2, "margin-top", "6px"], [2, "margin-top", "3px", "font-size", "13.5px", "color", "#444", "white-space", "pre-wrap", "word-wrap", "break-word"], [2, "border-top", "1px solid #eee", "padding", "8px 0", "display", "flex", "justify-content", "center", "background", "#fafafa"], ["onmouseover", "this.style.backgroundColor='#a52a3d'", "onmouseout", "this.style.backgroundColor='#800020'", 2, "background-color", "#800020", "color", "white", "border", "none", "border-radius", "6px", "padding", "5px 26px", "font-size", "13.5px", "font-weight", "500", "transition", "all 0.3s ease", 3, "click"]], template: function DeliveredComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, DeliveredComponent_div_0_Template, 7, 0, "div", 1)(1, DeliveredComponent_table_1_Template, 25, 2, "table", 2)(2, DeliveredComponent_div_2_Template, 6, 3, "div", 3)(3, DeliveredComponent_div_3_Template, 10, 3, "div", 4)(4, DeliveredComponent_div_4_Template, 37, 12, "div", 4)(5, DeliveredComponent_div_5_Template, 21, 2, "div", 5);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isMenuModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isInvoiceModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isHelpServiceModalOpen);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, DecimalPipe, CurrencyPipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.delivered-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6 !important;\n  border-right: 1px solid #dee2e6 !important;\n}\n.delivered-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #F2F2F2;\n  color: #800020;\n  text-align: center;\n  font-size: 14px;\n  border: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n}\n.delivered-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6;\n  border-right: 1px solid #dee2e6;\n}\n.delivered-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 13px;\n  text-align: center;\n  border-top: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n  font-weight: 600;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: end;\n  align-items: center;\n  gap: 8px;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=delivered.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DeliveredComponent, { className: "DeliveredComponent", filePath: "src\\app\\task-management\\delivered\\delivered.component.ts", lineNumber: 21 });
})();

// src/app/task-management/escalated/escalated.component.ts
function EscalatedComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8)(3, "span", 9);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 10);
    \u0275\u0275text(6, "Loading tasks...");
    \u0275\u0275elementEnd()()();
  }
}
function EscalatedComponent_table_1_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 14);
    \u0275\u0275text(2, "No guest tasks found");
    \u0275\u0275elementEnd()();
  }
}
function EscalatedComponent_table_1_tr_22_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", task_r2 == null ? null : task_r2.checkout_status, ")");
  }
}
function EscalatedComponent_table_1_tr_22_button_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function EscalatedComponent_table_1_tr_22_button_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openHelpServiceModal(task_r2));
    });
    \u0275\u0275text(1, " View Details ");
    \u0275\u0275elementEnd();
  }
}
function EscalatedComponent_table_1_tr_22_button_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function EscalatedComponent_table_1_tr_22_button_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.viewMenu(task_r2));
    });
    \u0275\u0275text(1, "View Menu ");
    \u0275\u0275elementEnd();
  }
}
function EscalatedComponent_table_1_tr_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 15);
    \u0275\u0275listener("click", function EscalatedComponent_table_1_tr_22_Template_td_click_1_listener() {
      const task_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.navigateToTimeline(task_r2.id));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275template(7, EscalatedComponent_table_1_tr_22_span_7_Template, 2, 1, "span", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td")(14, "div", 16);
    \u0275\u0275text(15, " Escalated ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td")(17, "div", 17);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "td");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td");
    \u0275\u0275template(22, EscalatedComponent_table_1_tr_22_button_22_Template, 2, 0, "button", 18)(23, EscalatedComponent_table_1_tr_22_button_23_Template, 2, 0, "button", 18);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const task_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.guest_name || task_r2.task_created_by);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.room_no);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.service.service_name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.service.belongs_to === "Late checkout");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 11, task_r2.order_date, "dd-MM-yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r2.order_time);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngStyle", ctx_r2.getStatusStyles(task_r2.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r2.status || "-", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.escalated_to_name);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Help Service");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Menu Ordering");
  }
}
function EscalatedComponent_table_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 11)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Room No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Service");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Service Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Service Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Current Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "Escalated To");
    \u0275\u0275elementEnd();
    \u0275\u0275element(19, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "tbody");
    \u0275\u0275template(21, EscalatedComponent_table_1_tr_21_Template, 3, 0, "tr", 12)(22, EscalatedComponent_table_1_tr_22_Template, 24, 14, "tr", 13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(21);
    \u0275\u0275property("ngIf", !ctx_r2.allEscalatedTasks || ctx_r2.allEscalatedTasks.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.allEscalatedTasks);
  }
}
function EscalatedComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 20)(1, "button", 21);
    \u0275\u0275listener("click", function EscalatedComponent_div_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.previousPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 22);
    \u0275\u0275twoWayListener("ngModelChange", function EscalatedComponent_div_2_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.currentPage, $event) || (ctx_r2.currentPage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 21);
    \u0275\u0275listener("click", function EscalatedComponent_div_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextPage());
    });
    \u0275\u0275text(5, " Next ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.currentPage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === ctx_r2.totalPages);
  }
}
function EscalatedComponent_div_3_div_4_tr_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.itemName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 3, item_r8.price + item_r8.tax, "INR"));
  }
}
function EscalatedComponent_div_3_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "table", 29)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Item Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Price");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "tbody");
    \u0275\u0275template(11, EscalatedComponent_div_3_div_4_tr_11_Template, 8, 6, "tr", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 30);
    \u0275\u0275text(13, " Total Amount: ");
    \u0275\u0275elementStart(14, "span", 31);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "currency");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275property("ngForOf", ctx_r2.selectedMenuItems);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 2, ctx_r2.selectedTotalAmount, "INR"));
  }
}
function EscalatedComponent_div_3_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 32);
    \u0275\u0275text(1, "No items found");
    \u0275\u0275elementEnd();
  }
}
function EscalatedComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 24)(2, "h5", 25);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, EscalatedComponent_div_3_div_4_Template, 17, 5, "div", 26)(5, EscalatedComponent_div_3_ng_template_5_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(7, "div", 27)(8, "button", 28);
    \u0275\u0275listener("click", function EscalatedComponent_div_3_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeMenuModal());
    });
    \u0275\u0275text(9, "Close");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const noItems_r9 = \u0275\u0275reference(6);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Room No: ", ctx_r2.selectedMenuRoom, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selectedMenuItems && ctx_r2.selectedMenuItems.length > 0)("ngIfElse", noItems_r9);
  }
}
function EscalatedComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 34)(2, "div", 35)(3, "h5", 36);
    \u0275\u0275text(4, "Help Service Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 37);
    \u0275\u0275listener("click", function EscalatedComponent_div_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(6, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 38)(8, "div", 39)(9, "strong", 31);
    \u0275\u0275text(10, "Guest:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 40)(14, "strong", 31);
    \u0275\u0275text(15, "Description:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 41);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 42)(19, "button", 43);
    \u0275\u0275listener("click", function EscalatedComponent_div_4_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(20, " Close ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate((ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.guest_name) || (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.task_created_by));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.help_remarks) || "No description provided", " ");
  }
}
var EscalatedComponent = class _EscalatedComponent {
  taskManagementService;
  router;
  localService;
  hotellistService;
  // escalatedOrders = [
  //   {
  //     name: 'Sophia Blake',
  //     roomNo: '120',
  //     service: 'Room Cleaning',
  //     orderTime: '08:00 AM',
  //     assignedStaff: 'Liam'
  //   },
  //   {
  //     name: 'Jackson Miller',
  //     roomNo: '305',
  //     service: 'Food Delivery',
  //     orderTime: '08:10 AM',
  //     assignedStaff: 'Emma'
  //   },
  //   {
  //     name: 'Grace Parker',
  //     roomNo: '412',
  //     service: 'Laundry',
  //     orderTime: '08:25 AM',
  //     assignedStaff: 'Noah'
  //   },
  //   {
  //     name: 'Mason Rivera',
  //     roomNo: '510',
  //     service: 'Towel Replacement',
  //     orderTime: '08:40 AM',
  //     assignedStaff: 'Ava'
  //   },
  //   {
  //     name: 'Ella Bennett',
  //     roomNo: '621',
  //     service: 'Mini Bar Restock',
  //     orderTime: '08:50 AM',
  //     assignedStaff: 'Oliver'
  //   },
  //   {
  //     name: 'Lucas Hayes',
  //     roomNo: '708',
  //     service: 'Room Cleaning',
  //     orderTime: '09:00 AM',
  //     assignedStaff: 'Mia'
  //   },
  //   {
  //     name: 'Harper Scott',
  //     roomNo: '803',
  //     service: 'Food Delivery',
  //     orderTime: '09:15 AM',
  //     assignedStaff: 'Ethan'
  //   },
  //   {
  //     name: 'Benjamin Reed',
  //     roomNo: '914',
  //     service: 'Laundry',
  //     orderTime: '09:25 AM',
  //     assignedStaff: 'Isabella'
  //   },
  //   {
  //     name: 'Lily Walker',
  //     roomNo: '1005',
  //     service: 'Mini Bar Restock',
  //     orderTime: '09:30 AM',
  //     assignedStaff: 'James'
  //   },
  //   {
  //     name: 'Alexander Brooks',
  //     roomNo: '1112',
  //     service: 'Towel Replacement',
  //     orderTime: '09:45 AM',
  //     assignedStaff: 'Zoe'
  //   }
  // ];
  escalatedTasks = [];
  allEscalatedTasks = [];
  sequence;
  currentPage = 1;
  pageSize = 10;
  // Show 10 roles per page
  totalEscalatedTasks = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  //  Newly added - parentId
  at_desk;
  // Newly added for find
  member_id;
  previousTaskIds = [];
  hotelId;
  memberId;
  customerType;
  // Newly added - Menu
  isMenuModalOpen = false;
  selectedMenuItems = [];
  selectedTotalAmount = 0;
  selectedMenuRoom = "";
  // Newly added - Help Service
  isHelpServiceModalOpen = false;
  selectedHelpServiceTask = null;
  searchRoomNo = "";
  // Newly added for loader
  isLoading = false;
  escalatedCountChanged = new EventEmitter();
  constructor(taskManagementService, router, localService, hotellistService) {
    this.taskManagementService = taskManagementService;
    this.router = router;
    this.localService = localService;
    this.hotellistService = hotellistService;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.customerType = this.localService.get("CustomerType");
      this.memberId = this.localService.get("MemberId");
      if (this.customerType == "Customer") {
        this.member_id = this.memberId;
        if (this.memberId !== void 0 && this.memberId !== null && this.memberId !== "" && this.memberId !== "undefined" && this.memberId !== "null") {
          yield this.getCustomerMemberId(this.memberId);
        }
      } else {
        this.member_id = this.localService.get("MemberId");
      }
      this.getAllTask();
    });
  }
  // Helper function to normalize escalated_from_id or escalated_to_id (can be array or single value)
  normalizeEscalationId(value) {
    if (value === null || value === void 0) {
      return [];
    }
    if (Array.isArray(value)) {
      return value.map((id) => Number(id)).filter((id) => !isNaN(id));
    }
    const numValue = Number(value);
    return isNaN(numValue) ? [] : [numValue];
  }
  // Helper function to check if userId is in escalated_from_id (handles both array and single value)
  isUserIdInEscalatedFrom(escalatedFromId, userId) {
    const normalizedIds = this.normalizeEscalationId(escalatedFromId);
    return normalizedIds.includes(userId);
  }
  // For modal in task component
  openAssigneeModal = new EventEmitter();
  onAddAssignee(order) {
    this.openAssigneeModal.emit(order);
  }
  // getAllTask() {
  //   let customerType = this.localService.get('CustomerType');
  //   if (customerType == 'Staff') {
  //     let staffData: any = this.localService.get('StaffData');
  //     let staffDataParse = JSON.parse(staffData);
  //     let hierarchy: any = this.localService.get('hierarchy');
  //     let hierarchyParse = JSON.parse(hierarchy)
  //     this.sequence = hierarchyParse?.sequence;
  //     // //console.log('Hierarchy Sequence:', sequence);
  //     this.at_desk = staffDataParse?.at_desk;
  //   }
  //   let object;
  //   // Newly added - parentId
  //   // if (this.sequence > 2) {
  //   if (!this.at_desk) {
  //     object = {
  //       "status": "Escalated",
  //       "escalated_from_id": Number(this.localService.get('UserId')),
  //       "member_id": this.member_id
  //     }
  //   } else {
  //     object = {
  //       "status": "Escalated",
  //       "member_id": this.member_id
  //     }
  //   }
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": object,
  //       "pagination": false,
  //       "sorting": true,
  //       "sortingDetails": {
  //         "id": -1
  //       }
  //     }
  //   }
  //   this.taskManagementService.getAllTask(requestBody).subscribe({
  //     next: (response) => {
  //       if (response?.success) {
  //         this.escalatedTasks = response?.result?.data || [];
  //         //console.log('Escalated Tasks:', this.escalatedTasks);
  //         this.allEscalatedTasks = response.result.data; //For pagination
  //         this.totalEscalatedTasks = this.escalatedTasks.length;
  //         //console.log('Total Escalated Tasks:', this.totalEscalatedTasks);
  //         this.totalPages = Math.ceil(this.totalEscalatedTasks / this.pageSize);
  //         //console.log('Total Pages:', this.totalPages);
  //         this.updatePaginatedEscalatedTasks(); // Sets first page
  //       } else {
  //         //console.error('No roles found:', response?.message);
  //       }
  //     },
  //     error: (err: any) => {
  //       //console.error('API Error:', err);
  //     }
  //   });
  // }
  // getCustomerMemberId(hotelId: any): Promise<any> {
  getCustomerMemberId(memberId) {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // id: hotelId 
            "customer_member_id": memberId
          }
        }
      };
      this.hotellistService.getSignupAllCustomers(requestBody).subscribe({
        next: (res) => {
          if (res && res.result.data.length > 0) {
            const customer = res.result.data[0];
            resolve(this.memberId);
          } else {
            reject("No customer found");
          }
        },
        error: (err) => {
          reject(err);
        }
      });
    });
  }
  getAllTask() {
    let customerType = this.localService.get("CustomerType");
    if (customerType == "Staff") {
      let staffData = this.localService.get("StaffData");
      let staffDataParse = JSON.parse(staffData);
      let hierarchy = this.localService.get("hierarchy");
      let hierarchyParse = JSON.parse(hierarchy);
      this.sequence = hierarchyParse?.sequence;
      this.at_desk = staffDataParse?.at_desk;
    }
    let object = {
      "member_id": this.member_id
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
    this.isLoading = true;
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (response?.success) {
          const userId = Number(this.localService.get("UserId"));
          this.escalatedTasks = (response?.result?.data || []).map((task) => {
            const matches = (task?.time_line || []).filter((tl) => tl.status === "Escalated" && this.isUserIdInEscalatedFrom(tl.escalated_from_id, userId));
            if (!matches.length)
              return null;
            const match = matches[matches.length - 1];
            const escalatedToId = match.escalated_to_id;
            const normalizedEscalatedToId = this.normalizeEscalationId(escalatedToId);
            return __spreadProps(__spreadValues({}, task), {
              escalated_to_name: match.escalated_to_name,
              escalated_to_id: normalizedEscalatedToId,
              // Always stored as array for consistent handling
              escalated_time: match.time
              // Keep escalated_time populated for correct sorting
            });
          }).filter((t) => t !== null);
          this.sortEscalatedTasksByMostRecent();
          const newTasks = this.escalatedTasks.filter((task) => !this.previousTaskIds.includes(task.id));
          this.previousTaskIds = this.escalatedTasks.map((t) => t.id);
          if (newTasks.length > 0) {
            this.escalatedCountChanged.emit(newTasks.length);
          }
          this.allEscalatedTasks = this.escalatedTasks;
          this.totalEscalatedTasks = this.escalatedTasks.length;
          this.totalPages = Math.ceil(this.totalEscalatedTasks / this.pageSize);
          this.updatePaginatedEscalatedTasks();
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.error("API Error:", err);
        this.isLoading = false;
      }
    });
  }
  // updatePaginatedEscalatedTasks() {
  //   const startIndex = (this.currentPage - 1) * this.pageSize;
  //   const endIndex = startIndex + this.pageSize;
  //   this.allEscalatedTasks = this.escalatedTasks.slice(startIndex, endIndex);
  // }
  updatePaginatedEscalatedTasks() {
    const searchTerm = (this.searchRoomNo || "").trim().toLowerCase();
    const filtered = searchTerm ? this.escalatedTasks.filter((task) => (
      // task.room_no?.toString().toLowerCase().includes(searchTerm)
      task.room_no?.toString().toLowerCase().startsWith(searchTerm) || (task.guest_name || task.task_created_by)?.toString().toLowerCase().startsWith(searchTerm)
    )) : this.escalatedTasks;
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allEscalatedTasks = filtered.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedEscalatedTasks();
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedEscalatedTasks();
    }
  }
  refreshData() {
    this.getAllTask();
  }
  navigateToTimeline(taskId) {
    this.router.navigate(["/timeline", taskId]);
  }
  // Newly added - Menu
  viewMenu(task) {
    if (task && task.pms_order_summary?.items) {
      this.selectedMenuItems = task.pms_order_summary.items;
      this.selectedTotalAmount = task.pms_order_summary.totalAmount;
      this.selectedMenuRoom = task.room_no;
      this.isMenuModalOpen = true;
    } else {
      console.warn("No menu items found for this task.");
      this.selectedMenuItems = [];
      this.selectedTotalAmount = 0;
      this.selectedMenuRoom = task.room_no || "N/A";
      this.isMenuModalOpen = true;
    }
  }
  closeMenuModal() {
    this.isMenuModalOpen = false;
    this.selectedMenuItems = [];
    this.selectedTotalAmount = 0;
    this.selectedMenuRoom = "";
  }
  // Newly added - Help Service
  openHelpServiceModal(task) {
    this.selectedHelpServiceTask = task;
    this.isHelpServiceModalOpen = true;
  }
  closeHelpServiceModal() {
    this.isHelpServiceModalOpen = false;
    this.selectedHelpServiceTask = null;
  }
  filterByValue(term) {
    this.searchRoomNo = term.trim().toLowerCase();
    if (!term || term.trim() === "") {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.allEscalatedTasks = this.escalatedTasks.slice(startIndex, endIndex);
      this.totalEscalatedTasks = this.escalatedTasks.length;
      this.totalPages = Math.ceil(this.totalEscalatedTasks / this.pageSize);
    } else {
      const searchTerm = term.trim().toLowerCase();
      const filtered = this.escalatedTasks.filter((task) => {
        const roomValue = task.room_no?.toString().trim().toLowerCase();
        const guestValue = (task.guest_name || task.task_created_by)?.toString().trim().toLowerCase();
        const roomMatch = roomValue?.startsWith(searchTerm);
        const guestMatch = guestValue?.startsWith(searchTerm);
        return roomMatch || guestMatch;
      });
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.allEscalatedTasks = filtered.slice(startIndex, endIndex);
      this.totalEscalatedTasks = filtered.length;
      this.totalPages = Math.ceil(filtered.length / this.pageSize);
    }
  }
  // Newest escalated tasks first (based on order_date + escalated_time)
  sortEscalatedTasksByMostRecent() {
    if (!Array.isArray(this.escalatedTasks))
      return;
    this.escalatedTasks.sort((a, b) => {
      const aTime = (/* @__PURE__ */ new Date(`${a?.order_date || ""} ${a?.escalated_time || ""}`)).getTime();
      const bTime = (/* @__PURE__ */ new Date(`${b?.order_date || ""} ${b?.escalated_time || ""}`)).getTime();
      return bTime - aTime;
    });
  }
  getStatusStyles(status) {
    switch (status) {
      case "ASAP":
        return { color: "#0056b3", "background-color": "#e1f0ff" };
      case "Assigned":
        return { color: "#856404", "background-color": "#fff3cd" };
      case "Processing":
        return { color: "#30A75F", "background-color": "#c2f2cd" };
      case "Delivered":
        return { color: "#155724", "background-color": "#d4edda" };
      case "Cancelled":
      case "Rejected":
        return { color: "#721c24", "background-color": "#f8d7da" };
      case "Escalated":
        return { color: "#E70909", "background-color": "#f2d9d9" };
      default:
        return { color: "#545460", "background-color": "#eaeaea" };
    }
  }
  static \u0275fac = function EscalatedComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EscalatedComponent)(\u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(HotelListService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EscalatedComponent, selectors: [["app-escalated"]], outputs: { escalatedCountChanged: "escalatedCountChanged", openAssigneeModal: "openAssigneeModal" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 5, vars: 5, consts: [["noItems", ""], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "escalated-table table", 4, "ngIf"], ["class", "pagination-container", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top: 0; left: 0; width: 100%; z-index: 9999;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center", "style", "\n        position: fixed;\n        inset: 0;\n        background: rgba(0,0,0,0.45);\n        z-index: 1050;\n     ", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "escalated-table", "table"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["colspan", "10", 1, "text-center", "text-muted"], [2, "cursor", "pointer", 3, "click"], [2, "color", "#E70909", "background-color", "#f2d9d9", "border-radius", "50px", "padding", "4px 12px", "font-weight", "500", "font-size", "12px", "text-align", "center", "display", "inline-block"], [2, "border-radius", "50px", "padding", "4px 12px", "font-weight", "500", "font-size", "12px", "text-align", "center", "display", "inline-block", 3, "ngStyle"], ["style", "color: #545460; border: none !important; cursor: pointer; text-decoration: underline;", 3, "click", 4, "ngIf"], [2, "color", "#545460", "border", "none !important", "cursor", "pointer", "text-decoration", "underline", 3, "click"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], [1, "d-flex", "justify-content-center", "align-items-center", "staff-modal", 2, "height", "100vh", "background", "rgba(0,0,0,0.5)", "position", "fixed", "top", "0", "left", "0", "width", "100%", "z-index", "9999"], [1, "bg-white", "p-4", "rounded", 2, "width", "35%", "border-radius", "20px"], [1, "fw-bold", "mb-4", 2, "font-size", "18px"], [4, "ngIf", "ngIfElse"], [1, "mt-4", "text-center"], [1, "btn", "fw-bold", "w-100", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click"], [1, "table", "table-bordered", "text-center", 2, "font-size", "14px", "background-color", "white"], [1, "text-end", "fw-bold", "mt-3", 2, "font-size", "15px"], [2, "color", "#800020"], [1, "text-center", "text-muted", "fw-semibold", "mt-3"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.45)", "z-index", "1050"], [2, "width", "400px", "background", "#ffffff", "border-radius", "12px", "box-shadow", "0 6px 18px rgba(0,0,0,0.15)", "font-family", "'Poppins', sans-serif", "animation", "fadeIn 0.25s ease"], [2, "background-color", "#800020", "color", "#fff", "padding", "10px 16px", "display", "flex", "justify-content", "space-between", "align-items", "center"], [2, "margin", "0", "font-weight", "600", "font-size", "16px"], [2, "background", "transparent", "border", "none", "color", "#fff", "font-size", "20px", "cursor", "pointer", "line-height", "1", 3, "click"], [2, "padding", "14px 18px", "color", "#333", "font-size", "14px", "line-height", "1.5"], [2, "margin-bottom", "4px"], [2, "margin-top", "6px"], [2, "margin-top", "3px", "font-size", "13.5px", "color", "#444", "white-space", "pre-wrap", "word-wrap", "break-word"], [2, "border-top", "1px solid #eee", "padding", "8px 0", "display", "flex", "justify-content", "center", "background", "#fafafa"], ["onmouseover", "this.style.backgroundColor='#a52a3d'", "onmouseout", "this.style.backgroundColor='#800020'", 2, "background-color", "#800020", "color", "white", "border", "none", "border-radius", "6px", "padding", "5px 26px", "font-size", "13.5px", "font-weight", "500", "transition", "all 0.3s ease", 3, "click"]], template: function EscalatedComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, EscalatedComponent_div_0_Template, 7, 0, "div", 1)(1, EscalatedComponent_table_1_Template, 23, 2, "table", 2)(2, EscalatedComponent_div_2_Template, 6, 3, "div", 3)(3, EscalatedComponent_div_3_Template, 10, 3, "div", 4)(4, EscalatedComponent_div_4_Template, 21, 2, "div", 5);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isMenuModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isHelpServiceModalOpen);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, NgStyle, CurrencyPipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.escalated-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6 !important;\n  border-right: 1px solid #dee2e6 !important;\n}\n.escalated-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #F2F2F2;\n  color: #800020;\n  text-align: center;\n  font-size: 14px;\n  border: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n}\n.escalated-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6;\n  border-right: 1px solid #dee2e6;\n}\n.escalated-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 13px;\n  text-align: center;\n  border-top: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n  font-weight: 600;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: end;\n  align-items: center;\n  gap: 8px;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=escalated.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EscalatedComponent, { className: "EscalatedComponent", filePath: "src\\app\\task-management\\escalated\\escalated.component.ts", lineNumber: 18 });
})();

// src/app/task-management/scheduled/scheduled.component.ts
function ScheduledComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8)(3, "span", 9);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 10);
    \u0275\u0275text(6, "Loading tasks...");
    \u0275\u0275elementEnd()()();
  }
}
function ScheduledComponent_table_1_th_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th");
    \u0275\u0275text(1, "Escalate Time");
    \u0275\u0275elementEnd();
  }
}
function ScheduledComponent_table_1_tr_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 14);
    \u0275\u0275text(2, "No guest tasks found");
    \u0275\u0275elementEnd()();
  }
}
function ScheduledComponent_table_1_tr_25_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", task_r2 == null ? null : task_r2.checkout_status, ")");
  }
}
function ScheduledComponent_table_1_tr_25_td_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.isBlinking(task_r2) ? "blink-orange" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(task_r2.remainingSeconds);
  }
}
function ScheduledComponent_table_1_tr_25_button_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function ScheduledComponent_table_1_tr_25_button_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onAddAssignee(task_r2));
    });
    \u0275\u0275text(1, " Add Assignee ");
    \u0275\u0275elementEnd();
  }
}
function ScheduledComponent_table_1_tr_25_button_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275text(1, " Not Assigned ");
    \u0275\u0275elementEnd();
  }
}
function ScheduledComponent_table_1_tr_25_button_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", task_r2.assigned_staff_name, " ");
  }
}
function ScheduledComponent_table_1_tr_25_button_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function ScheduledComponent_table_1_tr_25_button_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openHelpServiceModal(task_r2));
    });
    \u0275\u0275text(1, " View Details ");
    \u0275\u0275elementEnd();
  }
}
function ScheduledComponent_table_1_tr_25_button_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function ScheduledComponent_table_1_tr_25_button_27_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.viewMenu(task_r2));
    });
    \u0275\u0275text(1, "View Menu ");
    \u0275\u0275elementEnd();
  }
}
function ScheduledComponent_table_1_tr_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 15);
    \u0275\u0275listener("click", function ScheduledComponent_table_1_tr_25_Template_td_click_1_listener() {
      const task_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.navigateToTimeline(task_r2));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275template(7, ScheduledComponent_table_1_tr_25_span_7_Template, 2, 1, "span", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td");
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, ScheduledComponent_table_1_tr_25_td_20_Template, 2, 2, "td", 16);
    \u0275\u0275elementStart(21, "td");
    \u0275\u0275template(22, ScheduledComponent_table_1_tr_25_button_22_Template, 2, 0, "button", 17)(23, ScheduledComponent_table_1_tr_25_button_23_Template, 2, 0, "button", 18)(24, ScheduledComponent_table_1_tr_25_button_24_Template, 2, 1, "button", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "td");
    \u0275\u0275template(26, ScheduledComponent_table_1_tr_25_button_26_Template, 2, 0, "button", 17)(27, ScheduledComponent_table_1_tr_25_button_27_Template, 2, 0, "button", 17);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const task_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.guest_name || task_r2.task_created_by);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.room_no);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.service.service_name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.service.belongs_to === "Late checkout");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.service.category);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 15, task_r2.order_date, "dd-MM-yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r2.order_time);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(17, 18, task_r2.scheduled_date, "dd-MM-yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.formatScheduledTime(task_r2.scheduled_time));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.customerType == "Staff");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", task_r2.assigned_staff_name == void 0 && ctx_r2.customerType == "Staff");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.assigned_staff_name == void 0 && ctx_r2.customerType == "Customer");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.assigned_staff_name != void 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Help Service");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Menu Ordering");
  }
}
function ScheduledComponent_table_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 11)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Room No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Service");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Department");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Scheduled Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "Scheduled Time");
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, ScheduledComponent_table_1_th_19_Template, 2, 0, "th", 12);
    \u0275\u0275elementStart(20, "th");
    \u0275\u0275text(21, "Action");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "tbody");
    \u0275\u0275template(24, ScheduledComponent_table_1_tr_24_Template, 3, 0, "tr", 12)(25, ScheduledComponent_table_1_tr_25_Template, 28, 21, "tr", 13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275property("ngIf", ctx_r2.customerType == "Staff");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", !ctx_r2.scheduledTasks || ctx_r2.scheduledTasks.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.scheduledTasks);
  }
}
function ScheduledComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "button", 24);
    \u0275\u0275listener("click", function ScheduledComponent_div_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.previousPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 25);
    \u0275\u0275twoWayListener("ngModelChange", function ScheduledComponent_div_2_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.currentPage, $event) || (ctx_r2.currentPage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 24);
    \u0275\u0275listener("click", function ScheduledComponent_div_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextPage());
    });
    \u0275\u0275text(5, " Next ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.currentPage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === ctx_r2.totalPages);
  }
}
function ScheduledComponent_div_3_div_4_tr_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r9.itemName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r9.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 3, item_r9.price + item_r9.tax, "INR"));
  }
}
function ScheduledComponent_div_3_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "table", 32)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Item Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Price");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "tbody");
    \u0275\u0275template(11, ScheduledComponent_div_3_div_4_tr_11_Template, 8, 6, "tr", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 33);
    \u0275\u0275text(13, " Total Amount: ");
    \u0275\u0275elementStart(14, "span", 34);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "currency");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275property("ngForOf", ctx_r2.selectedMenuItems);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 2, ctx_r2.selectedTotalAmount, "INR"));
  }
}
function ScheduledComponent_div_3_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35);
    \u0275\u0275text(1, "No items found");
    \u0275\u0275elementEnd();
  }
}
function ScheduledComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27)(2, "h5", 28);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ScheduledComponent_div_3_div_4_Template, 17, 5, "div", 29)(5, ScheduledComponent_div_3_ng_template_5_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(7, "div", 30)(8, "button", 31);
    \u0275\u0275listener("click", function ScheduledComponent_div_3_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeMenuModal());
    });
    \u0275\u0275text(9, "Close");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const noItems_r10 = \u0275\u0275reference(6);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Room No: ", ctx_r2.selectedMenuRoom, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selectedMenuItems && ctx_r2.selectedMenuItems.length > 0)("ngIfElse", noItems_r10);
  }
}
function ScheduledComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "div", 37)(2, "div", 38)(3, "h5", 39);
    \u0275\u0275text(4, "Help Service Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 40);
    \u0275\u0275listener("click", function ScheduledComponent_div_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(6, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 41)(8, "div", 42)(9, "strong", 34);
    \u0275\u0275text(10, "Guest:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 43)(14, "strong", 34);
    \u0275\u0275text(15, "Description:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 44);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 45)(19, "button", 46);
    \u0275\u0275listener("click", function ScheduledComponent_div_4_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(20, " Close ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate((ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.guest_name) || (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.task_created_by));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.help_remarks) || "No description provided", " ");
  }
}
var ScheduledComponent = class _ScheduledComponent {
  router;
  localService;
  taskManagementService;
  alertService;
  hotelListService;
  // For modal in task component
  openAssigneeModal = new EventEmitter();
  scheduledTasks = [];
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  escalationTime;
  escalationHierarchy;
  // scheduledOrders = [
  //   {
  //     name: 'Lucas Gray',
  //     roomNo: '101',
  //     service: 'Room Cleaning',
  //     department: 'Housekeeping',
  //     orderTime: '07:00 AM',
  //     escalateTime: '08:00 AM',
  //     isAssigned: true,
  //     assignee: 'David Miller',
  //     action: 'Add Assignee'
  //   },
  //   {
  //     name: 'Ella Watson',
  //     roomNo: '204',
  //     service: 'Laundry',
  //     department: 'Housekeeping',
  //     orderTime: '07:15 AM',
  //     escalateTime: '08:15 AM',
  //     isAssigned: false,
  //     assignee: '',
  //     action: 'Add Assignee'
  //   },
  //   {
  //     name: 'Noah Lee',
  //     roomNo: '309',
  //     service: 'Food Delivery',
  //     department: 'F&B',
  //     orderTime: '07:30 AM',
  //     escalateTime: '08:30 AM',
  //     isAssigned: true,
  //     assignee: 'Priya Singh',
  //     action: 'Add Assignee'
  //   },
  //   {
  //     name: 'Ava Patel',
  //     roomNo: '410',
  //     service: 'Towel Replacement',
  //     department: 'Housekeeping',
  //     orderTime: '07:45 AM',
  //     escalateTime: '08:45 AM',
  //     isAssigned: false,
  //     assignee: '',
  //     action: 'Add Assignee'
  //   },
  //   {
  //     name: 'Ethan Sharma',
  //     roomNo: '512',
  //     service: 'Room Cleaning',
  //     department: 'Housekeeping',
  //     orderTime: '08:00 AM',
  //     escalateTime: '09:00 AM',
  //     isAssigned: true,
  //     assignee: 'Sarah Johnson',
  //     action: 'Add Assignee'
  //   },
  //   {
  //     name: 'Mia Wilson',
  //     roomNo: '618',
  //     service: 'Mini Bar Restock',
  //     department: 'F&B',
  //     orderTime: '08:15 AM',
  //     escalateTime: '09:15 AM',
  //     isAssigned: false,
  //     assignee: '',
  //     action: 'Add Assignee'
  //   },
  //   {
  //     name: 'Liam Turner',
  //     roomNo: '722',
  //     service: 'Food Delivery',
  //     department: 'F&B',
  //     orderTime: '08:30 AM',
  //     escalateTime: '09:30 AM',
  //     isAssigned: true,
  //     assignee: 'Ravi Kumar',
  //     action: 'Add Assignee'
  //   },
  //   {
  //     name: 'Charlotte Adams',
  //     roomNo: '825',
  //     service: 'Laundry',
  //     department: 'Housekeeping',
  //     orderTime: '08:45 AM',
  //     escalateTime: '09:45 AM',
  //     isAssigned: false,
  //     assignee: '',
  //     action: 'Add Assignee'
  //   },
  //   {
  //     name: 'William Cox',
  //     roomNo: '930',
  //     service: 'Towel Replacement',
  //     department: 'Housekeeping',
  //     orderTime: '09:00 AM',
  //     escalateTime: '10:00 AM',
  //     isAssigned: true,
  //     assignee: 'Anjali Verma',
  //     action: 'Add Assignee'
  //   },
  //   {
  //     name: 'Amelia Hughes',
  //     roomNo: '1033',
  //     service: 'Room Cleaning',
  //     department: 'Housekeeping',
  //     orderTime: '09:15 AM',
  //     escalateTime: '10:15 AM',
  //     isAssigned: false,
  //     assignee: '',
  //     action: 'Add Assignee'
  //   }
  // ];
  // Newly added - parentId
  at_desk;
  deskStaff = [];
  member_id;
  deskStavesIds = [];
  // Store desk staff IDs
  // Newly added for getting room number based on label
  labelRoomArray = [];
  customerSettings;
  currentPage = 1;
  pageSize = 10;
  // Show 10 roles per page
  totalTasks = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  allTasks = [];
  customerType;
  hotelId;
  memberId;
  // Newly added - Menu
  isMenuModalOpen = false;
  selectedMenuItems = [];
  selectedTotalAmount = 0;
  selectedMenuRoom = "";
  // Newly added - Help Service
  isHelpServiceModalOpen = false;
  selectedHelpServiceTask = null;
  searchRoomNo = "";
  userDepartment = [];
  // Newly added for loader
  isLoading = false;
  // Newly added for cancellation update
  intervalId;
  constructor(router, localService, taskManagementService, alertService, hotelListService) {
    this.router = router;
    this.localService = localService;
    this.taskManagementService = taskManagementService;
    this.alertService = alertService;
    this.hotelListService = hotelListService;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.customerType = this.localService.get("CustomerType");
      this.memberId = this.localService.get("MemberId");
      if (this.customerType == "Customer") {
        this.member_id = this.memberId;
        if (this.memberId !== void 0 && this.memberId !== null && this.memberId !== "" && this.memberId !== "undefined" && this.memberId !== "null") {
          yield this.getCustomerMemberId(this.memberId);
        }
      } else {
        this.member_id = this.localService.get("MemberId");
      }
      this.getAllScheduledTask();
      const hierarchyString = this.localService.get("hierarchy");
      if (hierarchyString) {
        this.escalationHierarchy = JSON.parse(hierarchyString);
      } else {
        this.escalationHierarchy = [];
      }
      if (this.customerType === "Staff") {
        let userData = this.localService.get("StaffData");
        let userDataParse = JSON.parse(userData);
        this.userDepartment = userDataParse?.hierarchy?.map((item) => item.department) || [];
      }
      this.intervalId = setInterval(() => {
        this.getAllScheduledTask();
      }, 1e4);
    });
  }
  // Newly added for cancellation update
  ngOnDestroy() {
    clearInterval(this.intervalId);
  }
  // getAllScheduledTask() {
  //   let customerType = this.localService.get('CustomerType');
  //   let object;
  //   if (customerType == 'Customer') {
  //     object = { "status": "Scheduled" };
  //   }
  //   else {
  //     let staffData: any = this.localService.get('StaffData');
  //     // console.log('Staff Data:', staffData);
  //     let staffDataParse = JSON.parse(staffData);
  //     let staffRoomNo = staffDataParse.room_no;
  //     // console.log('Staff Room No:', staffRoomNo)
  //     let hierarchy: any = this.localService.get('hierarchy');
  //     let hierarchyParse = JSON.parse(hierarchy)
  //     let sequence = hierarchyParse?.sequence;
  //     // console.log('Hierarchy Sequence:', sequence);
  //     let department = hierarchyParse?.department;
  //     // console.log('Hierarchy Department:', department);
  //     // Newly added - parentId
  //     this.at_desk = staffDataParse.at_desk;
  //     this.member_id = staffDataParse.member_id;
  //     if (hierarchy.department == '') {
  //       object = {
  //         "status": "Scheduled",
  //         // "sequence": sequence
  //       };
  //     }
  //     // else if (sequence == 2) {
  //     // Newly added - parentId
  //     else if (this.at_desk) {
  //       object = {
  //         "status": "Scheduled",
  //         "service.category": department,
  //         "room_no": staffRoomNo
  //       };
  //     }
  //     else {
  //       // what staff? -- higher level staffs but having department
  //       if (staffRoomNo.length > 0) {
  //         object = {
  //           "status": "Scheduled",
  //           "service.category": department,
  //           // Newly commented - parentId
  //           // "sequence": sequence,
  //           "room_no": staffRoomNo,
  //           "staff_id": Number(this.localService.get('UserId'))
  //         };
  //       } else {
  //         object = {
  //           "status": "Scheduled",
  //           "service.category": department,
  //           // Newly commented - parentId
  //           // "sequence": sequence,
  //           "staff_id": Number(this.localService.get('UserId'))
  //         }
  //       }
  //     }
  //   }
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": object,
  //       "pagination": false,
  //       "sorting": true,
  //       "sortingDetails": {
  //         "id": -1
  //       }
  //     }
  //   }
  //   this.taskManagementService.getAllTask(requestBody).subscribe({
  //     next: (response) => {
  //       if (response?.success) {
  //         this.scheduledTasks = response.result.data.map((task: any) => ({
  //           ...task,
  //           remainingSeconds: undefined
  //         }));
  //         // this.allTasks = response.result.data.map((task: any) => ({
  //         //   ...task,
  //         //   remainingSeconds: undefined
  //         // }));
  //         // this.allTasks.forEach(task => this.initializeTimer(task));
  //         this.scheduledTasks.forEach((task: any) => this.initializeTimer(task));
  //       } else {
  //         console.error('No tasks found:', response?.message);
  //       }
  //     },
  //     error: (err) => {
  //       console.error('API Error:', err);
  //     }
  //   });
  // }
  // getCustomerMemberId(hotelId: any): Promise<any> {
  getCustomerMemberId(memberId) {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // id: hotelId
            "customer_member_id": memberId
          }
        }
      };
      this.hotelListService.getSignupAllCustomers(requestBody).subscribe({
        next: (res) => {
          if (res && res.result.data.length > 0) {
            const customer = res.result.data[0];
            resolve(this.memberId);
          } else {
            reject("No customer found");
          }
        },
        error: (err) => {
          reject(err);
        }
      });
    });
  }
  getAllScheduledTask() {
    this.customerType = this.localService.get("CustomerType");
    let memberId = this.member_id;
    if (this.customerType === "Customer") {
      this.callScheduledTaskApi({
        status: ["Scheduled", "Assigned", "Acknowledged"],
        member_id: memberId
      });
    } else {
      this.getCustomerDataForScheduled(memberId);
    }
  }
  // Gets customer data based on member id
  getCustomerDataForScheduled(memberId) {
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": { "customer_member_id": memberId }
      }
    };
    this.hotelListService.getSignupAllCustomers(requestBody).subscribe((res) => {
      if (res && res.result.data.length > 0) {
        const customer = res.result.data[0];
        if (customer && customer.settings?.room_range) {
          this.customerSettings = customer.settings;
          this.mapStaffRooms(customer.settings.room_range);
          this.prepareAndCallScheduledTaskApi();
        }
      }
    });
  }
  // Uses same mapper (shared for all statuses)
  mapStaffRooms(roomRange) {
    let staffData = this.localService.get("StaffData");
    let staffDataParse = JSON.parse(staffData);
    let staffRoomNo = staffDataParse.room_no;
    let finalRoomArray = [];
    staffRoomNo.forEach((staff) => {
      const matched = roomRange.find((r) => r.label === staff.label);
      if (matched) {
        finalRoomArray.push(`${matched.startRoom}-${matched.endRoom}`);
      }
    });
    this.labelRoomArray = finalRoomArray;
  }
  // Prepares object and hits task api
  prepareAndCallScheduledTaskApi() {
    let hierarchy = this.localService.get("hierarchy");
    let hierarchyParse = JSON.parse(hierarchy);
    let department = hierarchyParse?.map((item) => item.department);
    let staffData = this.localService.get("StaffData");
    let staffDataParse = JSON.parse(staffData);
    this.at_desk = staffDataParse?.at_desk;
    let object = { status: ["Scheduled", "Assigned", "Acknowledged"] };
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
    this.labelRoomArray.forEach((room) => {
      const value = String(room).trim();
      const alphaNumericRange = value.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)$/);
      if (alphaNumericRange) {
        const start = alphaNumericRange[1];
        const end = alphaNumericRange[2];
        if (!isNaN(Number(start)) && !isNaN(Number(end))) {
          for (let i = Number(start); i <= Number(end); i++) {
            roomList.push(String(i));
          }
        } else if (/^\d+[A-Z]+$/i.test(start) && /^\d+[A-Z]+$/i.test(end)) {
          const prefix = start.match(/^\d+/)[0];
          const startSuffix = start.slice(prefix.length);
          const endSuffix = end.slice(prefix.length);
          roomList.push(...expandAlphaRange(startSuffix.toUpperCase(), endSuffix.toUpperCase()).map((suffix) => `${prefix}${suffix}`));
        } else if (/^[A-Z]+\d+$/i.test(start) && /^[A-Z]+\d+$/i.test(end)) {
          const prefix = start.match(/^[A-Z]+/i)[0];
          const startNum = parseInt(start.slice(prefix.length));
          const endNum = parseInt(end.slice(prefix.length));
          for (let i = startNum; i <= endNum; i++) {
            roomList.push(`${prefix}${i}`);
          }
        } else if (/^[A-Z]+$/i.test(start) && /^[A-Z]+$/i.test(end)) {
          roomList.push(...expandAlphaRange(start.toUpperCase(), end.toUpperCase()));
        } else {
          roomList.push(value);
        }
      } else {
        roomList.push(value);
      }
    });
    const labelOption = this.customerSettings?.label_option;
    const customLabels = this.customerSettings?.custom_labels || {};
    if (labelOption === "different") {
      roomList = roomList.map((roomNum) => {
        const customVal = customLabels[roomNum];
        return customVal && customVal.trim() ? customVal.trim() : roomNum;
      });
    }
    this.labelRoomArray = roomList;
    if (this.at_desk) {
      object = {
        status: ["Scheduled", "Assigned", "Acknowledged"],
        // "service.category": department,
        room_no: this.labelRoomArray,
        member_id: this.member_id
      };
    } else {
      if (this.labelRoomArray.length > 0) {
        object = {
          status: ["Scheduled", "Assigned", "Acknowledged"],
          // "service.category": department,
          room_no: this.labelRoomArray,
          staff_id: Number(this.localService.get("UserId")),
          member_id: this.member_id
        };
      } else {
        object = {
          status: ["Scheduled", "Assigned", "Acknowledged"],
          // "service.category": department,
          staff_id: Number(this.localService.get("UserId")),
          member_id: this.member_id
        };
      }
    }
    this.scheduledTasks = [];
    this.allTasks = [];
    const findObject = shouldFilterByCategory(department) ? __spreadProps(__spreadValues({}, object), { "service.category": department }) : __spreadValues({}, object);
    this.callScheduledTaskApi(findObject);
  }
  // Final call for api
  callScheduledTaskApi(findObject) {
    this.isLoading = true;
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": findObject,
        "pagination": false,
        "sorting": true,
        "sortingDetails": { id: -1 }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (response?.success) {
          const newTasks = (response.result.data || []).filter((task) => task.scheduled_date && task.scheduled_time).map((task) => {
            const isDefaultDept = Array.isArray(this.userDepartment) ? this.userDepartment.includes("Default") : this.userDepartment === "Default";
            let escalationTime = 0;
            if (isDefaultDept) {
              const defaultHierarchy = this.escalationHierarchy.find((h) => h.department?.toLowerCase() === "default") || this.escalationHierarchy[0];
              escalationTime = defaultHierarchy ? defaultHierarchy.escalationTime : 0;
            } else {
              const departmentToMatch = task.service?.category;
              const matchedHierarchy = this.escalationHierarchy.find((h) => h.department?.toLowerCase() === departmentToMatch?.toLowerCase());
              escalationTime = matchedHierarchy ? matchedHierarchy.escalationTime : 0;
            }
            return __spreadProps(__spreadValues({}, task), {
              remainingSeconds: void 0,
              escalationTime
            });
          });
          const taskMap = /* @__PURE__ */ new Map();
          this.scheduledTasks.forEach((task) => taskMap.set(task.id, task));
          newTasks.forEach((task) => taskMap.set(task.id, task));
          this.scheduledTasks = Array.from(taskMap.values());
          this.sortScheduledTasksByMostRecent();
          this.scheduledTasks.forEach((task) => this.initializeTimer(task));
          this.totalTasks = this.scheduledTasks.length;
          this.totalPages = Math.ceil(this.totalTasks / this.pageSize);
          this.updatePaginatedTasks();
        } else {
          console.error("No Scheduled tasks found:", response?.message);
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Scheduled API Error:", err);
        this.isLoading = false;
      }
    });
  }
  // updatePaginatedTasks() {
  //   const startIndex = (this.currentPage - 1) * this.pageSize;
  //   const endIndex = startIndex + this.pageSize;
  //   this.allTasks = this.scheduledTasks.slice(startIndex, endIndex);
  // }
  updatePaginatedTasks() {
    const searchTerm = (this.searchRoomNo || "").trim().toLowerCase();
    const filtered = searchTerm ? this.scheduledTasks.filter((task) => (
      // task.room_no?.toString().toLowerCase().includes(searchTerm)
      task.room_no?.toString().toLowerCase().startsWith(searchTerm) || (task.guest_name || task.task_created_by)?.toString().toLowerCase().startsWith(searchTerm)
    )) : this.scheduledTasks;
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allTasks = filtered.slice(startIndex, endIndex);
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
  initializeTimer(task) {
    const [hours, minutes, seconds] = this.formatScheduledTime(task.scheduled_time).split(":").map(Number);
    const date = /* @__PURE__ */ new Date();
    date.setHours(hours, minutes, seconds || 0, 0);
    date.setMinutes(date.getMinutes() - 10);
    const newHours = date.getHours().toString().padStart(2, "0");
    const newMinutes = date.getMinutes().toString().padStart(2, "0");
    const newSeconds = date.getSeconds().toString().padStart(2, "0");
    const orderDateTime = /* @__PURE__ */ new Date(`${task.order_date}T${task.order_time}`);
    const escalationDurationInSeconds = task.escalationTime * 60;
    let interval;
    const updateTime = () => {
      const currentTime = /* @__PURE__ */ new Date();
      if (task.assigned_staff_id) {
        clearInterval(interval);
        task.remainingSeconds = "Assigned";
        return;
      }
      const now = /* @__PURE__ */ new Date();
      const secondsSinceOrderTime = Math.floor((now.getTime() - orderDateTime.getTime()) / 1e3);
      const remainingSeconds = escalationDurationInSeconds - secondsSinceOrderTime;
      if (remainingSeconds >= 0) {
        task.remainingSeconds = this.formatTime(remainingSeconds);
      } else {
        task.remainingSeconds = "00:00";
        clearInterval(interval);
      }
    };
    interval = setInterval(updateTime, 1e3);
  }
  updateToAsap(task) {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        update_task: {
          status: "ASAP",
          at_desk: task.at_desk,
          // sequence: 1,
          logged_in_user_id: Number(this.localService.get("UserId"))
        }
      },
      extras: {
        find: { id: task.id }
      }
    };
    this.taskManagementService.updateTaskStatus(requestBody).subscribe((resp) => {
      if (resp?.success === 1 && resp?.status_code === 200) {
        this.alertService.success("Task moved to ASAP tab.", this.options);
        this.refreshData();
      } else {
        this.alertService.error(resp?.message || "Update failed", this.options);
      }
    }, (err) => {
      this.alertService.error(err?.error?.message || "Something went wrong!", this.options);
    });
  }
  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  formatScheduledTime(time) {
    if (!time)
      return "00:00:00";
    const timeParts = time.split(":");
    const hours = timeParts[0].padStart(2, "0");
    const minutes = (timeParts[1] || "00").padStart(2, "0");
    const seconds = (timeParts[2] || "00").padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  }
  // updateEscalatedTaskStatusFromDesk(task: any): void {
  //   // const { remainingSeconds, ...taskWithoutRemaining } = task;
  //   // const updatedTask = {
  //   //   ...taskWithoutRemaining,
  //   //   status: 'Escalated'
  //   // };
  //   // Newly added - parentId
  //   const department = task?.service?.category;
  //   const roomNo = task?.room_no;
  //   this.getDeskDepartment(roomNo, department);
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     payload: {
  //       update_task: {
  //         // status: "Escalated",
  //         // at_desk: task.at_desk,
  //         // Newly added - parentId
  //         // "sequence": 1,
  //         // "staff_id": this.deskStavesIds,
  //         // "logged_in_user_id": Number(this.localService.get('UserId'))
  //         // Newly added - parentId
  //         "hierarchy.department": department,
  //         "at_desk": true,
  //         "member_id": this.member_id,
  //         "room_no": roomNo,
  //         "status": "Escalated",
  //         "task_id": task.id
  //       }
  //     },
  //     extras: {
  //       find: {
  //         id: task.id
  //       }
  //     }
  //   };
  //   console.log("Final payload for task update:", requestBody);
  //   this.taskManagementService.updateTaskStatus(requestBody).subscribe(
  //     (resp: any) => {
  //       if (resp?.success === 1 && resp?.status_code === 200) {
  //         this.alertService.success('Task status updated to Escalated.', this.options);
  //         this.refreshData();
  //       } else {
  //         this.alertService.error(resp?.message || 'Update failed', this.options);
  //       }
  //     },
  //     (err: any) => {
  //       this.alertService.error(err?.error?.message || 'Something went wrong!', this.options);
  //     }
  //   );
  // }
  // Newly added - parentId
  getDeskDepartment(roomNo, department) {
    const staffFindObject = {
      "hierarchy.department": department,
      "at_desk": true,
      "member_id": this.member_id,
      "room_no": roomNo
    };
    const staffRequestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: staffFindObject }
    };
    this.taskManagementService.getAllStaves(staffRequestBody).subscribe((resp) => {
      if (resp?.success === 1 && resp?.status_code === 200) {
        this.deskStaff = resp.result.data;
        this.deskStavesIds = this.deskStaff.map((staff) => staff.id);
      } else {
        this.deskStaff = [];
      }
    }, () => {
      this.deskStaff = [];
    });
  }
  refreshData() {
    this.getAllScheduledTask();
  }
  onAddAssignee(order) {
    this.openAssigneeModal.emit(order);
  }
  isBlinking(task) {
    if (typeof task.remainingSeconds === "string" && /^\d{2}:\d{2}$/.test(task.remainingSeconds)) {
      const [minutes, seconds] = task.remainingSeconds.split(":").map(Number);
      const totalSeconds = minutes * 60 + seconds;
      return totalSeconds <= 30;
    }
    return false;
  }
  refresh() {
    this.getAllScheduledTask();
  }
  navigateToTimeline(taskId) {
    this.router.navigate(["/timeline", taskId]);
  }
  // Newly added - Menu
  viewMenu(task) {
    if (task && task.pms_order_summary?.items) {
      this.selectedMenuItems = task.pms_order_summary.items;
      this.selectedTotalAmount = task.pms_order_summary.totalAmount;
      this.selectedMenuRoom = task.room_no;
      this.isMenuModalOpen = true;
    } else {
      console.warn("No menu items found for this task.");
      this.selectedMenuItems = [];
      this.selectedTotalAmount = 0;
      this.selectedMenuRoom = task.room_no || "N/A";
      this.isMenuModalOpen = true;
    }
  }
  closeMenuModal() {
    this.isMenuModalOpen = false;
    this.selectedMenuItems = [];
    this.selectedTotalAmount = 0;
    this.selectedMenuRoom = "";
  }
  // Newly added - Help Service
  openHelpServiceModal(task) {
    this.selectedHelpServiceTask = task;
    this.isHelpServiceModalOpen = true;
  }
  closeHelpServiceModal() {
    this.isHelpServiceModalOpen = false;
    this.selectedHelpServiceTask = null;
  }
  filterByValue(term) {
    this.searchRoomNo = term.trim().toLowerCase();
    if (!term || term.trim() === "") {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.allTasks = this.scheduledTasks.slice(startIndex, endIndex);
      this.totalTasks = this.scheduledTasks.length;
      this.totalPages = Math.ceil(this.totalTasks / this.pageSize);
    } else {
      const searchTerm = term.trim().toLowerCase();
      const filtered = this.scheduledTasks.filter((task) => {
        const roomValue = task.room_no?.toString().trim().toLowerCase();
        const guestValue = (task.guest_name || task.task_created_by)?.toString().trim().toLowerCase();
        const roomMatch = roomValue?.startsWith(searchTerm);
        const guestMatch = guestValue?.startsWith(searchTerm);
        return roomMatch || guestMatch;
      });
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.allTasks = filtered.slice(startIndex, endIndex);
      this.totalTasks = filtered.length;
      this.totalPages = Math.ceil(filtered.length / this.pageSize);
    }
  }
  // Newest scheduled tasks first (based on scheduled_date + scheduled_time)
  sortScheduledTasksByMostRecent() {
    if (!Array.isArray(this.scheduledTasks))
      return;
    this.scheduledTasks.sort((a, b) => {
      const aTime = (/* @__PURE__ */ new Date(`${a?.scheduled_date || ""} ${a?.scheduled_time || ""}`)).getTime();
      const bTime = (/* @__PURE__ */ new Date(`${b?.scheduled_date || ""} ${b?.scheduled_time || ""}`)).getTime();
      return bTime - aTime;
    });
  }
  static \u0275fac = function ScheduledComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ScheduledComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(HotelListService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScheduledComponent, selectors: [["app-scheduled"]], outputs: { openAssigneeModal: "openAssigneeModal" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 5, vars: 5, consts: [["noItems", ""], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "scheduled-table table", 4, "ngIf"], ["class", "pagination-container", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top: 0; left: 0; width: 100%; z-index: 9999;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center", "style", "\n        position: fixed;\n        inset: 0;\n        background: rgba(0,0,0,0.45);\n        z-index: 1050;\n     ", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "scheduled-table", "table"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["colspan", "11", 1, "text-center", "text-muted"], [2, "cursor", "pointer", 3, "click"], [3, "ngClass", 4, "ngIf"], ["style", "color: #545460; border: none !important; cursor: pointer; text-decoration: underline;", 3, "click", 4, "ngIf"], ["style", "color: #545460; border: none !important; cursor: pointer", 4, "ngIf"], ["style", "color: #545460; border: none !important; cursor: pointer;", 4, "ngIf"], [3, "ngClass"], [2, "color", "#545460", "border", "none !important", "cursor", "pointer", "text-decoration", "underline", 3, "click"], [2, "color", "#545460", "border", "none !important", "cursor", "pointer"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], [1, "d-flex", "justify-content-center", "align-items-center", "staff-modal", 2, "height", "100vh", "background", "rgba(0,0,0,0.5)", "position", "fixed", "top", "0", "left", "0", "width", "100%", "z-index", "9999"], [1, "bg-white", "p-4", "rounded", 2, "width", "35%", "border-radius", "20px"], [1, "fw-bold", "mb-4", 2, "font-size", "18px"], [4, "ngIf", "ngIfElse"], [1, "mt-4", "text-center"], [1, "btn", "fw-bold", "w-100", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click"], [1, "table", "table-bordered", "text-center", 2, "font-size", "14px", "background-color", "white"], [1, "text-end", "fw-bold", "mt-3", 2, "font-size", "15px"], [2, "color", "#800020"], [1, "text-center", "text-muted", "fw-semibold", "mt-3"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.45)", "z-index", "1050"], [2, "width", "400px", "background", "#ffffff", "border-radius", "12px", "box-shadow", "0 6px 18px rgba(0,0,0,0.15)", "font-family", "'Poppins', sans-serif", "animation", "fadeIn 0.25s ease"], [2, "background-color", "#800020", "color", "#fff", "padding", "10px 16px", "display", "flex", "justify-content", "space-between", "align-items", "center"], [2, "margin", "0", "font-weight", "600", "font-size", "16px"], [2, "background", "transparent", "border", "none", "color", "#fff", "font-size", "20px", "cursor", "pointer", "line-height", "1", 3, "click"], [2, "padding", "14px 18px", "color", "#333", "font-size", "14px", "line-height", "1.5"], [2, "margin-bottom", "4px"], [2, "margin-top", "6px"], [2, "margin-top", "3px", "font-size", "13.5px", "color", "#444", "white-space", "pre-wrap", "word-wrap", "break-word"], [2, "border-top", "1px solid #eee", "padding", "8px 0", "display", "flex", "justify-content", "center", "background", "#fafafa"], ["onmouseover", "this.style.backgroundColor='#a52a3d'", "onmouseout", "this.style.backgroundColor='#800020'", 2, "background-color", "#800020", "color", "white", "border", "none", "border-radius", "6px", "padding", "5px 26px", "font-size", "13.5px", "font-weight", "500", "transition", "all 0.3s ease", 3, "click"]], template: function ScheduledComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, ScheduledComponent_div_0_Template, 7, 0, "div", 1)(1, ScheduledComponent_table_1_Template, 26, 3, "table", 2)(2, ScheduledComponent_div_2_Template, 6, 3, "div", 3)(3, ScheduledComponent_div_3_Template, 10, 3, "div", 4)(4, ScheduledComponent_div_4_Template, 21, 2, "div", 5);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isMenuModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isHelpServiceModalOpen);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, CurrencyPipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.scheduled-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6 !important;\n  border-right: 1px solid #dee2e6 !important;\n}\n.scheduled-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #F2F2F2;\n  color: #800020;\n  text-align: center;\n  font-size: 14px;\n  border: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n}\n.scheduled-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6;\n  border-right: 1px solid #dee2e6;\n}\n.scheduled-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 13px;\n  text-align: center;\n  border-top: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n  font-weight: 600;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: end;\n  gap: 8px;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n.blink-orange[_ngcontent-%COMP%] {\n  color: #E27F15;\n  animation: _ngcontent-%COMP%_blink 0.5s step-start 0s infinite;\n}\n@keyframes _ngcontent-%COMP%_blink {\n  50% {\n    opacity: 0;\n  }\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=scheduled.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScheduledComponent, { className: "ScheduledComponent", filePath: "src\\app\\task-management\\scheduled\\scheduled.component.ts", lineNumber: 20 });
})();

// src/app/task-management/escalated-from/escalated-from.component.ts
function EscalatedFromComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10)(2, "div", 11)(3, "span", 12);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 13);
    \u0275\u0275text(6, "Loading tasks...");
    \u0275\u0275elementEnd()()();
  }
}
function EscalatedFromComponent_table_1_th_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th");
    \u0275\u0275text(1, "Escalation Time");
    \u0275\u0275elementEnd();
  }
}
function EscalatedFromComponent_table_1_th_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th");
    \u0275\u0275text(1, "Action");
    \u0275\u0275elementEnd();
  }
}
function EscalatedFromComponent_table_1_tr_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 17);
    \u0275\u0275text(2, "No guest tasks found");
    \u0275\u0275elementEnd()();
  }
}
function EscalatedFromComponent_table_1_tr_24_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", task_r2 == null ? null : task_r2.checkout_status, ")");
  }
}
function EscalatedFromComponent_table_1_tr_24_td_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r2.isBlinking(task_r2) ? "blink-orange" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", task_r2.remainingSeconds, " ");
  }
}
function EscalatedFromComponent_table_1_tr_24_td_20_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function EscalatedFromComponent_table_1_tr_24_td_20_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const task_r2 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onAddAssignee(task_r2));
    });
    \u0275\u0275text(1, " Add Assignee ");
    \u0275\u0275elementEnd();
  }
}
function EscalatedFromComponent_table_1_tr_24_td_20_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function EscalatedFromComponent_table_1_tr_24_td_20_button_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const task_r2 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openModal(task_r2));
    });
    \u0275\u0275text(1, " Add Assignee ");
    \u0275\u0275elementEnd();
  }
}
function EscalatedFromComponent_table_1_tr_24_td_20_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "button", 22);
    \u0275\u0275listener("click", function EscalatedFromComponent_table_1_tr_24_td_20_div_3_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const task_r2 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openLateCheckoutModal(task_r2));
    });
    \u0275\u0275text(2, " Update ");
    \u0275\u0275elementEnd()();
  }
}
function EscalatedFromComponent_table_1_tr_24_td_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275template(1, EscalatedFromComponent_table_1_tr_24_td_20_button_1_Template, 2, 0, "button", 21)(2, EscalatedFromComponent_table_1_tr_24_td_20_button_2_Template, 2, 0, "button", 21)(3, EscalatedFromComponent_table_1_tr_24_td_20_div_3_Template, 3, 0, "div", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) !== "Late checkout" && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) !== "Checkout");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Checkout");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Late checkout" && ctx_r2.customerType === "Staff" && (task_r2 == null ? null : task_r2.checkout_status) === "Pending");
  }
}
function EscalatedFromComponent_table_1_tr_24_button_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function EscalatedFromComponent_table_1_tr_24_button_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openHelpServiceModal(task_r2));
    });
    \u0275\u0275text(1, " View Details ");
    \u0275\u0275elementEnd();
  }
}
function EscalatedFromComponent_table_1_tr_24_button_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function EscalatedFromComponent_table_1_tr_24_button_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.viewMenu(task_r2));
    });
    \u0275\u0275text(1, "View Menu ");
    \u0275\u0275elementEnd();
  }
}
function EscalatedFromComponent_table_1_tr_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 18);
    \u0275\u0275listener("click", function EscalatedFromComponent_table_1_tr_24_Template_td_click_1_listener() {
      const task_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.navigateToTimeline(task_r2.id));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 19);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 19);
    \u0275\u0275text(6);
    \u0275\u0275template(7, EscalatedFromComponent_table_1_tr_24_span_7_Template, 2, 1, "span", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 19);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 19);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 19);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td", 19);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 19);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, EscalatedFromComponent_table_1_tr_24_td_19_Template, 2, 2, "td", 20)(20, EscalatedFromComponent_table_1_tr_24_td_20_Template, 4, 3, "td", 15);
    \u0275\u0275elementStart(21, "td");
    \u0275\u0275template(22, EscalatedFromComponent_table_1_tr_24_button_22_Template, 2, 0, "button", 21)(23, EscalatedFromComponent_table_1_tr_24_button_23_Template, 2, 0, "button", 21);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const task_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", task_r2.countingUp ? "escalated" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(task_r2.guest_name || task_r2.task_created_by);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", task_r2.countingUp ? "escalated" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(task_r2.room_no);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", task_r2.countingUp ? "escalated" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(task_r2.service.service_name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.service.belongs_to === "Late checkout");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", task_r2.countingUp ? "escalated" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate((task_r2.service == null ? null : task_r2.service.quantity) || "-");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", task_r2.countingUp ? "escalated" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(task_r2.service.category);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", task_r2.countingUp ? "escalated" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 21, task_r2.order_date, "dd-MM-yyyy"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", task_r2.countingUp ? "escalated" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(task_r2.order_time);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", task_r2.countingUp ? "escalated" : "");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(task_r2.escalated_from_name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.at_desk);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.at_desk);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Help Service");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Menu Ordering");
  }
}
function EscalatedFromComponent_table_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 14)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Room No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Service");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Department");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Service Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Service Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "Escalated From");
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, EscalatedFromComponent_table_1_th_19_Template, 2, 0, "th", 15)(20, EscalatedFromComponent_table_1_th_20_Template, 2, 0, "th", 15);
    \u0275\u0275element(21, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "tbody");
    \u0275\u0275template(23, EscalatedFromComponent_table_1_tr_23_Template, 3, 0, "tr", 15)(24, EscalatedFromComponent_table_1_tr_24_Template, 24, 24, "tr", 16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275property("ngIf", !ctx_r2.at_desk);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.at_desk);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", !ctx_r2.allEscalatedTasks || ctx_r2.allEscalatedTasks.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.allEscalatedTasks);
  }
}
function EscalatedFromComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "button", 24);
    \u0275\u0275listener("click", function EscalatedFromComponent_div_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.previousPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 25);
    \u0275\u0275twoWayListener("ngModelChange", function EscalatedFromComponent_div_2_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.currentPage, $event) || (ctx_r2.currentPage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 24);
    \u0275\u0275listener("click", function EscalatedFromComponent_div_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextPage());
    });
    \u0275\u0275text(5, " Next ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.currentPage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === ctx_r2.totalPages);
  }
}
function EscalatedFromComponent_div_3_div_4_tr_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r11.itemName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r11.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 3, item_r11.price + item_r11.tax, "INR"));
  }
}
function EscalatedFromComponent_div_3_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "table", 32)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Item Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Price");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "tbody");
    \u0275\u0275template(11, EscalatedFromComponent_div_3_div_4_tr_11_Template, 8, 6, "tr", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 33);
    \u0275\u0275text(13, " Total Amount: ");
    \u0275\u0275elementStart(14, "span", 34);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "currency");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275property("ngForOf", ctx_r2.selectedMenuItems);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 2, ctx_r2.selectedTotalAmount, "INR"));
  }
}
function EscalatedFromComponent_div_3_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 35);
    \u0275\u0275text(1, "No items found");
    \u0275\u0275elementEnd();
  }
}
function EscalatedFromComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27)(2, "h5", 28);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, EscalatedFromComponent_div_3_div_4_Template, 17, 5, "div", 29)(5, EscalatedFromComponent_div_3_ng_template_5_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(7, "div", 30)(8, "button", 31);
    \u0275\u0275listener("click", function EscalatedFromComponent_div_3_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeMenuModal());
    });
    \u0275\u0275text(9, "Close");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const noItems_r12 = \u0275\u0275reference(6);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Room No: ", ctx_r2.selectedMenuRoom, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selectedMenuItems && ctx_r2.selectedMenuItems.length > 0)("ngIfElse", noItems_r12);
  }
}
function EscalatedFromComponent_div_4_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275text(1, " Currently no staff available ");
    \u0275\u0275elementEnd();
  }
}
function EscalatedFromComponent_div_4_span_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275listener("click", function EscalatedFromComponent_div_4_span_9_Template_span_click_0_listener() {
      const staff_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selectStaff(staff_r14));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const staff_r14 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", ctx_r2.getCompleteStaffStyle(staff_r14));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", staff_r14.id == ctx_r2.selfStaffId ? "Self Assign" : staff_r14.full_name, " ");
  }
}
function EscalatedFromComponent_div_4_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "button", 45);
    \u0275\u0275listener("click", function EscalatedFromComponent_div_4_div_10_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selfAssign());
    });
    \u0275\u0275text(2, "Assign Duty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 46);
    \u0275\u0275listener("click", function EscalatedFromComponent_div_4_div_10_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(4, "Cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r2.isStaffSelected);
  }
}
function EscalatedFromComponent_div_4_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 47);
    \u0275\u0275listener("click", function EscalatedFromComponent_div_4_ng_template_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(1, " Okay ");
    \u0275\u0275elementEnd();
  }
}
function EscalatedFromComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27)(2, "h5", 28);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 36)(5, "p", 37);
    \u0275\u0275text(6, "Select Assignee");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 38);
    \u0275\u0275template(8, EscalatedFromComponent_div_4_div_8_Template, 2, 0, "div", 39)(9, EscalatedFromComponent_div_4_span_9_Template, 2, 2, "span", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, EscalatedFromComponent_div_4_div_10_Template, 5, 1, "div", 41)(11, EscalatedFromComponent_div_4_ng_template_11_Template, 2, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const noStaffActions_r17 = \u0275\u0275reference(12);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Add Assignee to Room No: ", ctx_r2.selectedRoom, "");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r2.staves.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.staves);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.staves.length > 0)("ngIfElse", noStaffActions_r17);
  }
}
function EscalatedFromComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48)(1, "div", 49)(2, "h5", 50);
    \u0275\u0275text(3, " Task Already Assigned ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 51);
    \u0275\u0275text(5, " This task is already assigned to ");
    \u0275\u0275elementStart(6, "span", 52);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, ". ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 53);
    \u0275\u0275listener("click", function EscalatedFromComponent_div_5_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeTaskUpdatedModal());
    });
    \u0275\u0275text(10, " Okay ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r2.assigningTask == null ? null : ctx_r2.assigningTask.assigned_staff_name);
  }
}
function EscalatedFromComponent_div_6_div_24_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.amountError, " ");
  }
}
function EscalatedFromComponent_div_6_div_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "p", 61);
    \u0275\u0275text(2, "Enter Late Checkout Amount:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 62);
    \u0275\u0275twoWayListener("ngModelChange", function EscalatedFromComponent_div_6_div_24_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.enteredAmount, $event) || (ctx_r2.enteredAmount = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function EscalatedFromComponent_div_6_div_24_Template_input_input_3_listener($event) {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onAmountInputChange($event));
    })("keydown", function EscalatedFromComponent_div_6_div_24_Template_input_keydown_3_listener($event) {
      \u0275\u0275restoreView(_r20);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.preventInvalidKeys($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, EscalatedFromComponent_div_6_div_24_div_4_Template, 2, 1, "div", 63);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.enteredAmount);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.amountError);
  }
}
function EscalatedFromComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48)(1, "div", 54)(2, "h5", 55);
    \u0275\u0275text(3, "Late Checkout Request");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 56)(5, "strong");
    \u0275\u0275text(6, "Guest:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7);
    \u0275\u0275element(8, "br");
    \u0275\u0275elementStart(9, "strong");
    \u0275\u0275text(10, "Room No:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11);
    \u0275\u0275element(12, "br");
    \u0275\u0275elementStart(13, "strong");
    \u0275\u0275text(14, "Requested From Date:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275pipe(17, "date");
    \u0275\u0275element(18, "br");
    \u0275\u0275elementStart(19, "strong");
    \u0275\u0275text(20, "Requested To Date:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "date");
    \u0275\u0275pipe(23, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, EscalatedFromComponent_div_6_div_24_Template, 5, 2, "div", 15);
    \u0275\u0275elementStart(25, "div", 57)(26, "button", 58);
    \u0275\u0275listener("click", function EscalatedFromComponent_div_6_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeLateCheckoutModal());
    });
    \u0275\u0275text(27, "Close");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "button", 59);
    \u0275\u0275listener("click", function EscalatedFromComponent_div_6_Template_button_click_28_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.confirmLateCheckout("Price Updated"));
    });
    \u0275\u0275text(29, "Update Price");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 60);
    \u0275\u0275listener("click", function EscalatedFromComponent_div_6_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.confirmLateCheckout("Rejected"));
    });
    \u0275\u0275text(31, "Reject");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", (ctx_r2.selectedTask == null ? null : ctx_r2.selectedTask.guest_name) || (ctx_r2.selectedTask == null ? null : ctx_r2.selectedTask.task_created_by), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.selectedTask == null ? null : ctx_r2.selectedTask.room_no, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(16, 8, ctx_r2.selectedTask == null ? null : ctx_r2.selectedTask.from_date, "yyyy-MM-dd"), " - ", \u0275\u0275pipeBind2(17, 11, ctx_r2.selectedTask == null ? null : ctx_r2.selectedTask.from_date, "hh:mm a"), "");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind2(22, 14, ctx_r2.selectedTask == null ? null : ctx_r2.selectedTask.to_date, "yyyy-MM-dd"), " - ", \u0275\u0275pipeBind2(23, 17, ctx_r2.selectedTask == null ? null : ctx_r2.selectedTask.to_date, "hh:mm a"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r2.showAmountInput);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r2.showAmountInput && !ctx_r2.isApproveEnabled);
  }
}
function EscalatedFromComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 65)(1, "div", 66)(2, "div", 67)(3, "h5", 68);
    \u0275\u0275text(4, "Help Service Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 69);
    \u0275\u0275listener("click", function EscalatedFromComponent_div_7_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(6, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 70)(8, "div", 71)(9, "strong", 34);
    \u0275\u0275text(10, "Guest:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 72)(14, "strong", 34);
    \u0275\u0275text(15, "Description:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 73);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 74)(19, "button", 75);
    \u0275\u0275listener("click", function EscalatedFromComponent_div_7_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(20, " Close ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate((ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.guest_name) || (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.task_created_by));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.help_remarks) || "No description provided", " ");
  }
}
var EscalatedFromComponent = class _EscalatedFromComponent {
  taskManagementService;
  localService;
  alertsService;
  router;
  hotelListService;
  // For modal in task component
  openAssigneeModal = new EventEmitter();
  escalatedTasks = [];
  escalationTime;
  escalationHierarchy;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  // Newly added - parentId
  at_desk;
  // Newly added for finc
  member_id;
  labelRoomArray = [];
  currentPage = 1;
  pageSize = 10;
  // Show 10 roles per page
  totalEscalatedTasks = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  allEscalatedTasks = [];
  hotelId;
  memberId;
  customerType;
  // Newly added for checkout
  // assigningTask: any;
  // selectedStaff: any = {};
  staffId;
  // assignedStaff: any = {};
  // Newly added for checkout
  taskUpdateModal = false;
  assigningTask;
  selectedStaff = {};
  isStaffSelected;
  isModalOpen = false;
  selectedService = "";
  //For service 
  selectedRoom = "";
  //For room no 
  serviceStaves;
  staves;
  selfStaffId;
  assignedStaff = {};
  isApproveModalOpen = false;
  isViewDetailsModalOpen = false;
  enteredAmount = null;
  isApproveEnabled = false;
  selectedTask = null;
  isLateCheckoutModalOpen = false;
  showAmountInput = false;
  amountError = null;
  // track error
  errorTimeout;
  // Newly added - Menu
  isMenuModalOpen = false;
  selectedMenuItems = [];
  selectedTotalAmount = 0;
  selectedMenuRoom = "";
  // Newly added - Help Service
  isHelpServiceModalOpen = false;
  selectedHelpServiceTask = null;
  searchRoomNo = "";
  userDepartment = [];
  // Newly added for loader
  isLoading = false;
  // Newly added for cancellation update
  intervalId;
  constructor(taskManagementService, localService, alertsService, router, hotelListService) {
    this.taskManagementService = taskManagementService;
    this.localService = localService;
    this.alertsService = alertsService;
    this.router = router;
    this.hotelListService = hotelListService;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.customerType = this.localService.get("CustomerType");
      const hierarchyString = this.localService.get("hierarchy");
      if (hierarchyString) {
        this.escalationHierarchy = JSON.parse(hierarchyString);
      } else {
        this.escalationHierarchy = [];
      }
      this.memberId = this.localService.get("MemberId");
      if (this.customerType == "Customer") {
        this.member_id = this.memberId;
        if (this.memberId !== void 0 && this.memberId !== null && this.memberId !== "" && this.memberId !== "undefined" && this.memberId !== "null") {
          yield this.getCustomerMemberId(this.memberId);
        }
      } else {
        this.member_id = this.localService.get("MemberId");
      }
      this.getAllTask();
      this.staffId = Number(this.localService.get("UserId"));
      let userData = this.localService.get("StaffData");
      let userDataParse = JSON.parse(userData);
      this.userDepartment = userDataParse?.hierarchy.map((item) => item.department);
      this.selfStaffId = Number(this.localService.get("UserId"));
      this.intervalId = setInterval(() => {
        this.getAllTask();
      }, 1e4);
    });
  }
  // Helper function to normalize escalated_from_id or escalated_to_id (can be array or single value)
  normalizeEscalationId(value) {
    if (value === null || value === void 0) {
      return [];
    }
    if (Array.isArray(value)) {
      return value.map((id) => Number(id)).filter((id) => !isNaN(id));
    }
    const numValue = Number(value);
    return isNaN(numValue) ? [] : [numValue];
  }
  // Newly added for cancellation update
  ngOnDestroy() {
    clearInterval(this.intervalId);
  }
  onAddAssignee(order) {
    this.openAssigneeModal.emit(order);
  }
  // getCustomerMemberId(hotelId: any): Promise<any> {
  getCustomerMemberId(memberId) {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            //  id: hotelId 
            "customer_member_id": memberId
          }
        }
      };
      this.hotelListService.getSignupAllCustomers(requestBody).subscribe({
        next: (res) => {
          if (res && res.result.data.length > 0) {
            const customer = res.result.data[0];
            resolve(this.memberId);
          } else {
            reject("No customer found");
          }
        },
        error: (err) => {
          reject(err);
        }
      });
    });
  }
  /*   getAllTask() {
      let customerType = this.localService.get('CustomerType');
      let department;
      if (customerType == 'Staff') {
        let staffData: any = this.localService.get('StaffData');
        let staffDataParse = JSON.parse(staffData);
        let hierarchy: any = this.localService.get('hierarchy');
        let hierarchyParse = JSON.parse(hierarchy);
        this.at_desk = staffDataParse?.at_desk;
        // department = hierarchyParse?.department;
        department = hierarchyParse.map((item: any) => item.department);
        // console.log('Department(Priority):', department);
      }
      const userId = Number(this.localService.get('UserId'));
      // Directly match current_escalated_id with logged-in user
      let object: any;
      if (this.at_desk) {
        object = {
          member_id: this.member_id,
          status: "Escalated",
          // "service.category": department
          // at_desk: hierarchyParse?.at_desk,
          // department: hierarchyParse?.department
        };
      }
      else {
        object = {
          status: "Escalated",
          member_id: this.member_id,
          current_escalated_id: userId,
          // "service.category": department
        }
      }
      // Newly commented while checkout / late checkout
      // if (department && (department !== 'Select' || department !== '')) {
        // object['service.category'] = department
      // }
      // Ended
      // if (department && department === 'Select') {
      //   object["service.category"] = 'Select';
      // }
      // API call → service.category
      const categoryObj = { ...object, 'service.category': department };
      this.callEscalatedTaskApi(categoryObj);
      // API call → assigned_department
      const assignedObj = { ...object, 'assigned_department': department };
      this.callEscalatedTaskApi(assignedObj);
      let requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: object,
          pagination: false,
          sorting: true,
          sortingDetails: {
            id: -1
          }
        }
      };
      this.taskManagementService.getAllTask(requestBody).subscribe({
        next: (response) => {
          if (response?.success) {
            if (!this.at_desk) {
              // Get only tasks where current_escalated_id = logged-in user
              this.escalatedTasks = (response?.result?.data || []).filter((task: any) =>
                task.current_escalated_id === userId
              ).map((task: any) => {
                // Find last escalation entry from timeline
                const lastEscalation = [...(task.time_line || [])]
                  .reverse()
                  .find((t: any) => t.status === "Escalated");
                return {
                  ...task,
                  escalated_from_id: lastEscalation?.escalated_from_id || null,
                  escalated_from_name: lastEscalation?.escalated_from_name || null,
                  escalated_time: lastEscalation?.time
                };
              });
            }
            else {
              // Get only tasks where current_escalated_id = logged-in user
              this.escalatedTasks = (response?.result?.data || []).map((task: any) => {
                // Find last escalation entry from timeline
                const lastEscalation = [...(task.time_line || [])]
                  .reverse()
                  .find((t: any) => t.status === "Escalated");
                return {
                  ...task,
                  escalated_from_id: lastEscalation?.escalated_from_id || null,
                  escalated_from_name: lastEscalation?.escalated_from_name || null,
                  escalated_time: lastEscalation?.time
                };
              });
            }
            // console.log('Escalated Task(Priority):', this.escalatedTasks);
            // initialize timers for all escalated tasks
            this.escalatedTasks.forEach(task => this.initializeTimer(task));
            this.allEscalatedTasks = this.escalatedTasks;
            this.totalEscalatedTasks = this.escalatedTasks.length;
            this.totalPages = Math.ceil(this.totalEscalatedTasks / this.pageSize);
            this.updatePaginatedEscalatedTasks(); // sets first page
          }
        },
        error: (err: any) => {
          // console.log('Error fetching escalated tasks:', err);
        }
      });
    } */
  getAllTask() {
    this.escalatedTasks = [];
    const customerType = this.localService.get("CustomerType");
    const userId = Number(this.localService.get("UserId"));
    let department = [];
    if (customerType === "Staff") {
      const staffData = JSON.parse(this.localService.get("StaffData") || "{}");
      const hierarchy = JSON.parse(this.localService.get("hierarchy") || "[]");
      this.at_desk = staffData?.at_desk;
      department = hierarchy.map((item) => item.department);
    }
    const baseObject = {
      status: "Escalated",
      member_id: this.member_id
    };
    if (!this.at_desk) {
      baseObject.current_escalated_id = userId;
    }
    const findObject = shouldFilterByCategory(department) ? __spreadProps(__spreadValues({}, baseObject), { "service.category": department }) : __spreadValues({}, baseObject);
    this.callEscalatedTaskApi(findObject);
  }
  callEscalatedTaskApi(findObj) {
    this.isLoading = true;
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: findObj,
        pagination: false,
        sorting: true,
        sortingDetails: {
          id: -1
        }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (!response?.success)
          return;
        const userId = Number(this.localService.get("UserId"));
        const data = response?.result?.data || [];
        const mappedTasks = data.filter((task) => this.at_desk || task.current_escalated_id === userId).map((task) => {
          const lastEscalation = [...task.time_line || []].reverse().find((t) => t.status === "Escalated");
          const isDefaultDept = Array.isArray(this.userDepartment) ? this.userDepartment.includes("Default") : this.userDepartment === "Default";
          let escalationTime = 0;
          if (isDefaultDept) {
            const defaultHierarchy = this.escalationHierarchy?.find((h) => h.department?.toLowerCase() === "default") || this.escalationHierarchy?.[0];
            escalationTime = defaultHierarchy ? defaultHierarchy.escalationTime : 0;
          } else {
            const departmentToMatch = task.service?.category;
            const matchedHierarchy = this.escalationHierarchy?.find((h) => h.department?.toLowerCase() === departmentToMatch?.toLowerCase());
            escalationTime = matchedHierarchy ? matchedHierarchy.escalationTime : 0;
          }
          const escalatedFromId = lastEscalation?.escalated_from_id;
          const normalizedEscalatedFromId = this.normalizeEscalationId(escalatedFromId);
          return __spreadProps(__spreadValues({}, task), {
            escalated_from_id: escalatedFromId || null,
            // Keep original format (array or single)
            escalated_from_name: lastEscalation?.escalated_from_name || null,
            escalated_time: lastEscalation?.time,
            // Newly added for escalation time
            escalationTime
            // Optional: add normalized version for easier access if needed
            // normalized_escalated_from_id: normalizedEscalatedFromId
          });
        });
        this.escalatedTasks = [
          ...this.escalatedTasks,
          ...mappedTasks.filter((t) => !this.escalatedTasks.some((e) => e.id === t.id))
        ];
        this.sortEscalatedFromTasksByMostRecent();
        this.escalatedTasks.forEach((task) => this.initializeTimer(task));
        this.allEscalatedTasks = this.escalatedTasks;
        this.totalEscalatedTasks = this.escalatedTasks.length;
        this.totalPages = Math.ceil(this.totalEscalatedTasks / this.pageSize);
        this.updatePaginatedEscalatedTasks();
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Error fetching escalated tasks:", err);
        this.isLoading = false;
      }
    });
  }
  // updatePaginatedEscalatedTasks() {
  //   const startIndex = (this.currentPage - 1) * this.pageSize;
  //   const endIndex = startIndex + this.pageSize;
  //   this.allEscalatedTasks = this.escalatedTasks.slice(startIndex, endIndex);
  // }
  updatePaginatedEscalatedTasks() {
    const searchTerm = (this.searchRoomNo || "").trim().toLowerCase();
    const filtered = searchTerm ? this.escalatedTasks.filter((task) => (
      // task.room_no?.toString().toLowerCase().includes(searchTerm)
      task.room_no?.toString().toLowerCase().startsWith(searchTerm) || (task.guest_name || task.task_created_by)?.toString().toLowerCase().startsWith(searchTerm)
    )) : this.escalatedTasks;
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allEscalatedTasks = filtered.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedEscalatedTasks();
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedEscalatedTasks();
    }
  }
  // getAllTask() {
  //   let customerType = this.localService.get('CustomerType');
  //   let object;
  //   if (customerType == 'Staff') {
  //     let staffData: any = this.localService.get('StaffData');
  //     // //console.log('Staff Data:', staffData);
  //     let staffDataParse = JSON.parse(staffData);
  //     let staffRoomNo = staffDataParse.room_no;
  //     // //console.log('Staff Room No:', staffRoomNo)
  //     let hierarchy: any = this.localService.get('hierarchy');
  //     let hierarchyParse = JSON.parse(hierarchy)
  //     let sequence = hierarchyParse?.sequence;
  //     // //console.log('Hierarchy Sequence:', sequence);
  //     let department = hierarchyParse?.department;
  //     // //console.log('Hierarchy Department:', department);
  //     // Newly added - parentId
  //     this.at_desk = staffDataParse?.at_desk;
  //     if (hierarchy.department == '') {
  //       object = {
  //         "status": "Escalated",
  //         // "sequence": sequence,
  //         "staff_id": Number(this.localService.get('UserId')),
  //         "member_id": this.member_id
  //       };
  //     }
  //     // what staff? -- higher level staffs but having department
  //     else if (staffRoomNo.length > 0) {
  //       object = {
  //         "status": "Escalated",
  //         "service.category": department,
  //         // "sequence": sequence,
  //         "room_no": staffRoomNo,
  //         // "staff_id": Number(this.localService.get('UserId')),
  //         "member_id": this.member_id
  //       };
  //     } else {
  //       object = {
  //         "status": "Escalated",
  //         "service.category": department,
  //         // "sequence": sequence,
  //         // "staff_id": Number(this.localService.get('UserId')),
  //         "member_id": this.member_id
  //       }
  //     }
  //   }
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": {
  //         "status": "Escalated",
  //         "staff_id": Number(this.localService.get('UserId'))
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
  //   this.taskManagementService.getAllTask(requestBody).subscribe({
  //     next: (response) => {
  //       if (response?.success) {
  //         this.escalatedTasks = response.result.data.map((task: any) => ({
  //           ...task,
  //           remainingSeconds: undefined
  //         }));
  //         this.escalatedTasks.forEach(task => this.initializeTimer(task));
  //         //console.log('Escalated Tasks:', this.escalatedTasks);
  //       } else {
  //         //console.error('No roles found:', response?.message);
  //       }
  //     },
  //     error: (err: any) => {
  //       //console.error('API Error:', err);
  //     }
  //   });
  // }
  // Escalated Tasks API
  // getAllTask() {
  //   let customerType = this.localService.get('CustomerType');
  //   let memberId = this.localService.get('MemberId');
  //   if (customerType === 'Customer') {
  //     // Customer → hit task api directly
  //     // this.callEscalatedTaskApi({ status: "Escalated" });
  //     this.getAllTask();
  //   } else {
  //     // Staff → fetch customer data first to resolve room ranges
  //     this.getCustomerDataForEscalated(memberId);
  //   }
  // }
  // Fetches customer data to get room ranges
  // getCustomerDataForEscalated(memberId: any) {
  //   let requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: {
  //       find: { customer_member_id: memberId }
  //     }
  //   };
  //   this.hotelListService.getSignupAllCustomers(requestBody).subscribe((res: any) => {
  //     if (res && res.result.data.length > 0) {
  //       const customer = res.result.data[0];
  //       console.log("Customer Data:", customer);
  //       if (customer && customer.settings?.room_range) {
  //         // Map staff labels to actual room ranges
  //         this.mapStaffRooms(customer.settings.room_range);
  //         // Now prepare and call escalated task API
  //         // this.prepareAndCallEscalatedTaskApi();
  //         this.getAllTask();
  //       }
  //     }
  //   });
  // }
  // Gets room no based on label of staff from customer(hotel) settings
  // mapStaffRooms(roomRange: any[]) {
  //   let staffData: any = this.localService.get('StaffData');
  //   let staffDataParse = JSON.parse(staffData);
  //   let staffRoomNo = staffDataParse.room_no; // [{ label: "Floor 1" }, { label: "Floor 3" }]
  //   console.log('Staff Room No:', staffRoomNo);
  //   let finalRoomArray: string[] = [];
  //   staffRoomNo.forEach((staff: any) => {
  //     const matched = roomRange.find(r => r.label === staff.label);
  //     if (matched) {
  //       finalRoomArray.push(`${matched.startRoom}-${matched.endRoom}`);
  //     }
  //   });
  //   console.log('Final Room Array:', finalRoomArray); // ["1-100", "201-300"]
  //   this.labelRoomArray = finalRoomArray;
  // }
  // Prepare object for Escalated task API
  // prepareAndCallEscalatedTaskApi() {
  //   let hierarchy: any = this.localService.get("hierarchy");
  //   let hierarchyParse = JSON.parse(hierarchy);
  //   let department = hierarchyParse?.department;
  //   let staffData: any = this.localService.get("StaffData");
  //   let staffDataParse = JSON.parse(staffData);
  //   this.at_desk = staffDataParse?.at_desk;
  //   this.member_id = staffDataParse?.member_id;
  //   let object: any = { status: "Escalated" };
  //   if (this.at_desk) {
  //     // Staff at desk → only department + rooms
  //     object = {
  //       status: "Escalated",
  //       "service.category": department,
  //       room_no: this.labelRoomArray,
  //       member_id: this.member_id
  //     };
  //   } else {
  //     if (this.labelRoomArray.length > 0) {
  //       // Staff with mapped rooms
  //       object = {
  //         status: "Escalated",
  //         "service.category": department,
  //         room_no: this.labelRoomArray,
  //         staff_id: Number(this.localService.get("UserId")),
  //         member_id: this.member_id
  //       };
  //     } else {
  //       // Staff without rooms
  //       object = {
  //         status: "Escalated",
  //         "service.category": department,
  //         staff_id: Number(this.localService.get("UserId")),
  //         member_id: this.member_id
  //       };
  //     }
  //   }
  //   console.log("Escalated Object:", object);
  //   this.callEscalatedTaskApi(object);
  // }
  // Final call for Escalated Task API
  // callEscalatedTaskApi(findObject: any) {
  //   let requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     extras: {
  //       find: findObject,
  //       pagination: true,
  //       paginationDetails: {
  //         limit: 0,
  //         pageSize: 1
  //       },
  //       sorting: true,
  //       sortingDetails: {
  //         id: -1
  //       }
  //     }
  //   };
  //   this.taskManagementService.getAllTask(requestBody).subscribe({
  //     next: (response) => {
  //       if (response?.success) {
  //         this.escalatedTasks = response.result.data.map((task: any) => ({
  //           ...task,
  //           remainingSeconds: undefined
  //         }));
  //         this.escalatedTasks.forEach(task => this.initializeTimer(task));
  //         console.log("Escalated Tasks:", this.escalatedTasks);
  //       }
  //     },
  //     error: (err: any) => {
  //       console.error("Escalated Task API Error:", err);
  //     }
  //   });
  // }
  initializeTimer(task) {
    const orderDateTime = /* @__PURE__ */ new Date(`${task.order_date}T${task.escalated_time}`);
    const escalationDurationInSeconds = task.escalationTime * 60;
    let interval;
    const updateTime = () => {
      const now = /* @__PURE__ */ new Date();
      const secondsSinceOrderTime = Math.floor((now.getTime() - orderDateTime.getTime()) / 1e3);
      const remainingSeconds = escalationDurationInSeconds - secondsSinceOrderTime;
      if (remainingSeconds >= 0) {
        task.remainingSeconds = this.formatTime(remainingSeconds);
      } else {
        task.remainingSeconds = "00:00";
        clearInterval(interval);
      }
    };
    updateTime();
    interval = setInterval(updateTime, 1e3);
  }
  formatInitialTime(minutes) {
    const mins = Math.floor(minutes);
    const secs = 0;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  isBlinking(task) {
    if (typeof task.remainingSeconds === "string" && /^\d{2}:\d{2}$/.test(task.remainingSeconds)) {
      const [minutes, seconds] = task.remainingSeconds.split(":").map(Number);
      const totalSeconds = minutes * 60 + seconds;
      return totalSeconds <= 30;
    }
    return false;
  }
  updateEscalatedTaskStatusFromNonDesk(task) {
    const _a = task, { remainingSeconds } = _a, taskWithoutRemaining = __objRest(_a, ["remainingSeconds"]);
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        update_task: {
          status: "Escalated",
          task_id: task.id
          // at_desk: task.at_desk,
          // "sequence": task.sequence,
          // "logged_in_user_id": Number(this.localService.get('UserId'))
        }
      },
      extras: {
        find: {
          id: task.id
        }
      }
    };
    this.taskManagementService.updateTaskStatus(requestBody).subscribe((resp) => {
      if (resp?.success === 1 && resp?.status_code === 200) {
        this.alertsService.success("Task status updated to Escalated.", this.options);
      } else {
        this.alertsService.error(resp?.message || "Update failed", this.options);
      }
    }, (err) => {
      this.alertsService.error(err?.error?.message || "Something went wrong!", this.options);
    });
  }
  updateStatus(task, event) {
    let deskStaffId = Number(this.localService.get("UserId"));
    const target = event.target;
    const status = target.value;
    const staffDataString = this.localService.get("StaffData");
    const staffData = staffDataString ? JSON.parse(staffDataString) : null;
    if (!status)
      return;
    const now = /* @__PURE__ */ new Date();
    const completed_time = now.toISOString().replace("Z", "");
    const servicePayload = {};
    if (task.service?.belongs_to != null)
      servicePayload.belongs_to = task.service.belongs_to;
    if (task.service?.category != null)
      servicePayload.category = task.service.category;
    if (task.service?.quantity != null)
      servicePayload.quantity = task.service.quantity;
    if (task.service?.service_description != null)
      servicePayload.service_description = task.service.service_description;
    if (task.service?.service_id != null)
      servicePayload.service_id = task.service.service_id;
    if (task.service?.service_name != null)
      servicePayload.service_name = task.service.service_name;
    if (task.service?.time_bound_value != null)
      servicePayload.time_bound_value = task.service.time_bound_value;
    const req = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        update_task: {
          guest_id: task.guest_id,
          staff_desk_id: deskStaffId,
          checkout_status: status,
          assigned_staff_id: staffData.staff_id,
          assigned_staff_name: staffData.full_name,
          asigned_staff_employee_number: staffData.staff_employee_number,
          status: "Completed",
          completed_time,
          department: task.service.category
          // Newly added for sending time_bound_value
          // service: servicePayload
          // End of newly added for sending time_bound_value
        }
      },
      extras: {
        find: {
          id: task.id,
          member_id: this.member_id
        }
      }
    };
    this.taskManagementService.updateTaskStatus(req).subscribe({
      next: (res) => {
        task.checkout_status = status;
      },
      error: (err) => {
        console.error("Error updating status:", err);
      }
    });
  }
  navigateToTimeline(taskId) {
    this.router.navigate(["/timeline", taskId]);
  }
  refreshData() {
    this.getAllTask();
  }
  refresh() {
    this.getAllTask();
  }
  // async selfAssign(task: any) {
  //   try {
  //     const requestBody = {
  //       domain_name: DOMAIN_NAME,
  //       user_id: USER_ID,
  //       extras: {
  //         find: { id: task.id },
  //         pagination: false,
  //         sorting: true,
  //         sortingDetails: { id: -1 }
  //       }
  //     };
  //     // Convert observable to promise
  //     const response: any = await firstValueFrom(this.taskManagementService.getAllTask(requestBody));
  //     if (response?.success && response.result.data?.length) {
  //       this.assigningTask = response.result.data[0];
  //       console.log('Assigning Task:', this.assigningTask);
  //       // Await getStaffById() since it already returns a Promise
  //       await this.getStaffById(this.staffId);
  //       // Continue logic after staff is fetched
  //       this.updateStaffDetailsInTask(this.assigningTask);
  //       this.refreshData();
  //       this.selectedStaff = {}; // reset
  //     } else {
  //       console.warn('No task found for given ID');
  //     }
  //   } catch (err) {
  //     console.error('Error fetching task details:', err);
  //     this.alertsService.error('Something went wrong while assigning the task.', this.options);
  //   }
  // }
  getStaffById(staffId) {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            member_id: this.member_id,
            id: staffId
          }
        }
      };
      this.taskManagementService.getAllStaves(requestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp.status_code === 200) {
          this.assignedStaff = resp.result.data[0];
          resolve(this.assignedStaff);
        } else {
          const message = resp?.message || "Something bad happened. Please try again!";
          this.alertsService.error(message, this.options);
          reject(message);
        }
      }, (err) => {
        const errorMsg = err?.error?.message || "Something bad happened. Please try again!";
        this.alertsService.error(errorMsg, this.options);
        if (err?.error?.statusCode === 403) {
          this.router.navigate(["/login"], { skipLocationChange: false });
        }
        reject(errorMsg);
      });
    });
  }
  // updateStaffDetailsInTask(task: any) {
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     payload: {
  //       update_task: {
  //         "status": "Assigned",
  //         "assigned_staff_id": this.assignedStaff.id,
  //         "assigned_staff_name": this.assignedStaff.full_name,
  //         "assigned_staff_employee_number": this.assignedStaff.staff_employee_number
  //       }
  //     },
  //     extras: {
  //       find: {
  //         id: task.id
  //       }
  //     }
  //   };
  //   //console.log("Final payload for task update:", requestBody);
  //   this.taskManagementService.updateTaskStatus(requestBody).subscribe(
  //     (resp: any) => {
  //       if (resp?.success === 1 && resp?.status_code === 200) {
  //         this.alertsService.success('Task status updated with staff details.', this.options);
  //         try {
  //           this.refreshData();
  //         } catch (error) {
  //           console.error('Error refreshing components:', error);
  //         }
  //       } else {
  //         this.alertsService.error(resp?.message || 'Update failed', this.options);
  //       }
  //     },
  //     (err: any) => {
  //       this.alertsService.error(err?.error?.message || 'Something went wrong!', this.options);
  //     }
  //   );
  // }
  // Newly added - Menu
  viewMenu(task) {
    if (task && task.pms_order_summary?.items) {
      this.selectedMenuItems = task.pms_order_summary.items;
      this.selectedTotalAmount = task.pms_order_summary.totalAmount;
      this.selectedMenuRoom = task.room_no;
      this.isMenuModalOpen = true;
    } else {
      console.warn("No menu items found for this task.");
      this.selectedMenuItems = [];
      this.selectedTotalAmount = 0;
      this.selectedMenuRoom = task.room_no || "N/A";
      this.isMenuModalOpen = true;
    }
  }
  closeMenuModal() {
    this.isMenuModalOpen = false;
    this.selectedMenuItems = [];
    this.selectedTotalAmount = 0;
    this.selectedMenuRoom = "";
  }
  // Newly added - self assign
  // Get avaiable and total staves count
  getAssignableCount() {
    const staffList = this.serviceStaves[this.selectedService];
    if (!staffList)
      return 0;
    return staffList.filter((s) => s.status === "assigned" || s.status === "available").length;
  }
  getTotalStaffCount() {
    const staffList = this.serviceStaves[this.selectedService];
    return staffList ? staffList.length : 0;
  }
  getCompleteStaffStyle(staff) {
    let style = {};
    if (staff.is_available === true) {
      style.backgroundColor = "#D0FFC6";
      style.color = "#078338";
      style.cursor = "pointer";
    }
    if (this.selectedStaff?.id === staff.id) {
      style.border = "2px solid #078338";
      style.fontWeight = "600";
    }
    return style;
  }
  selectStaff(staff) {
    if (this.selectedStaff && this.selectedStaff.id === staff.id) {
      this.selectedStaff = {};
      this.isStaffSelected = false;
    } else {
      this.selectedStaff = staff;
      this.isStaffSelected = true;
    }
  }
  openModal(task) {
    this.isModalOpen = true;
    this.assigningTask = task;
    this.selectedRoom = task.room_no;
    this.getAllStaves(this.assigningTask);
  }
  closeModal() {
    this.isModalOpen = false;
    this.selectedStaff = {};
    this.isStaffSelected = false;
  }
  // getAllStaves(task: any): void {
  //   let object = {
  //     "hierarchy.department": task.service.category,
  //     "is_available": true,
  //     "at_desk": false,
  //     "higher_level_officer.id": Number(this.localService.get('UserId')),
  //     "member_id": this.member_id,
  //     // "room_no": this.labelRoomArray
  //   };
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     "extras": {
  //       "find": object
  //     }
  //   };
  //   this.taskManagementService.getAllStaves(requestBody).subscribe(
  //     (resp: any) => {
  //       if (resp?.success === 1 && resp.status_code === 200) {
  //         const allStaves = resp.result.data;
  //         // Collect all higher_level_officer ids
  //         const higherLevelIds = allStaves
  //           .map((staff: any) => staff.higher_level_officer?.id)
  //           .filter((id: any) => id !== null && id !== undefined);
  //         console.log('Higher Level Officer IDs:', higherLevelIds);
  //         // Filter by higherLevel + room_no.label
  //         this.staves = allStaves.filter((staff: any) => {
  //           // exclude if already a higher_level_officer
  //           if (higherLevelIds.includes(staff.id)) {
  //             return false;
  //           }
  //           // if no room_no array, skip
  //           if (!staff.room_no || staff.room_no.length === 0) {
  //             return false;
  //           }
  //           // extract staff room labels
  //           const staffLabels = staff.room_no.map((r: any) => r.label);
  //           // check if any staff label exists in labelRoomArray
  //           return staffLabels.some((label: string) => this.labelRoomArray.includes(label));
  //         });
  //         console.log('Filtered Staves:', this.staves);
  //         this.isModalOpen = true;
  //       } else {
  //         const message = resp?.message || 'Something bad happened. Please try again!';
  //         this.alertService.error(message, this.options);
  //       }
  //     },
  //     (err: any) => {
  //       const errorMsg = err?.error?.message || 'Something bad happened. Please try again!';
  //       this.alertService.error(errorMsg, this.options);
  //       if (err?.error?.statusCode === 403) {
  //         this.router.navigate(['/login'], { skipLocationChange: false });
  //       }
  //     }
  //   );
  // }
  getAllStaves(task) {
    const currentUserId = Number(this.localService.get("UserId"));
    let object = {
      // "hierarchy.department": task.service.category,
      "is_available": true,
      // "at_desk": false,
      "member_id": this.member_id
    };
    object["hierarchy.department"] = task.service.category;
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      "extras": { "find": object }
    };
    this.taskManagementService.getAllStaves(requestBody).subscribe((resp) => {
      if (resp?.success === 1 && resp.status_code === 200) {
        const allStaves = resp.result.data;
        const userRelatedStaves = allStaves.filter((staff) => {
          const higherOfficers = Array.isArray(staff.higher_level_officer) ? staff.higher_level_officer : [];
          const isHigherOfficer = higherOfficers.some((officer) => officer?.id === currentUserId);
          return isHigherOfficer || staff.id === currentUserId;
        });
        this.staves = userRelatedStaves;
        this.isModalOpen = true;
      } else {
        this.alertsService.error(resp?.message || "Something bad happened. Please try again!", this.options);
      }
    }, (err) => {
      const errorMsg = err?.error?.message || "Something bad happened. Please try again!";
      this.alertsService.error(errorMsg, this.options);
      if (err?.error?.statusCode === 403)
        this.router.navigate(["/login"]);
    });
  }
  selfAssign() {
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: { id: this.assigningTask.id },
        // fetch only this task
        pagination: false,
        sorting: true,
        sortingDetails: { id: -1 }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (response?.success && response.result.data?.length) {
          this.assigningTask = response.result.data[0];
          if (this.isStaffSelected) {
            this.updateStaffDetailsInTask(this.assigningTask);
          }
          this.closeModal();
          this.selectedStaff = {};
        }
      },
      error: (err) => {
        console.error("Error fetching task details:", err);
      }
    });
  }
  closeTaskUpdatedModal() {
    this.taskUpdateModal = false;
  }
  updateStaffDetailsInTask(task) {
    return __async(this, null, function* () {
      let deskStaffId = Number(this.localService.get("UserId"));
      const servicePayload = {};
      if (task.service?.belongs_to != null)
        servicePayload.belongs_to = task.service.belongs_to;
      if (task.service?.category != null)
        servicePayload.category = task.service.category;
      if (task.service?.quantity != null)
        servicePayload.quantity = task.service.quantity;
      if (task.service?.service_description != null)
        servicePayload.service_description = task.service.service_description;
      if (task.service?.service_id != null)
        servicePayload.service_id = task.service.service_id;
      if (task.service?.service_name != null)
        servicePayload.service_name = task.service.service_name;
      if (task.service?.time_bound_value != null)
        servicePayload.time_bound_value = task.service.time_bound_value;
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        payload: {
          update_task: {
            "guest_id": task.guest_id,
            "staff_desk_id": deskStaffId,
            "status": "Assigned",
            "assigned_staff_id": this.selectedStaff.id,
            "assigned_staff_name": this.selectedStaff.full_name,
            "assigned_staff_employee_number": this.selectedStaff.staff_employee_number,
            "department": task.service.category
            // Newly added for sending time_bound_value
            // service: servicePayload
            // End of newly added for sending time_bound_value
          }
        },
        extras: {
          find: {
            id: task.id
          }
        }
      };
      this.taskManagementService.updateTaskStatus(requestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp?.status_code === 200) {
          this.alertsService.success("Task status updated with staff details.", this.options);
          this.closeModal();
          this.refreshData();
        } else {
          this.alertsService.error(resp?.message || "Update failed", this.options);
        }
      }, (err) => {
        this.alertsService.error(err?.error?.message || "Something went wrong!", this.options);
      });
    });
  }
  // Handles selection from dropdown (Approved / Rejected)
  // onLateCheckoutSelect(task: any, event: Event) {
  //   const target = event.target as HTMLSelectElement;
  //   const status = target.value;
  //   if (status === 'Approved') {
  //     // Open amount entry modal
  //     this.openApproveModal(task);
  //   } else if (status === 'Rejected') {
  //     // Directly reject
  //     this.updateStatusAfterApproval(task, status, 0);
  //   }
  // }
  // When Approve is confirmed from modal
  // confirmApprove() {
  //   if (!this.enteredAmount || this.enteredAmount <= 0) return;
  //   this.isApproveModalOpen = false;
  //   // Call API to update task with amount
  //   this.updateStatusAfterApproval(this.selectedTask, 'Approved', this.enteredAmount);
  // }
  // Actual backend update call
  // updateStatusAfterApproval(task: any, status: string, amount: number) {
  //   const staffDataString = this.localService.get('StaffData');
  //   const staffData = staffDataString ? JSON.parse(staffDataString) : null;
  //   // Current time for completed_time
  //   const now = new Date();
  //   const completed_time = now.toISOString().replace('Z', '');
  //   const req = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     payload: {
  //       update_task: {
  //         checkout_status: status,
  //         assigned_staff_id: staffData?.staff_id,
  //         assigned_staff_name: staffData?.full_name,
  //         assigned_staff_employee_number: staffData?.staff_employee_number,
  //         status: 'Completed',
  //         completed_time: completed_time,
  //         checkout_amount: amount || null, // Only include amount if Approved
  //       }
  //     },
  //     extras: {
  //       find: {
  //         id: task.id,
  //         member_id: this.member_id
  //       }
  //     }
  //   };
  //   console.log('Final Approve/Reject Request:', req);
  //   this.taskManagementService.updateTaskStatus(req).subscribe({
  //     next: (res) => {
  //       console.log('Checkout status updated successfully:', res);
  //       task.checkout_status = status;
  //       task.checkout_amount = amount;
  //       this.refreshData();
  //     },
  //     error: (err) => {
  //       console.error('Error updating checkout status:', err);
  //     }
  //   });
  // }
  // Open View Details modal
  // openViewDetailsModal(task: any) {
  //   this.selectedTask = task;
  //   this.isViewDetailsModalOpen = true;
  // }
  // Close View Details modal
  // closeViewDetailsModal() {
  //   this.isViewDetailsModalOpen = false;
  // }
  // Open Approve modal
  // openApproveModal(task: any) {
  //   this.selectedTask = task;
  //   this.enteredAmount = null;
  //   this.isApproveEnabled = false;
  //   this.isApproveModalOpen = true;
  // }
  // Close Approve modal
  // closeApproveModal() {
  //   this.isApproveModalOpen = false;
  // }
  // Prevent typing invalid characters like '-', '+', 'e', etc.
  // preventInvalidInput(event: KeyboardEvent) {
  //   const invalidChars = ['-', '+', 'e', 'E'];
  //   if (invalidChars.includes(event.key)) {
  //     event.preventDefault();
  //   }
  // }
  // onAmountInputChange(event: any) {
  //   let value = Number(event.target.value);
  //    // Prevent negative or 0 values 
  //    if (isNaN(value) || value < 1) {
  //     this.enteredAmount = 1;
  //     } 
  //    else { 
  //     this.enteredAmount = value; 
  //   } // Enable Approve button only if valid
  //    this.isApproveEnabled = this.enteredAmount >= 1; }
  // Open Late Checkout Modal
  openLateCheckoutModal(task) {
    this.selectedTask = task;
    this.enteredAmount = null;
    this.isApproveEnabled = false;
    this.isLateCheckoutModalOpen = true;
    this.showAmountInput = true;
  }
  // Close Modal
  closeLateCheckoutModal() {
    this.isLateCheckoutModalOpen = false;
  }
  // Confirm Approval or Rejection
  // Approve or Reject
  confirmLateCheckout(status) {
    if (status === "Price Updated") {
      if (!this.enteredAmount || this.enteredAmount < 1) {
        this.amountError = "Amount must be 1 or greater";
        return;
      }
      this.updateLateCheckoutTask(this.selectedTask, status, this.enteredAmount);
    } else if (status === "Rejected") {
      this.updateLateCheckoutTask(this.selectedTask, status, null);
    }
    this.closeLateCheckoutModal();
  }
  // API call to update task
  updateLateCheckoutTask(task, status, amount) {
    let deskStaffId = Number(this.localService.get("UserId"));
    const staffDataString = this.localService.get("StaffData");
    const staffData = staffDataString ? JSON.parse(staffDataString) : null;
    const now = /* @__PURE__ */ new Date();
    const completed_time = now.toISOString().replace("Z", "");
    const servicePayload = {};
    if (task.service?.belongs_to != null)
      servicePayload.belongs_to = task.service.belongs_to;
    if (task.service?.category != null)
      servicePayload.category = task.service.category;
    if (task.service?.quantity != null)
      servicePayload.quantity = task.service.quantity;
    if (task.service?.service_description != null)
      servicePayload.service_description = task.service.service_description;
    if (task.service?.service_id != null)
      servicePayload.service_id = task.service.service_id;
    if (task.service?.service_name != null)
      servicePayload.service_name = task.service.service_name;
    if (task.service?.time_bound_value != null)
      servicePayload.time_bound_value = task.service.time_bound_value;
    const updateTaskPayload = {
      guest_id: task.guest_id,
      staff_desk_id: deskStaffId,
      checkout_status: status,
      assigned_staff_id: staffData?.staff_id,
      assigned_staff_name: staffData?.full_name,
      assigned_staff_employee_number: staffData?.staff_employee_number,
      status: "Completed",
      completed_time,
      department: task.service.category
      //  Newly added for sending time_bound_value
      // service: servicePayload
      // End of newly added for sending time_bound_value
    };
    if (status === "Price Updated") {
      updateTaskPayload.late_checkout_amount = amount;
    }
    const req = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        update_task: updateTaskPayload
      },
      extras: {
        find: {
          id: task.id,
          member_id: this.member_id
        }
      }
    };
    this.taskManagementService.updateTaskStatus(req).subscribe({
      next: (res) => {
        task.checkout_status = status;
        task.late_checkout_amount = amount;
        this.refreshData();
      },
      error: (err) => console.error("Error updating late checkout:", err)
    });
  }
  // Prevent typing invalid characters
  preventInvalidKeys(event) {
    const invalidKeys = ["-", "+", "e", "E", ".", ","];
    if (invalidKeys.includes(event.key))
      event.preventDefault();
  }
  // Validate input value
  // Validate input value when typing
  onAmountInputChange(event) {
    const valueStr = event.target.value;
    let value = Number(valueStr);
    if (valueStr && !isNaN(value) && value >= 1) {
      this.enteredAmount = Math.floor(value);
      this.isApproveEnabled = true;
      this.clearAmountError();
    } else {
      this.enteredAmount = null;
      this.isApproveEnabled = false;
      this.showAmountError("Amount must be 1 or greater");
    }
  }
  // Show error with 2-second auto-clear
  showAmountError(msg) {
    this.amountError = msg;
    if (this.errorTimeout)
      clearTimeout(this.errorTimeout);
    this.errorTimeout = setTimeout(() => {
      this.amountError = null;
      this.errorTimeout = null;
    }, 2e3);
  }
  //clear error immediately (on valid input)
  clearAmountError() {
    this.amountError = null;
    if (this.errorTimeout) {
      clearTimeout(this.errorTimeout);
      this.errorTimeout = null;
    }
  }
  // Newly added - Help Service
  openHelpServiceModal(task) {
    this.selectedHelpServiceTask = task;
    this.isHelpServiceModalOpen = true;
  }
  closeHelpServiceModal() {
    this.isHelpServiceModalOpen = false;
    this.selectedHelpServiceTask = null;
  }
  filterByValue(term) {
    this.searchRoomNo = term.trim().toLowerCase();
    if (!term || term.trim() === "") {
      this.allEscalatedTasks = this.escalatedTasks.slice((this.currentPage - 1) * this.pageSize, this.currentPage * this.pageSize);
    } else {
      const searchTerm = term.trim().toLowerCase();
      const filtered = this.escalatedTasks.filter((task) => {
        const roomValue = task.room_no?.toString().trim().toLowerCase();
        const guestValue = (task.guest_name || task.task_created_by)?.toString().trim().toLowerCase();
        const roomMatch = roomValue?.startsWith(searchTerm);
        const guestMatch = guestValue?.startsWith(searchTerm);
        return roomMatch || guestMatch;
      });
      this.allEscalatedTasks = filtered.slice((this.currentPage - 1) * this.pageSize, this.currentPage * this.pageSize);
      this.totalEscalatedTasks = filtered.length;
      this.totalPages = Math.ceil(filtered.length / this.pageSize);
    }
  }
  // Newest "escalated from" tasks first (based on order_date + escalated_time)
  sortEscalatedFromTasksByMostRecent() {
    if (!Array.isArray(this.escalatedTasks))
      return;
    this.escalatedTasks.sort((a, b) => {
      const aTime = (/* @__PURE__ */ new Date(`${a?.order_date || ""} ${a?.escalated_time || ""}`)).getTime();
      const bTime = (/* @__PURE__ */ new Date(`${b?.order_date || ""} ${b?.escalated_time || ""}`)).getTime();
      return bTime - aTime;
    });
  }
  static \u0275fac = function EscalatedFromComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EscalatedFromComponent)(\u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(HotelListService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EscalatedFromComponent, selectors: [["app-escalated-from"]], outputs: { openAssigneeModal: "openAssigneeModal" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 8, vars: 8, consts: [["noItems", ""], ["noStaffActions", ""], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "escalated-from-table table", 4, "ngIf"], ["class", "pagination-container", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top: 0; left: 0; width: 100%; z-index: 9999;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top: 0; left: 0; width: 100%; z-index: 10000;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top:0; left:0; width:100%; z-index:10000;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center", "style", "\n        position: fixed;\n        inset: 0;\n        background: rgba(0,0,0,0.45);\n        z-index: 1050;\n     ", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "escalated-from-table", "table"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["colspan", "10", 1, "text-center", "text-muted"], [2, "cursor", "pointer", 3, "click", "ngClass"], [3, "ngClass"], [3, "ngClass", 4, "ngIf"], ["style", "color: #545460; border: none !important; cursor: pointer; text-decoration: underline;", 3, "click", 4, "ngIf"], [2, "color", "#545460", "border", "none !important", "cursor", "pointer", "text-decoration", "underline", 3, "click"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], [1, "d-flex", "justify-content-center", "align-items-center", "staff-modal", 2, "height", "100vh", "background", "rgba(0,0,0,0.5)", "position", "fixed", "top", "0", "left", "0", "width", "100%", "z-index", "9999"], [1, "bg-white", "p-4", "rounded", 2, "width", "35%", "border-radius", "20px"], [1, "fw-bold", "mb-4", 2, "font-size", "18px"], [4, "ngIf", "ngIfElse"], [1, "mt-4", "text-center"], [1, "btn", "fw-bold", "w-100", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click"], [1, "table", "table-bordered", "text-center", 2, "font-size", "14px", "background-color", "white"], [1, "text-end", "fw-bold", "mt-3", 2, "font-size", "15px"], [2, "color", "#800020"], [1, "text-center", "text-muted", "fw-semibold", "mt-3"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-2"], [1, "fw-bold", "mb-0", 2, "font-size", "14px"], [1, "rounded", "p-3", "d-flex", "flex-wrap", "gap-2", 2, "border", "1px dashed #D5D5D5"], ["class", "text-muted fw-semibold", "style", "font-size: 13px;", 4, "ngIf"], ["class", "px-2 py-1 rounded", "style", "font-size: 13px", 3, "ngStyle", "click", 4, "ngFor", "ngForOf"], ["class", "mt-4", 4, "ngIf", "ngIfElse"], [1, "text-muted", "fw-semibold", 2, "font-size", "13px"], [1, "px-2", "py-1", "rounded", 2, "font-size", "13px", 3, "click", "ngStyle"], [1, "mt-4"], [1, "btn", "fw-bold", "w-100", "mb-2", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click", "disabled"], [1, "btn", "w-100", "shadow-none", 2, "background-color", "#C4C4C4", "color", "white", 3, "click"], [1, "btn", "w-100", "shadow-none", "mt-4", 2, "background-color", "#800020", "color", "white", 3, "click"], [1, "d-flex", "justify-content-center", "align-items-center", "staff-modal", 2, "height", "100vh", "background", "rgba(0,0,0,0.5)", "position", "fixed", "top", "0", "left", "0", "width", "100%", "z-index", "10000"], [1, "bg-white", "p-3", "rounded", 2, "width", "30%", "border-radius", "20px", "text-align", "center"], [1, "fw-bold", "mb-3", 2, "font-size", "18px", "color", "#800020"], [1, "mb-3", 2, "font-size", "16px", "color", "#545460"], [1, "fw-bold"], [1, "btn", "w-25", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click"], [1, "bg-white", "p-4", "rounded", 2, "width", "35%", "border-radius", "15px"], [1, "fw-bold", "mb-3", 2, "color", "#800020"], [2, "font-size", "14px", "color", "#545460"], [1, "d-flex", "justify-content-between", "mt-4"], [1, "btn", "w-30", "shadow-none", 2, "background-color", "#454242", "color", "white", 3, "click"], [1, "btn", "w-30", "shadow-none", 2, "background-color", "rgb(3, 87, 3)", "color", "white", 3, "click", "disabled"], [1, "btn", "w-30", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click"], [2, "font-size", "14px", "color", "#545460", "margin-bottom", "3px"], ["type", "number", "placeholder", "Enter amount", 1, "form-control", "shadow-none", "mb-1", 2, "border-radius", "8px", "font-size", "14px", 3, "ngModelChange", "input", "keydown", "ngModel"], ["class", "text-danger fw-semibold", "style", "font-size:13px; margin-top:4px;", 4, "ngIf"], [1, "text-danger", "fw-semibold", 2, "font-size", "13px", "margin-top", "4px"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.45)", "z-index", "1050"], [2, "width", "400px", "background", "#ffffff", "border-radius", "12px", "box-shadow", "0 6px 18px rgba(0,0,0,0.15)", "font-family", "'Poppins', sans-serif", "animation", "fadeIn 0.25s ease"], [2, "background-color", "#800020", "color", "#fff", "padding", "10px 16px", "display", "flex", "justify-content", "space-between", "align-items", "center"], [2, "margin", "0", "font-weight", "600", "font-size", "16px"], [2, "background", "transparent", "border", "none", "color", "#fff", "font-size", "20px", "cursor", "pointer", "line-height", "1", 3, "click"], [2, "padding", "14px 18px", "color", "#333", "font-size", "14px", "line-height", "1.5"], [2, "margin-bottom", "4px"], [2, "margin-top", "6px"], [2, "margin-top", "3px", "font-size", "13.5px", "color", "#444", "white-space", "pre-wrap", "word-wrap", "break-word"], [2, "border-top", "1px solid #eee", "padding", "8px 0", "display", "flex", "justify-content", "center", "background", "#fafafa"], ["onmouseover", "this.style.backgroundColor='#a52a3d'", "onmouseout", "this.style.backgroundColor='#800020'", 2, "background-color", "#800020", "color", "white", "border", "none", "border-radius", "6px", "padding", "5px 26px", "font-size", "13.5px", "font-weight", "500", "transition", "all 0.3s ease", 3, "click"]], template: function EscalatedFromComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, EscalatedFromComponent_div_0_Template, 7, 0, "div", 2)(1, EscalatedFromComponent_table_1_Template, 25, 4, "table", 3)(2, EscalatedFromComponent_div_2_Template, 6, 3, "div", 4)(3, EscalatedFromComponent_div_3_Template, 10, 3, "div", 5)(4, EscalatedFromComponent_div_4_Template, 13, 5, "div", 5)(5, EscalatedFromComponent_div_5_Template, 11, 1, "div", 6)(6, EscalatedFromComponent_div_6_Template, 32, 20, "div", 7)(7, EscalatedFromComponent_div_7_Template, 21, 2, "div", 8);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isMenuModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.taskUpdateModal);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLateCheckoutModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isHelpServiceModalOpen);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, NgStyle, CurrencyPipe, DatePipe, FormsModule, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.escalated-from-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6 !important;\n  border-right: 1px solid #dee2e6 !important;\n}\n.escalated-from-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #F2F2F2;\n  color: #800020;\n  text-align: center;\n  font-size: 14px;\n  border: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n}\n.escalated-from-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6;\n  border-right: 1px solid #dee2e6;\n}\n.escalated-from-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 13px;\n  text-align: center;\n  border-top: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n  font-weight: 600;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: end;\n  gap: 8px;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n.blink-orange[_ngcontent-%COMP%] {\n  color: #E27F15;\n  animation: _ngcontent-%COMP%_blink 0.5s step-start 0s infinite;\n}\n@keyframes _ngcontent-%COMP%_blink {\n  50% {\n    opacity: 0;\n  }\n}\ninput[type=number][_ngcontent-%COMP%]::-webkit-inner-spin-button, \ninput[type=number][_ngcontent-%COMP%]::-webkit-outer-spin-button {\n  -webkit-appearance: none;\n  margin: 0;\n}\ninput[type=number][_ngcontent-%COMP%] {\n  -moz-appearance: textfield;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=escalated-from.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EscalatedFromComponent, { className: "EscalatedFromComponent", filePath: "src\\app\\task-management\\escalated-from\\escalated-from.component.ts", lineNumber: 21 });
})();

// src/app/task-management/staff-escalation/staff-escalation.component.ts
function StaffEscalatedComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8)(3, "span", 9);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 10);
    \u0275\u0275text(6, "Loading tasks...");
    \u0275\u0275elementEnd()()();
  }
}
function StaffEscalatedComponent_table_1_tr_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 14);
    \u0275\u0275text(2, "No guest tasks found");
    \u0275\u0275elementEnd()();
  }
}
function StaffEscalatedComponent_table_1_tr_24_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", task_r2 == null ? null : task_r2.checkout_status, ")");
  }
}
function StaffEscalatedComponent_table_1_tr_24_button_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function StaffEscalatedComponent_table_1_tr_24_button_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openHelpServiceModal(task_r2));
    });
    \u0275\u0275text(1, " View Details ");
    \u0275\u0275elementEnd();
  }
}
function StaffEscalatedComponent_table_1_tr_24_button_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 17);
    \u0275\u0275listener("click", function StaffEscalatedComponent_table_1_tr_24_button_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.viewMenu(task_r2));
    });
    \u0275\u0275text(1, "View Menu ");
    \u0275\u0275elementEnd();
  }
}
function StaffEscalatedComponent_table_1_tr_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 15);
    \u0275\u0275listener("click", function StaffEscalatedComponent_table_1_tr_24_Template_td_click_1_listener() {
      const task_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.navigateToTimeline(task_r2.id));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275template(7, StaffEscalatedComponent_table_1_tr_24_span_7_Template, 2, 1, "span", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td");
    \u0275\u0275template(22, StaffEscalatedComponent_table_1_tr_24_button_22_Template, 2, 0, "button", 16)(23, StaffEscalatedComponent_table_1_tr_24_button_23_Template, 2, 0, "button", 16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const task_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.guest_name || task_r2.task_created_by);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.room_no);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.service.service_name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.service.belongs_to === "Late checkout");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((task_r2.service == null ? null : task_r2.service.quantity) || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 12, task_r2.order_date, "dd-MM-yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r2.order_time);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.escalated_time);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.escalated_from_name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.escalated_to_name);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Help Service");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Menu Ordering");
  }
}
function StaffEscalatedComponent_table_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 11)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Room No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Service");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Escalated Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "Escalated From");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th");
    \u0275\u0275text(20, "Escalated To");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "tbody");
    \u0275\u0275template(23, StaffEscalatedComponent_table_1_tr_23_Template, 3, 0, "tr", 12)(24, StaffEscalatedComponent_table_1_tr_24_Template, 24, 15, "tr", 13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(23);
    \u0275\u0275property("ngIf", !ctx_r2.allEscalatedTasks || ctx_r2.allEscalatedTasks.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.allEscalatedTasks);
  }
}
function StaffEscalatedComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "button", 19);
    \u0275\u0275listener("click", function StaffEscalatedComponent_div_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.previousPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function StaffEscalatedComponent_div_2_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.currentPage, $event) || (ctx_r2.currentPage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 19);
    \u0275\u0275listener("click", function StaffEscalatedComponent_div_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextPage());
    });
    \u0275\u0275text(5, " Next ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.currentPage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === ctx_r2.totalPages);
  }
}
function StaffEscalatedComponent_div_3_div_4_tr_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.itemName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 3, item_r8.price + item_r8.tax, "INR"));
  }
}
function StaffEscalatedComponent_div_3_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "table", 27)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Item Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Price");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "tbody");
    \u0275\u0275template(11, StaffEscalatedComponent_div_3_div_4_tr_11_Template, 8, 6, "tr", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 28);
    \u0275\u0275text(13, " Total Amount: ");
    \u0275\u0275elementStart(14, "span", 29);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "currency");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275property("ngForOf", ctx_r2.selectedMenuItems);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 2, ctx_r2.selectedTotalAmount, "INR"));
  }
}
function StaffEscalatedComponent_div_3_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 30);
    \u0275\u0275text(1, "No items found");
    \u0275\u0275elementEnd();
  }
}
function StaffEscalatedComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 22)(2, "h5", 23);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, StaffEscalatedComponent_div_3_div_4_Template, 17, 5, "div", 24)(5, StaffEscalatedComponent_div_3_ng_template_5_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(7, "div", 25)(8, "button", 26);
    \u0275\u0275listener("click", function StaffEscalatedComponent_div_3_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeMenuModal());
    });
    \u0275\u0275text(9, "Close");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const noItems_r9 = \u0275\u0275reference(6);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Room No: ", ctx_r2.selectedMenuRoom, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selectedMenuItems && ctx_r2.selectedMenuItems.length > 0)("ngIfElse", noItems_r9);
  }
}
function StaffEscalatedComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 32)(2, "div", 33)(3, "h5", 34);
    \u0275\u0275text(4, "Help Service Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 35);
    \u0275\u0275listener("click", function StaffEscalatedComponent_div_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(6, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 36)(8, "div", 37)(9, "strong", 29);
    \u0275\u0275text(10, "Guest:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 38)(14, "strong", 29);
    \u0275\u0275text(15, "Description:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 39);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 40)(19, "button", 41);
    \u0275\u0275listener("click", function StaffEscalatedComponent_div_4_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(20, " Close ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate((ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.guest_name) || (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.task_created_by));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.help_remarks) || "No description provided", " ");
  }
}
var StaffEscalatedComponent = class _StaffEscalatedComponent {
  taskManagementService;
  router;
  localService;
  hotelListService;
  escalatedTasks = [];
  allEscalatedTasks = [];
  sequence;
  currentPage = 1;
  pageSize = 10;
  // Show 10 roles per page
  totalEscalatedTasks = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  //  Newly added - parentId
  at_desk;
  // Newly added for find
  member_id;
  hotelId;
  memberId;
  customerType;
  // Newly added - Menu
  isMenuModalOpen = false;
  selectedMenuItems = [];
  selectedTotalAmount = 0;
  selectedMenuRoom = "";
  // Newly added - Help Service
  isHelpServiceModalOpen = false;
  selectedHelpServiceTask = null;
  searchRoomNo = "";
  // Newly added for loader
  isLoading = false;
  constructor(taskManagementService, router, localService, hotelListService) {
    this.taskManagementService = taskManagementService;
    this.router = router;
    this.localService = localService;
    this.hotelListService = hotelListService;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.customerType = this.localService.get("CustomerType");
      this.memberId = this.localService.get("MemberId");
      if (this.customerType == "Customer") {
        this.member_id = this.memberId;
        if (this.memberId !== void 0 && this.memberId !== null && this.memberId !== "" && this.memberId !== "undefined" && this.memberId !== "null") {
          yield this.getCustomerMemberId(this.memberId);
        }
      } else {
        this.member_id = this.localService.get("MemberId");
      }
      this.getAllTask();
    });
  }
  // For modal in task component
  openAssigneeModal = new EventEmitter();
  onAddAssignee(order) {
    this.openAssigneeModal.emit(order);
  }
  // getCustomerMemberId(hotelId: any): Promise<any> {
  getCustomerMemberId(memberId) {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            // id: hotelId
            "customer_member_id": memberId
          }
        }
      };
      this.hotelListService.getSignupAllCustomers(requestBody).subscribe({
        next: (res) => {
          if (res && res.result.data.length > 0) {
            const customer = res.result.data[0];
            resolve(this.memberId);
          } else {
            reject("No customer found");
          }
        },
        error: (err) => {
          reject(err);
        }
      });
    });
  }
  getAllTask() {
    let customerType = this.localService.get("CustomerType");
    let department = [];
    if (customerType == "Staff") {
      let staffData = this.localService.get("StaffData");
      let staffDataParse = JSON.parse(staffData);
      let hierarchy = this.localService.get("hierarchy");
      let hierarchyParse = JSON.parse(hierarchy);
      this.sequence = hierarchyParse?.sequence;
      this.at_desk = staffDataParse?.at_desk;
      department = hierarchyParse?.map((item) => item.department) || [];
    }
    const userId = Number(this.localService.get("UserId"));
    let object = {
      member_id: this.member_id
    };
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: object,
        pagination: false,
        sorting: true,
        sortingDetails: {
          id: -1
        }
      }
    };
    const roleName = (this.localService.get("roleName") || "").toString().trim().toLowerCase();
    const isAdmin = roleName === "admin";
    this.isLoading = true;
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (response?.success) {
          this.escalatedTasks = (response?.result?.data || []).reduce((acc, task) => {
            const timeline = Array.isArray(task?.time_line) ? task.time_line : [];
            const matchedEscalations = timeline.filter((t) => t?.status === "Escalated");
            if (customerType == "Staff" && !isAdmin) {
              const isDefaultDept = Array.isArray(department) ? department.includes("Default") : department === "Default";
              if (!isDefaultDept && matchedEscalations.length > 0 && department.length > 0 && task.service?.category) {
                const serviceCategory = task.service.category;
                const departmentMatches = department.includes(serviceCategory);
                if (!departmentMatches) {
                  return acc;
                }
              }
            }
            const escalationsToShow = isAdmin ? matchedEscalations : matchedEscalations.length > 0 ? [matchedEscalations[matchedEscalations.length - 1]] : [];
            escalationsToShow.forEach((esc) => {
              acc.push(__spreadProps(__spreadValues({}, task), {
                escalated_from_id: esc.escalated_from_id,
                escalated_from_name: esc.escalated_from_name,
                escalated_to_name: esc.escalated_to_name,
                escalated_time: esc.time
              }));
            });
            return acc;
          }, []);
          this.sortStaffEscalatedTasksByMostRecent();
          this.allEscalatedTasks = this.escalatedTasks;
          this.totalEscalatedTasks = this.escalatedTasks.length;
          this.totalPages = Math.ceil(this.totalEscalatedTasks / this.pageSize);
          this.updatePaginatedEscalatedTasks();
        }
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
      }
    });
  }
  // updatePaginatedEscalatedTasks() {
  //   const startIndex = (this.currentPage - 1) * this.pageSize;
  //   const endIndex = startIndex + this.pageSize;
  //   this.allEscalatedTasks = this.escalatedTasks.slice(startIndex, endIndex);
  // }
  updatePaginatedEscalatedTasks() {
    const searchTerm = (this.searchRoomNo || "").trim().toLowerCase();
    const filtered = searchTerm ? this.escalatedTasks.filter((task) => (
      // task.room_no?.toString().toLowerCase().includes(searchTerm)
      task.room_no?.toString().toLowerCase().startsWith(searchTerm) || (task.guest_name || task.task_created_by)?.toString().toLowerCase().startsWith(searchTerm)
    )) : this.escalatedTasks;
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allEscalatedTasks = filtered.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedEscalatedTasks();
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedEscalatedTasks();
    }
  }
  refreshData() {
    this.getAllTask();
  }
  navigateToTimeline(taskId) {
    this.router.navigate(["/timeline", taskId]);
  }
  // Newly added - Menu
  viewMenu(task) {
    if (task && task.pms_order_summary?.items) {
      this.selectedMenuItems = task.pms_order_summary.items;
      this.selectedTotalAmount = task.pms_order_summary.totalAmount;
      this.selectedMenuRoom = task.room_no;
      this.isMenuModalOpen = true;
    } else {
      console.warn("No menu items found for this task.");
      this.selectedMenuItems = [];
      this.selectedTotalAmount = 0;
      this.selectedMenuRoom = task.room_no || "N/A";
      this.isMenuModalOpen = true;
    }
  }
  closeMenuModal() {
    this.isMenuModalOpen = false;
    this.selectedMenuItems = [];
    this.selectedTotalAmount = 0;
    this.selectedMenuRoom = "";
  }
  // Newly added - Help Service
  openHelpServiceModal(task) {
    this.selectedHelpServiceTask = task;
    this.isHelpServiceModalOpen = true;
  }
  closeHelpServiceModal() {
    this.isHelpServiceModalOpen = false;
    this.selectedHelpServiceTask = null;
  }
  filterByValue(term) {
    this.searchRoomNo = term.trim().toLowerCase();
    if (!term || term.trim() === "") {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.allEscalatedTasks = this.escalatedTasks.slice(startIndex, endIndex);
      this.totalEscalatedTasks = this.escalatedTasks.length;
      this.totalPages = Math.ceil(this.totalEscalatedTasks / this.pageSize);
    } else {
      const searchTerm = term.trim().toLowerCase();
      const filtered = this.escalatedTasks.filter((task) => {
        const roomValue = task.room_no?.toString().trim().toLowerCase();
        const guestValue = (task.guest_name || task.task_created_by)?.toString().trim().toLowerCase();
        const roomMatch = roomValue?.startsWith(searchTerm);
        const guestMatch = guestValue?.startsWith(searchTerm);
        return roomMatch || guestMatch;
      });
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.allEscalatedTasks = filtered.slice(startIndex, endIndex);
      this.totalEscalatedTasks = filtered.length;
      this.totalPages = Math.ceil(filtered.length / this.pageSize);
    }
  }
  // Newest staff-escalation tasks first (based on order_date + escalated_time)
  sortStaffEscalatedTasksByMostRecent() {
    if (!Array.isArray(this.escalatedTasks))
      return;
    this.escalatedTasks.sort((a, b) => {
      const aTime = (/* @__PURE__ */ new Date(`${a?.order_date || ""} ${a?.escalated_time || ""}`)).getTime();
      const bTime = (/* @__PURE__ */ new Date(`${b?.order_date || ""} ${b?.escalated_time || ""}`)).getTime();
      return bTime - aTime;
    });
  }
  static \u0275fac = function StaffEscalatedComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffEscalatedComponent)(\u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(HotelListService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StaffEscalatedComponent, selectors: [["app-staff-escalation"]], outputs: { openAssigneeModal: "openAssigneeModal" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 5, vars: 5, consts: [["noItems", ""], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "escalated-table table", 4, "ngIf"], ["class", "pagination-container", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top: 0; left: 0; width: 100%; z-index: 9999;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center", "style", "\n        position: fixed;\n        inset: 0;\n        background: rgba(0,0,0,0.45);\n        z-index: 1050;\n     ", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "escalated-table", "table"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["colspan", "11", 1, "text-center", "text-muted"], [2, "cursor", "pointer", 3, "click"], ["style", "color: #545460; border: none !important; cursor: pointer; text-decoration: underline;", 3, "click", 4, "ngIf"], [2, "color", "#545460", "border", "none !important", "cursor", "pointer", "text-decoration", "underline", 3, "click"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], [1, "d-flex", "justify-content-center", "align-items-center", "staff-modal", 2, "height", "100vh", "background", "rgba(0,0,0,0.5)", "position", "fixed", "top", "0", "left", "0", "width", "100%", "z-index", "9999"], [1, "bg-white", "p-4", "rounded", 2, "width", "35%", "border-radius", "20px"], [1, "fw-bold", "mb-4", 2, "font-size", "18px"], [4, "ngIf", "ngIfElse"], [1, "mt-4", "text-center"], [1, "btn", "fw-bold", "w-100", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click"], [1, "table", "table-bordered", "text-center", 2, "font-size", "14px", "background-color", "white"], [1, "text-end", "fw-bold", "mt-3", 2, "font-size", "15px"], [2, "color", "#800020"], [1, "text-center", "text-muted", "fw-semibold", "mt-3"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.45)", "z-index", "1050"], [2, "width", "400px", "background", "#ffffff", "border-radius", "12px", "box-shadow", "0 6px 18px rgba(0,0,0,0.15)", "font-family", "'Poppins', sans-serif", "animation", "fadeIn 0.25s ease"], [2, "background-color", "#800020", "color", "#fff", "padding", "10px 16px", "display", "flex", "justify-content", "space-between", "align-items", "center"], [2, "margin", "0", "font-weight", "600", "font-size", "16px"], [2, "background", "transparent", "border", "none", "color", "#fff", "font-size", "20px", "cursor", "pointer", "line-height", "1", 3, "click"], [2, "padding", "14px 18px", "color", "#333", "font-size", "14px", "line-height", "1.5"], [2, "margin-bottom", "4px"], [2, "margin-top", "6px"], [2, "margin-top", "3px", "font-size", "13.5px", "color", "#444", "white-space", "pre-wrap", "word-wrap", "break-word"], [2, "border-top", "1px solid #eee", "padding", "8px 0", "display", "flex", "justify-content", "center", "background", "#fafafa"], ["onmouseover", "this.style.backgroundColor='#a52a3d'", "onmouseout", "this.style.backgroundColor='#800020'", 2, "background-color", "#800020", "color", "white", "border", "none", "border-radius", "6px", "padding", "5px 26px", "font-size", "13.5px", "font-weight", "500", "transition", "all 0.3s ease", 3, "click"]], template: function StaffEscalatedComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, StaffEscalatedComponent_div_0_Template, 7, 0, "div", 1)(1, StaffEscalatedComponent_table_1_Template, 25, 2, "table", 2)(2, StaffEscalatedComponent_div_2_Template, 6, 3, "div", 3)(3, StaffEscalatedComponent_div_3_Template, 10, 3, "div", 4)(4, StaffEscalatedComponent_div_4_Template, 21, 2, "div", 5);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isMenuModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isHelpServiceModalOpen);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, CurrencyPipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.escalated-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6 !important;\n  border-right: 1px solid #dee2e6 !important;\n}\n.escalated-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #F2F2F2;\n  color: #800020;\n  text-align: center;\n  font-size: 14px;\n  border: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n}\n.escalated-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6;\n  border-right: 1px solid #dee2e6;\n}\n.escalated-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 13px;\n  text-align: center;\n  border-top: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n  font-weight: 600;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: end;\n  gap: 8px;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=staff-escalation.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StaffEscalatedComponent, { className: "StaffEscalatedComponent", filePath: "src\\app\\task-management\\staff-escalation\\staff-escalation.component.ts", lineNumber: 18 });
})();

// src/app/task-management/staff-delivered/staff-delivered.component.ts
function StaffDeliveredComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8)(3, "span", 9);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 10);
    \u0275\u0275text(6, "Loading tasks...");
    \u0275\u0275elementEnd()()();
  }
}
function StaffDeliveredComponent_table_1_tr_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 14);
    \u0275\u0275text(2, "No guest tasks found");
    \u0275\u0275elementEnd()();
  }
}
function StaffDeliveredComponent_table_1_tr_24_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", task_r2 == null ? null : task_r2.checkout_status, ")");
  }
}
function StaffDeliveredComponent_table_1_tr_24_button_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function StaffDeliveredComponent_table_1_tr_24_button_24_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openHelpServiceModal(task_r2));
    });
    \u0275\u0275text(1, " View Details ");
    \u0275\u0275elementEnd();
  }
}
function StaffDeliveredComponent_table_1_tr_24_button_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function StaffDeliveredComponent_table_1_tr_24_button_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.viewMenu(task_r2));
    });
    \u0275\u0275text(1, "View Menu ");
    \u0275\u0275elementEnd();
  }
}
function StaffDeliveredComponent_table_1_tr_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 15);
    \u0275\u0275listener("click", function StaffDeliveredComponent_table_1_tr_24_Template_td_click_1_listener() {
      const task_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.navigateToTimeline(task_r2.id));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275template(7, StaffDeliveredComponent_table_1_tr_24_span_7_Template, 2, 1, "span", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td");
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td")(19, "div", 16);
    \u0275\u0275text(20, " Delivered ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "td");
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "td");
    \u0275\u0275template(24, StaffDeliveredComponent_table_1_tr_24_button_24_Template, 2, 0, "button", 17)(25, StaffDeliveredComponent_table_1_tr_24_button_25_Template, 2, 0, "button", 17);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const task_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.guest_name || task_r2.task_created_by);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.room_no);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.service.service_name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.service.belongs_to === "Late checkout");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((task_r2.service == null ? null : task_r2.service.quantity) || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 11, task_r2.order_date, "dd-MM-yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r2.order_time);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(17, 14, task_r2.completed_time, "HH:mm:ss"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(task_r2.assigned_staff_name);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Help Service");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Menu Ordering");
  }
}
function StaffDeliveredComponent_table_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 11)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Room No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Service");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Service Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Service Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Delivered Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th");
    \u0275\u0275text(20, "Assignee");
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "tbody");
    \u0275\u0275template(23, StaffDeliveredComponent_table_1_tr_23_Template, 3, 0, "tr", 12)(24, StaffDeliveredComponent_table_1_tr_24_Template, 26, 17, "tr", 13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(23);
    \u0275\u0275property("ngIf", !ctx_r2.allDeliveredTasks || ctx_r2.allDeliveredTasks.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.allDeliveredTasks);
  }
}
function StaffDeliveredComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "button", 20);
    \u0275\u0275listener("click", function StaffDeliveredComponent_div_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.previousPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 21);
    \u0275\u0275twoWayListener("ngModelChange", function StaffDeliveredComponent_div_2_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.currentPage, $event) || (ctx_r2.currentPage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 20);
    \u0275\u0275listener("click", function StaffDeliveredComponent_div_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextPage());
    });
    \u0275\u0275text(5, " Next ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.currentPage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === ctx_r2.totalPages);
  }
}
function StaffDeliveredComponent_div_3_div_4_tr_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.itemName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 3, item_r8.price + item_r8.tax, "INR"));
  }
}
function StaffDeliveredComponent_div_3_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "table", 28)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Item Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Price");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "tbody");
    \u0275\u0275template(11, StaffDeliveredComponent_div_3_div_4_tr_11_Template, 8, 6, "tr", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 29);
    \u0275\u0275text(13, " Total Amount: ");
    \u0275\u0275elementStart(14, "span", 30);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "currency");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275property("ngForOf", ctx_r2.selectedMenuItems);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 2, ctx_r2.selectedTotalAmount, "INR"));
  }
}
function StaffDeliveredComponent_div_3_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 31);
    \u0275\u0275text(1, "No items found");
    \u0275\u0275elementEnd();
  }
}
function StaffDeliveredComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23)(2, "h5", 24);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, StaffDeliveredComponent_div_3_div_4_Template, 17, 5, "div", 25)(5, StaffDeliveredComponent_div_3_ng_template_5_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(7, "div", 26)(8, "button", 27);
    \u0275\u0275listener("click", function StaffDeliveredComponent_div_3_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeMenuModal());
    });
    \u0275\u0275text(9, "Close");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const noItems_r9 = \u0275\u0275reference(6);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Room No: ", ctx_r2.selectedMenuRoom, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selectedMenuItems && ctx_r2.selectedMenuItems.length > 0)("ngIfElse", noItems_r9);
  }
}
function StaffDeliveredComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 33)(2, "div", 34)(3, "h5", 35);
    \u0275\u0275text(4, "Help Service Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 36);
    \u0275\u0275listener("click", function StaffDeliveredComponent_div_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(6, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 37)(8, "div", 38)(9, "strong", 30);
    \u0275\u0275text(10, "Guest:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 39)(14, "strong", 30);
    \u0275\u0275text(15, "Description:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 40);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 41)(19, "button", 42);
    \u0275\u0275listener("click", function StaffDeliveredComponent_div_4_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(20, " Close ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate((ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.guest_name) || (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.task_created_by));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.help_remarks) || "No description provided", " ");
  }
}
var StaffDeliveredComponent = class _StaffDeliveredComponent {
  localService;
  taskManagementService;
  alertsService;
  router;
  hotelListService;
  // Delivered orders data
  escalationTime;
  escalationHierarchy;
  deliveredTasks;
  allDeliveredTasks;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  currentPage = 1;
  pageSize = 10;
  // Show 10 roles per page
  totalDeliveredTasks = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  // Newly added - parentId
  at_desk;
  // Newly added for getting room number based on label
  labelRoomArray = [];
  customerSettings;
  // Newly added for find
  member_id;
  customerType;
  hotelId;
  memberId;
  // Newly added - Menu
  isMenuModalOpen = false;
  selectedMenuItems = [];
  selectedTotalAmount = 0;
  selectedMenuRoom = "";
  // Newly added - Help Service
  isHelpServiceModalOpen = false;
  selectedHelpServiceTask = null;
  searchRoomNo = "";
  // Newly added for loader
  isLoading = false;
  selfStaffId;
  constructor(localService, taskManagementService, alertsService, router, hotelListService) {
    this.localService = localService;
    this.taskManagementService = taskManagementService;
    this.alertsService = alertsService;
    this.router = router;
    this.hotelListService = hotelListService;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.selfStaffId = Number(this.localService.get("UserId"));
      this.customerType = this.localService.get("CustomerType");
      this.memberId = this.localService.get("MemberId");
      if (this.customerType == "Customer") {
        this.member_id = this.memberId;
        if (this.memberId !== void 0 && this.memberId !== null && this.memberId !== "" && this.memberId !== "undefined" && this.memberId !== "null") {
          yield this.getCustomerMemberId(this.memberId);
        }
      } else {
        this.member_id = this.localService.get("MemberId");
      }
      this.getAllDeliveredTask();
      const hierarchyString = this.localService.get("hierarchy");
      if (hierarchyString) {
        this.escalationHierarchy = JSON.parse(hierarchyString);
      } else {
        this.escalationHierarchy = [];
      }
    });
  }
  // getAllDeliveredTask() {
  //   let customerType = this.localService.get('CustomerType');
  //   let object;
  //   if (customerType == 'Customer') {
  //     object = { "status": "Delivered" };
  //   }
  //   else {
  //     let staffData: any = this.localService.get('StaffData');
  //     // //console.log('Staff Data:', staffData);
  //     let staffDataParse = JSON.parse(staffData);
  //     let staffRoomNo = staffDataParse.room_no;
  //     // //console.log('Staff Room No:', staffRoomNo)
  //     let hierarchy: any = this.localService.get('hierarchy');
  //     let hierarchyParse = JSON.parse(hierarchy)
  //     let sequence = hierarchyParse?.sequence;
  //     // //console.log('Hierarchy Sequence:', sequence);
  //     let department = hierarchyParse?.department;
  //     // //console.log('Hierarchy Department:', department);
  //     // Newly added - parentId
  //     this.at_desk = staffDataParse?.at_desk;
  //     if (hierarchy.department == '') {
  //       object = {
  //         "status": "Delivered",
  //         // "sequence": sequence
  //       };
  //     }
  //     // Newly added - parentId
  //     // else if (sequence == 2) {
  //     else if (this.at_desk) {
  //       object = {
  //         "status": "Delivered",
  //         "service.category": department,
  //         "room_no": staffRoomNo
  //       };
  //     }
  //     else {
  //       // what staff? -- higher level staffs but having department
  //       if (staffRoomNo.length > 0) {
  //         object = {
  //           "status": "Delivered",
  //           "service.category": department,
  //           // "sequence": sequence,
  //           "room_no": staffRoomNo,
  //           "staff_id": Number(this.localService.get('UserId'))
  //         };
  //       } else {
  //         object = {
  //           "status": "Delivered",
  //           "service.category": department,
  //           // "sequence": sequence,
  //           "staff_id": Number(this.localService.get('UserId'))
  //         }
  //       }
  //     }
  //   }
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": object,
  //       "pagination": false,
  //       "sorting": true,
  //       "sortingDetails": {
  //         "id": -1
  //       }
  //     }
  //   }
  //   this.taskManagementService.getAllTask(requestBody).subscribe({
  //     next: (response) => {
  //       if (response?.success) {
  //         this.deliveredTasks = response.result.data;
  //         //console.log('Delivered Tasks:', this.deliveredTasks)
  //         this.allDeliveredTasks = response.result.data; //For pagination
  //         this.totalDeliveredTasks = this.deliveredTasks.length;
  //         //console.log('Total  Tasks:', this.totalDeliveredTasks);
  //         this.totalPages = Math.ceil(this.totalDeliveredTasks / this.pageSize);
  //         //console.log('Total Pages:', this.totalPages);
  //         this.updatePaginatedDeliveredTasks(); // Sets first page
  //       } else {
  //         //console.error('No tasks found:', response?.message);
  //       }
  //     },
  //     error: (err) => {
  //       //console.error('API Error:', err);
  //     }
  //   });
  // }
  // Newly added for getting room number based on label
  // getCustomerMemberId(hotelId: any): Promise<any> {
  getCustomerMemberId(memberId) {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            //  id: hotelId 
            "customer_member_id": memberId
          }
        }
      };
      this.hotelListService.getSignupAllCustomers(requestBody).subscribe({
        next: (res) => {
          if (res && res.result.data.length > 0) {
            const customer = res.result.data[0];
            resolve(this.memberId);
          } else {
            reject("No customer found");
          }
        },
        error: (err) => {
          reject(err);
        }
      });
    });
  }
  // Hits task api
  getAllDeliveredTask() {
    this.customerType = this.localService.get("CustomerType");
    let memberId = this.member_id;
    if (this.customerType === "Customer") {
      this.callDeliveredTaskApi({
        status: "Completed",
        member_id: memberId
      });
    } else {
      this.getCustomerDataForDelivered(memberId);
    }
  }
  // Gets customer data based on member id
  getCustomerDataForDelivered(memberId) {
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": { "customer_member_id": memberId }
      }
    };
    this.hotelListService.getSignupAllCustomers(requestBody).subscribe((res) => {
      if (res && res.result.data.length > 0) {
        const customer = res.result.data[0];
        if (customer && customer.settings?.room_range) {
          this.customerSettings = customer.settings;
          this.mapStaffRooms(customer.settings.room_range);
          this.prepareAndCallDeliveredTaskApi();
        }
      }
    });
  }
  // Gets room no based on label of staff from customer(hotel) settings
  mapStaffRooms(roomRange) {
    let staffData = this.localService.get("StaffData");
    let staffDataParse = JSON.parse(staffData);
    let staffRoomNo = staffDataParse.room_no;
    let finalRoomArray = [];
    staffRoomNo.forEach((staff) => {
      const matched = roomRange.find((r) => r.label === staff.label);
      if (matched) {
        finalRoomArray.push(`${matched.startRoom}-${matched.endRoom}`);
      }
    });
    this.labelRoomArray = finalRoomArray;
  }
  // Prepares object and hits task api
  /* prepareAndCallDeliveredTaskApi() {
    let hierarchy: any = this.localService.get('hierarchy');
    let hierarchyParse = JSON.parse(hierarchy);
    // Newly added & commented for combine - started
    // let department = hierarchyParse?.department;
    let department = hierarchyParse?.map((item: any) => item.department);
    // console.log('Staff department(Staff delivered):', department);
    // Ended
    let staffData: any = this.localService.get('StaffData');
    let staffDataParse = JSON.parse(staffData);
    this.at_desk = staffDataParse?.at_desk;
    let object: any = { status: "Completed" };
    // Newly added for delivered
    let baseStaffIds: number[] = [];
    const storedIds = this.localService.get('baseStaffIds');
    // console.log('Stored Base Staff Ids:', storedIds);
    if (storedIds) {
      try {
        baseStaffIds = JSON.parse(storedIds);  // works if stored properly
      } catch {
        // fallback: maybe it was stored as "389, 390"
        baseStaffIds = storedIds.split(',').map((id: string) => Number(id.trim()));
      }
    }
    // console.log('Base Staff Ids:', baseStaffIds);
    // Convert labelRoomArray into a final room list
    // Newly added
    // this.labelRoomArray = ['1-100'];
    let roomList: string[] = [];
    const expandAlphaRange = (start: string, end: string): string[] => {
      const result: string[] = [];
      const toNumber = (str: string) => {
        let n = 0;
        for (let i = 0; i < str.length; i++) {
          n = n * 26 + (str.charCodeAt(i) - 65 + 1);
        }
        return n;
      };
      const toLetters = (num: number) => {
        let s = '';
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
    this.labelRoomArray.forEach((room: any) => {
      const value = String(room).trim();
      const alphaNumericRange = value.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)$/);
      if (alphaNumericRange) {
        const start = alphaNumericRange[1];
        const end = alphaNumericRange[2];
        // Numeric range: "1-100"
        if (!isNaN(Number(start)) && !isNaN(Number(end))) {
          for (let i = Number(start); i <= Number(end); i++) {
            roomList.push(String(i));
          }
        }
        // Numeric prefix + single-letter suffix: "1A-1Z"
        else if (/^\d+[A-Z]+$/i.test(start) && /^\d+[A-Z]+$/i.test(end)) {
          const prefix = start.match(/^\d+/)![0];
          const startSuffix = start.slice(prefix.length);
          const endSuffix = end.slice(prefix.length);
          roomList.push(
            ...expandAlphaRange(startSuffix.toUpperCase(), endSuffix.toUpperCase()).map(
              suffix => `${prefix}${suffix}`
            )
          );
        }
        // Letter prefix + numeric suffix: "A1-A5"
        else if (/^[A-Z]+\d+$/i.test(start) && /^[A-Z]+\d+$/i.test(end)) {
          const prefix = start.match(/^[A-Z]+/i)![0];
          const startNum = parseInt(start.slice(prefix.length));
          const endNum = parseInt(end.slice(prefix.length));
          for (let i = startNum; i <= endNum; i++) {
            roomList.push(`${prefix}${i}`);
          }
        }
        // Pure alphabetic range: "AA-AZ"
        else if (/^[A-Z]+$/i.test(start) && /^[A-Z]+$/i.test(end)) {
          roomList.push(...expandAlphaRange(start.toUpperCase(), end.toUpperCase()));
        }
        // Fallback: treat as single string
        else {
          roomList.push(value);
        }
      } else {
        roomList.push(value); // single room
      }
    });
    this.labelRoomArray = roomList;
    // console.log('Room Number:', this.labelRoomArray);
    // console.log('Base Staff Ids before FO desk check:', baseStaffIds);
    // Ended
    if (this.at_desk) {
      object = {
        status: "Completed",
        room_no: this.labelRoomArray,
        member_id: this.member_id,
        assigned_staff_id: baseStaffIds
        // "service.category": department,
      };
    } else {
      if (this.labelRoomArray.length > 0) {
        object = {
          status: "Completed",
          room_no: this.labelRoomArray,
          member_id: this.member_id,
          assigned_staff_id: baseStaffIds
          // "service.category": department,
          // staff_id: Number(this.localService.get('UserId')),
        };
      } else {
        object = {
          status: "Completed",
          member_id: this.member_id,
          assigned_staff_id: baseStaffIds
          // "service.category": department,
          // staff_id: Number(this.localService.get('UserId')),
        };
      }
    }
    // this.callDeliveredTaskApi(object);
    // Newly added & commented for combine - started
    // If FO department, add the desk staff ID dynamically
    // if (department === "FO" || department === 'Select') {
    //   this.getFoDeskStaff(department).subscribe({
    //     next: (deskStaffId: number | null) => {
    //       if (deskStaffId) {
    //         baseStaffIds.push(deskStaffId);
    //         object.assigned_staff_id = [...new Set(baseStaffIds)]; // avoid duplicates
    //       }
    //       this.callDeliveredTaskApi(object);
    //     },
    //     error: () => {
    //       // fallback even if FO desk fetch fails
    //       this.callDeliveredTaskApi(object);
    //     }
    //   });
    // }
    if (Array.isArray(department) && (department.includes('FO') || department.includes('Select'))) {
      // If 'FO' or 'Select' exists in the array
      this.getFoDeskStaff(department).subscribe({
        next: (deskStaffIds: number[]) => {
          if (deskStaffIds) {
            // baseStaffIds.push(deskStaffId);
            // object.assigned_staff_id = [...new Set(baseStaffIds)]; // avoid duplicates
            baseStaffIds.push(...deskStaffIds);
            baseStaffIds = [...new Set(baseStaffIds)];
          }
          this.callDeliveredTaskApi(object);
        },
        error: () => {
          // fallback even if FO desk fetch fails
          this.callDeliveredTaskApi(object);
        }
      });
    }
    // Ended
    else {
      this.callDeliveredTaskApi(object);
    }
  } */
  prepareAndCallDeliveredTaskApi() {
    const hierarchy = this.localService.get("hierarchy");
    const hierarchyParse = JSON.parse(hierarchy || "[]");
    const department = hierarchyParse?.map((item) => item.department);
    const staffData = this.localService.get("StaffData");
    const staffDataParse = JSON.parse(staffData || "{}");
    this.at_desk = staffDataParse?.at_desk;
    let object = { status: "Completed" };
    let baseStaffIds = [];
    const storedIds = this.localService.get("baseStaffIds");
    if (storedIds) {
      try {
        baseStaffIds = JSON.parse(storedIds);
      } catch {
        baseStaffIds = String(storedIds).split(",").map((id) => Number(id.trim()));
      }
    }
    if (this.at_desk && staffDataParse?.staff_id) {
      const currentStaffId = Number(staffDataParse.staff_id);
      if (!baseStaffIds.includes(currentStaffId)) {
        baseStaffIds.push(currentStaffId);
      }
    }
    baseStaffIds = baseStaffIds.filter((id) => !!id);
    baseStaffIds = [...new Set(baseStaffIds)];
    this.getAtDeskStaffIds().then((atDeskStaffIds) => {
      baseStaffIds.push(...atDeskStaffIds);
      baseStaffIds = baseStaffIds.filter((id) => !!id);
      baseStaffIds = [...new Set(baseStaffIds)];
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
            const rem = (num - 1) % 26;
            s = String.fromCharCode(65 + rem) + s;
            num = Math.floor((num - 1) / 26);
          }
          return s;
        };
        const startNum = toNumber(start.toUpperCase());
        const endNum = toNumber(end.toUpperCase());
        for (let i = startNum; i <= endNum; i++)
          result.push(toLetters(i));
        return result;
      };
      (this.labelRoomArray || []).forEach((room) => {
        const value = String(room).trim();
        const alphaNumericRange = value.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)$/);
        if (alphaNumericRange) {
          const start = alphaNumericRange[1];
          const end = alphaNumericRange[2];
          if (!isNaN(Number(start)) && !isNaN(Number(end))) {
            for (let i = Number(start); i <= Number(end); i++)
              roomList.push(String(i));
          } else if (/^\d+[A-Z]+$/i.test(start) && /^\d+[A-Z]+$/i.test(end)) {
            const prefix = start.match(/^\d+/)[0];
            const startSuffix = start.slice(prefix.length);
            const endSuffix = end.slice(prefix.length);
            roomList.push(...expandAlphaRange(startSuffix.toUpperCase(), endSuffix.toUpperCase()).map((suf) => `${prefix}${suf}`));
          } else if (/^[A-Z]+\d+$/i.test(start) && /^[A-Z]+\d+$/i.test(end)) {
            const prefix = start.match(/^[A-Z]+/i)[0];
            const sNum = parseInt(start.slice(prefix.length));
            const eNum = parseInt(end.slice(prefix.length));
            for (let i = sNum; i <= eNum; i++)
              roomList.push(`${prefix}${i}`);
          } else if (/^[A-Z]+$/i.test(start) && /^[A-Z]+$/i.test(end)) {
            roomList.push(...expandAlphaRange(start.toUpperCase(), end.toUpperCase()));
          } else {
            roomList.push(value);
          }
        } else {
          roomList.push(value);
        }
      });
      const labelOption = this.customerSettings?.label_option;
      const customLabels = this.customerSettings?.custom_labels || {};
      if (labelOption === "different") {
        roomList = roomList.map((roomNum) => {
          const customVal = customLabels[roomNum];
          return customVal && customVal.trim() ? customVal.trim() : roomNum;
        });
      }
      this.labelRoomArray = roomList;
      if (this.at_desk) {
        object = {
          status: "Completed",
          room_no: this.labelRoomArray,
          member_id: this.member_id,
          assigned_staff_id: baseStaffIds
        };
      } else {
        object = {
          status: "Completed",
          member_id: this.member_id,
          assigned_staff_id: baseStaffIds
        };
        if (this.labelRoomArray.length > 0)
          object.room_no = this.labelRoomArray;
      }
      this.deliveredTasks = [];
      this.allDeliveredTasks = [];
      this.totalDeliveredTasks = 0;
      this.totalPages = 0;
      const findObject = shouldFilterByCategory(department) ? __spreadProps(__spreadValues({}, object), { "service.category": department }) : __spreadValues({}, object);
      this.callDeliveredTaskApi(findObject);
      if (this.selfStaffId) {
        const selfObj = {
          status: "Completed",
          member_id: this.member_id,
          assigned_staff_id: this.selfStaffId
        };
        const selfFindObject = shouldFilterByCategory(department) ? __spreadProps(__spreadValues({}, selfObj), { "service.category": department }) : __spreadValues({}, selfObj);
        this.callDeliveredTaskApi(selfFindObject);
      }
      if (baseStaffIds.length > 0) {
        const belowStaffObj = {
          status: "Completed",
          member_id: this.member_id,
          assigned_staff_id: baseStaffIds
        };
        const belowStaffFindObject = shouldFilterByCategory(department) ? __spreadProps(__spreadValues({}, belowStaffObj), { "service.category": department }) : __spreadValues({}, belowStaffObj);
        this.callDeliveredTaskApi(belowStaffFindObject);
      }
    });
  }
  // Get all at_desk staff IDs based on hierarchy (similar to baseStaffIds)
  getAtDeskStaffIds() {
    return new Promise((resolve) => {
      if (this.customerType !== "Staff") {
        resolve([]);
        return;
      }
      const hierarchy = this.localService.get("hierarchy");
      const hierarchyParse = JSON.parse(hierarchy || "[]");
      const department = hierarchyParse?.map((item) => item.department);
      const staffData = this.localService.get("StaffData");
      const staffDataParse = JSON.parse(staffData || "{}");
      const staffId = Number(staffDataParse?.staff_id);
      const memberId = this.member_id;
      if (!staffId || !memberId) {
        resolve([]);
        return;
      }
      const find = (Array.isArray(department) ? !department.includes("Default") : department !== "Default" && !!department) ? { member_id: memberId, "hierarchy.department": department } : { member_id: memberId };
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find
        }
      };
      this.taskManagementService.getAllStaves(requestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp.status_code === 200) {
          const allStaff = resp.result.data;
          const atDeskStaffIds = [];
          const loggedInStaff = allStaff.find((s) => s.id === staffId);
          if (loggedInStaff && loggedInStaff.at_desk === true) {
            atDeskStaffIds.push(loggedInStaff.id);
          }
          const traverse = (currentId) => {
            const children = allStaff.filter((s) => Array.isArray(s.higher_level_officer) && s.higher_level_officer.some((officer) => officer?.id === currentId));
            children.forEach((child) => {
              if (child.at_desk === true && !atDeskStaffIds.includes(child.id)) {
                atDeskStaffIds.push(child.id);
              }
              traverse(child.id);
            });
          };
          traverse(staffId);
          resolve(atDeskStaffIds);
        } else {
          resolve([]);
        }
      }, (err) => {
        resolve([]);
      });
    });
  }
  getFoDeskStaff(department) {
    return new Observable((observer) => {
      const findObject = {
        "hierarchy.department": department,
        "at_desk": true,
        "member_id": this.member_id
        // "higher_level_officer.id": ,
        // "room_no": this.labelRoomArray,
      };
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: { find: findObject }
      };
      this.taskManagementService.getAllStaves(requestBody).subscribe({
        next: (resp) => {
          if (resp?.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
            const deskStaffIds = resp.result.data.map((staff) => staff.id);
            observer.next(deskStaffIds);
          } else {
            observer.next([]);
          }
          observer.complete();
        },
        error: (err) => {
          console.error("Error fetching FO desk staff:", err);
          observer.next([]);
          observer.complete();
        }
      });
    });
  }
  // Final call for api
  // callDeliveredTaskApi(findObject: any) {
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": findObject,
  //       "pagination": false,
  //       "sorting": true,
  //       "sortingDetails": { id: -1 }
  //     }
  //   };
  //   this.taskManagementService.getAllTask(requestBody).subscribe({
  //     next: (response) => {
  //       if (response?.success) {
  //         this.deliveredTasks = response.result.data;
  //         this.allDeliveredTasks = response.result.data; // For pagination
  //         this.totalDeliveredTasks = this.deliveredTasks.length;
  //         this.totalPages = Math.ceil(this.totalDeliveredTasks / this.pageSize);
  //         this.updatePaginatedDeliveredTasks(); // Sets first page
  //       }
  //     },
  //     error: (err) => {
  //       console.error('Delivered API Error:', err);
  //     }
  //   });
  // }
  /*  callDeliveredTaskApi(findObject: any) {
     let requestBody = {
       domain_name: DOMAIN_NAME,
       user_id: USER_ID,
       extras: {
         find: findObject,
         pagination: false,
         sorting: true,
         sortingDetails: { id: -1 }
       }
     };
     this.taskManagementService.getAllTask(requestBody).subscribe({
       next: (response) => {
         if (response?.success) {
           const tasks = response.result.data || [];
           if (tasks.length === 0) {
             this.allDeliveredTasks = [];
             this.deliveredTasks = [];
             this.totalDeliveredTasks = 0;
             this.totalPages = 0;
             return;
           }
           let updatedTasks: any[] = [];
           let completedCount = 0;
           tasks.forEach((task: any) => {
             // console.log('Id:', task.id);
             const ratingRequestBody = {
               domain_name: DOMAIN_NAME,
               user_id: USER_ID,
               extras: {
                 find: {
                   task_id: task.id,
                   member_id: this.member_id
                 },
                 pagination: false,
                 sorting: true,
                 sortingDetails: { id: -1 }
               }
             };
             this.taskManagementService.getAllRatings(ratingRequestBody).subscribe({
               next: (ratingResponse) => {
                 if (ratingResponse?.success && ratingResponse.result.data.length > 0) {
                   task.rating = ratingResponse.result.data[0].rating;
                 } else {
                   task.rating = 0; // default if no rating
                 }
                 updatedTasks.push(task);
                 completedCount++;
                 // Once all rating calls are finished
                 if (completedCount === tasks.length) {
                   this.allDeliveredTasks = updatedTasks;
                   this.deliveredTasks = [...updatedTasks];
                   this.totalDeliveredTasks = this.deliveredTasks.length;
                   this.totalPages = Math.ceil(this.totalDeliveredTasks / this.pageSize);
                   this.updatePaginatedDeliveredTasks();
                 }
               },
               error: (err) => {
                 console.error("Delivered Ratings API Error:", err);
                 task.rating = 0;
                 updatedTasks.push(task);
                 completedCount++;
                 if (completedCount === tasks.length) {
                   this.allDeliveredTasks = updatedTasks;
                   this.deliveredTasks = [...updatedTasks];
                   this.totalDeliveredTasks = this.deliveredTasks.length;
                   this.totalPages = Math.ceil(this.totalDeliveredTasks / this.pageSize);
                   this.updatePaginatedDeliveredTasks();
                 }
               }
             });
           });
         }
       },
       error: (err) => {
         console.error("Delivered API Error:", err);
       }
     });
   } */
  callDeliveredTaskApi(findObject) {
    this.isLoading = true;
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: findObject,
        pagination: false,
        sorting: true,
        sortingDetails: { id: -1 }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (response?.success) {
          const tasks = response.result.data || [];
          if (tasks.length === 0) {
            this.isLoading = false;
            return;
          }
          const taskMap = /* @__PURE__ */ new Map();
          if (this.deliveredTasks && this.deliveredTasks.length > 0) {
            this.deliveredTasks.forEach((t) => taskMap.set(t.id, t));
          }
          let updatedTasks = [];
          let completedCount = 0;
          tasks.forEach((task) => {
            const ratingRequestBody = {
              domain_name: DOMAIN_NAME,
              user_id: USER_ID,
              extras: {
                find: {
                  task_id: task.id,
                  member_id: this.member_id
                },
                pagination: false,
                sorting: true,
                sortingDetails: { id: -1 }
              }
            };
            this.taskManagementService.getAllRatings(ratingRequestBody).subscribe({
              next: (ratingResponse) => {
                task.rating = ratingResponse?.success && ratingResponse.result.data.length > 0 ? ratingResponse.result.data[0].rating : 0;
                updatedTasks.push(task);
                completedCount++;
                if (completedCount === tasks.length) {
                  [...updatedTasks].forEach((t) => taskMap.set(t.id, t));
                  const dedupedTasks = Array.from(taskMap.values());
                  this.deliveredTasks = [...dedupedTasks];
                  this.sortDeliveredTasksByMostRecent();
                  this.totalDeliveredTasks = this.deliveredTasks.length;
                  this.totalPages = Math.ceil(this.totalDeliveredTasks / this.pageSize);
                  this.updatePaginatedDeliveredTasks();
                  this.isLoading = false;
                }
              },
              error: (err) => {
                console.error("Delivered Ratings API Error:", err);
                task.rating = 0;
                updatedTasks.push(task);
                completedCount++;
                if (completedCount === tasks.length) {
                  [...updatedTasks].forEach((t) => taskMap.set(t.id, t));
                  const dedupedTasks = Array.from(taskMap.values());
                  this.deliveredTasks = [...dedupedTasks];
                  this.sortDeliveredTasksByMostRecent();
                  this.totalDeliveredTasks = this.deliveredTasks.length;
                  this.totalPages = Math.ceil(this.totalDeliveredTasks / this.pageSize);
                  this.updatePaginatedDeliveredTasks();
                  this.isLoading = false;
                }
              }
            });
          });
        }
      },
      error: (err) => {
        console.error("Delivered API Error:", err);
        this.isLoading = false;
      }
    });
  }
  // Ensure newest staff-completed tasks appear first
  sortDeliveredTasksByMostRecent() {
    if (!Array.isArray(this.deliveredTasks))
      return;
    this.deliveredTasks.sort((a, b) => {
      const aTime = a?.delivered_time ? new Date(a.delivered_time).getTime() : (/* @__PURE__ */ new Date(`${a?.order_date || ""} ${a?.order_time || ""}`)).getTime();
      const bTime = b?.delivered_time ? new Date(b.delivered_time).getTime() : (/* @__PURE__ */ new Date(`${b?.order_date || ""} ${b?.order_time || ""}`)).getTime();
      return bTime - aTime;
    });
  }
  // updatePaginatedDeliveredTasks() {
  //   const startIndex = (this.currentPage - 1) * this.pageSize;
  //   const endIndex = startIndex + this.pageSize;
  //   this.allDeliveredTasks = this.deliveredTasks.slice(startIndex, endIndex);
  // }
  updatePaginatedDeliveredTasks() {
    const searchTerm = (this.searchRoomNo || "").trim().toLowerCase();
    const filtered = searchTerm ? this.deliveredTasks.filter((task) => (
      // task.room_no?.toString().toLowerCase().includes(searchTerm)
      task.room_no?.toString().toLowerCase().startsWith(searchTerm) || (task.guest_name || task.task_created_by)?.toString().toLowerCase().startsWith(searchTerm)
    )) : this.deliveredTasks;
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allDeliveredTasks = filtered.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedDeliveredTasks();
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedDeliveredTasks();
    }
  }
  // Ratings function
  getStarArray(rating) {
    return Array(5).fill(false).map((_, i) => i < rating);
  }
  refreshData() {
    this.getAllDeliveredTask();
  }
  navigateToTimeline(taskId) {
    this.router.navigate(["/timeline", taskId]);
  }
  // Newly added - Menu
  viewMenu(task) {
    if (task && task.pms_order_summary?.items) {
      this.selectedMenuItems = task.pms_order_summary.items;
      this.selectedTotalAmount = task.pms_order_summary.totalAmount;
      this.selectedMenuRoom = task.room_no;
      this.isMenuModalOpen = true;
    } else {
      console.warn("No menu items found for this task.");
      this.selectedMenuItems = [];
      this.selectedTotalAmount = 0;
      this.selectedMenuRoom = task.room_no || "N/A";
      this.isMenuModalOpen = true;
    }
  }
  closeMenuModal() {
    this.isMenuModalOpen = false;
    this.selectedMenuItems = [];
    this.selectedTotalAmount = 0;
    this.selectedMenuRoom = "";
  }
  // Newly added - Help Service
  openHelpServiceModal(task) {
    this.selectedHelpServiceTask = task;
    this.isHelpServiceModalOpen = true;
  }
  closeHelpServiceModal() {
    this.isHelpServiceModalOpen = false;
    this.selectedHelpServiceTask = null;
  }
  filterByValue(term) {
    this.searchRoomNo = term.trim().toLowerCase();
    if (!term || term.trim() === "") {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.allDeliveredTasks = this.deliveredTasks.slice(startIndex, endIndex);
      this.totalDeliveredTasks = this.deliveredTasks.length;
      this.totalPages = Math.ceil(this.totalDeliveredTasks / this.pageSize);
    } else {
      const searchTerm = term.trim().toLowerCase();
      const filtered = this.deliveredTasks.filter((task) => {
        const roomValue = task.room_no?.toString().trim().toLowerCase();
        const guestValue = (task.guest_name || task.task_created_by)?.toString().trim().toLowerCase();
        const roomMatch = roomValue?.startsWith(searchTerm);
        const guestMatch = guestValue?.startsWith(searchTerm);
        return roomMatch || guestMatch;
      });
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.allDeliveredTasks = filtered.slice(startIndex, endIndex);
      this.totalDeliveredTasks = filtered.length;
      this.totalPages = Math.ceil(filtered.length / this.pageSize);
    }
  }
  static \u0275fac = function StaffDeliveredComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StaffDeliveredComponent)(\u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(HotelListService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StaffDeliveredComponent, selectors: [["app-staff-delivered"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 5, vars: 5, consts: [["noItems", ""], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "delivered-table table", 4, "ngIf"], ["class", "pagination-container", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top: 0; left: 0; width: 100%; z-index: 9999;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center", "style", "\n        position: fixed;\n        inset: 0;\n        background: rgba(0,0,0,0.45);\n        z-index: 1050;\n     ", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "delivered-table", "table"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["colspan", "10", 1, "text-center", "text-muted"], [2, "cursor", "pointer", 3, "click"], [2, "color", "#30A75F", "background-color", "#c2f2cd", "border-radius", "50px", "padding", "4px 12px", "font-weight", "500", "font-size", "12px", "text-align", "center", "display", "inline-block"], ["style", "color: #545460; border: none !important; cursor: pointer; text-decoration: underline;", 3, "click", 4, "ngIf"], [2, "color", "#545460", "border", "none !important", "cursor", "pointer", "text-decoration", "underline", 3, "click"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], [1, "d-flex", "justify-content-center", "align-items-center", "staff-modal", 2, "height", "100vh", "background", "rgba(0,0,0,0.5)", "position", "fixed", "top", "0", "left", "0", "width", "100%", "z-index", "9999"], [1, "bg-white", "p-4", "rounded", 2, "width", "35%", "border-radius", "20px"], [1, "fw-bold", "mb-4", 2, "font-size", "18px"], [4, "ngIf", "ngIfElse"], [1, "mt-4", "text-center"], [1, "btn", "fw-bold", "w-100", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click"], [1, "table", "table-bordered", "text-center", 2, "font-size", "14px", "background-color", "white"], [1, "text-end", "fw-bold", "mt-3", 2, "font-size", "15px"], [2, "color", "#800020"], [1, "text-center", "text-muted", "fw-semibold", "mt-3"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.45)", "z-index", "1050"], [2, "width", "400px", "background", "#ffffff", "border-radius", "12px", "box-shadow", "0 6px 18px rgba(0,0,0,0.15)", "font-family", "'Poppins', sans-serif", "animation", "fadeIn 0.25s ease"], [2, "background-color", "#800020", "color", "#fff", "padding", "10px 16px", "display", "flex", "justify-content", "space-between", "align-items", "center"], [2, "margin", "0", "font-weight", "600", "font-size", "16px"], [2, "background", "transparent", "border", "none", "color", "#fff", "font-size", "20px", "cursor", "pointer", "line-height", "1", 3, "click"], [2, "padding", "14px 18px", "color", "#333", "font-size", "14px", "line-height", "1.5"], [2, "margin-bottom", "4px"], [2, "margin-top", "6px"], [2, "margin-top", "3px", "font-size", "13.5px", "color", "#444", "white-space", "pre-wrap", "word-wrap", "break-word"], [2, "border-top", "1px solid #eee", "padding", "8px 0", "display", "flex", "justify-content", "center", "background", "#fafafa"], ["onmouseover", "this.style.backgroundColor='#a52a3d'", "onmouseout", "this.style.backgroundColor='#800020'", 2, "background-color", "#800020", "color", "white", "border", "none", "border-radius", "6px", "padding", "5px 26px", "font-size", "13.5px", "font-weight", "500", "transition", "all 0.3s ease", 3, "click"]], template: function StaffDeliveredComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, StaffDeliveredComponent_div_0_Template, 7, 0, "div", 1)(1, StaffDeliveredComponent_table_1_Template, 25, 2, "table", 2)(2, StaffDeliveredComponent_div_2_Template, 6, 3, "div", 3)(3, StaffDeliveredComponent_div_3_Template, 10, 3, "div", 4)(4, StaffDeliveredComponent_div_4_Template, 21, 2, "div", 5);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isMenuModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isHelpServiceModalOpen);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, CurrencyPipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.delivered-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6 !important;\n  border-right: 1px solid #dee2e6 !important;\n}\n.delivered-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #F2F2F2;\n  color: #800020;\n  text-align: center;\n  font-size: 14px;\n  border: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n}\n.delivered-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6;\n  border-right: 1px solid #dee2e6;\n}\n.delivered-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 13px;\n  text-align: center;\n  border-top: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n  font-weight: 600;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: end;\n  align-items: center;\n  gap: 8px;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=staff-delivered.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StaffDeliveredComponent, { className: "StaffDeliveredComponent", filePath: "src\\app\\task-management\\staff-delivered\\staff-delivered.component.ts", lineNumber: 21 });
})();

// src/app/task-management/cancelled/cancelled.component.ts
function CancelledComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "div", 8)(3, "span", 9);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 10);
    \u0275\u0275text(6, "Loading tasks...");
    \u0275\u0275elementEnd()()();
  }
}
function CancelledComponent_table_1_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 14);
    \u0275\u0275text(2, "No guest tasks found");
    \u0275\u0275elementEnd()();
  }
}
function CancelledComponent_table_1_tr_20_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const task_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", task_r2 == null ? null : task_r2.checkout_status, ")");
  }
}
function CancelledComponent_table_1_tr_20_button_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function CancelledComponent_table_1_tr_20_button_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openHelpServiceModal(task_r2));
    });
    \u0275\u0275text(1, " View Details ");
    \u0275\u0275elementEnd();
  }
}
function CancelledComponent_table_1_tr_20_button_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function CancelledComponent_table_1_tr_20_button_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const task_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.viewMenu(task_r2));
    });
    \u0275\u0275text(1, "View Menu ");
    \u0275\u0275elementEnd();
  }
}
function CancelledComponent_table_1_tr_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 15);
    \u0275\u0275listener("click", function CancelledComponent_table_1_tr_20_Template_td_click_1_listener() {
      const task_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.navigateToTimeline(task_r2.id));
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275template(7, CancelledComponent_table_1_tr_20_span_7_Template, 2, 1, "span", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td")(16, "div", 16);
    \u0275\u0275text(17, " Cancelled ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td");
    \u0275\u0275template(19, CancelledComponent_table_1_tr_20_button_19_Template, 2, 0, "button", 17)(20, CancelledComponent_table_1_tr_20_button_20_Template, 2, 0, "button", 17);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const task_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.guest_name || task_r2.task_created_by);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.room_no);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(task_r2.service.service_name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", task_r2.service.belongs_to === "Late checkout");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((task_r2.service == null ? null : task_r2.service.quantity) || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 9, task_r2.order_date, "dd-MM-yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(task_r2.order_time);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Help Service");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (ctx_r2.customerType == "Staff" || ctx_r2.customerType == "Customer") && (task_r2 == null ? null : task_r2.service == null ? null : task_r2.service.belongs_to) === "Menu Ordering");
  }
}
function CancelledComponent_table_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "table", 11)(1, "thead")(2, "tr")(3, "th");
    \u0275\u0275text(4, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Room No");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Service");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th");
    \u0275\u0275text(12, "Service Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Service Time");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275template(19, CancelledComponent_table_1_tr_19_Template, 3, 0, "tr", 12)(20, CancelledComponent_table_1_tr_20_Template, 21, 12, "tr", 13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(19);
    \u0275\u0275property("ngIf", !ctx_r2.allCancelledTasks || ctx_r2.allCancelledTasks.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.allCancelledTasks);
  }
}
function CancelledComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "button", 20);
    \u0275\u0275listener("click", function CancelledComponent_div_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.previousPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 21);
    \u0275\u0275twoWayListener("ngModelChange", function CancelledComponent_div_2_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.currentPage, $event) || (ctx_r2.currentPage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 20);
    \u0275\u0275listener("click", function CancelledComponent_div_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nextPage());
    });
    \u0275\u0275text(5, " Next ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === 1);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.currentPage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.currentPage === ctx_r2.totalPages);
  }
}
function CancelledComponent_div_3_div_4_tr_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.itemName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 3, item_r8.price + item_r8.tax, "INR"));
  }
}
function CancelledComponent_div_3_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "table", 28)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Item Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Price");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "tbody");
    \u0275\u0275template(11, CancelledComponent_div_3_div_4_tr_11_Template, 8, 6, "tr", 13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 29);
    \u0275\u0275text(13, " Total Amount: ");
    \u0275\u0275elementStart(14, "span", 30);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "currency");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275property("ngForOf", ctx_r2.selectedMenuItems);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 2, ctx_r2.selectedTotalAmount, "INR"));
  }
}
function CancelledComponent_div_3_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 31);
    \u0275\u0275text(1, "No items found");
    \u0275\u0275elementEnd();
  }
}
function CancelledComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23)(2, "h5", 24);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, CancelledComponent_div_3_div_4_Template, 17, 5, "div", 25)(5, CancelledComponent_div_3_ng_template_5_Template, 2, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(7, "div", 26)(8, "button", 27);
    \u0275\u0275listener("click", function CancelledComponent_div_3_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeMenuModal());
    });
    \u0275\u0275text(9, "Close");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const noItems_r9 = \u0275\u0275reference(6);
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Room No: ", ctx_r2.selectedMenuRoom, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.selectedMenuItems && ctx_r2.selectedMenuItems.length > 0)("ngIfElse", noItems_r9);
  }
}
function CancelledComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 32)(1, "div", 33)(2, "div", 34)(3, "h5", 35);
    \u0275\u0275text(4, "Help Service Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 36);
    \u0275\u0275listener("click", function CancelledComponent_div_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(6, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 37)(8, "div", 38)(9, "strong", 30);
    \u0275\u0275text(10, "Guest:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 39)(14, "strong", 30);
    \u0275\u0275text(15, "Description:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 40);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 41)(19, "button", 42);
    \u0275\u0275listener("click", function CancelledComponent_div_4_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeHelpServiceModal());
    });
    \u0275\u0275text(20, " Close ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate((ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.guest_name) || (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.task_created_by));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (ctx_r2.selectedHelpServiceTask == null ? null : ctx_r2.selectedHelpServiceTask.help_remarks) || "No description provided", " ");
  }
}
var CancelledComponent = class _CancelledComponent {
  localService;
  taskManagementService;
  alertsService;
  router;
  hotelListService;
  // Delivered orders data
  // deliveredOrders = [
  //   {
  //     name: 'John Doe',
  //     roomNo: '101',
  //     service: 'Room Cleaning',
  //     orderTime: '10:30 AM',
  //     deliveredTime: '10:40 AM',
  //     assignedStaff: 'Alice',
  //     rating: 5
  //   },
  //   {
  //     name: 'Emily Smith',
  //     roomNo: '203',
  //     service: 'Laundry',
  //     orderTime: '11:15 AM',
  //     deliveredTime: '11:25 AM',
  //     assignedStaff: 'Bob',
  //     rating: 4
  //   },
  //   {
  //     name: 'Michael Johnson',
  //     roomNo: '305',
  //     service: 'Food Delivery',
  //     orderTime: '12:00 PM',
  //     deliveredTime: '12:10 PM',
  //     assignedStaff: 'Charlie',
  //     rating: 3
  //   },
  //   {
  //     name: 'Sarah Williams',
  //     roomNo: '110',
  //     service: 'Towel Replacement',
  //     orderTime: '09:45 AM',
  //     deliveredTime: '09:55 AM',
  //     assignedStaff: 'Diana',
  //     rating: 4
  //   },
  //   {
  //     name: 'David Brown',
  //     roomNo: '409',
  //     service: 'Room Cleaning',
  //     orderTime: '01:10 PM',
  //     deliveredTime: '01:25 PM',
  //     assignedStaff: 'Ethan',
  //     rating: 2
  //   },
  //   {
  //     name: 'Laura Garcia',
  //     roomNo: '512',
  //     service: 'Mini Bar Restock',
  //     orderTime: '02:30 PM',
  //     deliveredTime: '02:40 PM',
  //     assignedStaff: 'Fiona',
  //     rating: 3
  //   },
  //   {
  //     name: 'James Martinez',
  //     roomNo: '603',
  //     service: 'Food Delivery',
  //     orderTime: '03:00 PM',
  //     deliveredTime: '03:10 PM',
  //     assignedStaff: 'George',
  //     rating: 1
  //   },
  //   {
  //     name: 'Olivia Davis',
  //     roomNo: '707',
  //     service: 'Laundry',
  //     orderTime: '04:25 PM',
  //     deliveredTime: '04:35 PM',
  //     assignedStaff: 'Hannah',
  //     rating: 5
  //   },
  //   {
  //     name: 'William Wilson',
  //     roomNo: '808',
  //     service: 'Towel Replacement',
  //     orderTime: '05:15 PM',
  //     deliveredTime: '05:25 PM',
  //     assignedStaff: 'Ian',
  //     rating: 4
  //   },
  //   {
  //     name: 'Sophia Taylor',
  //     roomNo: '909',
  //     service: 'Room Cleaning',
  //     orderTime: '06:05 PM',
  //     deliveredTime: '06:15 PM',
  //     assignedStaff: 'Julia',
  //     rating: 3
  //   }
  // ];
  escalationTime;
  escalationHierarchy;
  cancelledTasks;
  allCancelledTasks;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  currentPage = 1;
  pageSize = 10;
  // Show 10 roles per page
  totalCancelledTasks = 0;
  // Total number of roles
  totalPages = 0;
  // Total number of pages
  // Newly added - parentId
  at_desk;
  // Newly added for getting room number based on label
  labelRoomArray = [];
  customerSettings;
  // Newly added for find
  member_id;
  customerType;
  hotelId;
  memberId;
  // Newly added - Menu
  isMenuModalOpen = false;
  selectedMenuItems = [];
  selectedTotalAmount = 0;
  selectedMenuRoom = "";
  // Newly added - invoice
  invoice;
  isInvoiceModalOpen = false;
  // Newly added - Help Service
  isHelpServiceModalOpen = false;
  selectedHelpServiceTask = null;
  searchRoomNo = "";
  // Newly added for loader
  isLoading = false;
  selfStaffId;
  constructor(localService, taskManagementService, alertsService, router, hotelListService) {
    this.localService = localService;
    this.taskManagementService = taskManagementService;
    this.alertsService = alertsService;
    this.router = router;
    this.hotelListService = hotelListService;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.selfStaffId = Number(this.localService.get("UserId"));
      this.customerType = this.localService.get("CustomerType");
      this.memberId = this.localService.get("MemberId");
      if (this.customerType == "Customer") {
        this.member_id = this.memberId;
        if (this.memberId !== void 0 && this.memberId !== null && this.memberId !== "" && this.memberId !== "undefined" && this.memberId !== "null") {
          yield this.getCustomerMemberId(this.memberId);
        }
      } else {
        this.member_id = this.localService.get("MemberId");
      }
      this.getAllCancelledTask();
      const hierarchyString = this.localService.get("hierarchy");
      if (hierarchyString) {
        this.escalationHierarchy = JSON.parse(hierarchyString);
      } else {
        this.escalationHierarchy = [];
      }
    });
  }
  // getAllCancelledTask() {
  //   let customerType = this.localService.get('CustomerType');
  //   let object;
  //   if (customerType == 'Customer') {
  //     object = { "status": "Delivered" };
  //   }
  //   else {
  //     let staffData: any = this.localService.get('StaffData');
  //     // //console.log('Staff Data:', staffData);
  //     let staffDataParse = JSON.parse(staffData);
  //     let staffRoomNo = staffDataParse.room_no;
  //     // //console.log('Staff Room No:', staffRoomNo)
  //     let hierarchy: any = this.localService.get('hierarchy');
  //     let hierarchyParse = JSON.parse(hierarchy)
  //     let sequence = hierarchyParse?.sequence;
  //     // //console.log('Hierarchy Sequence:', sequence);
  //     let department = hierarchyParse?.department;
  //     // //console.log('Hierarchy Department:', department);
  //     // Newly added - parentId
  //     this.at_desk = staffDataParse?.at_desk;
  //     if (hierarchy.department == '') {
  //       object = {
  //         "status": "Delivered",
  //         // "sequence": sequence
  //       };
  //     }
  //     // Newly added - parentId
  //     // else if (sequence == 2) {
  //     else if (this.at_desk) {
  //       object = {
  //         "status": "Delivered",
  //         "service.category": department,
  //         "room_no": staffRoomNo
  //       };
  //     }
  //     else {
  //       // what staff? -- higher level staffs but having department
  //       if (staffRoomNo.length > 0) {
  //         object = {
  //           "status": "Delivered",
  //           "service.category": department,
  //           // "sequence": sequence,
  //           "room_no": staffRoomNo,
  //           "staff_id": Number(this.localService.get('UserId'))
  //         };
  //       } else {
  //         object = {
  //           "status": "Delivered",
  //           "service.category": department,
  //           // "sequence": sequence,
  //           "staff_id": Number(this.localService.get('UserId'))
  //         }
  //       }
  //     }
  //   }
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": object,
  //       "pagination": false,
  //       "sorting": true,
  //       "sortingDetails": {
  //         "id": -1
  //       }
  //     }
  //   }
  //   this.taskManagementService.getAllTask(requestBody).subscribe({
  //     next: (response) => {
  //       if (response?.success) {
  //         this.cancelledTasks = response.result.data;
  //         //console.log('Delivered Tasks:', this.cancelledTasks)
  //         this.allDeliveredTasks = response.result.data; //For pagination
  //         this.totalCancelledTasks = this.cancelledTasks.length;
  //         //console.log('Total  Tasks:', this.totalCancelledTasks);
  //         this.totalPages = Math.ceil(this.totalCancelledTasks / this.pageSize);
  //         //console.log('Total Pages:', this.totalPages);
  //         this.updatePaginatedDeliveredTasks(); // Sets first page
  //       } else {
  //         //console.error('No tasks found:', response?.message);
  //       }
  //     },
  //     error: (err) => {
  //       //console.error('API Error:', err);
  //     }
  //   });
  // }
  // Newly added for getting room number based on label
  // getCustomerMemberId(hotelId: any): Promise<any> {
  getCustomerMemberId(memberId) {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            //  id: hotelId
            "customer_member_id": memberId
          }
        }
      };
      this.hotelListService.getSignupAllCustomers(requestBody).subscribe({
        next: (res) => {
          if (res && res.result.data.length > 0) {
            const customer = res.result.data[0];
            resolve(this.memberId);
          } else {
            reject("No customer found");
          }
        },
        error: (err) => {
          reject(err);
        }
      });
    });
  }
  // Hits task api
  getAllCancelledTask() {
    this.customerType = this.localService.get("CustomerType");
    let memberId = this.member_id;
    if (this.customerType === "Customer") {
      this.callCancelledTaskApi({
        status: "Cancelled",
        member_id: memberId
      });
    } else {
      this.getCustomerDataForCancelled(memberId);
    }
  }
  // Gets customer data based on member id
  getCustomerDataForCancelled(memberId) {
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": { "customer_member_id": memberId }
      }
    };
    this.hotelListService.getSignupAllCustomers(requestBody).subscribe((res) => {
      if (res && res.result.data.length > 0) {
        const customer = res.result.data[0];
        if (customer && customer.settings?.room_range) {
          this.customerSettings = customer.settings;
          this.mapStaffRooms(customer.settings.room_range);
          this.prepareAndCallCancelledTaskApi();
        }
      }
    });
  }
  // Gets room no based on label of staff from customer(hotel) settings
  mapStaffRooms(roomRange) {
    let staffData = this.localService.get("StaffData");
    let staffDataParse = JSON.parse(staffData);
    let staffRoomNo = staffDataParse.room_no;
    let finalRoomArray = [];
    staffRoomNo.forEach((staff) => {
      const matched = roomRange.find((r) => r.label === staff.label);
      if (matched) {
        finalRoomArray.push(`${matched.startRoom}-${matched.endRoom}`);
      }
    });
    this.labelRoomArray = finalRoomArray;
  }
  // Prepares object and hits task api
  /*   prepareAndCallCancelledTaskApi() {
      let hierarchy: any = this.localService.get('hierarchy');
      let hierarchyParse = JSON.parse(hierarchy);
      // Newly added & commented for combine - started
      // let department = hierarchyParse?.department;
      let department = hierarchyParse?.map((item: any) => item.department);
      // console.log('Staff department(Cancelled):', department);
      // Ended
      let staffData: any = this.localService.get('StaffData');
      let staffDataParse = JSON.parse(staffData);
      this.at_desk = staffDataParse?.at_desk;
      let object: any = { status: "Delivered" };
      // Newly added for delivered
      let baseStaffIds: number[] = [];
      const storedIds = this.localService.get('baseStaffIds');
      // console.log('Stored Base Staff Ids:', storedIds);
      if (storedIds) {
        try {
          baseStaffIds = JSON.parse(storedIds);  // works if stored properly
        } catch {
          // fallback: maybe it was stored as "389, 390"
          baseStaffIds = storedIds.split(',').map((id: string) => Number(id.trim()));
        }
      }
      // console.log('Base Staff Ids:', baseStaffIds);
      // Convert labelRoomArray into a final room list
      // Newly added
      // this.labelRoomArray = ['1-100'];
      let roomList: string[] = [];
      const expandAlphaRange = (start: string, end: string): string[] => {
        const result: string[] = [];
        const toNumber = (str: string) => {
          let n = 0;
          for (let i = 0; i < str.length; i++) {
            n = n * 26 + (str.charCodeAt(i) - 65 + 1);
          }
          return n;
        };
        const toLetters = (num: number) => {
          let s = '';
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
      this.labelRoomArray.forEach((room: any) => {
        const value = String(room).trim();
        const alphaNumericRange = value.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)$/);
        if (alphaNumericRange) {
          const start = alphaNumericRange[1];
          const end = alphaNumericRange[2];
          // Numeric range: "1-100"
          if (!isNaN(Number(start)) && !isNaN(Number(end))) {
            for (let i = Number(start); i <= Number(end); i++) {
              roomList.push(String(i));
            }
          }
          // Numeric prefix + single-letter suffix: "1A-1Z"
          else if (/^\d+[A-Z]+$/i.test(start) && /^\d+[A-Z]+$/i.test(end)) {
            const prefix = start.match(/^\d+/)![0];
            const startSuffix = start.slice(prefix.length);
            const endSuffix = end.slice(prefix.length);
            roomList.push(
              ...expandAlphaRange(startSuffix.toUpperCase(), endSuffix.toUpperCase()).map(
                suffix => `${prefix}${suffix}`
              )
            );
          }
          // Letter prefix + numeric suffix: "A1-A5"
          else if (/^[A-Z]+\d+$/i.test(start) && /^[A-Z]+\d+$/i.test(end)) {
            const prefix = start.match(/^[A-Z]+/i)![0];
            const startNum = parseInt(start.slice(prefix.length));
            const endNum = parseInt(end.slice(prefix.length));
            for (let i = startNum; i <= endNum; i++) {
              roomList.push(`${prefix}${i}`);
            }
          }
          // Pure alphabetic range: "AA-AZ"
          else if (/^[A-Z]+$/i.test(start) && /^[A-Z]+$/i.test(end)) {
            roomList.push(...expandAlphaRange(start.toUpperCase(), end.toUpperCase()));
          }
          // Fallback: treat as single string
          else {
            roomList.push(value);
          }
        } else {
          roomList.push(value); // single room
        }
      });
      this.labelRoomArray = roomList;
      // console.log('Room Number:', this.labelRoomArray);
      // Ended
      if (this.at_desk) {
        object = {
          status: "Cancelled",
          room_no: this.labelRoomArray,
          member_id: this.member_id,
          // assigned_staff_id: baseStaffIds
          // "service.category": department,
        };
      } else {
        if (this.labelRoomArray.length > 0) {
          object = {
            status: "Cancelled",
            room_no: this.labelRoomArray,
            member_id: this.member_id,
            // assigned_staff_id: baseStaffIds
            // "service.category": department,
            // staff_id: Number(this.localService.get('UserId')),
          };
        } else {
          object = {
            status: "Cancelled",
            member_id: this.member_id,
            // assigned_staff_id: baseStaffIds
            // "service.category": department,
            // staff_id: Number(this.localService.get('UserId')),
          };
        }
      }
      // this.callCancelledTaskApi(object);
      // Newly added & commented for combine - started
      //  If FO department, add the desk staff ID dynamically
      // if (department === "FO" || department === 'Select') {
      //   this.getFoDeskStaff(department).subscribe({
      //     next: (deskStaffId: number | null) => {
      //       if (deskStaffId) {
      //         baseStaffIds.push(deskStaffId);
      //         // object.assigned_staff_id = [...new Set(baseStaffIds)]; // avoid duplicates
      //       }
      //       this.callCancelledTaskApi(object);
      //     },
      //     error: () => {
      //       // fallback even if FO desk fetch fails
      //       this.callCancelledTaskApi(object);
      //     }
      //   });
      // }
      // Newly added for department - started
      if (department && (department !== 'Select' || department !== '')) {
        object["service.category"] = department;
      }
      // if (department && department === 'Select') {
      //   object["service.category"] = 'Select';
      // }
      // Ended
      if (Array.isArray(department) && (department.includes('FO') || department.includes('Select'))) {
        // If 'FO' or 'Select' exists in the array
        this.getFoDeskStaff(department).subscribe({
          next: (deskStaffIds: number[]) => {
            if (deskStaffIds) {
              // baseStaffIds.push(deskStaffId);
              // object.assigned_staff_id = [...new Set(baseStaffIds)]; // avoid duplicates
              baseStaffIds.push(...deskStaffIds);
              baseStaffIds = [...new Set(baseStaffIds)];
            }
            this.callCancelledTaskApi(object);
          },
          error: () => {
            // fallback even if FO desk fetch fails
            this.callCancelledTaskApi(object);
          }
        });
      }
      // Ended
      else {
        this.callCancelledTaskApi(object);
      }
    } */
  prepareAndCallCancelledTaskApi() {
    let hierarchy = this.localService.get("hierarchy");
    let hierarchyParse = JSON.parse(hierarchy);
    let department = hierarchyParse?.map((item) => item.department);
    let staffData = this.localService.get("StaffData");
    let staffDataParse = JSON.parse(staffData);
    this.at_desk = staffDataParse?.at_desk;
    let object = { status: "Delivered" };
    let baseStaffIds = [];
    const storedIds = this.localService.get("baseStaffIds");
    if (storedIds) {
      try {
        baseStaffIds = JSON.parse(storedIds);
      } catch {
        baseStaffIds = storedIds.split(",").map((id) => Number(id.trim()));
      }
    }
    baseStaffIds = baseStaffIds.filter((id) => !!id);
    baseStaffIds = [...new Set(baseStaffIds)];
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
    this.labelRoomArray.forEach((room) => {
      const value = String(room).trim();
      const alphaNumericRange = value.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)$/);
      if (alphaNumericRange) {
        const start = alphaNumericRange[1];
        const end = alphaNumericRange[2];
        if (!isNaN(Number(start)) && !isNaN(Number(end))) {
          for (let i = Number(start); i <= Number(end); i++) {
            roomList.push(String(i));
          }
        } else if (/^\d+[A-Z]+$/i.test(start) && /^\d+[A-Z]+$/i.test(end)) {
          const prefix = start.match(/^\d+/)[0];
          const startSuffix = start.slice(prefix.length);
          const endSuffix = end.slice(prefix.length);
          roomList.push(...expandAlphaRange(startSuffix.toUpperCase(), endSuffix.toUpperCase()).map((suffix) => `${prefix}${suffix}`));
        } else if (/^[A-Z]+\d+$/i.test(start) && /^[A-Z]+\d+$/i.test(end)) {
          const prefix = start.match(/^[A-Z]+/i)[0];
          const startNum = parseInt(start.slice(prefix.length));
          const endNum = parseInt(end.slice(prefix.length));
          for (let i = startNum; i <= endNum; i++) {
            roomList.push(`${prefix}${i}`);
          }
        } else if (/^[A-Z]+$/i.test(start) && /^[A-Z]+$/i.test(end)) {
          roomList.push(...expandAlphaRange(start.toUpperCase(), end.toUpperCase()));
        } else {
          roomList.push(value);
        }
      } else {
        roomList.push(value);
      }
    });
    const labelOption = this.customerSettings?.label_option;
    const customLabels = this.customerSettings?.custom_labels || {};
    if (labelOption === "different") {
      roomList = roomList.map((roomNum) => {
        const customVal = customLabels[roomNum];
        return customVal && customVal.trim() ? customVal.trim() : roomNum;
      });
    }
    this.labelRoomArray = roomList;
    if (this.at_desk) {
      object = {
        status: "Cancelled",
        room_no: this.labelRoomArray,
        member_id: this.member_id
      };
    } else {
      if (this.labelRoomArray.length > 0) {
        object = {
          status: "Cancelled",
          room_no: this.labelRoomArray,
          member_id: this.member_id
        };
      } else {
        object = {
          status: "Cancelled",
          member_id: this.member_id
        };
      }
    }
    this.cancelledTasks = [];
    this.allCancelledTasks = [];
    const findObject = shouldFilterByCategory(department) ? __spreadProps(__spreadValues({}, object), { "service.category": department }) : __spreadValues({}, object);
    this.callCancelledTaskApi(findObject);
    if (this.selfStaffId) {
      const selfObj = {
        status: "Cancelled",
        member_id: this.member_id,
        assigned_staff_id: this.selfStaffId
      };
      const selfFindObject = shouldFilterByCategory(department) ? __spreadProps(__spreadValues({}, selfObj), { "service.category": department }) : __spreadValues({}, selfObj);
      this.callCancelledTaskApi(selfFindObject);
    }
    if (baseStaffIds.length > 0) {
      const belowStaffObj = {
        status: "Cancelled",
        member_id: this.member_id,
        assigned_staff_id: baseStaffIds
      };
      const belowStaffFindObject = shouldFilterByCategory(department) ? __spreadProps(__spreadValues({}, belowStaffObj), { "service.category": department }) : __spreadValues({}, belowStaffObj);
      this.callCancelledTaskApi(belowStaffFindObject);
    }
  }
  getFoDeskStaff(department) {
    return new Observable((observer) => {
      const findObject = {
        "hierarchy.department": department,
        "at_desk": true,
        "member_id": this.member_id
        // "higher_level_officer.id": ,
        // "room_no": this.labelRoomArray,
      };
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: { find: findObject }
      };
      this.taskManagementService.getAllStaves(requestBody).subscribe({
        next: (resp) => {
          if (resp?.success === 1 && resp.status_code === 200 && resp.result.data.length > 0) {
            const deskStaffIds = resp.result.data.map((staff) => staff.id);
            observer.next(deskStaffIds);
          } else {
            observer.next([]);
          }
          observer.complete();
        },
        error: (err) => {
          console.error("Error fetching FO desk staff:", err);
          observer.next([]);
          observer.complete();
        }
      });
    });
  }
  // Final call for api
  // callCancelledTaskApi(findObject: any) {
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": findObject,
  //       "pagination": false,
  //       "sorting": true,
  //       "sortingDetails": { id: -1 }
  //     }
  //   };
  //   this.taskManagementService.getAllTask(requestBody).subscribe({
  //     next: (response) => {
  //       if (response?.success) {
  //         this.cancelledTasks = response.result.data;
  //         this.allDeliveredTasks = response.result.data; // For pagination
  //         this.totalCancelledTasks = this.cancelledTasks.length;
  //         this.totalPages = Math.ceil(this.totalCancelledTasks / this.pageSize);
  //         this.updatePaginatedDeliveredTasks(); // Sets first page
  //       }
  //     },
  //     error: (err) => {
  //       console.error('Delivered API Error:', err);
  //     }
  //   });
  // }
  callCancelledTaskApi(findObject) {
    this.isLoading = true;
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: findObject,
        pagination: false,
        sorting: true,
        sortingDetails: { id: -1 }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (response?.success) {
          const tasks = response.result.data || [];
          if (tasks.length === 0) {
            this.isLoading = false;
            return;
          }
          const taskMap = /* @__PURE__ */ new Map();
          if (this.cancelledTasks && this.cancelledTasks.length > 0) {
            this.cancelledTasks.forEach((task) => taskMap.set(task.id, task));
          }
          tasks.forEach((task) => taskMap.set(task.id, task));
          this.cancelledTasks = Array.from(taskMap.values());
          this.sortCancelledTasksByMostRecent();
          this.allCancelledTasks = [...this.cancelledTasks];
          this.totalCancelledTasks = this.cancelledTasks.length;
          this.totalPages = Math.ceil(this.totalCancelledTasks / this.pageSize);
          this.updatePaginatedDeliveredTasks();
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Cancelled API Error:", err);
        this.isLoading = false;
      }
    });
  }
  // updatePaginatedDeliveredTasks() {
  //   const startIndex = (this.currentPage - 1) * this.pageSize;
  //   const endIndex = startIndex + this.pageSize;
  //   this.allCancelledTasks = this.cancelledTasks.slice(startIndex, endIndex);
  // }
  updatePaginatedDeliveredTasks() {
    const searchTerm = (this.searchRoomNo || "").trim().toLowerCase();
    const filtered = searchTerm ? this.cancelledTasks.filter((task) => (
      // task.room_no?.toString().toLowerCase().includes(searchTerm)
      task.room_no?.toString().toLowerCase().startsWith(searchTerm) || (task.guest_name || task.task_created_by)?.toString().toLowerCase().startsWith(searchTerm)
    )) : this.cancelledTasks;
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.allCancelledTasks = filtered.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedDeliveredTasks();
    }
  }
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedDeliveredTasks();
    }
  }
  // Ratings function
  getStarArray(rating) {
    return Array(5).fill(false).map((_, i) => i < rating);
  }
  refreshData() {
    this.getAllCancelledTask();
  }
  navigateToTimeline(taskId) {
    this.router.navigate(["/timeline", taskId]);
  }
  // Newly added - Menu
  viewMenu(task) {
    if (task && task.pms_order_summary?.items) {
      this.selectedMenuItems = task.pms_order_summary.items;
      this.selectedTotalAmount = task.pms_order_summary.totalAmount;
      this.selectedMenuRoom = task.room_no;
      this.isMenuModalOpen = true;
    } else {
      console.warn("No menu items found for this task.");
      this.selectedMenuItems = [];
      this.selectedTotalAmount = 0;
      this.selectedMenuRoom = task.room_no || "N/A";
      this.isMenuModalOpen = true;
    }
  }
  closeMenuModal() {
    this.isMenuModalOpen = false;
    this.selectedMenuItems = [];
    this.selectedTotalAmount = 0;
    this.selectedMenuRoom = "";
  }
  viewInvoice(task) {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          "invoiceDetails.Reserve_No": task.Reserve_No
        }
      }
    };
    this.taskManagementService.getCheckOut(requestBody).subscribe({
      next: (res) => {
        if (res && res.result.data.length > 0) {
          this.invoice = res.result.data[0];
          this.isInvoiceModalOpen = true;
        } else {
          this.invoice = null;
          this.isInvoiceModalOpen = false;
        }
      },
      error: (err) => {
        console.error("Invoice API Error:", err);
        this.isInvoiceModalOpen = false;
      }
    });
  }
  closeInvoiceModal() {
    this.isInvoiceModalOpen = false;
  }
  getInvoiceTotal() {
    if (this.invoice?.invoiceDetails?.Bill_Amt) {
      return Number(this.invoice.invoiceDetails.Bill_Amt);
    }
    if (this.invoice?.invoiceDetails?.items?.length) {
      return this.invoice.invoiceDetails.items.reduce((sum, item) => sum + (parseFloat(item.totalAmount) || 0), 0);
    }
    return 0;
  }
  // Newly added - Help Service
  openHelpServiceModal(task) {
    this.selectedHelpServiceTask = task;
    this.isHelpServiceModalOpen = true;
  }
  closeHelpServiceModal() {
    this.isHelpServiceModalOpen = false;
    this.selectedHelpServiceTask = null;
  }
  filterByValue(term) {
    this.searchRoomNo = term.trim().toLowerCase();
    if (!term || term.trim() === "") {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.allCancelledTasks = this.cancelledTasks.slice(startIndex, endIndex);
      this.totalCancelledTasks = this.cancelledTasks.length;
      this.totalPages = Math.ceil(this.totalCancelledTasks / this.pageSize);
    } else {
      const searchTerm = term.trim().toLowerCase();
      const filtered = this.cancelledTasks.filter((task) => {
        const roomValue = task.room_no?.toString().trim().toLowerCase();
        const guestValue = (task.guest_name || task.task_created_by)?.toString().trim().toLowerCase();
        const roomMatch = roomValue?.startsWith(searchTerm);
        const guestMatch = guestValue?.startsWith(searchTerm);
        return roomMatch || guestMatch;
      });
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      this.allCancelledTasks = filtered.slice(startIndex, endIndex);
      this.totalCancelledTasks = filtered.length;
      this.totalPages = Math.ceil(filtered.length / this.pageSize);
    }
  }
  // Newest cancelled tasks first (based on order_date + order_time)
  sortCancelledTasksByMostRecent() {
    if (!Array.isArray(this.cancelledTasks))
      return;
    this.cancelledTasks.sort((a, b) => {
      const aTime = (/* @__PURE__ */ new Date(`${a?.order_date || ""} ${a?.order_time || ""}`)).getTime();
      const bTime = (/* @__PURE__ */ new Date(`${b?.order_date || ""} ${b?.order_time || ""}`)).getTime();
      return bTime - aTime;
    });
  }
  static \u0275fac = function CancelledComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CancelledComponent)(\u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(HotelListService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CancelledComponent, selectors: [["app-cancelled"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 5, vars: 5, consts: [["noItems", ""], ["class", "d-flex justify-content-center align-items-center", "style", "min-height: 400px;", 4, "ngIf"], ["class", "delivered-table table", 4, "ngIf"], ["class", "pagination-container", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top: 0; left: 0; width: 100%; z-index: 9999;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center", "style", "\n        position: fixed;\n        inset: 0;\n        background: rgba(0,0,0,0.45);\n        z-index: 1050;\n     ", 4, "ngIf"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", 2, "color", "#800020"], [1, "visually-hidden"], [1, "mt-3", "text-muted"], [1, "delivered-table", "table"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["colspan", "8", 1, "text-center", "text-muted"], [2, "cursor", "pointer", 3, "click"], [2, "color", "#dc3218", "background-color", "#e7bab3", "border-radius", "50px", "padding", "4px 12px", "font-weight", "500", "font-size", "12px", "text-align", "center", "display", "inline-block"], ["style", "color: #545460; border: none !important; cursor: pointer; text-decoration: underline;", 3, "click", 4, "ngIf"], [2, "color", "#545460", "border", "none !important", "cursor", "pointer", "text-decoration", "underline", 3, "click"], [1, "pagination-container"], [1, "pagination-btn", 3, "click", "disabled"], ["type", "text", "readonly", "", 1, "pagination-input", 3, "ngModelChange", "ngModel"], [1, "d-flex", "justify-content-center", "align-items-center", "staff-modal", 2, "height", "100vh", "background", "rgba(0,0,0,0.5)", "position", "fixed", "top", "0", "left", "0", "width", "100%", "z-index", "9999"], [1, "bg-white", "p-4", "rounded", 2, "width", "35%", "border-radius", "20px"], [1, "fw-bold", "mb-4", 2, "font-size", "18px"], [4, "ngIf", "ngIfElse"], [1, "mt-4", "text-center"], [1, "btn", "fw-bold", "w-100", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click"], [1, "table", "table-bordered", "text-center", 2, "font-size", "14px", "background-color", "white"], [1, "text-end", "fw-bold", "mt-3", 2, "font-size", "15px"], [2, "color", "#800020"], [1, "text-center", "text-muted", "fw-semibold", "mt-3"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.45)", "z-index", "1050"], [2, "width", "400px", "background", "#ffffff", "border-radius", "12px", "box-shadow", "0 6px 18px rgba(0,0,0,0.15)", "font-family", "'Poppins', sans-serif", "animation", "fadeIn 0.25s ease"], [2, "background-color", "#800020", "color", "#fff", "padding", "10px 16px", "display", "flex", "justify-content", "space-between", "align-items", "center"], [2, "margin", "0", "font-weight", "600", "font-size", "16px"], [2, "background", "transparent", "border", "none", "color", "#fff", "font-size", "20px", "cursor", "pointer", "line-height", "1", 3, "click"], [2, "padding", "14px 18px", "color", "#333", "font-size", "14px", "line-height", "1.5"], [2, "margin-bottom", "4px"], [2, "margin-top", "6px"], [2, "margin-top", "3px", "font-size", "13.5px", "color", "#444", "white-space", "pre-wrap", "word-wrap", "break-word"], [2, "border-top", "1px solid #eee", "padding", "8px 0", "display", "flex", "justify-content", "center", "background", "#fafafa"], ["onmouseover", "this.style.backgroundColor='#a52a3d'", "onmouseout", "this.style.backgroundColor='#800020'", 2, "background-color", "#800020", "color", "white", "border", "none", "border-radius", "6px", "padding", "5px 26px", "font-size", "13.5px", "font-weight", "500", "transition", "all 0.3s ease", 3, "click"]], template: function CancelledComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, CancelledComponent_div_0_Template, 7, 0, "div", 1)(1, CancelledComponent_table_1_Template, 21, 2, "table", 2)(2, CancelledComponent_div_2_Template, 6, 3, "div", 3)(3, CancelledComponent_div_3_Template, 10, 3, "div", 4)(4, CancelledComponent_div_4_Template, 21, 2, "div", 5);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isMenuModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isHelpServiceModalOpen);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, CurrencyPipe, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.delivered-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6 !important;\n  border-right: 1px solid #dee2e6 !important;\n}\n.delivered-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background-color: #F2F2F2;\n  color: #800020;\n  text-align: center;\n  font-size: 14px;\n  border: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n}\n.delivered-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  border-left: 1px solid #dee2e6;\n  border-right: 1px solid #dee2e6;\n}\n.delivered-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: white;\n  font-size: 13px;\n  text-align: center;\n  border-top: none !important;\n  padding-top: 1%;\n  padding-bottom: 1%;\n  font-weight: 600;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: end;\n  align-items: center;\n  gap: 8px;\n}\n.pagination-input[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  text-align: center;\n  border: 1px solid #ccc;\n  border-radius: 5px;\n  font-size: 14px;\n  outline: none;\n}\n.pagination-btn[_ngcontent-%COMP%] {\n  background-color: #f8f9fa;\n  border: 1px solid #ddd;\n  color: #6c757d;\n  padding: 5px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  font-size: 14px;\n}\n.pagination-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #eee;\n  cursor: not-allowed;\n  color: #a0a0a0;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n/*# sourceMappingURL=cancelled.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CancelledComponent, { className: "CancelledComponent", filePath: "src\\app\\task-management\\cancelled\\cancelled.component.ts", lineNumber: 21 });
})();

// src/app/task-management/task-management.component.ts
var _c0 = ["asapCart"];
var _c1 = ["highPriority"];
var _c2 = ["processing"];
var _c3 = ["scheduled"];
var _c4 = ["delivered"];
var _c5 = ["escalated"];
var _c6 = ["staffEscalated"];
var _c7 = ["staff_delivered"];
var _c8 = ["cancelled"];
var _c9 = (a0) => ({ "active": a0 });
function TaskManagementComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 29)(1, "button", 30);
    \u0275\u0275listener("click", function TaskManagementComponent_div_4_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.navigateToCreateTask());
    });
    \u0275\u0275text(2, " + Create Task ");
    \u0275\u0275elementEnd()();
  }
}
function TaskManagementComponent_ng_container_8_button_1_ng_container_1_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.escalatedCount);
  }
}
function TaskManagementComponent_ng_container_8_button_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " My Escalation ");
    \u0275\u0275template(2, TaskManagementComponent_ng_container_8_button_1_ng_container_1_span_2_Template, 2, 1, "span", 33);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.escalatedCount > 0);
  }
}
function TaskManagementComponent_ng_container_8_button_1_ng_container_2_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.staffEscalatedComponent);
  }
}
function TaskManagementComponent_ng_container_8_button_1_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Staff Escalation ");
    \u0275\u0275template(2, TaskManagementComponent_ng_container_8_button_1_ng_container_2_span_2_Template, 2, 1, "span", 33);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.staffEscalatedComponent > 0);
  }
}
function TaskManagementComponent_ng_container_8_button_1_ng_container_3_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.priorityEscalatedCount);
  }
}
function TaskManagementComponent_ng_container_8_button_1_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Priority ");
    \u0275\u0275template(2, TaskManagementComponent_ng_container_8_button_1_ng_container_3_span_2_Template, 2, 1, "span", 33);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.priorityEscalatedCount > 0);
  }
}
function TaskManagementComponent_ng_container_8_button_1_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const tab_r4 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tab_r4, " ");
  }
}
function TaskManagementComponent_ng_container_8_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function TaskManagementComponent_ng_container_8_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const tab_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectTab(tab_r4));
    });
    \u0275\u0275template(1, TaskManagementComponent_ng_container_8_button_1_ng_container_1_Template, 3, 1, "ng-container", 26)(2, TaskManagementComponent_ng_container_8_button_1_ng_container_2_Template, 3, 1, "ng-container", 26)(3, TaskManagementComponent_ng_container_8_button_1_ng_container_3_Template, 3, 1, "ng-container", 26)(4, TaskManagementComponent_ng_container_8_button_1_ng_container_4_Template, 2, 1, "ng-container", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(5, _c9, ctx_r1.selectedTab === tab_r4));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", tab_r4 === "My Escalation");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", tab_r4 === "Staff Escalation");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", tab_r4 === "Priority");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", tab_r4 !== "Staff Escalation" && tab_r4 !== "My Escalation" && tab_r4 !== "Priority");
  }
}
function TaskManagementComponent_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, TaskManagementComponent_ng_container_8_button_1_Template, 5, 7, "button", 31);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const tab_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.shouldDisplayTab(tab_r4));
  }
}
function TaskManagementComponent_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275element(1, "div", 36);
    \u0275\u0275elementStart(2, "div", 37);
    \u0275\u0275element(3, "i", 38);
    \u0275\u0275elementStart(4, "span", 39);
    \u0275\u0275text(5, "Escalated");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 40);
    \u0275\u0275element(7, "i", 41);
    \u0275\u0275elementStart(8, "span", 39);
    \u0275\u0275text(9, "Pending");
    \u0275\u0275elementEnd()()();
  }
}
function TaskManagementComponent_app_asap_cart_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-asap-cart", 42, 0);
    \u0275\u0275listener("openAssigneeModal", function TaskManagementComponent_app_asap_cart_16_Template_app_asap_cart_openAssigneeModal_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openModal($event));
    })("escalatedCountChanged", function TaskManagementComponent_app_asap_cart_16_Template_app_asap_cart_escalatedCountChanged_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updateEscalatedCount($event));
    });
    \u0275\u0275elementEnd();
  }
}
function TaskManagementComponent_app_escalated_from_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-escalated-from", 43, 1);
    \u0275\u0275listener("openAssigneeModal", function TaskManagementComponent_app_escalated_from_17_Template_app_escalated_from_openAssigneeModal_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openModal($event));
    });
    \u0275\u0275elementEnd();
  }
}
function TaskManagementComponent_app_processing_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-processing", null, 2);
  }
}
function TaskManagementComponent_app_delivered_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-delivered", null, 3);
  }
}
function TaskManagementComponent_app_staff_delivered_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-staff-delivered", null, 4);
  }
}
function TaskManagementComponent_app_escalated_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-escalated", null, 5);
  }
}
function TaskManagementComponent_app_staff_escalation_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-staff-escalation", null, 6);
  }
}
function TaskManagementComponent_app_cancelled_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-cancelled", null, 7);
  }
}
function TaskManagementComponent_div_24_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53);
    \u0275\u0275text(1, " Currently no staff available ");
    \u0275\u0275elementEnd();
  }
}
function TaskManagementComponent_div_24_span_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 54);
    \u0275\u0275listener("click", function TaskManagementComponent_div_24_span_9_Template_span_click_0_listener() {
      const staff_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectStaff(staff_r8));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const staff_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngStyle", ctx_r1.getCompleteStaffStyle(staff_r8));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", staff_r8.id == ctx_r1.selfStaffId ? "Self Assign" : staff_r8.full_name, " ");
  }
}
function TaskManagementComponent_div_24_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 55)(1, "button", 56);
    \u0275\u0275listener("click", function TaskManagementComponent_div_24_div_10_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.assignDuty());
    });
    \u0275\u0275text(2, "Assign Duty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 57);
    \u0275\u0275listener("click", function TaskManagementComponent_div_24_div_10_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(4, "Cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.isStaffSelected);
  }
}
function TaskManagementComponent_div_24_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 58);
    \u0275\u0275listener("click", function TaskManagementComponent_div_24_ng_template_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeModal());
    });
    \u0275\u0275text(1, " Okay ");
    \u0275\u0275elementEnd();
  }
}
function TaskManagementComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 45)(2, "h5", 46);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 47)(5, "p", 48);
    \u0275\u0275text(6, "Select Assignee");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 49);
    \u0275\u0275template(8, TaskManagementComponent_div_24_div_8_Template, 2, 0, "div", 50)(9, TaskManagementComponent_div_24_span_9_Template, 2, 2, "span", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, TaskManagementComponent_div_24_div_10_Template, 5, 1, "div", 52)(11, TaskManagementComponent_div_24_ng_template_11_Template, 2, 0, "ng-template", null, 8, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const noStaffActions_r11 = \u0275\u0275reference(12);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Add Assignee to Room No: ", ctx_r1.selectedRoom, "");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.staves.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.staves);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.staves.length > 0)("ngIfElse", noStaffActions_r11);
  }
}
function TaskManagementComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 59)(1, "div", 60)(2, "h5", 61);
    \u0275\u0275text(3, " Task Already Assigned ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 62);
    \u0275\u0275text(5, " This task is already assigned to ");
    \u0275\u0275elementStart(6, "span", 63);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, ". ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 64);
    \u0275\u0275listener("click", function TaskManagementComponent_div_25_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeTaskUpdatedModal());
    });
    \u0275\u0275text(10, " Okay ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.assigningTask == null ? null : ctx_r1.assigningTask.assigned_staff_name);
  }
}
var TaskManagementComponent = class _TaskManagementComponent {
  alertService;
  taskManagementService;
  staffListingService;
  loaderService;
  localService;
  router;
  hotelListService;
  asapCartComponent;
  scheduledcomponent;
  highpriorityComponent;
  taskUpdated = new EventEmitter();
  // Tab refresh
  asapcartComponent;
  highPriorityComponent;
  processingComponent;
  scheduledComponent;
  deliveredComponent;
  // Newly added - Escalation
  escalatedComponent;
  staffEscalatedComponent;
  // Newly added - Staff delivered
  staffDeliveredComponent;
  cancelledComponent;
  // Tab contents
  // Newly added for task allocation purpose
  // tabs = ['ASAP', 'Priority', 'Schedule', 'Processing', 'My Escalation', 'Staff Escalation', 'Staff Delivered', 'Delivered', 'Cancelled'];
  tabs = ["ASAP", "Priority", "Processing", "My Escalation", "Staff Escalation", "Staff Delivered", "Delivered", "Cancelled"];
  // Ended for task allocation purpose
  selectedTab = this.tabs[0];
  // Default tab
  // For all task
  tasks = [];
  // For showing filter
  showFilterDropdown = false;
  pushKot = false;
  // Orders data
  orders = [
    {
      name: "John Doe",
      roomNo: "101",
      service: "Pet Service",
      department: "Pet Service",
      orderTime: "08:30 AM",
      escalateTime: "15secs",
      action: "Add Assignee",
      isAssigned: true
    },
    {
      name: "Emily Smith",
      roomNo: "202",
      service: "Bath Soap",
      department: "House Keeping",
      orderTime: "07:45 AM",
      escalateTime: "15secs",
      action: "Add Assignee",
      isAssigned: true
    },
    {
      name: "Michael Brown",
      roomNo: "303",
      service: "Nail Polish",
      department: "House Keeping",
      orderTime: "09:20 AM",
      escalateTime: "15secs",
      action: "Add Assignee",
      isAssigned: true
    },
    {
      name: "Sarah Johnson",
      roomNo: "104",
      service: "Talcum Powder",
      department: "House Keeping",
      orderTime: "06:30 AM",
      escalateTime: "15secs",
      action: "Add Assignee",
      isAssigned: true
    },
    {
      name: "David Lee",
      roomNo: "305",
      service: "Mobile Charger",
      department: "Electronic",
      orderTime: "10:10 AM",
      escalateTime: "15secs",
      action: "Add Assignee",
      isAssigned: true
    }
  ];
  // Selected order
  selectedOrder = null;
  // Service staves
  serviceStaves = {
    "Pet Service": [
      { name: "Vivek", status: "available" },
      { name: "Vijay", status: "assigned" },
      { name: "Aswin", status: "unavailable" },
      { name: "Ramesh", status: "available" },
      { name: "Suresh", status: "assigned" },
      { name: "Dinesh", status: "unavailable" }
    ],
    "Bath Soap": [
      { name: "Diwakar", status: "available" },
      { name: "Aravind", status: "unavailable" },
      { name: "Ajay", status: "assigned" },
      { name: "Naveen", status: "available" },
      { name: "Lokesh", status: "assigned" },
      { name: "Jeeva", status: "unavailable" }
    ],
    "Nail Polish": [
      { name: "Priya", status: "assigned" },
      { name: "Meena", status: "available" },
      { name: "Kavya", status: "unavailable" },
      { name: "Divya", status: "available" },
      { name: "Aishwarya", status: "assigned" },
      { name: "Sneha", status: "unavailable" }
    ],
    "Talcum Powder": [
      { name: "Ravi", status: "unavailable" },
      { name: "Sathish", status: "available" },
      { name: "Manoj", status: "assigned" },
      { name: "Hari", status: "available" },
      { name: "Surya", status: "assigned" },
      { name: "Prakash", status: "unavailable" }
    ],
    "Mobile Charger": [
      { name: "Rahul", status: "available" },
      { name: "Kiran", status: "assigned" },
      { name: "Vinoth", status: "unavailable" },
      { name: "Arjun", status: "available" },
      { name: "Yogesh", status: "assigned" },
      { name: "Deepak", status: "unavailable" }
    ]
  };
  // For staff modal
  isModalOpen = false;
  selectedService = "";
  //For service 
  selectedRoom = "";
  //For room no 
  // For storing assigned orders & staves
  assignedOrders = [];
  // For assigning staff 
  selectedStaff = {};
  staves;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  isSelected;
  isStaffSelected;
  task;
  sequence;
  // Escalated 
  escalatedTasks = [];
  escalatedTaskLength;
  isEscalatedModal = false;
  assigningTask;
  // Newly added - parentId
  at_desk;
  taskUpdateModal = false;
  // Newly added for find
  member_id;
  labelRoomArray = [];
  escalatedCount = 0;
  staffEscalatedCount = 0;
  priorityEscalatedCount = 0;
  customerType;
  // Newly added for room filter
  roomSearchTerm = "";
  userDepartment = [];
  // Newly added for task allocation purpose
  selfStaffId;
  constructor(alertService, taskManagementService, staffListingService, loaderService, localService, router, hotelListService) {
    this.alertService = alertService;
    this.taskManagementService = taskManagementService;
    this.staffListingService = staffListingService;
    this.loaderService = loaderService;
    this.localService = localService;
    this.router = router;
    this.hotelListService = hotelListService;
  }
  ngOnInit() {
    this.customerType = this.localService.get("CustomerType");
    if (this.customerType == "Staff") {
      let hierarchy = this.localService.get("hierarchy");
      let hierarchyParse = JSON.parse(hierarchy);
      let userData = this.localService.get("StaffData");
      let userDataParse = JSON.parse(userData);
      this.at_desk = userDataParse?.at_desk;
      this.userDepartment = userDataParse?.hierarchy.map((item) => item.department);
      if (!this.at_desk) {
        this.selectedTab = this.tabs[1];
      }
    } else {
      this.selectedTab = this.tabs[0];
    }
    this.member_id = this.localService.get("MemberId");
    this.selfStaffId = Number(this.localService.get("UserId"));
    this.getCustomerData(this.member_id);
    const savedCount = this.localService.get("escalatedCount");
    this.escalatedCount = savedCount ? +savedCount : 0;
    const savedStaffCount = this.localService.get("staffEscalatedCount");
    this.staffEscalatedCount = savedStaffCount ? +savedStaffCount : 0;
    const savedPriorityCount = this.localService.get("priorityEscalatedCount");
    this.priorityEscalatedCount = savedPriorityCount ? +savedPriorityCount : 0;
    this.taskManagementService.selectedTab$.subscribe((tab) => {
      if (!tab)
        return;
      if (this.tabs.includes(tab) && this.shouldDisplayTab(tab)) {
        this.selectedTab = tab;
        this.refreshTabData();
      } else {
      }
    });
  }
  // For tab sleection
  selectTab(tab) {
    this.selectedTab = tab;
    this.roomSearchTerm = "";
    this.onRoomSearchChange();
    if (tab === "My Escalation") {
      this.escalatedCount = 0;
      this.localService.set("escalatedCount", this.escalatedCount.toString());
    }
    if (tab === "Staff Escalation") {
      this.staffEscalatedCount = 0;
      this.localService.set("staffEscalatedCount", this.staffEscalatedCount.toString());
    }
    if (tab === "Priority") {
      this.priorityEscalatedCount = 0;
      this.localService.set("priorityEscalatedCount", this.priorityEscalatedCount.toString());
    }
  }
  toggleFilterDropdown() {
    this.showFilterDropdown = !this.showFilterDropdown;
  }
  shouldDisplayTab(tab) {
    if (this.localService.get("CustomerType") == "Staff") {
      if (tab === "ASAP") {
        return this.at_desk;
      }
      if (tab === "Schedule") {
        return this.at_desk;
      }
      if (tab === "Priority" && (this.at_desk == false || this.at_desk == true)) {
        return true;
      }
    } else {
      if (tab === "Priority") {
        return this.localService.get("CustomerType") != "Customer";
      }
      if (tab === "My Escalation") {
        return this.localService.get("CustomerType") != "Customer";
      }
    }
    return true;
  }
  refreshTabData() {
    switch (this.selectedTab) {
      case "ASAP":
        this.asapCartComponent?.refreshData();
        break;
      case "Priority":
        this.highPriorityComponent?.refreshData();
        break;
      case "Processing":
        this.processingComponent?.refreshData();
        break;
      case "Schedule":
        this.scheduledComponent?.refreshData();
        break;
      case "Delivered":
        this.deliveredComponent?.refreshData();
        break;
      case "My Escalation":
        this.escalatedComponent?.refreshData();
        break;
      case "Staff Escalation":
        this.staffEscalatedComponent?.refreshData();
        break;
      case "Staff Delivered":
        this.staffDeliveredComponent?.refreshData();
        break;
      case "Cancelled":
        this.cancelledComponent?.refreshData();
    }
  }
  openModal(task) {
    this.assigningTask = task;
    this.selectedRoom = task.room_no;
    this.getAllStaves(this.assigningTask);
  }
  closeModal() {
    this.isModalOpen = false;
    this.selectedStaff = {};
    this.isStaffSelected = false;
  }
  // Get avaiable and total staves count
  getAssignableCount() {
    const staffList = this.serviceStaves[this.selectedService];
    if (!staffList)
      return 0;
    return staffList.filter((s) => s.status === "assigned" || s.status === "available").length;
  }
  getTotalStaffCount() {
    const staffList = this.serviceStaves[this.selectedService];
    return staffList ? staffList.length : 0;
  }
  getCompleteStaffStyle(staff) {
    let style = {};
    if (staff.is_available === true) {
      style.backgroundColor = "#D0FFC6";
      style.color = "#078338";
      style.cursor = "pointer";
    }
    if (this.selectedStaff?.id === staff.id) {
      style.border = "2px solid #078338";
      style.fontWeight = "600";
    }
    return style;
  }
  // selectStaff(staff: any) {
  //   this.selectedStaff = staff;
  //   console.log('Selected Staff:', this.selectedStaff);
  //   this.isStaffSelected = true;
  //   console.log('Is staff selected:', this.isStaffSelected)
  // }
  selectStaff(staff) {
    if (this.selectedStaff && this.selectedStaff.id === staff.id) {
      this.selectedStaff = {};
      this.isStaffSelected = false;
    } else {
      this.selectedStaff = staff;
      this.isStaffSelected = true;
    }
  }
  // Staff status button style
  // getCompleteStaffStyle(staff: any): any {
  //   let style: any = {};
  //   // if (staff.status === 'assigned') {
  //   //   style.backgroundColor = '#FFF7D1';
  //   //   style.color = '#B99900'; 
  //   //   style.cursor = 'not-allowed';
  //   // }
  //   // else if (staff.status === 'unavailable') {
  //   //   style.backgroundColor = '#FFC6C7';
  //   //   style.color = '#E70909';
  //   //   style.cursor = 'not-allowed';
  //   // }
  //   if (staff.is_available === true) {
  //     style.backgroundColor = '#D0FFC6';
  //     style.color = '#078338';
  //     style.cursor = 'pointer';
  //   }
  //   // Adds border if selected
  //   // if ( === staff.name) {
  //   //   style.border = '2px solid #078338';
  //   //   style.fontWeight = 600;
  //   // }
  //   return style;
  // }
  // getAllStaves(task: any): void {
  //   let object = {
  //     "hierarchy.department": task.service.category,
  //     "is_available": true,
  //     // "hierarchy.sequence": 1,
  //     // Newly added - parentId
  //     "at_desk": false,
  //     "higher_level_officer.id": Number(this.localService.get('UserId')),
  //     "member_id": this.member_id,
  //     // Newly added for find
  //     // "room_no": this.labelRoomArray
  //   }
  //   const requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     "extras": {
  //       "find": object
  //     }
  //   };
  //   this.taskManagementService.getAllStaves(requestBody).subscribe(
  //     (resp: any) => {
  //       this.loaderService.emitComplete();
  //       if (resp?.success === 1 && resp.status_code === 200) {
  //         // Newly commented - parentId
  //         // this.staves = resp.result.data;
  //         //console.log("Staves based on department:", this.staves);
  //         // Newly added - parentId
  //         const allStaves = resp.result.data;
  //         // Collects all higher_level_officer ids
  //         const higherLevelIds = allStaves
  //           .map((staff: any) => staff.higher_level_officer?.id)
  //           .filter((id: any) => id !== null && id !== undefined);
  //         // console.log('Higher Level Officer IDs:', higherLevelIds);
  //         // Filters staves whose id is not in higherLevelIds
  //         this.staves = allStaves.filter((staff: any) => !higherLevelIds.includes(staff.id));
  //         // console.log('Filtered Staves:', this.staves);
  //         this.isModalOpen = true;
  //       } else {
  //         const message = resp?.message || 'Something bad happened. Please try again!';
  //         this.alertService.error(message, this.options);
  //       }
  //     },
  //     (err: any) => {
  //       this.loaderService.emitComplete();
  //       const errorMsg = err?.error?.message || 'Something bad happened. Please try again!';
  //       this.alertService.error(errorMsg, this.options);
  //       if (err?.error?.statusCode === 403) {
  //         this.router.navigate(['/login'], { skipLocationChange: false });
  //       }
  //     }
  //   );
  // }
  getAllStaves(task) {
    return __async(this, null, function* () {
      const customerData = yield this.getCustomerData(this.member_id);
      const roomRanges = customerData.settings?.room_range || [];
      const labelToRoomsMap = {};
      const labelOption = customerData?.settings?.label_option;
      const customLabels = customerData?.settings?.custom_labels || {};
      roomRanges.forEach((range) => {
        const start = parseInt(range.startRoom);
        const end = parseInt(range.endRoom);
        const rooms = [];
        for (let i = start; i <= end; i++) {
          let roomNum = i.toString();
          if (labelOption === "different") {
            const customVal = customLabels[roomNum];
            roomNum = customVal && customVal.trim() ? customVal.trim() : roomNum;
          }
          rooms.push(roomNum);
        }
        labelToRoomsMap[range.label] = rooms;
      });
      let taskRoomLabel = "";
      Object.keys(labelToRoomsMap).forEach((label) => {
        if (labelToRoomsMap[label].includes(task.room_no)) {
          taskRoomLabel = label;
        }
      });
      let object = {
        // "hierarchy.department": task.service.category,
        "is_available": true,
        "at_desk": false,
        "higher_level_officer.id": Number(this.localService.get("UserId")),
        "member_id": this.member_id,
        // "room_no": this.labelRoomArray
        // Newly added for task allocation purpose
        "task_allocation_purpose": true
      };
      object["hierarchy.department"] = task.service.category;
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        "extras": {
          "find": object
        }
      };
      this.taskManagementService.getAllStaves(requestBody).subscribe((resp) => {
        this.loaderService.emitComplete();
        if (resp?.success === 1 && resp.status_code === 200) {
          const allStaves = resp.result.data;
          const higherLevelIds = allStaves.map((staff) => staff.higher_level_officer?.id).filter((id) => id !== null && id !== void 0);
          this.staves = allStaves.filter((staff) => {
            if (!staff.room_no || staff.room_no.length === 0) {
              return false;
            }
            const staffLabels = staff.room_no.map((r) => r.label);
            return staffLabels.includes(taskRoomLabel);
          });
          this.isModalOpen = true;
        } else {
          const message = resp?.message || "Something bad happened. Please try again!";
          this.alertService.error(message, this.options);
        }
      }, (err) => {
        this.loaderService.emitComplete();
        const errorMsg = err?.error?.message || "Something bad happened. Please try again!";
        this.alertService.error(errorMsg, this.options);
        if (err?.error?.statusCode === 403) {
          this.router.navigate(["/login"], { skipLocationChange: false });
        }
      });
    });
  }
  assignDuty() {
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: { id: this.assigningTask.id },
        // fetch only this task
        pagination: false,
        sorting: true,
        sortingDetails: { id: -1 }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => __async(this, null, function* () {
        if (response?.success && response.result.data?.length) {
          this.assigningTask = response.result.data[0];
          if (this.assigningTask.assigned_staff_id && this.assigningTask.assigned_staff_name && this.assigningTask.assigned_staff_employee_number && this.assigningTask.status !== "Escalated") {
            this.closeModal();
            this.taskUpdateModal = true;
            if (this.asapCartComponent && typeof this.asapCartComponent.refresh === "function") {
              this.asapCartComponent.refresh();
            }
            if (this.highPriorityComponent && typeof this.highPriorityComponent.refresh === "function") {
              this.highPriorityComponent.refresh();
            }
            return;
          }
          if (this.isStaffSelected) {
            yield this.updateStaffDetailsInTask(this.assigningTask);
          }
          this.closeModal();
          this.selectedStaff = {};
        }
      }),
      error: (err) => {
        console.error("Error fetching task details:", err);
      }
    });
  }
  closeTaskUpdatedModal() {
    this.taskUpdateModal = false;
  }
  updateStaffDetailsInTask(task) {
    return __async(this, null, function* () {
      let deskStaffId = Number(this.localService.get("UserId"));
      if (task.status == "ASAP" && task.service.belongs_to == "Menu Ordering" && !task.time_line?.some((t) => t.status === "Assigned")) {
        try {
          yield this.callPosApi(task.pms_order_summary);
        } catch (error) {
          const errorMsg = error?.message ? `${error.message} Staff assignment failed.` : "Due to an issue pushing the order, staff cannot be assigned.";
          this.alertService.error(errorMsg, this.options);
          return;
        }
      } else {
      }
      const servicePayload = {};
      if (task.service?.belongs_to != null)
        servicePayload.belongs_to = task.service.belongs_to;
      if (task.service?.category != null)
        servicePayload.category = task.service.category;
      if (task.service?.quantity != null)
        servicePayload.quantity = task.service.quantity;
      if (task.service?.service_description != null)
        servicePayload.service_description = task.service.service_description;
      if (task.service?.service_id != null)
        servicePayload.service_id = task.service.service_id;
      if (task.service?.service_name != null)
        servicePayload.service_name = task.service.service_name;
      if (task.service?.time_bound_value != null)
        servicePayload.time_bound_value = task.service.time_bound_value;
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        payload: {
          update_task: __spreadProps(__spreadValues({}, task), {
            "guest_id": task.guest_id,
            "staff_desk_id": deskStaffId,
            // Newly added for tasl allocation purpose
            // "status": "Assigned",
            "status": this.selectedStaff.id == this.selfStaffId ? "Processing" : "Assigned",
            "is_self_assigned": this.selectedStaff.id == this.selfStaffId,
            // End of newly added for task allocation purpose
            "assigned_staff_id": this.selectedStaff.id,
            "assigned_staff_name": this.selectedStaff.full_name,
            "assigned_staff_employee_number": this.selectedStaff.staff_employee_number,
            "department": task.service.category
            // Newly added for sending time_bound_value
            // "service": servicePayload
            // End of newly added for sending time_bound_value
          })
        },
        extras: {
          find: {
            id: task.id
          }
        }
      };
      this.taskManagementService.updateTaskStatus(requestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp?.status_code === 200) {
          this.alertService.success("Task status updated with staff details.", this.options);
          try {
            if (this.scheduledcomponent && typeof this.scheduledcomponent.refresh === "function") {
              this.scheduledcomponent.refresh();
            }
            if (this.asapCartComponent && typeof this.asapCartComponent.refresh === "function") {
              this.asapCartComponent.refresh();
            }
            if (this.highPriorityComponent && typeof this.highPriorityComponent.refresh === "function") {
              this.highPriorityComponent.refresh();
            }
          } catch (error) {
            console.error("Error refreshing components:", error);
          }
        } else {
          this.alertService.error(resp?.message || "Update failed", this.options);
        }
      }, (err) => {
        this.alertService.error(err?.error?.message || "Something went wrong!", this.options);
      });
    });
  }
  // callPosApi(orderPayload: any) {
  //   // console.log('Sending Payload:', orderPayload);
  //   this.taskManagementService.pushOrder(orderPayload).subscribe({
  //     next: (response) => {
  //       if (response?.success == 1) {
  //         // console.log('Order pushed successfully:', response);
  //       }
  //       else {
  //         console.error('Error pushing order:', response);
  //       }
  //     },
  //     error: (error) => {
  //       console.error('Error pushing order:', error);
  //     }
  //   });
  // }
  callPosApi(orderPayload) {
    return new Promise((resolve, reject) => {
      this.taskManagementService.pushOrder(orderPayload).subscribe({
        next: (response) => {
          if (response?.success == 1 || response?.response?.success == 1) {
            resolve(true);
          } else {
            console.error("Error pushing order:", response);
            reject(new Error(response?.response?.message || response?.message || "Failed to push order."));
          }
        },
        error: (error) => {
          console.error("Error pushing order:", error);
          reject(new Error(error?.error?.message || "Error pushing order."));
        }
      });
    });
  }
  getAllEscalatedTask() {
    let customerType = this.localService.get("CustomerType");
    if (customerType == "Staff") {
      let staffData = this.localService.get("StaffData");
      let staffDataParse = JSON.parse(staffData);
      let hierarchy = this.localService.get("hierarchy");
      let hierarchyParse = JSON.parse(hierarchy);
      this.sequence = hierarchyParse?.sequence;
      this.at_desk = staffDataParse?.at_desk;
    }
    let object;
    if (!this.at_desk) {
      object = {
        "status": "Escalated",
        "escalted_from_id": Number(this.localService.get("UserId"))
      };
    } else {
      object = {
        "status": "Escalated"
      };
    }
    let requestBody = {
      "domain_name": DOMAIN_NAME,
      "user_id": USER_ID,
      "extras": {
        "find": object,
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
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (response?.success) {
          this.escalatedTasks = response?.result?.data || [];
          this.escalatedTaskLength = response?.result?.data.length;
          if (this.escalatedTaskLength > 0) {
            this.isEscalatedModal = true;
          }
        } else {
        }
      },
      error: (err) => {
      }
    });
  }
  updateEscalatedCount(count) {
    this.escalatedCount = count;
  }
  // Newly added & commented for getting staff based on room number
  // Gets customer data based on member id
  // getCustomerData(memberId: any) {
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": { "customer_member_id": memberId }
  //     }
  //   };
  //   this.hotelListService.getSignupAllCustomers(requestBody).subscribe((res: any) => {
  //     if (res && res.result.data.length > 0) {
  //       const customer = res.result.data[0];
  //       // console.log('Customer Data:', customer);
  //       if (customer && customer.settings?.room_range) {
  //         this.mapStaffRooms(customer.settings.room_range);
  //       }
  //     }
  //   });
  // }
  getCustomerData(memberId) {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: { customer_member_id: memberId }
        }
      };
      this.hotelListService.getSignupAllCustomers(requestBody).subscribe({
        next: (res) => {
          if (res && res.result.data.length > 0) {
            const customer = res.result.data[0];
            if (customer && customer.settings?.room_range) {
              this.mapStaffRooms(customer.settings.room_range);
            }
            resolve(customer);
          } else {
            resolve(null);
          }
        },
        error: (err) => {
          console.error("Error fetching customer data:", err);
          reject(err);
        }
      });
    });
  }
  // Ended
  mapStaffRooms(roomRange) {
    let staffData = this.localService.get("StaffData");
    if (!staffData) {
      this.labelRoomArray = [];
      return;
    }
    let staffDataParse = null;
    try {
      staffDataParse = JSON.parse(staffData);
    } catch (error) {
      console.error("Error parsing StaffData:", error);
      this.labelRoomArray = [];
      return;
    }
    if (!staffDataParse || !staffDataParse.room_no) {
      this.labelRoomArray = [];
      return;
    }
    let staffRoomNo = staffDataParse.room_no;
    if (!Array.isArray(staffRoomNo)) {
      this.labelRoomArray = [];
      return;
    }
    let finalRoomArray = staffRoomNo.filter((staff) => staff && staff.label).map((staff) => staff.label);
    this.labelRoomArray = finalRoomArray;
  }
  onRoomSearchChange() {
    const term = this.roomSearchTerm.trim();
    switch (this.selectedTab) {
      case "ASAP":
        this.asapCartComponent?.filterByValue(term);
        break;
      case "Schedule":
        this.scheduledComponent?.filterByValue(term);
        break;
      case "Delivered":
        this.deliveredComponent?.filterByValue(term);
        break;
      case "Processing":
        this.processingComponent?.filterByValue(term);
        break;
      case "Staff Delivered":
        this.staffDeliveredComponent?.filterByValue(term);
        break;
      case "My Escalation":
        this.escalatedComponent?.filterByValue(term);
        break;
      case "Staff Escalation":
        this.staffEscalatedComponent?.filterByValue(term);
        break;
      case "Priority":
        this.highPriorityComponent?.filterByValue(term);
        break;
      case "Cancelled":
        this.cancelledComponent?.filterByValue(term);
        break;
    }
  }
  convertLabelRoomsToValues(labelRoomArray) {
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
    labelRoomArray.forEach((room) => {
      const value = String(room).trim();
      const alphaNumericRange = value.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)$/);
      if (alphaNumericRange) {
        const start = alphaNumericRange[1];
        const end = alphaNumericRange[2];
        if (!isNaN(Number(start)) && !isNaN(Number(end))) {
          for (let i = Number(start); i <= Number(end); i++) {
            roomList.push(String(i));
          }
        } else if (/^\d+[A-Z]+$/i.test(start) && /^\d+[A-Z]+$/i.test(end)) {
          const prefix = start.match(/^\d+/)[0];
          const startSuffix = start.slice(prefix.length);
          const endSuffix = end.slice(prefix.length);
          roomList.push(...expandAlphaRange(startSuffix.toUpperCase(), endSuffix.toUpperCase()).map((suffix) => `${prefix}${suffix}`));
        } else if (/^[A-Z]+\d+$/i.test(start) && /^[A-Z]+\d+$/i.test(end)) {
          const prefix = start.match(/^[A-Z]+/i)[0];
          const startNum = parseInt(start.slice(prefix.length));
          const endNum = parseInt(end.slice(prefix.length));
          for (let i = startNum; i <= endNum; i++) {
            roomList.push(`${prefix}${i}`);
          }
        } else if (/^[A-Z]+$/i.test(start) && /^[A-Z]+$/i.test(end)) {
          roomList.push(...expandAlphaRange(start.toUpperCase(), end.toUpperCase()));
        } else {
          roomList.push(value);
        }
      } else {
        roomList.push(value);
      }
    });
    return roomList;
  }
  // Navigation for Create Task
  navigateToCreateTask() {
    this.router.navigate(["/task-management/create-task"]);
  }
  static \u0275fac = function TaskManagementComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TaskManagementComponent)(\u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(StaffListingService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(HotelListService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TaskManagementComponent, selectors: [["app-task-management"]], viewQuery: function TaskManagementComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(AsapCartComponent, 5);
      \u0275\u0275viewQuery(ScheduledComponent, 5);
      \u0275\u0275viewQuery(EscalatedFromComponent, 5);
      \u0275\u0275viewQuery(_c0, 5);
      \u0275\u0275viewQuery(_c1, 5);
      \u0275\u0275viewQuery(_c2, 5);
      \u0275\u0275viewQuery(_c3, 5);
      \u0275\u0275viewQuery(_c4, 5);
      \u0275\u0275viewQuery(_c5, 5);
      \u0275\u0275viewQuery(_c6, 5);
      \u0275\u0275viewQuery(_c7, 5);
      \u0275\u0275viewQuery(_c8, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.asapCartComponent = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.scheduledcomponent = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.highpriorityComponent = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.asapcartComponent = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.highPriorityComponent = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.processingComponent = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.scheduledComponent = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.deliveredComponent = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.escalatedComponent = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.staffEscalatedComponent = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.staffDeliveredComponent = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.cancelledComponent = _t.first);
    }
  }, outputs: { taskUpdated: "taskUpdated" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 26, vars: 14, consts: [["asapCart1", ""], ["highPriority", ""], ["processing", ""], ["delivered", ""], ["staff_delivered", ""], ["escalated", ""], ["staffEscalated", ""], ["cancelled", ""], ["noStaffActions", ""], [1, "main"], [1, "centered-container"], [1, "container"], ["class", "d-flex justify-content-end mb-2", 4, "ngIf"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-4"], [1, "d-flex", "gap-2", "align-items-center"], [1, "d-flex", 2, "border-radius", "10px", "background-color", "#EAEAEA"], [4, "ngFor", "ngForOf"], [1, "btn", "btn-outline-secondary", "d-flex", "align-items-center", "justify-content-center", 2, "background-color", "#EAEAEA", "color", "#800020", 3, "click"], [1, "fas", "fa-sync-alt", "me-1"], [1, "d-flex", "align-items-center", 2, "border-radius", "10px", "box-shadow", "0 0 5px rgba(0, 0, 0, 0.2)", "width", "15%"], ["type", "text", "placeholder", "Room no/name", 1, "form-control", "border-0", "bg-white", 2, "box-shadow", "none", "color", "black", "font-size", "13px", 3, "ngModelChange", "input", "ngModel"], [1, "px-2"], [1, "fas", "fa-search", 2, "color", "gray", "font-size", "13px"], ["class", "position-absolute mt-2 shadow-sm", "style", "background: white; padding: 12px 16px; border-radius: 10px; z-index: 1000; min-width: 10%; right: 4%; top: 21%", 4, "ngIf"], [3, "openAssigneeModal", "escalatedCountChanged", 4, "ngIf"], [3, "openAssigneeModal", 4, "ngIf"], [4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top: 0; left: 0; width: 100%; z-index: 9999;", 4, "ngIf"], ["class", "d-flex justify-content-center align-items-center staff-modal", "style", "height: 100vh; background: rgba(0,0,0,0.5); position: fixed; top: 0; left: 0; width: 100%; z-index: 10000;", 4, "ngIf"], [1, "d-flex", "justify-content-end", "mb-2"], [1, "btn", "fw-semibold", 2, "background-color", "#800020", "color", "#ffffff", "border-radius", "5px", "font-size", "13px", "padding", "5px 16px", 3, "click"], ["class", "btn tab-btn py-1 shadow-none", 3, "ngClass", "click", 4, "ngIf"], [1, "btn", "tab-btn", "py-1", "shadow-none", 3, "click", "ngClass"], ["class", "badge bg-danger ms-1", 4, "ngIf"], [1, "badge", "bg-danger", "ms-1"], [1, "position-absolute", "mt-2", "shadow-sm", 2, "background", "white", "padding", "12px 16px", "border-radius", "10px", "z-index", "1000", "min-width", "10%", "right", "4%", "top", "21%"], [2, "position", "absolute", "top", "-10px", "right", "12px", "width", "0", "height", "0", "border-left", "8px solid transparent", "border-right", "8px solid transparent", "border-bottom", "10px solid white"], [1, "d-flex", "align-items-center", "mb-2", 2, "cursor", "pointer"], [1, "fas", "fa-briefcase", "me-2", 2, "font-size", "14px"], [2, "font-weight", "500", "font-size", "14px"], [1, "d-flex", "align-items-center", 2, "cursor", "pointer"], [1, "fas", "fa-clock", "me-2", 2, "font-size", "14px"], [3, "openAssigneeModal", "escalatedCountChanged"], [3, "openAssigneeModal"], [1, "d-flex", "justify-content-center", "align-items-center", "staff-modal", 2, "height", "100vh", "background", "rgba(0,0,0,0.5)", "position", "fixed", "top", "0", "left", "0", "width", "100%", "z-index", "9999"], [1, "bg-white", "p-4", "rounded", 2, "width", "35%", "border-radius", "20px"], [1, "fw-bold", "mb-4", 2, "font-size", "18px"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-2"], [1, "fw-bold", "mb-0", 2, "font-size", "14px"], [1, "rounded", "p-3", "d-flex", "flex-wrap", "gap-2", 2, "border", "1px dashed #D5D5D5"], ["class", "text-muted fw-semibold", "style", "font-size: 13px;", 4, "ngIf"], ["class", "px-2 py-1 rounded", "style", "font-size: 13px", 3, "ngStyle", "click", 4, "ngFor", "ngForOf"], ["class", "mt-4", 4, "ngIf", "ngIfElse"], [1, "text-muted", "fw-semibold", 2, "font-size", "13px"], [1, "px-2", "py-1", "rounded", 2, "font-size", "13px", 3, "click", "ngStyle"], [1, "mt-4"], [1, "btn", "fw-bold", "w-100", "mb-2", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click", "disabled"], [1, "btn", "w-100", "shadow-none", 2, "background-color", "#C4C4C4", "color", "white", 3, "click"], [1, "btn", "w-100", "shadow-none", "mt-4", 2, "background-color", "#800020", "color", "white", 3, "click"], [1, "d-flex", "justify-content-center", "align-items-center", "staff-modal", 2, "height", "100vh", "background", "rgba(0,0,0,0.5)", "position", "fixed", "top", "0", "left", "0", "width", "100%", "z-index", "10000"], [1, "bg-white", "p-3", "rounded", 2, "width", "30%", "border-radius", "20px", "text-align", "center"], [1, "fw-bold", "mb-3", 2, "font-size", "18px", "color", "#800020"], [1, "mb-3", 2, "font-size", "16px", "color", "#545460"], [1, "fw-bold"], [1, "btn", "w-25", "shadow-none", 2, "background-color", "#800020", "color", "white", 3, "click"]], template: function TaskManagementComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 9);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 10)(3, "div", 11);
      \u0275\u0275template(4, TaskManagementComponent_div_4_Template, 3, 0, "div", 12);
      \u0275\u0275elementStart(5, "div", 13)(6, "div", 14)(7, "div", 15);
      \u0275\u0275template(8, TaskManagementComponent_ng_container_8_Template, 2, 1, "ng-container", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "button", 17);
      \u0275\u0275listener("click", function TaskManagementComponent_Template_button_click_9_listener() {
        return ctx.refreshTabData();
      });
      \u0275\u0275element(10, "i", 18);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "div", 19)(12, "input", 20);
      \u0275\u0275twoWayListener("ngModelChange", function TaskManagementComponent_Template_input_ngModelChange_12_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.roomSearchTerm, $event) || (ctx.roomSearchTerm = $event);
        return $event;
      });
      \u0275\u0275listener("input", function TaskManagementComponent_Template_input_input_12_listener() {
        return ctx.onRoomSearchChange();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "span", 21);
      \u0275\u0275element(14, "i", 22);
      \u0275\u0275elementEnd();
      \u0275\u0275template(15, TaskManagementComponent_div_15_Template, 10, 0, "div", 23);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(16, TaskManagementComponent_app_asap_cart_16_Template, 2, 0, "app-asap-cart", 24)(17, TaskManagementComponent_app_escalated_from_17_Template, 2, 0, "app-escalated-from", 25)(18, TaskManagementComponent_app_processing_18_Template, 2, 0, "app-processing", 26)(19, TaskManagementComponent_app_delivered_19_Template, 2, 0, "app-delivered", 26)(20, TaskManagementComponent_app_staff_delivered_20_Template, 2, 0, "app-staff-delivered", 26)(21, TaskManagementComponent_app_escalated_21_Template, 2, 0, "app-escalated", 26)(22, TaskManagementComponent_app_staff_escalation_22_Template, 2, 0, "app-staff-escalation", 26)(23, TaskManagementComponent_app_cancelled_23_Template, 2, 0, "app-cancelled", 26)(24, TaskManagementComponent_div_24_Template, 13, 5, "div", 27)(25, TaskManagementComponent_div_25_Template, 11, 1, "div", 28);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.at_desk === true);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngForOf", ctx.tabs);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.roomSearchTerm);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.showFilterDropdown);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedTab === "ASAP");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedTab === "Priority");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedTab === "Processing");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedTab === "Delivered");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedTab === "Staff Delivered");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedTab === "My Escalation");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedTab === "Staff Escalation");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedTab === "Cancelled");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.taskUpdateModal);
    }
  }, dependencies: [AlertsComponent, CommonModule, NgClass, NgForOf, NgIf, NgStyle, AsapCartComponent, ProcessingComponent, DeliveredComponent, EscalatedComponent, StaffEscalatedComponent, EscalatedFromComponent, StaffDeliveredComponent, CancelledComponent, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px 0;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.tabContainer[_ngcontent-%COMP%]   .tab[_ngcontent-%COMP%] {\n  margin-bottom: 0 !important;\n  font-weight: 600;\n  font-size: 15px;\n  padding: 4px 8px;\n}\n.tab-btn[_ngcontent-%COMP%] {\n  color: #1A1A1A;\n  border: none;\n  font-weight: 600;\n  font-size: 13px;\n}\n.tab-btn.active[_ngcontent-%COMP%] {\n  background-color: #800020 !important;\n  color: white !important;\n}\n.staff-modal[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%], \n.staff-modal[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #1A1A1A;\n}\n/*# sourceMappingURL=task-management.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TaskManagementComponent, { className: "TaskManagementComponent", filePath: "src\\app\\task-management\\task-management.component.ts", lineNumber: 35 });
})();

// src/app/task-management/create-task/create-task.component.ts
function CreateTaskComponent_div_19_input_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 47, 0);
    \u0275\u0275twoWayListener("ngModelChange", function CreateTaskComponent_div_19_input_1_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.roomSearchText, $event) || (ctx_r1.roomSearchText = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function CreateTaskComponent_div_19_input_1_Template_input_input_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.filterRooms());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.roomSearchText);
  }
}
function CreateTaskComponent_div_19_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275listener("click", function CreateTaskComponent_div_19_div_3_Template_div_click_0_listener() {
      const room_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectRoom(room_r4));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const room_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", room_r4 === ctx_r1.room_no);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", room_r4, " ");
  }
}
function CreateTaskComponent_div_19_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275text(1, " No rooms found ");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275template(1, CreateTaskComponent_div_19_input_1_Template, 2, 1, "input", 43);
    \u0275\u0275elementStart(2, "div", 44);
    \u0275\u0275template(3, CreateTaskComponent_div_19_div_3_Template, 2, 3, "div", 45)(4, CreateTaskComponent_div_19_div_4_Template, 2, 0, "div", 46);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.allRooms.length > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.filteredRooms);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.filteredRooms.length === 0);
  }
}
function CreateTaskComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275text(1, " Please select room no ");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_ng_container_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "-- Select Room No First --");
    \u0275\u0275elementContainerEnd();
  }
}
function CreateTaskComponent_ng_container_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "No guest data found");
    \u0275\u0275elementContainerEnd();
  }
}
function CreateTaskComponent_ng_container_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, "-- Select Guest (optional) --");
    \u0275\u0275elementContainerEnd();
  }
}
function CreateTaskComponent_option_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const guest_r5 = ctx.$implicit;
    \u0275\u0275property("ngValue", guest_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", guest_r5.guestDetails.First_Name, " ", guest_r5.guestDetails.Last_Name || "", " ");
  }
}
function CreateTaskComponent_span_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 51);
    \u0275\u0275listener("click", function CreateTaskComponent_span_31_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearGuest());
    });
    \u0275\u0275text(1, "\u2715");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_option_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const dept_r7 = ctx.$implicit;
    \u0275\u0275property("ngValue", dept_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", dept_r7.name || dept_r7.description, " ");
  }
}
function CreateTaskComponent_div_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275text(1, " Please select category ");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_option_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const service_r8 = ctx.$implicit;
    \u0275\u0275property("ngValue", service_r8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", service_r8.name, " ");
  }
}
function CreateTaskComponent_div_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275text(1, " Please select service ");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_small_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 52);
    \u0275\u0275text(1, " Services will be listed based on the selected category. ");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_small_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 52);
    \u0275\u0275text(1, " No services available for the selected category. ");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_div_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "label", 9);
    \u0275\u0275text(2, " Remarks ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 53);
    \u0275\u0275twoWayListener("ngModelChange", function CreateTaskComponent_div_57_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.help_remarks, $event) || (ctx_r1.help_remarks = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.help_remarks);
  }
}
function CreateTaskComponent_div_58_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 52);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" (Min: ", (ctx_r1.service_name == null ? null : ctx_r1.service_name.minimum_quantity) || 0, ", Max: ", (ctx_r1.service_name == null ? null : ctx_r1.service_name.maximum_quantity) || "\u221E", ") ");
  }
}
function CreateTaskComponent_div_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "label", 54);
    \u0275\u0275text(2, " Quantity ");
    \u0275\u0275template(3, CreateTaskComponent_div_58_span_3_Template, 2, 2, "span", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 55)(5, "button", 56);
    \u0275\u0275listener("click", function CreateTaskComponent_div_58_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.decreaseServiceQuantity());
    });
    \u0275\u0275text(6, " \u2212 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 57);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 56);
    \u0275\u0275listener("click", function CreateTaskComponent_div_58_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.increaseServiceQuantity());
    });
    \u0275\u0275text(10, " + ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", (ctx_r1.service_name == null ? null : ctx_r1.service_name.minimum_quantity) || (ctx_r1.service_name == null ? null : ctx_r1.service_name.maximum_quantity));
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.serviceQuantity <= ((ctx_r1.service_name == null ? null : ctx_r1.service_name.minimum_quantity) || 0));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.serviceQuantity);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", (ctx_r1.service_name == null ? null : ctx_r1.service_name.maximum_quantity) && ctx_r1.serviceQuantity >= ctx_r1.service_name.maximum_quantity);
  }
}
function CreateTaskComponent_div_59_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60)(1, "div", 61)(2, "span", 62);
    \u0275\u0275text(3, "Loading restaurants...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 63);
    \u0275\u0275text(5, "Loading restaurants...");
    \u0275\u0275elementEnd()();
  }
}
function CreateTaskComponent_div_59_div_7_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 66);
    \u0275\u0275listener("click", function CreateTaskComponent_div_59_div_7_div_1_Template_div_click_0_listener() {
      const outlet_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectOutlet(outlet_r12));
    });
    \u0275\u0275elementStart(1, "div", 67);
    \u0275\u0275element(2, "img", 68);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 69);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const outlet_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("selected", (ctx_r1.selectedOutlet == null ? null : ctx_r1.selectedOutlet.id) === outlet_r12.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", outlet_r12.takephoto || ctx_r1.fallbackOutletImage, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(outlet_r12.name);
  }
}
function CreateTaskComponent_div_59_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275template(1, CreateTaskComponent_div_59_div_7_div_1_Template, 5, 4, "div", 65);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.menuOutlets);
  }
}
function CreateTaskComponent_div_59_ng_template_8_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275text(1, " No restaurants available for Menu Ordering. ");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_div_59_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, CreateTaskComponent_div_59_ng_template_8_div_0_Template, 2, 0, "div", 70);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngIf", !ctx_r1.loadingOutlets);
  }
}
function CreateTaskComponent_div_59_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71);
    \u0275\u0275text(1, " Please select an outlet ");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_div_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 31)(2, "label", 9);
    \u0275\u0275text(3, " Select Restaurant");
    \u0275\u0275elementStart(4, "span", 10);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, CreateTaskComponent_div_59_div_6_Template, 6, 0, "div", 58)(7, CreateTaskComponent_div_59_div_7_Template, 2, 1, "div", 59)(8, CreateTaskComponent_div_59_ng_template_8_Template, 1, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(10, CreateTaskComponent_div_59_div_10_Template, 2, 0, "div", 35);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const noOutletTpl_r13 = \u0275\u0275reference(9);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r1.loadingOutlets);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingOutlets && ctx_r1.menuOutlets.length > 0)("ngIfElse", noOutletTpl_r13);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.validateForm && !ctx_r1.selectedOutlet);
  }
}
function CreateTaskComponent_div_60_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1, "*");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_div_60_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60)(1, "div", 61)(2, "span", 62);
    \u0275\u0275text(3, "Loading menus...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 63);
    \u0275\u0275text(5, "Loading menus...");
    \u0275\u0275elementEnd()();
  }
}
function CreateTaskComponent_div_60_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 76)(1, "input", 77);
    \u0275\u0275twoWayListener("ngModelChange", function CreateTaskComponent_div_60_div_6_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.productSearchText, $event) || (ctx_r1.productSearchText = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function CreateTaskComponent_div_60_div_6_Template_input_input_1_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onProductSearch());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.products.length)("placeholder", ctx_r1.products.length ? "Search product name..." : "No products to search");
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.productSearchText);
  }
}
function CreateTaskComponent_div_60_div_7_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 80)(1, "div", 67);
    \u0275\u0275element(2, "img", 81);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 82);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 83);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 84)(8, "button", 85);
    \u0275\u0275listener("click", function CreateTaskComponent_div_60_div_7_div_1_Template_button_click_8_listener() {
      const product_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.decreaseQty(product_r16));
    });
    \u0275\u0275text(9, "\u2212");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 86);
    \u0275\u0275listener("click", function CreateTaskComponent_div_60_div_7_div_1_Template_button_click_12_listener() {
      const product_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.increaseQty(product_r16));
    });
    \u0275\u0275text(13, "+");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const product_r16 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", (product_r16.assets[0] == null ? null : product_r16.assets[0].image_source) || ctx_r1.fallbackProductImage, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r16.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B9", product_r16.pricing.raw.price, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", product_r16.qty === 0);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(product_r16.qty);
  }
}
function CreateTaskComponent_div_60_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 78);
    \u0275\u0275template(1, CreateTaskComponent_div_60_div_7_div_1_Template, 14, 5, "div", 79);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.paginatedProducts);
  }
}
function CreateTaskComponent_div_60_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87);
    \u0275\u0275text(1, " No menu items found ");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_div_60_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71);
    \u0275\u0275text(1, " Please select at least one item ");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_div_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 31)(2, "label", 9);
    \u0275\u0275text(3, " Select Menus");
    \u0275\u0275template(4, CreateTaskComponent_div_60_span_4_Template, 2, 0, "span", 72);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, CreateTaskComponent_div_60_div_5_Template, 6, 0, "div", 58)(6, CreateTaskComponent_div_60_div_6_Template, 2, 3, "div", 73)(7, CreateTaskComponent_div_60_div_7_Template, 2, 1, "div", 74)(8, CreateTaskComponent_div_60_div_8_Template, 2, 0, "div", 75)(9, CreateTaskComponent_div_60_div_9_Template, 2, 0, "div", 35);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.paginatedProducts.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loadingProducts);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingProducts);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingProducts);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingProducts && ctx_r1.filteredProducts.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.validateForm && !ctx_r1.hasSelectedProducts());
  }
}
function CreateTaskComponent_div_61_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 88)(1, "button", 85);
    \u0275\u0275listener("click", function CreateTaskComponent_div_61_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prevPage());
    });
    \u0275\u0275text(2, " Previous ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 85);
    \u0275\u0275listener("click", function CreateTaskComponent_div_61_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r17);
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
function CreateTaskComponent_div_62_div_1_tr_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 98);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 99);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 99);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 98)(12, "button", 100);
    \u0275\u0275listener("click", function CreateTaskComponent_div_62_div_1_tr_18_Template_button_click_12_listener() {
      const product_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeSelectedProduct(product_r19));
    });
    \u0275\u0275text(13, "\xD7");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const product_r19 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r19.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r19.qty);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B9", \u0275\u0275pipeBind2(7, 4, product_r19.pricing.raw.price * product_r19.qty, "1.0-2"), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u20B9", \u0275\u0275pipeBind2(10, 7, product_r19.pricing.raw.price * product_r19.qty * 1.18, "1.0-2"), "");
  }
}
function CreateTaskComponent_div_62_div_1_tfoot_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tfoot")(1, "tr")(2, "th", 101);
    \u0275\u0275text(3, "Total:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "th", 99);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "th");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B9", \u0275\u0275pipeBind2(6, 1, ctx_r1.getTotalAmount(), "1.0-2"), "");
  }
}
function CreateTaskComponent_div_62_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 90)(1, "label", 9);
    \u0275\u0275text(2, "Selected Items:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 91)(4, "table", 92)(5, "thead")(6, "tr")(7, "th", 93);
    \u0275\u0275text(8, "Product Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 94);
    \u0275\u0275text(10, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 95);
    \u0275\u0275text(12, "Price(Excl Tax )");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th", 95);
    \u0275\u0275text(14, "Price(Incl Tax )");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 96);
    \u0275\u0275text(16, "Action");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "tbody");
    \u0275\u0275template(18, CreateTaskComponent_div_62_div_1_tr_18_Template, 14, 10, "tr", 97);
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, CreateTaskComponent_div_62_div_1_tfoot_19_Template, 8, 4, "tfoot", 19);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(18);
    \u0275\u0275property("ngForOf", ctx_r1.getSelectedProducts());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getSelectedProducts().length > 0);
  }
}
function CreateTaskComponent_div_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275template(1, CreateTaskComponent_div_62_div_1_Template, 20, 2, "div", 89);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasSelectedProducts());
  }
}
function CreateTaskComponent_div_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 102);
    \u0275\u0275text(1, " Select a category to view assignable staff. ");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_div_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 102);
    \u0275\u0275text(1, " No staff available for the selected category. ");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_span_72_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 103);
    \u0275\u0275listener("click", function CreateTaskComponent_span_72_Template_span_click_0_listener() {
      const staff_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectStaff(staff_r21));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const staff_r21 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngStyle", ctx_r1.getCompleteStaffStyle(staff_r21));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", staff_r21.id == ctx_r1.selfStaffId ? "Self Assign" : staff_r21.full_name, " ");
  }
}
function CreateTaskComponent_div_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71);
    \u0275\u0275text(1, " Please assign a staff member ");
    \u0275\u0275elementEnd();
  }
}
function CreateTaskComponent_div_82_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 104)(1, "div", 105)(2, "h2");
    \u0275\u0275text(3, "Change Restaurant?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "You have already selected menu items from another restaurant. Changing the restaurant will remove all selected items. Do you want to continue?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 106)(7, "button", 107);
    \u0275\u0275listener("click", function CreateTaskComponent_div_82_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeClearMenuModal());
    });
    \u0275\u0275text(8, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 108);
    \u0275\u0275listener("click", function CreateTaskComponent_div_82_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmChangeRestaurant());
    });
    \u0275\u0275text(10, "Yes, Continue");
    \u0275\u0275elementEnd()()()();
  }
}
var CreateTaskComponent = class _CreateTaskComponent {
  router;
  alertService;
  loaderService;
  localService;
  departmentService;
  serviceDetails;
  taskManagementService;
  http;
  hotelenrollmenttabviewService;
  elementRef;
  customerdata = {};
  room_no = "";
  roomToRangeLabelMap = {};
  loadingGuest = false;
  selectedGuest = null;
  // full guest record
  guestList = [];
  // list of all guests for the room
  guest_name = "";
  guestMessage = "Enter room no to list guest";
  category = null;
  service_name = null;
  help_remarks = "";
  serviceQuantity = 0;
  // Quantity for service
  menuOutlets = [];
  selectedOutlet = null;
  loadingOutlets = false;
  fallbackOutletImage = "https://guestezee.s3.ap-south-2.amazonaws.com/Guestezee/Brand/Re.png";
  // fallbackOutletImage = '';
  products = [];
  loadingProducts = false;
  fallbackProductImage = "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/menu+4.png";
  // Flag to show modal
  isClearMenuModalOpen = false;
  pendingOutletChange = null;
  // Pagination
  currentPage = 1;
  pageSize = 20;
  totalPages = 0;
  paginatedProducts = [];
  productSearchText = "";
  filteredProducts = [];
  departments = [];
  services = [];
  defaultServices = [];
  filteredServices = [];
  // Staff assignment
  staves = [];
  selectedStaff = null;
  isStaffSelected = false;
  validateForm = false;
  member_id;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  // Newly added for task allocation purpose
  selfStaffId;
  // Newly added for room labelling
  isRoomDropdownOpen = false;
  roomSearchText = "";
  allRooms = [];
  filteredRooms = [];
  // End of newly added for room labelling
  constructor(router, alertService, loaderService, localService, departmentService, serviceDetails, taskManagementService, http, hotelenrollmenttabviewService, elementRef) {
    this.router = router;
    this.alertService = alertService;
    this.loaderService = loaderService;
    this.localService = localService;
    this.departmentService = departmentService;
    this.serviceDetails = serviceDetails;
    this.taskManagementService = taskManagementService;
    this.http = http;
    this.hotelenrollmenttabviewService = hotelenrollmenttabviewService;
    this.elementRef = elementRef;
  }
  ngOnInit() {
    this.member_id = this.localService.get("MemberId");
    this.selfStaffId = Number(this.localService.get("UserId"));
    this.getDefaultServices();
    if (this.member_id) {
      this.getDepartmentById(this.member_id);
      this.getAllServices(this.member_id);
      this.getCustomerById().then(() => {
        this.initializeRoomsFromCustomer();
      }).catch((err) => {
        console.error("Failed to load customer settings", err);
      });
    }
  }
  /** Returns the logged-in person's name for task_created_by. */
  getStaffName() {
    let name;
    if (!name && this.localService.get("CustomerType") === "Staff") {
      try {
        const staffData = JSON.parse(this.localService.get("StaffData") || "{}");
        name = staffData.full_name || staffData.first_name || "";
      } catch {
        name = "";
      }
    }
    return name;
  }
  getDepartmentById(memberId) {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: memberId
        }
      }
    };
    this.departmentService.getAllDepartments(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        const allDepartments = resp.result.data;
        const isStaff = this.localService.get("CustomerType") === "Staff";
        if (isStaff) {
          let userData = this.localService.get("StaffData");
          let userDataParse = userData ? JSON.parse(userData) : null;
          let userDepartment = [];
          if (userDataParse?.hierarchy && Array.isArray(userDataParse.hierarchy)) {
            userDepartment = userDataParse.hierarchy.map((item) => item.department);
          } else if (userDataParse?.hierarchy?.department) {
            userDepartment = [userDataParse.hierarchy.department];
          }
          if (userDepartment.length > 0) {
            this.departments = allDepartments.filter((dept) => userDepartment.includes(dept.name));
          } else {
            this.departments = allDepartments;
          }
        } else {
          this.departments = allDepartments;
        }
      } else {
        this.departments = [];
      }
    }, (err) => {
      this.departments = [];
      console.error("Error fetching departments:", err);
    });
  }
  getAllServices(memberId) {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: memberId
        }
      }
    };
    this.serviceDetails.getAllServices(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.services = resp.result.data;
        this.applyServiceFilter();
      } else {
        this.services = [];
        this.applyServiceFilter();
      }
    }, (err) => {
      console.error("Error fetching services:", err);
      this.services = [];
      this.filteredServices = [];
    });
  }
  getDefaultServices() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          belongs_to: ["Help Service", "Menu Ordering"]
        }
      }
    };
    this.serviceDetails.getAllServices(requestBody).subscribe((resp) => {
      if (resp.success === 1 && resp.status_code === 200) {
        this.defaultServices = resp.result.data;
      } else {
        this.defaultServices = [];
      }
      this.applyServiceFilter();
    }, (err) => {
      console.error("Error fetching services:", err);
      this.defaultServices = [];
    });
  }
  onCategoryChange() {
    this.applyServiceFilter();
    this.service_name = null;
  }
  applyServiceFilter() {
    if (!this.category) {
      this.filteredServices = [];
      this.getAllStavesByCategory();
      return;
    }
    const departmentName = this.category.name;
    const shouldExcludeService = (s) => {
      const name = (s?.name || "").toLowerCase();
      const belongsTo = (s?.belongs_to || "").toLowerCase();
      if (name === "checkout" || name === "late checkout") {
        return true;
      }
      if (belongsTo === "checkout" || belongsTo === "late checkout") {
        return true;
      }
      return false;
    };
    let categoryServices = [];
    if (this.services?.length) {
      categoryServices = this.services.filter((s) => s.department === departmentName && !shouldExcludeService(s) && s?.is_active === true);
    }
    let departmentDefaultServices = [];
    if (this.departments?.length && this.defaultServices?.length) {
      const currentDept = this.departments.find((d) => d.name === departmentName);
      if (currentDept && Array.isArray(currentDept.default_services)) {
        const allowedDefaultNames = currentDept.default_services.map((n) => (n || "").toString().toLowerCase());
        departmentDefaultServices = this.defaultServices.filter((s) => {
          if (shouldExcludeService(s)) {
            return false;
          }
          const belongsTo = (s?.belongs_to || "").toLowerCase();
          const isAllowedDefaultBelongsTo = belongsTo === "menu ordering" || belongsTo === "help service";
          if (!isAllowedDefaultBelongsTo) {
            return false;
          }
          const serviceName = (s?.name || "").toLowerCase();
          if (s?.is_active !== true) {
            return false;
          }
          return allowedDefaultNames.includes(serviceName);
        });
      }
    }
    this.filteredServices = [
      ...departmentDefaultServices,
      ...categoryServices
    ];
    this.getAllStavesByCategory();
  }
  onRoomNoChange() {
    this.clearGuest();
    this.guestMessage = "Enter room no to list guest";
    this.getGuestDetailsByRoom();
  }
  getGuestDetailsByRoom() {
    if (!this.room_no) {
      this.clearGuest();
      this.guestMessage = "Enter room no to list guest";
      return;
    }
    this.loadingGuest = true;
    this.guestMessage = "";
    this.guestList = [];
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: this.member_id,
          room_no: this.room_no
        }
      },
      payload: {}
    };
    this.taskManagementService.getGuestDetails(requestBody).subscribe((resp) => {
      this.loadingGuest = false;
      this.clearGuest();
      this.guestMessage = "";
      if (resp?.success === 1 && resp.result?.data?.length > 0) {
        const guestRecord = resp.result.data[0];
        const guestDetailsList = Array.isArray(guestRecord?.guestDatas) ? guestRecord.guestDatas : [];
        if (guestDetailsList.length > 0) {
          this.guestList = guestDetailsList.map((guestDetails) => ({
            guestRecord,
            guestDetails
          }));
          this.selectedGuest = this.guestList[0];
          const firstGuest = this.guestList[0].guestDetails;
          this.guest_name = `${firstGuest.First_Name} ${firstGuest.Last_Name || ""}`.trim();
          this.guestMessage = "";
        } else {
          this.guestMessage = "No guest found for this room";
        }
      } else {
        this.guestMessage = "No guest found for this room";
      }
    }, (err) => {
      this.loadingGuest = false;
      console.error("Failed to fetch guest details", err);
      this.alertService.error("Failed to fetch guest details", this.options);
      this.clearGuest();
      this.guestMessage = "No guest found for this room";
    });
  }
  clearGuest() {
    this.guest_name = "";
    this.selectedGuest = null;
  }
  /*   getAllStavesByCategory() {
          this.staves = [];
          this.selectedStaff = null;
          this.isStaffSelected = false;
          if (!this.category) {
              return;
          }
          const categoryName = this.category.name;
          // First, fetch all staff for the category
          const findObject: any = {
              is_available: true,
              at_desk: false,
              member_id: this.member_id,
              "hierarchy.department": categoryName,
          };
          const requestBody = {
              domain_name: DOMAIN_NAME,
              user_id: USER_ID,
              extras: {
                  find: findObject
              }
          };
          this.taskManagementService.getAllStaves(requestBody).subscribe(
              (resp: any) => {
                  if (resp?.success === 1 && resp.status_code === 200) {
                      const allStaves = resp.result.data || [];
                      // Extract all unique higher_level_officer IDs
                      const officerIds = new Set<number>();
                      allStaves.forEach((staff: any) => {
                          if (staff.higher_level_officer && Array.isArray(staff.higher_level_officer)) {
                              staff.higher_level_officer.forEach((officer: any) => {
                                  if (officer.id) {
                                      officerIds.add(officer.id);
                                  }
                              });
                          }
                      });
                      if (officerIds.size === 0) {
                          this.staves = [];
                          // console.log('No higher level officers found');
                          return;
                      }
                      // Fetch all staff (including officers) to get their at_desk values
                      const allStaffRequestBody = {
                          domain_name: DOMAIN_NAME,
                          user_id: USER_ID,
                          extras: {
                              find: {
                                  member_id: this.member_id
                              }
                          }
                      };
                      this.taskManagementService.getAllStaves(allStaffRequestBody).subscribe(
                          (allStaffResp: any) => {
                              if (allStaffResp?.success === 1 && allStaffResp.status_code === 200) {
                                  const allStaffData = allStaffResp.result.data || [];
                                  // Create a map of officer ID to officer details (for quick lookup)
                                  const officerMap = new Map<number, any>();
                                  allStaffData.forEach((staff: any) => {
                                      if (officerIds.has(staff.id)) {
                                          officerMap.set(staff.id, staff);
                                      }
                                  });
                                  // Filter staff based on condition:
                                  // Staff should be included if their higher_level_officer's department
                                  // array includes the category name AND that officer has at_desk: true
                                  this.staves = allStaves.filter((staff: any) => {
                                      if (!staff.higher_level_officer || !Array.isArray(staff.higher_level_officer)) {
                                          return false;
                                      }
                                      // Check each higher level officer
                                      return staff.higher_level_officer.some((officer: any) => {
                                          // Check if officer's department array includes the category name
                                          if (!officer.department || !Array.isArray(officer.department)) {
                                              return false;
                                          }
  
                                          const departmentMatches = officer.department.includes(categoryName);
                                          if (!departmentMatches) {
                                              return false;
                                          }
                                          // Check if officer has at_desk: true
                                          const officerDetails = officerMap.get(officer.id);
                                          if (!officerDetails) {
                                              return false;
                                          }
                                          return officerDetails.at_desk === true;
                                      });
                                  });
  
                                  // console.log('Filtered Staves (with at_desk check):', this.staves);
                              } else {
                                  this.staves = [];
                                  // console.log('Failed to fetch all staff data');
                              }
                          },
                          (err: any) => {
                              console.error('Error fetching all staff data:', err);
                              this.staves = [];
                          }
                      );
                  } else {
                      this.staves = [];
                  }
              },
              (err: any) => {
                  console.error('Error fetching staves for category:', err);
                  this.staves = [];
              }
          );
  
      } */
  //   Newly added for task allocation purpose
  // For finding desk staff based on requested task category
  getAllStavesByCategory() {
    this.staves = [];
    this.selectedStaff = null;
    this.isStaffSelected = false;
    if (!this.category) {
      return;
    }
    const categoryName = this.category.name;
    const currentDeskStaffId = Number(this.localService.get("UserId"));
    let userData = this.localService.get("StaffData");
    let userDataParse = userData ? JSON.parse(userData) : null;
    let userDepartment = [];
    if (userDataParse?.hierarchy && Array.isArray(userDataParse.hierarchy)) {
      userDepartment = userDataParse.hierarchy.map((item) => item.department);
    } else if (userDataParse?.hierarchy?.department) {
      userDepartment = [userDataParse.hierarchy.department];
    }
    const isSameDepartment = userDepartment.includes(categoryName);
    if (isSameDepartment) {
      this.fetchStaves(categoryName, currentDeskStaffId, currentDeskStaffId);
    } else {
      const deskFindObject = {
        "hierarchy.department": categoryName,
        "at_desk": true,
        // "is_available": true,
        "member_id": this.member_id
      };
      const deskRequestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: { find: deskFindObject }
      };
      this.taskManagementService.getAllStaves(deskRequestBody).subscribe((resp) => {
        if (resp?.success === 1 && resp.status_code === 200 && resp.result.data && resp.result.data.length > 0) {
          const otherDepartmentDeskStaffId = resp.result.data[0].id;
          this.fetchStaves(categoryName, currentDeskStaffId, otherDepartmentDeskStaffId);
        } else {
          this.staves = [];
        }
      }, (err) => {
        console.error("Error fetching desk staff:", err);
        this.staves = [];
      });
    }
  }
  fetchStaves(categoryName, desk_id, higher_level_officer_id) {
    const findObject = {
      is_available: true,
      at_desk: false,
      member_id: this.member_id,
      task_allocation_purpose: true,
      "hierarchy.department": categoryName,
      "higher_level_officer.id": higher_level_officer_id
    };
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: { find: findObject }
    };
    this.taskManagementService.getAllStaves(requestBody).subscribe((resp) => {
      if (resp?.success === 1 && resp.status_code === 200) {
        this.staves = resp.result.data || [];
      } else {
        this.staves = [];
      }
    }, (err) => {
      console.error("Error fetching staves:", err);
      this.staves = [];
    });
  }
  selectStaff(staff) {
    if (this.selectedStaff && this.selectedStaff.id === staff.id) {
      this.selectedStaff = null;
      this.isStaffSelected = false;
    } else {
      this.selectedStaff = staff;
      this.isStaffSelected = true;
    }
  }
  getCompleteStaffStyle(staff) {
    let style = {};
    if (staff.is_available === true) {
      style.backgroundColor = "#D0FFC6";
      style.color = "#078338";
      style.cursor = "pointer";
    }
    if (this.selectedStaff?.id === staff.id) {
      style.border = "2px solid #078338";
      style.fontWeight = "600";
    }
    return style;
  }
  onServiceChange() {
    return __async(this, null, function* () {
      if (this.service_name?.quantity === true) {
        this.serviceQuantity = this.service_name.minimum_quantity || 0;
      } else {
        this.serviceQuantity = 0;
      }
      if (this.service_name?.belongs_to === "Menu Ordering") {
        yield this.getCustomerById();
        this.getMenuOutlets();
      } else {
        this.loadingOutlets = false;
        this.loadingProducts = false;
        this.selectedOutlet = null;
        this.clearSelectedMenus();
      }
      if (this.service_name?.belongs_to !== "Help Service") {
        this.help_remarks = "";
      }
    });
  }
  getCustomerById() {
    return new Promise((resolve, reject) => {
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
  getMenuOutlets() {
    if (!this.customerdata?.Hotel_Code || !this.member_id) {
      console.error("Cannot fetch outlets: Hotel_Code or member_id missing");
      this.menuOutlets = [];
      this.loadingOutlets = false;
      return;
    }
    this.loadingOutlets = true;
    this.menuOutlets = [];
    const requestBody = {
      domain_name: "https://www.guestezee.com",
      user_id: 12,
      extras: {
        find: {
          Hotel_Code: this.customerdata.Hotel_Code
        },
        pagination: false,
        sorting: false
      }
    };
    this.taskManagementService.getAllOutlets(requestBody).subscribe((resp) => {
      this.loadingOutlets = false;
      if (resp?.success === 1 && resp.status_code === 200) {
        this.menuOutlets = (resp.result?.data || []).map((outlet) => __spreadProps(__spreadValues({}, outlet), {
          id: outlet.winhms_outlet_id
        }));
      } else {
        this.menuOutlets = [];
      }
    }, () => {
      this.loadingOutlets = false;
      this.menuOutlets = [];
    });
  }
  /* selectOutlet(outlet: any) {
      this.selectedOutlet = outlet;
      // console.log('Selected Outlet:', this.selectedOutlet);
      this.productSearchText = '';
      this.filteredProducts = [];
      this.getProductsByOutlet(outlet);
  } */
  // Updated selectOutlet
  /*  selectOutlet(outlet: any) {
       if (this.selectedOutlet?.id === outlet.id) return; // match id
       if (this.selectedOutlet && this.hasSelectedProducts()) {
           this.pendingOutletChange = outlet;
           this.isClearMenuModalOpen = true;
           return;
       }
       this.applyOutletChange(outlet);
   } */
  selectOutlet(outlet) {
    if (this.selectedOutlet?.id === outlet.id) {
      this.clearSelectedMenus();
      this.selectedOutlet = null;
      return;
    }
    if (this.selectedOutlet && this.hasSelectedProducts()) {
      this.pendingOutletChange = outlet;
      this.isClearMenuModalOpen = true;
      return;
    }
    this.applyOutletChange(outlet);
  }
  // Close modal
  closeClearMenuModal() {
    this.isClearMenuModalOpen = false;
    this.pendingOutletChange = null;
  }
  // Confirm change
  confirmChangeRestaurant() {
    if (this.pendingOutletChange) {
      this.clearSelectedMenus();
      this.applyOutletChange(this.pendingOutletChange);
      this.pendingOutletChange = null;
    }
    this.isClearMenuModalOpen = false;
  }
  // Apply outlet change logic
  applyOutletChange(outlet) {
    this.selectedOutlet = outlet;
    this.productSearchText = "";
    this.filteredProducts = [];
    this.getProductsByOutlet(outlet);
  }
  clearSelectedMenus() {
    this.products.forEach((p) => p.qty = 0);
    this.products = [];
    this.filteredProducts = [];
    this.paginatedProducts = [];
    this.currentPage = 1;
    this.totalPages = 0;
    this.loadingProducts = false;
  }
  getProductsByOutlet(outlet) {
    this.currentPage = 1;
    this.productSearchText = "";
    this.loadingProducts = true;
    this.products = [];
    this.paginatedProducts = [];
    this.filteredProducts = [];
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          outlet_id: outlet.winhms_outlet_id
        }
      }
    };
    this.taskManagementService.getProductByOutlet(requestBody).subscribe((resp) => {
      this.loadingProducts = false;
      if (resp?.success === 1 && resp.status_code === 200) {
        this.products = resp.result.data.map((p) => __spreadProps(__spreadValues({}, p), {
          qty: 0
        }));
        this.filteredProducts = [...this.products];
        this.totalPages = Math.ceil(this.filteredProducts.length / this.pageSize);
        this.updatePaginatedProducts();
      } else {
        this.products = [];
        this.paginatedProducts = [];
        this.filteredProducts = [];
      }
    }, (err) => {
      this.loadingProducts = false;
      console.error("Error fetching products:", err);
      this.products = [];
      this.paginatedProducts = [];
      this.filteredProducts = [];
    });
  }
  increaseQty(product) {
    product.qty += 1;
  }
  decreaseQty(product) {
    if (product.qty > 0) {
      product.qty -= 1;
    }
  }
  onProductSearch() {
    const search = this.productSearchText.trim().toLowerCase();
    this.filteredProducts = this.products.filter((p) => p.name?.toLowerCase().includes(search));
    this.currentPage = 1;
    this.totalPages = Math.ceil(this.filteredProducts.length / this.pageSize);
    this.updatePaginatedProducts();
  }
  updatePaginatedProducts() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedProducts = this.filteredProducts.slice(startIndex, endIndex);
  }
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedProducts();
    }
  }
  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedProducts();
    }
  }
  // Returns all selected products with qty > 0
  getSelectedProducts() {
    return this.products.filter((p) => p.qty > 0);
  }
  // Check if there is at least one selected product
  hasSelectedProducts() {
    return this.getSelectedProducts().length > 0;
  }
  // Calculate total amount
  getTotalAmount() {
    if (!this.hasSelectedProducts())
      return 0;
    return this.getSelectedProducts().reduce((total, p) => {
      const priceExTax = p.pricing.raw.price || 0;
      const qty = p.qty || 0;
      const taxMultiplier = 1.18;
      const totalWithTax = priceExTax * qty * taxMultiplier;
      return total + totalWithTax;
    }, 0);
  }
  // Subtotal without tax
  getTotalAmountExTax() {
    if (!this.hasSelectedProducts())
      return 0;
    return this.getSelectedProducts().reduce((total, p) => {
      const priceExTax = p.pricing.raw.price || 0;
      const qty = p.qty || 0;
      return total + priceExTax * qty;
    }, 0);
  }
  // Remove a product from selection
  removeSelectedProduct(product) {
    product.qty = 0;
  }
  // Increase service quantity
  increaseServiceQuantity() {
    if (!this.service_name?.quantity) {
      return;
    }
    const maxQty = this.service_name.maximum_quantity;
    if (maxQty && this.serviceQuantity >= maxQty) {
      return;
    }
    this.serviceQuantity++;
  }
  // Decrease service quantity
  decreaseServiceQuantity() {
    if (!this.service_name?.quantity) {
      return;
    }
    const minQty = this.service_name.minimum_quantity || 0;
    if (this.serviceQuantity <= minQty) {
      return;
    }
    this.serviceQuantity--;
  }
  /*  saveTask() {
       this.validateForm = true;
       const isCategoryRequired =
           this.service_name &&
           !['Menu Ordering', 'Help Service'].includes(this.service_name.belongs_to);
       // Basic validation: room, category (if required), service, staff
       if (
           !this.room_no ||
           (isCategoryRequired && !this.category) ||
           !this.service_name ||
           !this.isStaffSelected ||
           !this.selectedStaff
       ) {
           return;
       }
       // Menu Ordering validation
       if (this.service_name?.belongs_to === 'Menu Ordering') {
           if (!this.selectedOutlet) {
               this.alertService.error('Please select at least one restaurant.', this.options);
               return;
           }
           if (!this.hasSelectedProducts()) {
               this.alertService.error('Please select at least one menu item.', this.options);
               return;
           }
       }
       const deskStaffId = Number(this.localService.get('UserId'));
       this.loaderService.emitLoading();
       const isDefaultService =
           this.service_name &&
           ['Menu Ordering', 'Help Service'].includes(this.service_name.belongs_to);
       const departmentName = isDefaultService
           ? 'Default'
           : this.category?.name;
       // Step 1: Create task first (without staff assignment)
       const createPayload: any = {
           room_no: this.room_no,
           room_range_label: this.roomToRangeLabelMap[this.room_no] || '',
           member_id: this.member_id,
           status: 'ASAP', // Create with ASAP status first
           staff_desk_id: deskStaffId,
           department: departmentName,
           service: {
               category: departmentName,
               service_id: this.service_name.id,
               service_name: this.service_name.name,
               service_description: this.service_name.description
           },
           actual_time_to_close_the_task: 10,
           starting_timeline: 3,
       };
       //  if Help Service - adds help_remarks
       if (this.service_name?.belongs_to === 'Help Service') {
           createPayload.help_remarks = this.help_remarks;
       }
       // if guest is selected - adds guest details
       if (this.selectedGuest) {
           const { guestRecord, guestDetails } = this.selectedGuest;
           createPayload.guest_name =
               `${guestDetails.First_Name} ${guestDetails.Last_Name || ''}`.trim();
           createPayload.phone_number = guestDetails.Mobile || '';
           // OLD CODE: createPayload.guest_id = guestRecord.id;
           // NEW CODE: Using guestDetails.id from guestDatas instead of guestRecord.id
           createPayload.guest_id = guestDetails.id;
           createPayload.hotel_code = guestRecord.Hotel_Code;
          createPayload.reserve_no = guestRecord.Reserve_No;
      }
      // console.log('Create Task Payload:', createPayload);
      const createRequestBody = {
           domain_name: DOMAIN_NAME,
           user_id: USER_ID,
           payload: {
               task_creation: createPayload
           }
       };
       this.taskManagementService.createTask(createRequestBody).subscribe(
           (resp: any) => {
               if (resp?.success === 1 && resp.status_code === 200) {
                   // Step 2: Get the created task ID and assign staff
                   const createdTaskId = resp.result?.task?.id;
                   // console.log('Created Task ID:', createdTaskId);
                   if (createdTaskId) {
                       this.assignStaffToTask(createdTaskId, deskStaffId);
                   } else {
                       this.loaderService.emitComplete();
                       this.alertService.error('Task created but could not retrieve task ID for staff assignment.', {
                           autoClose: true,
                           keepAfterRouteChange: false
                       });
                   }
               } else {
                   this.loaderService.emitComplete();
                   this.alertService.error(resp?.message || 'Task creation failed.', {
                       autoClose: true,
                       keepAfterRouteChange: false
                   });
               }
           },
           (err: any) => {
               this.loaderService.emitComplete();
               this.alertService.error(err?.error?.message || 'Something went wrong while creating task.', {
                   autoClose: true,
                   keepAfterRouteChange: false
               });
           }
       );
   } */
  // Checks what type of service is selected and calls the appropriate function to create the task
  saveTask() {
    this.validateForm = true;
    const isCategoryRequired = this.service_name && !["Menu Ordering", "Help Service"].includes(this.service_name.belongs_to);
    if (!this.room_no || isCategoryRequired && !this.category || !this.service_name || !this.isStaffSelected || !this.selectedStaff) {
      return;
    }
    if (this.service_name?.belongs_to === "Menu Ordering") {
      if (!this.selectedGuest) {
        this.alertService.error("Please select a guest for Menu Ordering.", this.options);
        return;
      }
      if (!this.selectedOutlet) {
        this.alertService.error("Please select at least one restaurant.", this.options);
        return;
      }
      if (!this.hasSelectedProducts()) {
        this.alertService.error("Please select at least one menu item.", this.options);
        return;
      }
    }
    const deskStaffId = Number(this.localService.get("UserId"));
    this.loaderService.emitLoading();
    const isDefaultService = this.service_name && ["Menu Ordering", "Help Service"].includes(this.service_name.belongs_to);
    const departmentName = isDefaultService ? "Default" : this.category?.name;
    const isMenuOrdering = this.service_name?.belongs_to === "Menu Ordering";
    if (isMenuOrdering) {
      this.upsertOrderForMenu().pipe(tap((orderResp) => {
      }), switchMap((orderResp) => {
        if (orderResp?.success === 1) {
          const orderData = orderResp.result?.data?.[0] || orderResp.result?.data || orderResp.result || orderResp;
          return this.createAndAssignTaskObservable(orderData, deskStaffId);
        } else {
          this.loaderService.emitComplete();
          this.alertService.error(orderResp?.message || "Order creation failed.", this.options);
          return of(null);
        }
      })).subscribe({
        next: (result) => {
          if (result) {
          }
        },
        error: (err) => {
          console.error("Error in Menu Ordering flow:", err);
          this.loaderService.emitComplete();
          this.alertService.error(err?.error?.message || "Failed to complete Menu Ordering flow.", this.options);
        }
      });
      return;
    }
    this.createAndAssignTaskObservable(null, deskStaffId).subscribe({
      next: () => {
      },
      error: (err) => {
        console.error("Error while creating task for Non-Menu Ordering service:", err);
        this.loaderService.emitComplete();
        this.alertService.error(err?.error?.message || "Something went wrong while creating task.", this.options);
      }
    });
  }
  // Step 1 (Menu Ordering only): Upsert the order in POS/PMS before creating the task
  upsertOrderForMenu() {
    const guestId = this.selectedGuest?.guestDetails?.id || null;
    const guestName = this.selectedGuest?.guestDetails ? `${this.selectedGuest.guestDetails.First_Name} ${this.selectedGuest.guestDetails.Last_Name || ""}`.trim() : "";
    const orderPayload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        order_creation: {
          guest_id: guestId,
          status: "Order Confirmed",
          status_id: "3",
          system_label: "Confirmed",
          orderConfirmDate: (/* @__PURE__ */ new Date()).toISOString(),
          guest: {
            guest_id: guestId,
            guest_name: guestName,
            email: this.selectedGuest?.guestDetails?.Email || "",
            phone_number: this.selectedGuest?.guestDetails?.Mobile || "",
            hotel_name: this.selectedGuest?.guestRecord?.Hotel_Name || "",
            hotel_code: this.selectedGuest?.guestRecord?.Hotel_Code || "",
            is_email_opt_in: false
          },
          delivery: {
            outlet_id: this.selectedOutlet.id,
            email: this.selectedGuest?.guestDetails?.Email || "",
            phone_number: this.selectedGuest?.guestDetails?.Mobile || "",
            address: this.selectedGuest?.guestRecord?.Hotel_Name || "",
            is_email_opt_in: false
          },
          product_details: {
            products: this.getSelectedProducts().map((p) => ({
              product_id: p.id,
              product_name: p.name,
              sku: p.sku || "",
              quantity: p.qty,
              image_source: p.assets[0]?.image_source || "",
              price: parseFloat(p.pricing.raw.price.toFixed(2)),
              price_ex_tax: parseFloat(p.pricing.raw.price.toFixed(2)),
              discount_percentage: 0,
              discount_amount: 0,
              tax_percentage: 18,
              tax_amount: parseFloat((p.pricing.raw.price * 0.18 * p.qty).toFixed(2)),
              // include quantity
              price_inc_tax: parseFloat((p.pricing.raw.price * 1.18 * p.qty).toFixed(2)),
              // include quantity
              total_amount: parseFloat((p.pricing.raw.price * 1.18 * p.qty).toFixed(2)),
              // include quantity
              variant: {
                variant_id: "",
                variant_name: "",
                options: { option_key: "", option_value: "" }
              }
            }))
          },
          order_review: {
            order_summary: {
              sub_total: parseFloat(this.getTotalAmountExTax().toFixed(2)),
              // subtotal without GST
              tax: parseFloat((this.getTotalAmount() - this.getTotalAmountExTax()).toFixed(2)),
              // GST
              order_total_amount: parseFloat(this.getTotalAmount().toFixed(2))
              // total including GST
            }
          },
          payment_type: "Bill to Room"
        }
      },
      extras: { find: { id: "" } }
    };
    return this.taskManagementService.orderUpsert(orderPayload);
  }
  // Step 2 (Observable flow): Create the task and assign staff
  // - For Normal / Help Service: orderResponse will be null
  // - For Menu Ordering: orderResponse contains order data from upsertOrderForMenu
  createAndAssignTaskObservable(orderResponse, deskStaffId) {
    const departmentName = ["Menu Ordering", "Help Service"].includes(this.service_name?.belongs_to) ? "Default" : this.category?.name;
    const isDefaultService = ["Menu Ordering", "Help Service"].includes(this.service_name?.belongs_to);
    const assignedDept = isDefaultService ? this.getAssignedDepartmentForService(this.service_name.name) : null;
    const finalDepartment = assignedDept || departmentName;
    const taskCreatedByName = this.getStaffName();
    const createPayload = {
      room_no: this.room_no,
      room_range_label: this.roomToRangeLabelMap[this.room_no] || "",
      member_id: this.member_id,
      // Newly added for tasl allocation purpose
      // status: 'Assigned',
      status: this.selectedStaff.id == this.selfStaffId ? "Processing" : "Assigned",
      is_self_assigned: this.selectedStaff.id == this.selfStaffId,
      // End of newly added for task allocation purpose
      task_created_by_desk: true,
      task_created_by: taskCreatedByName,
      staff_desk_id: deskStaffId,
      service: {
        category: finalDepartment,
        service_id: this.service_name.id,
        service_name: this.service_name.name,
        service_description: this.service_name.description,
        belongs_to: this.service_name?.belongs_to
        // time_bound_value: this.service_name?.time_bound_value ?? null,
      },
      actual_time_to_close_the_task: 0,
      starting_timeline: 3,
      department: finalDepartment
    };
    if (this.selectedStaff) {
      createPayload.assigned_staff_id = this.selectedStaff.id;
      createPayload.assigned_staff_name = this.selectedStaff.full_name;
      createPayload.assigned_staff_employee_number = this.selectedStaff.staff_employee_number;
    }
    if (this.service_name?.belongs_to === "Help Service") {
      createPayload.help_remarks = this.help_remarks;
    }
    if (this.serviceQuantity > 0) {
      createPayload.service.quantity = this.serviceQuantity;
    }
    if (this.service_name?.time_bound_value) {
      createPayload.service.time_bound_value = this.service_name.time_bound_value;
    }
    if (this.selectedGuest) {
      const { guestRecord, guestDetails } = this.selectedGuest;
      createPayload.guest_name = `${guestDetails.First_Name} ${guestDetails.Last_Name || ""}`.trim();
      createPayload.phone_number = guestDetails.Mobile || "";
      createPayload.guest_id = guestDetails.id;
      createPayload.hotel_code = guestRecord.Hotel_Code;
      createPayload.reserve_no = guestRecord.Reserve_No;
    }
    if (this.service_name?.belongs_to === "Menu Ordering" && this.selectedOutlet && this.hasSelectedProducts()) {
      const orderId = orderResponse?.id || orderResponse?.order_id || orderResponse?.orderId || null;
      const orderDate = orderResponse?.orderConfirmDate || orderResponse?.order_date || orderResponse?.created_at || (/* @__PURE__ */ new Date()).toISOString();
      createPayload.pms_order_summary = {
        outletid: this.selectedOutlet.id,
        orderId,
        // OLD CODE: reg_no: this.member_id,
        // NEW CODE: Using R_NO or Reg_No from guestRecord instead of member_id
        reg_no: this.selectedGuest?.guestRecord?.Reg_No || "",
        room_no: this.room_no,
        // OLD CODE: Guest_id: this.selectedGuest?.guestRecord?.id || '',
        // NEW CODE: Using guestDetails.id from guestDatas instead of guestRecord.id
        Guest_id: this.selectedGuest?.guestDetails?.id || "",
        orderDate,
        Setl_mode_id: "1",
        // Bill to Room
        totalAmount: parseFloat(this.getTotalAmount().toFixed(2)),
        items: this.getSelectedProducts().map((p) => ({
          itemId: p.id,
          itemName: p.name,
          itemInstructions: "",
          quantity: p.qty,
          price: parseFloat((p.pricing.raw.price * p.qty).toFixed(2)),
          tax: parseFloat((p.pricing.raw.price * 0.18 * p.qty).toFixed(2)),
          disc_amt: 0,
          disc_per: 0,
          total: parseFloat((p.pricing.raw.price * 1.18 * p.qty).toFixed(2))
        }))
      };
    }
    const createRequestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: { task_creation: createPayload }
    };
    return this.taskManagementService.createTask(createRequestBody).pipe(tap((resp) => {
      if (resp?.success === 1 && resp.status_code === 200) {
        if (this.service_name?.belongs_to === "Menu Ordering" && createPayload.pms_order_summary) {
          this.callPosApiObservable(createPayload.pms_order_summary).subscribe({
            next: () => {
            },
            error: (err) => {
            }
          });
        }
      }
    }), tap((resp) => {
      if (resp?.success === 1 && resp.status_code === 200) {
        this.loaderService.emitComplete();
        this.router.navigate(["/task-management"]);
        setTimeout(() => {
          this.alertService.success("Task created and staff assigned successfully.", this.options);
        }, 1e3);
      } else {
        this.loaderService.emitComplete();
        this.alertService.error(resp?.message || "Task creation failed.", this.options);
      }
    }), switchMap((resp) => of(resp)));
  }
  // Helper function to get assigned department for default services
  getAssignedDepartmentForService(serviceName) {
    for (const dept of this.departments) {
      if (dept.default_services?.includes(serviceName)) {
        return dept.name;
      }
    }
    return null;
  }
  // Step 3: POS Push - Observable version
  callPosApiObservable(orderPayload) {
    return this.taskManagementService.pushOrder(orderPayload).pipe(tap((response) => {
      if (response?.response?.success === 1 || response?.success === 1) {
      } else {
      }
    }));
  }
  cancel() {
    this.router.navigate(["/task-management"]);
  }
  // Newly added for room labelling
  toggleRoomDropdown() {
    this.isRoomDropdownOpen = !this.isRoomDropdownOpen;
    if (this.isRoomDropdownOpen) {
      this.roomSearchText = "";
      this.filteredRooms = [...this.allRooms];
      setTimeout(() => {
        const searchBox = this.elementRef.nativeElement.querySelector(".dropdown-search-input");
        if (searchBox) {
          searchBox.focus();
        }
      }, 0);
    }
  }
  selectRoom(room) {
    this.room_no = room;
    this.isRoomDropdownOpen = false;
    this.onRoomNoChange();
  }
  filterRooms() {
    const term = this.roomSearchText.trim().toLowerCase();
    this.filteredRooms = this.allRooms.filter((room) => String(room).toLowerCase().includes(term));
  }
  onClickOutside(event) {
    if (!this.elementRef.nativeElement.querySelector(".searchable-dropdown-wrapper")?.contains(event.target)) {
      this.isRoomDropdownOpen = false;
    }
  }
  initializeRoomsFromCustomer() {
    const roomRange = this.customerdata?.settings?.room_range;
    if (!Array.isArray(roomRange) || roomRange.length === 0) {
      this.allRooms = [];
      this.filteredRooms = [];
      return;
    }
    let roomList = [];
    this.roomToRangeLabelMap = {};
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
    const labelOption = this.customerdata?.settings?.label_option;
    const customLabels = this.customerdata?.settings?.custom_labels || {};
    roomRange.forEach((r) => {
      const rangeLabel = r.label || "";
      let rangeString = "";
      if (r.startRoom && r.endRoom) {
        if (String(r.startRoom).trim() === String(r.endRoom).trim()) {
          rangeString = String(r.startRoom);
        } else {
          rangeString = `${r.startRoom}-${r.endRoom}`;
        }
      } else if (r.startRoom) {
        rangeString = String(r.startRoom);
      }
      const trimmed = String(rangeString).trim();
      if (!trimmed)
        return;
      let currentRangeRooms = [];
      const alphaNumericRange = trimmed.match(/^([A-Za-z0-9]+)-([A-Za-z0-9]+)$/);
      if (alphaNumericRange) {
        const start = alphaNumericRange[1];
        const end = alphaNumericRange[2];
        if (!isNaN(Number(start)) && !isNaN(Number(end))) {
          for (let i = Number(start); i <= Number(end); i++) {
            currentRangeRooms.push(String(i));
          }
        } else if (/^\d+[A-Z]+$/i.test(start) && /^\d+[A-Z]+$/i.test(end)) {
          const prefixMatch = start.match(/^\d+/);
          const prefix = prefixMatch ? prefixMatch[0] : "";
          const startSuffix = start.slice(prefix.length);
          const endSuffix = end.slice(prefix.length);
          currentRangeRooms.push(...expandAlphaRange(startSuffix.toUpperCase(), endSuffix.toUpperCase()).map((suffix) => `${prefix}${suffix}`));
        } else if (/^[A-Z]+\d+$/i.test(start) && /^[A-Z]+\d+$/i.test(end)) {
          const prefixMatch = start.match(/^[A-Z]+/i);
          const prefix = prefixMatch ? prefixMatch[0] : "";
          const startNum = parseInt(start.slice(prefix.length), 10);
          const endNum = parseInt(end.slice(prefix.length), 10);
          for (let i = startNum; i <= endNum; i++) {
            currentRangeRooms.push(`${prefix}${i}`);
          }
        } else if (/^[A-Z]+$/i.test(start) && /^[A-Z]+$/i.test(end)) {
          currentRangeRooms.push(...expandAlphaRange(start.toUpperCase(), end.toUpperCase()));
        } else {
          currentRangeRooms.push(trimmed);
        }
      } else {
        currentRangeRooms.push(trimmed);
      }
      currentRangeRooms.forEach((roomNum) => {
        let finalRoom = roomNum;
        if (labelOption === "different") {
          const customVal = customLabels[roomNum];
          if (customVal && customVal.trim()) {
            finalRoom = customVal.trim();
          }
        }
        roomList.push(finalRoom);
        this.roomToRangeLabelMap[finalRoom] = rangeLabel;
      });
    });
    this.allRooms = roomList;
    this.filteredRooms = [...this.allRooms];
  }
  static \u0275fac = function CreateTaskComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CreateTaskComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(DepartmentListService), \u0275\u0275directiveInject(ServiceDetailService), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(ElementRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CreateTaskComponent, selectors: [["app-create-task"]], hostBindings: function CreateTaskComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("click", function CreateTaskComponent_click_HostBindingHandler($event) {
        return ctx.onClickOutside($event);
      }, false, \u0275\u0275resolveDocument);
    }
  }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 83, vars: 42, consts: [["roomSearchBox", ""], ["noOutletTpl", ""], [1, "main"], [1, "centered-container"], [1, "container"], [1, "fw-bolder", 2, "margin-bottom", "0"], [2, "color", "#9E9E9E", "font-size", "14px", "margin-bottom", "1%"], [1, "row", "mt-3"], [1, "col-md-4", "form-group"], [1, "fw-semibold", 2, "font-size", "14px"], [1, "text-danger"], [1, "position-relative", "searchable-dropdown-wrapper"], [1, "form-select", "shadow-none", "d-flex", "align-items-center", 2, "background-color", "white !important", "cursor", "pointer", "min-height", "38px", 3, "click"], [1, "text-dark"], ["class", "dropdown-menu-custom w-100 shadow p-2", 4, "ngIf"], ["class", "invalid-feedback", 4, "ngIf"], [1, "position-relative"], ["name", "guest_name", 1, "form-control", "shadow-none", 3, "ngModelChange", "ngModel", "disabled"], [3, "ngValue"], [4, "ngIf"], [3, "ngValue", 4, "ngFor", "ngForOf"], ["class", "clear-guest", 3, "click", 4, "ngIf"], [1, "text-muted", "guest-message", 2, "font-size", "12px", "display", "block", "min-height", "16px"], ["name", "category", 1, "form-control", "shadow-none", 2, "appearance", "auto", "background-color", "white !important", "cursor", "pointer", 3, "ngModelChange", "change", "ngModel"], ["disabled", "", "hidden", "", 3, "ngValue"], ["name", "service_name", 1, "form-control", "shadow-none", 2, "appearance", "auto", "background-color", "white !important", "cursor", "pointer", 3, "ngModelChange", "change", "ngModel", "disabled"], ["class", "text-muted", "style", "font-size: 12px;", 4, "ngIf"], ["class", "col-md-4 form-group", 4, "ngIf"], ["class", "row mt-3", 4, "ngIf"], ["class", "pagination-wrapper pt-3", 4, "ngIf"], [1, "row", "mt-3", "border-bottom", "pb-3"], [1, "col-md-12"], [1, "rounded", "p-3", "d-flex", "flex-wrap", "gap-2", 2, "border", "1px dashed #D5D5D5"], ["class", "text-muted fw-semibold", "style", "font-size: 13px;", 4, "ngIf"], ["class", "px-2 py-1 rounded", "style", "font-size: 13px", 3, "ngStyle", "click", 4, "ngFor", "ngForOf"], ["class", "invalid-feedback d-block", 4, "ngIf"], [1, "row", "my-4", "me-1"], [1, "col-md-12", "d-flex", "justify-content-end"], [1, "col-md-2"], [1, "btn", "w-100", "fw-semibold", 2, "color", "#4E4E4E", "background-color", "#C6C6C6", 3, "click"], [1, "btn", "w-100", "ms-2", "fw-semibold", 2, "color", "white", "background-color", "#800020", 3, "click"], ["class", "custom-modal-backdrop", 4, "ngIf"], [1, "dropdown-menu-custom", "w-100", "shadow", "p-2"], ["type", "text", "class", "form-control form-control-sm mb-2 dropdown-search-input", "placeholder", "Search Room...", "name", "roomSearchText", 3, "ngModel", "ngModelChange", "input", 4, "ngIf"], [1, "dropdown-options-list", 2, "max-height", "200px", "overflow-y", "auto"], ["class", "dropdown-option-item px-2 py-1", 3, "selected", "click", 4, "ngFor", "ngForOf"], ["class", "p-2 text-muted text-center", "style", "font-size: 13px;", 4, "ngIf"], ["type", "text", "placeholder", "Search Room...", "name", "roomSearchText", 1, "form-control", "form-control-sm", "mb-2", "dropdown-search-input", 3, "ngModelChange", "input", "ngModel"], [1, "dropdown-option-item", "px-2", "py-1", 3, "click"], [1, "p-2", "text-muted", "text-center", 2, "font-size", "13px"], [1, "invalid-feedback"], [1, "clear-guest", 3, "click"], [1, "text-muted", 2, "font-size", "12px"], ["type", "text", "name", "help_remarks", "placeholder", "Describe what help is needed", 1, "form-control", "shadow-none", 2, "background-color", "white !important", 3, "ngModelChange", "ngModel"], [1, "fw-semibold", 2, "font-size", "14px", "display", "block", "margin-bottom", "4px"], [1, "service-qty-control"], ["type", "button", 1, "service-qty-btn", 3, "click", "disabled"], [1, "service-qty-value"], ["class", "text-center py-4", 4, "ngIf"], ["class", "outlet-grid", 4, "ngIf", "ngIfElse"], [1, "text-center", "py-4"], ["role", "status", 1, "spinner-border", "custom-loader"], [1, "visually-hidden"], [1, "text-muted", "mt-2", 2, "font-size", "13px"], [1, "outlet-grid"], ["class", "outlet-card", 3, "selected", "click", 4, "ngFor", "ngForOf"], [1, "outlet-card", 3, "click"], [1, "card-image-wrapper"], ["alt", "Outlet", 3, "src"], [1, "outlet-name"], ["class", "text-muted mt-2", "style", "font-size: 13px;", 4, "ngIf"], [1, "invalid-feedback", "d-block"], ["class", "text-danger", 4, "ngIf"], ["class", "product-search-wrapper mb-3", 4, "ngIf"], ["class", "product-grid mt-2", 4, "ngIf"], ["class", "text-muted mt-2", 4, "ngIf"], [1, "product-search-wrapper", "mb-3"], ["type", "text", "name", "productSearchText", 1, "form-control", "shadow-none", "product-search-input", 3, "ngModelChange", "input", "disabled", "placeholder", "ngModel"], [1, "product-grid", "mt-2"], ["class", "product-card", 4, "ngFor", "ngForOf"], [1, "product-card"], [3, "src"], [1, "product-name"], [1, "product-price"], [1, "qty-control"], [3, "click", "disabled"], [3, "click"], [1, "text-muted", "mt-2"], [1, "pagination-wrapper", "pt-3"], ["class", "selected-products mt-3", 4, "ngIf"], [1, "selected-products", "mt-3"], [1, "table-container", "mt-2"], [1, "table", "table-bordered", "selected-products-table", "mx-auto"], ["scope", "col"], ["scope", "col", 2, "width", "120px", "text-align", "center"], ["scope", "col", 2, "width", "120px", "text-align", "right"], ["scope", "col", 2, "width", "40px", "text-align", "center"], [4, "ngFor", "ngForOf"], [2, "text-align", "center"], [2, "text-align", "right"], [1, "btn", "btn-sm", 3, "click"], ["colspan", "2", 2, "text-align", "right"], [1, "text-muted", "fw-semibold", 2, "font-size", "13px"], [1, "px-2", "py-1", "rounded", 2, "font-size", "13px", 3, "click", "ngStyle"], [1, "custom-modal-backdrop"], [1, "custom-modal"], [1, "modal-buttons"], [1, "btn-cancel", 3, "click"], [1, "btn-confirm", 3, "click"]], template: function CreateTaskComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 2);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 3)(3, "div", 4)(4, "h5", 5);
      \u0275\u0275text(5, "Create New Task");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 6);
      \u0275\u0275text(7, "Create Task");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "form")(9, "div", 7)(10, "div", 8)(11, "label", 9);
      \u0275\u0275text(12, "Room No");
      \u0275\u0275elementStart(13, "span", 10);
      \u0275\u0275text(14, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "div", 11)(16, "div", 12);
      \u0275\u0275listener("click", function CreateTaskComponent_Template_div_click_16_listener() {
        return ctx.toggleRoomDropdown();
      });
      \u0275\u0275elementStart(17, "span", 13);
      \u0275\u0275text(18);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(19, CreateTaskComponent_div_19_Template, 5, 3, "div", 14)(20, CreateTaskComponent_div_20_Template, 2, 0, "div", 15);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "div", 8)(22, "label", 9);
      \u0275\u0275text(23, "Guest Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "div", 16)(25, "select", 17);
      \u0275\u0275twoWayListener("ngModelChange", function CreateTaskComponent_Template_select_ngModelChange_25_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.selectedGuest, $event) || (ctx.selectedGuest = $event);
        return $event;
      });
      \u0275\u0275elementStart(26, "option", 18);
      \u0275\u0275template(27, CreateTaskComponent_ng_container_27_Template, 2, 0, "ng-container", 19)(28, CreateTaskComponent_ng_container_28_Template, 2, 0, "ng-container", 19)(29, CreateTaskComponent_ng_container_29_Template, 2, 0, "ng-container", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275template(30, CreateTaskComponent_option_30_Template, 2, 3, "option", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275template(31, CreateTaskComponent_span_31_Template, 2, 0, "span", 21);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "small", 22);
      \u0275\u0275text(33);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "div", 8)(35, "label", 9);
      \u0275\u0275text(36, "Category");
      \u0275\u0275elementStart(37, "span", 10);
      \u0275\u0275text(38, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(39, "select", 23);
      \u0275\u0275twoWayListener("ngModelChange", function CreateTaskComponent_Template_select_ngModelChange_39_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.category, $event) || (ctx.category = $event);
        return $event;
      });
      \u0275\u0275listener("change", function CreateTaskComponent_Template_select_change_39_listener() {
        return ctx.onCategoryChange();
      });
      \u0275\u0275elementStart(40, "option", 24);
      \u0275\u0275text(41, "Please select");
      \u0275\u0275elementEnd();
      \u0275\u0275template(42, CreateTaskComponent_option_42_Template, 2, 2, "option", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275template(43, CreateTaskComponent_div_43_Template, 2, 0, "div", 15);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(44, "div", 7)(45, "div", 8)(46, "label", 9);
      \u0275\u0275text(47, "Service Name");
      \u0275\u0275elementStart(48, "span", 10);
      \u0275\u0275text(49, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(50, "select", 25);
      \u0275\u0275twoWayListener("ngModelChange", function CreateTaskComponent_Template_select_ngModelChange_50_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.service_name, $event) || (ctx.service_name = $event);
        return $event;
      });
      \u0275\u0275listener("change", function CreateTaskComponent_Template_select_change_50_listener() {
        return ctx.onServiceChange();
      });
      \u0275\u0275elementStart(51, "option", 24);
      \u0275\u0275text(52, "Please select");
      \u0275\u0275elementEnd();
      \u0275\u0275template(53, CreateTaskComponent_option_53_Template, 2, 2, "option", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275template(54, CreateTaskComponent_div_54_Template, 2, 0, "div", 15)(55, CreateTaskComponent_small_55_Template, 2, 0, "small", 26)(56, CreateTaskComponent_small_56_Template, 2, 0, "small", 26);
      \u0275\u0275elementEnd();
      \u0275\u0275template(57, CreateTaskComponent_div_57_Template, 4, 1, "div", 27)(58, CreateTaskComponent_div_58_Template, 11, 4, "div", 27);
      \u0275\u0275elementEnd();
      \u0275\u0275template(59, CreateTaskComponent_div_59_Template, 11, 4, "div", 28)(60, CreateTaskComponent_div_60_Template, 10, 6, "div", 28)(61, CreateTaskComponent_div_61_Template, 7, 4, "div", 29)(62, CreateTaskComponent_div_62_Template, 2, 1, "div", 28);
      \u0275\u0275elementStart(63, "div", 30)(64, "div", 31)(65, "label", 9);
      \u0275\u0275text(66, "Assign Staff");
      \u0275\u0275elementStart(67, "span", 10);
      \u0275\u0275text(68, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(69, "div", 32);
      \u0275\u0275template(70, CreateTaskComponent_div_70_Template, 2, 0, "div", 33)(71, CreateTaskComponent_div_71_Template, 2, 0, "div", 33)(72, CreateTaskComponent_span_72_Template, 2, 2, "span", 34);
      \u0275\u0275elementEnd();
      \u0275\u0275template(73, CreateTaskComponent_div_73_Template, 2, 0, "div", 35);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(74, "div", 36)(75, "div", 37)(76, "div", 38)(77, "button", 39);
      \u0275\u0275listener("click", function CreateTaskComponent_Template_button_click_77_listener() {
        return ctx.cancel();
      });
      \u0275\u0275text(78, " Cancel ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(79, "div", 38)(80, "button", 40);
      \u0275\u0275listener("click", function CreateTaskComponent_Template_button_click_80_listener() {
        return ctx.saveTask();
      });
      \u0275\u0275text(81, " Create Task ");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(82, CreateTaskComponent_div_82_Template, 11, 0, "div", 41);
    }
    if (rf & 2) {
      \u0275\u0275advance(16);
      \u0275\u0275classProp("is-invalid", ctx.validateForm && !ctx.room_no);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.room_no || "Select Room No");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isRoomDropdownOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.validateForm && !ctx.room_no);
      \u0275\u0275advance(5);
      \u0275\u0275styleProp("background-color", ctx.guestList.length === 0 ? "#e9ecef" : "white");
      \u0275\u0275twoWayProperty("ngModel", ctx.selectedGuest);
      \u0275\u0275property("disabled", ctx.guestList.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", null);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.room_no);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.room_no && ctx.guestList.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.room_no && ctx.guestList.length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.guestList);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedGuest);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.guestMessage);
      \u0275\u0275advance(6);
      \u0275\u0275classProp("is-invalid", ctx.validateForm && !ctx.category);
      \u0275\u0275twoWayProperty("ngModel", ctx.category);
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", null);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.departments);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.validateForm && !ctx.category);
      \u0275\u0275advance(7);
      \u0275\u0275classProp("is-invalid", ctx.validateForm && !ctx.service_name);
      \u0275\u0275twoWayProperty("ngModel", ctx.service_name);
      \u0275\u0275property("disabled", !ctx.filteredServices.length);
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", null);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.filteredServices);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.validateForm && !ctx.service_name);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.category);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.category && !ctx.filteredServices.length);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.service_name == null ? null : ctx.service_name.belongs_to) === "Help Service");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.service_name == null ? null : ctx.service_name.quantity) === true);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.service_name == null ? null : ctx.service_name.belongs_to) === "Menu Ordering");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.service_name == null ? null : ctx.service_name.belongs_to) === "Menu Ordering" && ctx.selectedOutlet);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.totalPages > 1 && (ctx.service_name == null ? null : ctx.service_name.belongs_to) === "Menu Ordering" && ctx.selectedOutlet);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", (ctx.service_name == null ? null : ctx.service_name.belongs_to) === "Menu Ordering" && ctx.selectedOutlet);
      \u0275\u0275advance(8);
      \u0275\u0275property("ngIf", !ctx.category);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.category && ctx.staves.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.staves);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.validateForm && (!ctx.isStaffSelected || !ctx.selectedStaff));
      \u0275\u0275advance(9);
      \u0275\u0275property("ngIf", ctx.isClearMenuModalOpen);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, NgStyle, DecimalPipe, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, AlertsComponent], styles: ["\n\n.main[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background-color: #f5f5f5;\n}\n.centered-container[_ngcontent-%COMP%] {\n  width: 98%;\n  margin: 0 auto;\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.container[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  border-radius: 20px;\n  padding: 20px 24px;\n  box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  margin-bottom: 4px;\n}\n.invalid-feedback[_ngcontent-%COMP%] {\n  display: block;\n}\n.clear-guest[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  cursor: pointer;\n  font-size: 14px;\n  color: #999;\n}\n.clear-guest[_ngcontent-%COMP%]:hover {\n  color: #333;\n}\n.outlet-wrapper[_ngcontent-%COMP%] {\n  border: 1px solid #e5e5e5;\n  border-radius: 12px;\n  padding: 16px;\n}\n.product-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n}\n.outlet-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-auto-flow: column;\n  grid-auto-columns: calc(25% - 12px);\n  gap: 16px;\n  overflow-x: auto;\n  padding-bottom: 8px;\n  scroll-behavior: smooth;\n}\n.outlet-card[_ngcontent-%COMP%], \n.product-card[_ngcontent-%COMP%] {\n  width: 100%;\n  background: #ffffff;\n  border: 1px solid #ddd;\n  border-radius: 16px;\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  align-items: center;\n  text-align: center;\n  transition: all 0.2s ease;\n}\n.outlet-card[_ngcontent-%COMP%]:hover, \n.product-card[_ngcontent-%COMP%]:hover {\n  border-color: #800020;\n  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);\n}\n.outlet-card[_ngcontent-%COMP%]:hover {\n  cursor: pointer;\n}\n.outlet-card.selected[_ngcontent-%COMP%] {\n  border: 2px solid #800020;\n  background: #fff6f8;\n}\n.card-image-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 140px;\n  border-radius: 12px;\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background-color: #f1f1f1;\n}\n.card-image-wrapper[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.outlet-placeholder[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 140px;\n  border-radius: 10px;\n  background: #f1f1f1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 600;\n  color: #777;\n}\n.card-title[_ngcontent-%COMP%], \n.outlet-name[_ngcontent-%COMP%], \n.product-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 1.3;\n  padding: 0 6px;\n  text-align: center;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.product-price[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #666;\n}\n.qty-control[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n}\n.qty-control[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  border: none;\n  background: #800020;\n  color: #fff;\n  font-weight: bold;\n  cursor: pointer;\n}\n.qty-control[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  background: #ccc;\n  cursor: not-allowed;\n}\n.service-qty-control[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border: 1px solid #D5D5D5;\n  border-radius: 4px;\n  background-color: #ffffff;\n  overflow: hidden;\n  width: auto;\n}\n.service-qty-btn[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 38px;\n  border: none;\n  background-color: #ffffff;\n  color: #333333;\n  font-size: 18px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: all 0.2s ease;\n  padding: 0;\n  line-height: 1;\n  border-right: 1px solid #D5D5D5;\n}\n.service-qty-btn[_ngcontent-%COMP%]:last-of-type {\n  border-right: none;\n  border-left: 1px solid #D5D5D5;\n}\n.service-qty-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background-color: #f8f8f8;\n  color: #800020;\n}\n.service-qty-btn[_ngcontent-%COMP%]:active:not(:disabled) {\n  background-color: #f0f0f0;\n}\n.service-qty-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n  background-color: #fafafa;\n}\n.service-qty-value[_ngcontent-%COMP%] {\n  min-width: 60px;\n  text-align: center;\n  font-size: 15px;\n  font-weight: 600;\n  color: #333333;\n  padding: 8px 12px;\n  background-color: #ffffff;\n  border-left: 1px solid #D5D5D5;\n  border-right: 1px solid #D5D5D5;\n}\n.product-search-wrapper[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  justify-content: flex-end;\n}\n.product-search-input[_ngcontent-%COMP%] {\n  max-width: 280px;\n  height: 36px;\n  font-size: 14px;\n  border-radius: 6px;\n  background-color: white;\n}\n.pagination-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  gap: 10px;\n}\n.pagination-wrapper[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #333;\n}\n.pagination-wrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 7px 14px;\n  font-size: 13px;\n  border-radius: 4px;\n  cursor: pointer;\n  background: #800020;\n  color: #fff;\n  border: none;\n}\n.pagination-wrapper[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.table-container[_ngcontent-%COMP%] {\n  max-width: 600px;\n  overflow-x: auto;\n}\n.selected-products-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.selected-products-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  font-size: 13px;\n  vertical-align: middle;\n}\n.selected-products-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.selected-products-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 0 6px;\n  font-size: 14px;\n  line-height: 1;\n  background-color: #800020 !important;\n  color: white !important;\n}\n.custom-modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 1000;\n}\n.custom-modal[_ngcontent-%COMP%] {\n  background: white;\n  padding: 30px;\n  border-radius: 15px;\n  width: 450px;\n  text-align: center;\n  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.2);\n}\n.custom-modal[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin-bottom: 10px;\n  font-size: 20px;\n  font-weight: bold;\n}\n.custom-modal[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #555;\n  margin-bottom: 20px;\n}\n.custom-modal[_ngcontent-%COMP%]   .modal-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-around;\n}\n.custom-modal[_ngcontent-%COMP%]   .modal-buttons[_ngcontent-%COMP%]   .btn-cancel[_ngcontent-%COMP%] {\n  padding: 8px;\n  background: #E1E2EB;\n  color: black;\n  border: none;\n  cursor: pointer;\n  width: 40%;\n  border-radius: 8px;\n}\n.custom-modal[_ngcontent-%COMP%]   .modal-buttons[_ngcontent-%COMP%]   .btn-confirm[_ngcontent-%COMP%] {\n  padding: 8px;\n  background: #800020;\n  color: white;\n  border: none;\n  cursor: pointer;\n  width: 40%;\n  border-radius: 8px;\n}\n.spinner-border.custom-loader[_ngcontent-%COMP%] {\n  border-color: #800020;\n  border-right-color: transparent;\n}\n.guest-message[_ngcontent-%COMP%] {\n  display: block;\n  min-height: 16px;\n  line-height: 16px;\n}\n.searchable-dropdown-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.dropdown-menu-custom[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 100%;\n  left: 0;\n  z-index: 1050;\n  background-color: #ffffff;\n  border: 1px solid #ddd;\n  border-radius: 8px;\n  margin-top: 4px;\n  box-sizing: border-box;\n}\n.dropdown-search-input[_ngcontent-%COMP%] {\n  border-radius: 4px;\n  font-size: 13px;\n  padding: 6px 10px;\n}\n.dropdown-options-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.dropdown-option-item[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: #333333;\n  cursor: pointer;\n  border-radius: 4px;\n  padding: 4px 8px;\n  transition: background-color 0.15s ease;\n}\n.dropdown-option-item[_ngcontent-%COMP%]:hover {\n  background-color: #f5f5f5;\n  color: #800020;\n}\n.dropdown-option-item.selected[_ngcontent-%COMP%] {\n  background-color: #fff6f8;\n  color: #800020;\n  font-weight: 600;\n}\ndiv.form-select[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-start;\n  background-position: right 0.75rem center;\n}\nselect[_ngcontent-%COMP%]:disabled, \ninput[_ngcontent-%COMP%]:disabled, \n.form-control[_ngcontent-%COMP%]:disabled, \n.form-select[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed !important;\n}\n/*# sourceMappingURL=create-task.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CreateTaskComponent, { className: "CreateTaskComponent", filePath: "src\\app\\task-management\\create-task\\create-task.component.ts", lineNumber: 25 });
})();

// src/app/task-management/task-management-routing.module..ts
var routes = [
  { path: "task-management", component: TaskManagementComponent },
  // For create task
  { path: "task-management/create-task", component: CreateTaskComponent }
];
var TaskManagemnetRoutingModule = class _TaskManagemnetRoutingModule {
  static \u0275fac = function TaskManagemnetRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TaskManagemnetRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _TaskManagemnetRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/task-management/task-management.module.ts
var TaskManagementModule = class _TaskManagementModule {
  static \u0275fac = function TaskManagementModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TaskManagementModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _TaskManagementModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    TaskManagemnetRoutingModule
  ] });
};
export {
  TaskManagementModule
};
//# sourceMappingURL=chunk-XST3RC37.js.map
