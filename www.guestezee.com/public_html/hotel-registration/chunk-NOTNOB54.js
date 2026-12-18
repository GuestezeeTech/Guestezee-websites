import {
  HotelEnrollmentTabviewService
} from "./chunk-VIKVXB47.js";
import {
  ServiceDetailService
} from "./chunk-3KD4GMJ2.js";
import {
  LoaderService
} from "./chunk-6NCVMJYT.js";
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
  SlicePipe,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-RCNFPG3S.js";

// src/app/task-management/timeline/timeline.component.ts
function TimelineComponent_div_2_div_44_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Delivered on: ", item_r3.time, " ");
  }
}
function TimelineComponent_div_2_div_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275template(1, TimelineComponent_div_2_div_44_div_1_Template, 2, 1, "div", 31);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r3.status === "Completed");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_ng_container_1_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43)(1, "span", 44);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", item_r4.status === "Escalated" ? "Escalated from" : "Staff", " : ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r4.status === "Escalated" ? item_r4.escalated_from_name : item_r4.status === "Processing" ? "Self Assigned" : item_r4.assigned_staff_name, " ");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_ng_container_1_br_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "br");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_ng_container_1_span_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43)(1, "span", 44);
    \u0275\u0275text(2, "Notes: ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r1.timelineData.task_description, " ");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_ng_container_1_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43)(1, "span", 44);
    \u0275\u0275text(2, "Qty: ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", item_r4.qty, " ");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_ng_container_1_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43)(1, "span", 44);
    \u0275\u0275text(2, "Cancellation reason: ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r1.timelineData.cancel_remark, " ");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_ng_container_1_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43)(1, "span", 44);
    \u0275\u0275text(2, "Escalated to: ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", item_r4.escalated_to_name, " ");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 35)(2, "div", 36)(3, "h6", 37);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, TimelineComponent_div_2_ng_container_49_div_1_ng_container_1_span_5_Template, 4, 2, "span", 38)(6, TimelineComponent_div_2_ng_container_49_div_1_ng_container_1_br_6_Template, 1, 0, "br", 29)(7, TimelineComponent_div_2_ng_container_49_div_1_ng_container_1_span_7_Template, 4, 1, "span", 38)(8, TimelineComponent_div_2_ng_container_49_div_1_ng_container_1_span_8_Template, 4, 1, "span", 38)(9, TimelineComponent_div_2_ng_container_49_div_1_ng_container_1_span_9_Template, 4, 1, "span", 38)(10, TimelineComponent_div_2_ng_container_49_div_1_ng_container_1_span_10_Template, 4, 1, "span", 38);
    \u0275\u0275elementStart(11, "p", 39);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 40);
    \u0275\u0275element(14, "img", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275element(15, "div", 42);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    const item_r4 = ctx_r4.$implicit;
    const i_r6 = ctx_r4.index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", i_r6 === 0 ? item_r4.status + " - (Room No:" + ctx_r1.timelineData.room_no + ")" : item_r4.status, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.status === "Assigned" || item_r4.status === "Escalated" || item_r4.status === "Processing" && (item_r4.remark == null ? null : item_r4.remark.toLowerCase()) === "self assigned");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.status === "Escalated");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.status === "ASAP" && ctx_r1.timelineData.task_description);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.qty !== null && item_r4.qty !== void 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.timelineData.status === "Cancelled" && item_r4.status === "Cancelled");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.status === "Escalated");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" (", item_r4.date, " : ", item_r4.time, ") ");
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r1.getStatusIcon(item_r4.status), \u0275\u0275sanitizeUrl)("alt", item_r4.status + " icon");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_ng_container_2_span_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43)(1, "span", 44);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", item_r4.status === "Escalated" ? "Escalated from" : "Staff", " : ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r4.status === "Escalated" ? item_r4.escalated_from_name : item_r4.status === "Processing" ? "Self Assigned" : item_r4.assigned_staff_name, " ");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_ng_container_2_br_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "br");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_ng_container_2_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43)(1, "span", 44);
    \u0275\u0275text(2, "Notes: ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r1.timelineData.task_description, " ");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_ng_container_2_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43)(1, "span", 44);
    \u0275\u0275text(2, "Qty: ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", item_r4.qty, " ");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_ng_container_2_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43)(1, "span", 44);
    \u0275\u0275text(2, "Cancellation reason: ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", ctx_r1.timelineData.cancel_remark, " ");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_ng_container_2_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43)(1, "span", 44);
    \u0275\u0275text(2, "Escalated to: ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r4 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", item_r4.escalated_to_name, " ");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "div", 42);
    \u0275\u0275elementStart(2, "div", 40);
    \u0275\u0275element(3, "img", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 45)(5, "div", 46)(6, "h6", 37);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, TimelineComponent_div_2_ng_container_49_div_1_ng_container_2_span_8_Template, 4, 2, "span", 38)(9, TimelineComponent_div_2_ng_container_49_div_1_ng_container_2_br_9_Template, 1, 0, "br", 29)(10, TimelineComponent_div_2_ng_container_49_div_1_ng_container_2_span_10_Template, 4, 1, "span", 38)(11, TimelineComponent_div_2_ng_container_49_div_1_ng_container_2_span_11_Template, 4, 1, "span", 38)(12, TimelineComponent_div_2_ng_container_49_div_1_ng_container_2_span_12_Template, 4, 1, "span", 38)(13, TimelineComponent_div_2_ng_container_49_div_1_ng_container_2_span_13_Template, 4, 1, "span", 38);
    \u0275\u0275elementStart(14, "p", 39);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    const item_r4 = ctx_r4.$implicit;
    const i_r6 = ctx_r4.index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("src", ctx_r1.getStatusIcon(item_r4.status), \u0275\u0275sanitizeUrl)("alt", item_r4.status + " icon");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", i_r6 === 0 ? item_r4.status + " - (Room No:" + ctx_r1.timelineData.room_no + ")" : item_r4.status, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.status === "Assigned" || item_r4.status === "Escalated" || item_r4.status === "Processing" && (item_r4.remark == null ? null : item_r4.remark.toLowerCase()) === "self assigned");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.status === "Escalated");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.status === "ASAP" && ctx_r1.timelineData.task_description);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.qty !== null && item_r4.qty !== void 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.timelineData.status === "Cancelled" && item_r4.status === "Cancelled");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.status === "Escalated");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" (", item_r4.date, " : ", item_r4.time, ") ");
  }
}
function TimelineComponent_div_2_ng_container_49_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275template(1, TimelineComponent_div_2_ng_container_49_div_1_ng_container_1_Template, 16, 11, "ng-container", 29)(2, TimelineComponent_div_2_ng_container_49_div_1_ng_container_2_Template, 16, 11, "ng-container", 29);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r6 = \u0275\u0275nextContext().index;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", i_r6 % 2 === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", i_r6 % 2 !== 0);
  }
}
function TimelineComponent_div_2_ng_container_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, TimelineComponent_div_2_ng_container_49_div_1_Template, 3, 2, "div", 33);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r4.status && item_r4.status.trim() !== "");
  }
}
function TimelineComponent_div_2_div_50_ng_container_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 59);
    \u0275\u0275element(2, "polygon", 60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const filled_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275attribute("fill", filled_r7 ? "#FFB52D" : "none")("stroke", filled_r7 ? "none" : "#D7E7FF");
  }
}
function TimelineComponent_div_2_div_50_span_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 61);
    \u0275\u0275text(1, "Not delivered on time");
    \u0275\u0275elementEnd();
  }
}
function TimelineComponent_div_2_div_50_span_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1, "Delivered on time");
    \u0275\u0275elementEnd();
  }
}
function TimelineComponent_div_2_div_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h5", 25);
    \u0275\u0275text(2, "Review");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 47)(4, "div", 48)(5, "div", 49);
    \u0275\u0275element(6, "img", 50);
    \u0275\u0275elementStart(7, "div", 51)(8, "div", 52)(9, "h6", 53);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 54);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(14, "div", 55);
    \u0275\u0275template(15, TimelineComponent_div_2_div_50_ng_container_15_Template, 3, 2, "ng-container", 28);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(16, TimelineComponent_div_2_div_50_span_16_Template, 2, 0, "span", 56)(17, TimelineComponent_div_2_div_50_span_17_Template, 2, 0, "span", 57);
    \u0275\u0275elementStart(18, "p", 58);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1("", ctx_r1.timelineData.guest_name || ctx_r1.timelineData.task_created_by, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(13, 6, ctx_r1.timelineData.created_on, "HH:mm:ss (dd-MM-yyyy)"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getStarArray(ctx_r1.timelineData.rating));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.timely_delivered);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.timely_delivered);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.timelineData.ai_feedback);
  }
}
function TimelineComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "div", 6)(3, "button", 7);
    \u0275\u0275listener("click", function TimelineComponent_div_2_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.navigateToCart());
    });
    \u0275\u0275element(4, "i", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div")(6, "div", 9);
    \u0275\u0275text(7, "Timeline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "h5", 10);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "button", 11);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 12)(13, "div", 13)(14, "div", 14);
    \u0275\u0275element(15, "img", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div")(17, "h5", 16);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "slice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 17);
    \u0275\u0275text(21, " Room No: ");
    \u0275\u0275elementStart(22, "span", 18);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(24, "div", 19)(25, "div", 17);
    \u0275\u0275text(26, " Name: ");
    \u0275\u0275elementStart(27, "span", 18);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "slice");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 17);
    \u0275\u0275text(31, " Room type: ");
    \u0275\u0275elementStart(32, "span", 18);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "div", 17);
    \u0275\u0275text(35, " Dept: ");
    \u0275\u0275elementStart(36, "span", 18);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "div", 20)(39, "div", 21)(40, "div", 22);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "div", 23);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(44, TimelineComponent_div_2_div_44_Template, 2, 1, "div", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "h5", 25);
    \u0275\u0275text(46, "Timeline View");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "div", 26);
    \u0275\u0275element(48, "div", 27);
    \u0275\u0275template(49, TimelineComponent_div_2_ng_container_49_Template, 2, 1, "ng-container", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275template(50, TimelineComponent_div_2_div_50_Template, 20, 9, "div", 29);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1("Order Id ", ctx_r1.timelineData.id, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.timelineData.status);
    \u0275\u0275advance(4);
    \u0275\u0275property("src", ctx_r1.hotelLogoUrl || "assets/images/guestezee/default_hotel_logo.jpg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275attribute("title", ctx_r1.timelineData.service.service_name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind3(19, 17, ctx_r1.timelineData.service.service_name, 0, 10), "", ctx_r1.timelineData.service.service_name.length > 10 ? "..." : "", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.timelineData.room_no);
    \u0275\u0275advance(4);
    \u0275\u0275attribute("title", ctx_r1.timelineData.guest_name || ctx_r1.timelineData.task_created_by);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind3(29, 21, (ctx_r1.timelineData == null ? null : ctx_r1.timelineData.guest_name) || (ctx_r1.timelineData == null ? null : ctx_r1.timelineData.task_created_by), 0, 10), "", (((ctx_r1.timelineData == null ? null : ctx_r1.timelineData.guest_name) || (ctx_r1.timelineData == null ? null : ctx_r1.timelineData.task_created_by)) == null ? null : ((ctx_r1.timelineData == null ? null : ctx_r1.timelineData.guest_name) || (ctx_r1.timelineData == null ? null : ctx_r1.timelineData.task_created_by)).length) > 10 ? "..." : "", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.getRoomType(ctx_r1.member_id));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.timelineData.service.category);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Order Placed on: ", ctx_r1.timelineData.order_time, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Expected Delivery: ", ctx_r1.expectedDelivery, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.timelineData.time_line);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngForOf", ctx_r1.timelineData.time_line);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.timelineData.ai_feedback !== null && ctx_r1.timelineData.ai_feedback !== "" && ctx_r1.timelineData.ai_feedback !== void 0);
  }
}
function TimelineComponent_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63)(1, "div", 64)(2, "div", 65)(3, "span", 66);
    \u0275\u0275text(4, "Loading...");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 67);
    \u0275\u0275text(6, "Loading timeline...");
    \u0275\u0275elementEnd()()();
  }
}
var TimelineComponent = class _TimelineComponent {
  router;
  route;
  taskManagementService;
  alertService;
  loaderService;
  hotelListService;
  localService;
  hotelenrollmentservice;
  serviceDetailService;
  timelineData;
  member_id;
  timely_delivered = true;
  hotelLogoUrl = null;
  expectedDelivery = "-";
  constructor(router, route, taskManagementService, alertService, loaderService, hotelListService, localService, hotelenrollmentservice, serviceDetailService) {
    this.router = router;
    this.route = route;
    this.taskManagementService = taskManagementService;
    this.alertService = alertService;
    this.loaderService = loaderService;
    this.hotelListService = hotelListService;
    this.localService = localService;
    this.hotelenrollmentservice = hotelenrollmentservice;
    this.serviceDetailService = serviceDetailService;
  }
  ngOnInit() {
    this.member_id = this.localService.get("MemberId");
    const taskId = Number(this.route.snapshot.paramMap.get("id"));
    this.getTaskById(taskId);
    this.getCustomerLogo();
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
  // getTaskById(taskId: any) {
  //   let requestBody = {
  //     "domain_name": DOMAIN_NAME,
  //     "user_id": USER_ID,
  //     "extras": {
  //       "find": {
  //         "id": taskId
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
  //         this.timelineData = response.result.data[0];
  //       } else {
  //         console.error('No tasks found:', response?.message);
  //       }
  //     },
  //     error: (err) => {
  //       //console.error('API Error:', err);
  //     }
  //   });
  // }
  getTaskById(taskId) {
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: { id: taskId },
        pagination: false,
        // paginationDetails: { limit: 0, pageSize: 1 },
        sorting: true,
        sortingDetails: { id: -1 }
      }
    };
    this.taskManagementService.getAllTask(requestBody).subscribe({
      next: (response) => {
        if (response?.success && response.result.data.length > 0) {
          const task = response.result.data[0];
          this.timelineData = task;
          this.timely_delivered = task.hasOwnProperty("timely_delivered") ? task.timely_delivered : true;
          this.getDeliveryTime();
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
                const ratingData = ratingResponse.result.data[0];
                this.timelineData.rating = ratingData.rating;
                this.timelineData.feedback_text = ratingData.feedback_text;
                this.timelineData.created_on = ratingData.created_on;
              } else {
                this.timelineData.rating = 0;
                this.timelineData.feedback_text = "";
                this.timelineData.created_on = null;
              }
            },
            error: (err) => {
              console.error("Rating API Error:", err);
              this.timelineData.rating = 0;
              this.timelineData.feedback_text = "";
              this.timelineData.created_on = null;
            }
          });
        } else {
          this.timelineData = null;
        }
      },
      error: (err) => {
        console.error("Task API Error:", err);
        this.timelineData = null;
      }
    });
  }
  /*  getDeliveryTime(): void {
     this.expectedDelivery = '-';
     if (!this.timelineData || !this.timelineData.order_time || !this.timelineData.service?.service_name || !this.member_id) {
       return;
     }
     const requestBody = {
       domain_name: DOMAIN_NAME,
       user_id: USER_ID,
       extras: {
         find: {
           member_id: this.member_id
         }
       }
     };
     this.serviceDetailService.getAllServices(requestBody).subscribe(
       (resp: any) => {
         if (resp?.success === 1 && resp?.status_code === 200) {
           const allServices = resp.result.data || [];
           const matchedService = allServices.find(
             (service: any) =>
               service.name?.toLowerCase() === this.timelineData.service.service_name?.toLowerCase()
           );
           const timeBoundValue = matchedService?.time_bound_value;
           if (
             timeBoundValue !== undefined &&
             timeBoundValue !== null &&
             !isNaN(Number(timeBoundValue)) &&
             Number(timeBoundValue) > 0
           ) {
             const expected = this.getExpectedTime(this.timelineData.order_time, Number(timeBoundValue));
             this.expectedDelivery = expected || '-';
           } else {
             this.expectedDelivery = '-';
           }
         } else {
           this.expectedDelivery = '-';
         }
       },
       () => {
         this.expectedDelivery = '-';
       }
     );
   } */
  getDeliveryTime() {
    this.expectedDelivery = "-";
    if (!this.timelineData || !this.timelineData.order_time || !this.timelineData.service?.service_name) {
      return;
    }
    const excludedBelongsTo = ["Menu Ordering", "Late checkout", "Checkout", "Help Service"];
    const belongsTo = this.timelineData.service?.belongs_to;
    let findObj = {};
    if (!excludedBelongsTo.includes(belongsTo) && this.member_id) {
      findObj.member_id = this.member_id;
    }
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: findObj
      }
    };
    this.serviceDetailService.getAllServices(requestBody).subscribe((resp) => {
      if (resp?.success === 1 && resp?.status_code === 200) {
        const allServices = resp.result.data || [];
        const matchedService = allServices.find((service) => service.name?.toLowerCase() === this.timelineData.service.service_name?.toLowerCase());
        const timeBoundValue = matchedService?.time_bound_value;
        if (timeBoundValue !== void 0 && timeBoundValue !== null && !isNaN(Number(timeBoundValue)) && Number(timeBoundValue) > 0) {
          const expected = this.getExpectedTime(this.timelineData.order_time, Number(timeBoundValue));
          this.expectedDelivery = expected || "-";
        } else {
          this.expectedDelivery = "-";
        }
      } else {
        this.expectedDelivery = "-";
      }
    }, () => {
      this.expectedDelivery = "-";
    });
  }
  getExpectedTime(orderTime, minutesToAdd) {
    if (!orderTime || isNaN(minutesToAdd))
      return "";
    const [hours, minutes, seconds] = orderTime.split(":").map(Number);
    const now = /* @__PURE__ */ new Date();
    const baseDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, seconds);
    const resultDate = new Date(baseDate.getTime() + minutesToAdd * 6e4);
    const hh = String(resultDate.getHours()).padStart(2, "0");
    const mm = String(resultDate.getMinutes()).padStart(2, "0");
    const ss = String(resultDate.getSeconds()).padStart(2, "0");
    return `${hh}:${mm}:${ss}`;
  }
  getStatusIcon(item) {
    if (item == "Escalated") {
      return this.statusIcons["Escalated"];
    } else {
      return this.statusIcons["Assigned"];
    }
  }
  statusIcons = {
    "Assigned": "assets/images/guestezee/assigned.png",
    "Scheduled": "assets/images/guestezee/assigned.png",
    "Processing": "assets/images/guestezee/assigned.png",
    "Delivered": "assets/images/guestezee/assigned.png",
    "Reassigned": "assets/images/guestezee/reassigned.png",
    "Escalated": "assets/images/guestezee/escalated.png"
  };
  getStarArray(rating) {
    return Array(5).fill(false).map((_, i) => i < rating);
  }
  navigateToCart() {
    this.router.navigate(["/task-management"]);
  }
  getCustomerLogo() {
    const requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          customer_member_id: this.member_id
        },
        pagination: false,
        sorting: true,
        sortingDetails: { id: -1 }
      }
    };
    this.hotelenrollmentservice.getLoginCustomerById(requestBody).subscribe({
      next: (response) => {
        if (response?.success && response.result?.data?.length > 0) {
          const customerData = response.result.data[0];
          this.hotelLogoUrl = customerData.property_details.hotel_logo || null;
        } else {
          console.warn("No customer logo found.");
          this.hotelLogoUrl = null;
        }
      },
      error: (err) => {
        console.error("Error fetching customer logo:", err);
        this.hotelLogoUrl = null;
      }
    });
  }
  static \u0275fac = function TimelineComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TimelineComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(TaskManagementService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(HotelListService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(ServiceDetailService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TimelineComponent, selectors: [["app-timeline"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 5, vars: 2, consts: [["loadingTemplate", ""], [1, "main"], [1, "centered-container"], ["class", "container", 4, "ngIf", "ngIfElse"], [1, "container"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-3"], [1, "d-flex", "align-items-center", "gap-2"], [1, "btn", "btn-light", "rounded-circle", "px-2", "py-1", 2, "cursor", "pointer", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "fw-medium", 2, "color", "#800020", "font-size", "13px"], [1, "mb-0", 2, "color", "#1A1A1A", "font-size", "18px"], [1, "escalated-btn", "border-0", "fw-medium", 2, "color", "#E70909", "font-size", "14px", "background-color", "#ffe8e8", "border-radius", "20px", "padding", "6px 16px", "cursor", "default"], [1, "order-card", "d-flex", "flex-column", "flex-md-row", "gap-4"], [1, "d-flex", "align-items-start", "gap-3", "flex-grow-1", "dot-divider-right"], [1, "img-container", 2, "width", "120px", "height", "120px", "display", "flex", "align-items", "center", "justify-content", "center", "border-radius", "10px", "overflow", "hidden"], ["alt", "Hotel Logo", 2, "object-fit", "contain", 3, "src"], [1, "mb-1", "fw-bold", "truncate-text", 2, "color", "#1A1A1A", "font-size", "16px"], [2, "color", "#BBBBBB", "font-size", "14px"], [1, "fw-medium", 2, "color", "#1A1A1A"], [1, "d-flex", "flex-column", "gap-1", "flex-grow-1"], [1, "d-flex", "flex-column", "flex-grow-1", "gap-2", "dot-divider-left"], [1, "d-flex", "flex-wrap", "gap-2", "justify-content-md-end"], [1, "tag", "tag-green"], [1, "tag", "tag-gold"], ["class", "d-flex justify-content-center", 4, "ngFor", "ngForOf"], [1, "mt-2", "mb-3"], [1, "container", "position-relative", "rounded", 2, "padding", "2rem 0", "background", "linear-gradient(90deg, rgba(1,116,250,0.1) 0%, rgba(1,146,250,0.1) 50%, rgba(139,0,224,0.1) 100%)"], [1, "position-absolute", "top-0", "start-50", "translate-middle-x", 2, "width", "2px", "bottom", "0", "background-image", "repeating-linear-gradient(to bottom, #28a745, #28a745 2px, transparent 2px, transparent 6px)"], [4, "ngFor", "ngForOf"], [4, "ngIf"], [1, "d-flex", "justify-content-center"], ["class", "tag tag-blue", 4, "ngIf"], [1, "tag", "tag-blue"], ["class", "row align-items-center py-2", 4, "ngIf"], [1, "row", "align-items-center", "py-2"], [1, "col-5", "text-end"], [1, "pe-3"], [1, "fw-bold", "mb-0", 2, "font-size", "15px"], ["class", "mb-0", "style", "font-size: 13px;", 4, "ngIf"], [1, "mb-0", 2, "color", "#444", "font-size", "13px"], [1, "col-2", "d-flex", "justify-content-center"], [2, "width", "15px", "height", "15px", 3, "src", "alt"], [1, "col-5"], [1, "mb-0", 2, "font-size", "13px"], [1, "fw-medium"], [1, "col-5", "text-start"], [1, "ps-3"], [1, "border", "rounded", "p-3", "mb-3"], [1, "d-flex", "justify-content-between", "align-items-center", "w-100"], [1, "d-flex", "align-items-center"], ["src", "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/ChatGPT_Image_Jun_19__2026__01_25_37_PM.webp", "alt", "User", 1, "me-2", "rounded-circle", "border", 2, "width", "30px", "height", "30px", "object-fit", "contain"], [1, "d-flex", "justify-content-between", "w-100"], [1, "d-flex", "align-items-center", "mt-1"], [1, "mb-0", "fw-semibold", 2, "color", "#0B0B12DE", "font-size", "15px"], [1, "ms-2", "mt-1", "fw-semibold", 2, "font-size", "11px", "color", "#909090"], [1, "d-flex", "align-items-center", "mt-2"], ["class", "mb-0 mt-2 fw-bold", "style", "font-size: 13px;color: red", 4, "ngIf"], ["class", "mb-0 mt-2 fw-bold", "style", "font-size: 13px;color: rgb(8, 181, 8)", 4, "ngIf"], [1, "mb-0", "mt-1", 2, "color", "#0C0E10", "font-size", "13px"], ["width", "16", "height", "16", "viewBox", "0 0 24 24", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["points", "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"], [1, "mb-0", "mt-2", "fw-bold", 2, "font-size", "13px", "color", "red"], [1, "mb-0", "mt-2", "fw-bold", 2, "font-size", "13px", "color", "rgb(8, 181, 8)"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "min-height", "400px"], [1, "text-center"], ["role", "status", 1, "spinner-border", "timeline-loader"], [1, "visually-hidden"], [1, "mt-3", "text-muted"]], template: function TimelineComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2);
      \u0275\u0275template(2, TimelineComponent_div_2_Template, 51, 25, "div", 3)(3, TimelineComponent_ng_template_3_Template, 7, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const loadingTemplate_r8 = \u0275\u0275reference(4);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.timelineData)("ngIfElse", loadingTemplate_r8);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, SlicePipe, DatePipe], styles: ['\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.order-data[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e1dede;\n}\n.order-card[_ngcontent-%COMP%] {\n  background-color: #fff7fb;\n  border-radius: 20px;\n  padding: 20px 5px;\n  box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);\n  margin-bottom: 2%;\n}\n.img-container[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  height: 90%;\n  border-radius: 10px;\n  background-color: black;\n}\n.dot-divider-left[_ngcontent-%COMP%] {\n  border-left: 1px dashed #BBBBBB;\n  height: 100%;\n}\n.dot-divider-right[_ngcontent-%COMP%] {\n  border-right: 1px dashed #BBBBBB;\n  height: 100%;\n}\n.tag[_ngcontent-%COMP%] {\n  border-radius: 20px;\n  padding: 5px 15px;\n  font-weight: 500;\n  font-size: 0.9rem;\n  display: inline-block;\n  font-size: 13px;\n}\n.tag-green[_ngcontent-%COMP%] {\n  background-color: #e6f6ec;\n  color: #00801C;\n}\n.tag-gold[_ngcontent-%COMP%] {\n  background-color: #fff6e2;\n  color: #806900;\n}\n.tag-blue[_ngcontent-%COMP%] {\n  background-color: #e6e9ff;\n  color: #1A44FF;\n}\n.timeline-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  background:\n    linear-gradient(\n      to right,\n      #eef1f4,\n      #f8f6fa);\n  padding: 3rem 0;\n  width: 100%;\n}\n.timeline-line[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  top: 0;\n  bottom: 0;\n  width: 2px;\n  transform: translateX(-50%);\n  background-image:\n    repeating-linear-gradient(\n      to bottom,\n      #28a745,\n      #28a745 6px,\n      transparent 6px,\n      transparent 12px);\n  z-index: 0;\n  opacity: 0.6;\n}\n.timeline-step[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  position: relative;\n  margin: 3rem 0;\n}\n.timeline-block[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  width: 50%;\n  position: relative;\n}\n.timeline-block.left[_ngcontent-%COMP%] {\n  justify-content: flex-end;\n  text-align: right;\n}\n.timeline-block.left[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%] {\n  margin-right: 20px;\n  text-align: right;\n}\n.timeline-block.left[_ngcontent-%COMP%]   .timeline-icon[_ngcontent-%COMP%] {\n  right: -16px;\n}\n.timeline-block.right[_ngcontent-%COMP%] {\n  justify-content: flex-start;\n  text-align: left;\n}\n.timeline-block.right[_ngcontent-%COMP%]   .timeline-content[_ngcontent-%COMP%] {\n  margin-left: 20px;\n  text-align: left;\n}\n.timeline-block.right[_ngcontent-%COMP%]   .timeline-icon[_ngcontent-%COMP%] {\n  left: -16px;\n}\n.timeline-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  transform: translateY(-50%);\n  background: #fff;\n  border-radius: 50%;\n  padding: 8px;\n  font-size: 1.3rem;\n  z-index: 1;\n  box-shadow: 0 0 0 2px #fff;\n}\n.timeline-icon.success[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #28a745;\n}\n.timeline-icon.danger[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #dc3545;\n}\n.timeline-icon.warning[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #fd7e14;\n}\n.timeline-content[_ngcontent-%COMP%] {\n  font-family: "Segoe UI", sans-serif;\n}\n.timeline-content[_ngcontent-%COMP%]   h6[_ngcontent-%COMP%] {\n  font-weight: 600;\n  margin: 0 0 0.4rem;\n}\n.timeline-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 14px;\n  color: #444;\n}\n.timeline-content[_ngcontent-%COMP%]   .time[_ngcontent-%COMP%] {\n  color: #c00;\n  font-weight: 500;\n}\n.truncate-text[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  display: inline-block;\n}\n.timeline-loader[_ngcontent-%COMP%] {\n  color: #800020;\n  border-color: #800020;\n  border-right-color: transparent;\n}\n/*# sourceMappingURL=timeline.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TimelineComponent, { className: "TimelineComponent", filePath: "src\\app\\task-management\\timeline\\timeline.component.ts", lineNumber: 22 });
})();

export {
  TimelineComponent
};
//# sourceMappingURL=chunk-NOTNOB54.js.map
