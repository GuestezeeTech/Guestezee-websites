import {
  UpsellService
} from "./chunk-JLDO2UDT.js";
import {
  ServiceSettingsService
} from "./chunk-BBBZIEFH.js";
import {
  focusFirstInvalidField
} from "./chunk-QI53ZYLH.js";
import {
  PermissionService
} from "./chunk-FLXFRSRE.js";
import {
  LoaderService
} from "./chunk-6NCVMJYT.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-O7D6NJJE.js";
import {
  AlertsComponent
} from "./chunk-2HTMAS4Y.js";
import {
  Alert,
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
  ElementRef,
  HttpHeaders,
  NgForOf,
  NgIf,
  Router,
  RouterModule,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-RCNFPG3S.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/features/features.component.ts
var _c0 = ["iconInput"];
var _c1 = ["imageInput"];
var _c2 = ["modalContainer"];
function FeaturesComponent_div_11_div_1_img_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 26);
  }
  if (rf & 2) {
    const item_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", item_r2.icon, \u0275\u0275sanitizeUrl);
  }
}
function FeaturesComponent_div_11_div_1_i_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 27);
  }
}
function FeaturesComponent_div_11_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 16)(2, "div", 17)(3, "div", 18);
    \u0275\u0275template(4, FeaturesComponent_div_11_div_1_img_4_Template, 1, 1, "img", 19)(5, FeaturesComponent_div_11_div_1_i_5_Template, 1, 0, "i", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div")(7, "h6", 21);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 22);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 23)(12, "i", 24);
    \u0275\u0275listener("click", function FeaturesComponent_div_11_div_1_Template_i_click_12_listener($event) {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      ctx_r2.canEditFeatures || ctx_r2.canReadFeatures ? ctx_r2.editUpsell(item_r2) : null;
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "i", 25);
    \u0275\u0275listener("click", function FeaturesComponent_div_11_div_1_Template_i_click_13_listener() {
      const item_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.navigateToUpsell(item_r2));
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", item_r2.icon);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !item_r2.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r2.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r2.description || "No description provided.", " ");
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("opacity", ctx_r2.canEditFeatures || ctx_r2.canReadFeatures ? 1 : 0.4)("cursor", ctx_r2.canEditFeatures || ctx_r2.canReadFeatures ? "pointer" : "not-allowed");
    \u0275\u0275property("title", ctx_r2.canEditFeatures ? "Edit Feature" : "View Feature");
  }
}
function FeaturesComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275template(1, FeaturesComponent_div_11_div_1_Template, 14, 9, "div", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.upsellList);
  }
}
function FeaturesComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 29)(2, "h4", 30);
    \u0275\u0275text(3, "Confirm Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 31);
    \u0275\u0275text(5, " Are you sure you want to delete ");
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, "? ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 32)(10, "button", 33);
    \u0275\u0275listener("click", function FeaturesComponent_div_12_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.confirmDelete());
    });
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 34);
    \u0275\u0275listener("click", function FeaturesComponent_div_12_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeDeleteModal());
    });
    \u0275\u0275text(13, " Cancel ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r2.itemToDelete == null ? null : ctx_r2.itemToDelete.name);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r2.isLoading ? "Deleting..." : "Yes, Delete", " ");
  }
}
function FeaturesComponent_div_13_option_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 61);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const feature_r6 = ctx.$implicit;
    \u0275\u0275property("value", feature_r6);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(feature_r6);
  }
}
function FeaturesComponent_div_13_p_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.nameError, " ");
  }
}
function FeaturesComponent_div_13_i_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "i", 63);
    \u0275\u0275listener("click", function FeaturesComponent_div_13_i_31_Template_i_click_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext(2);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.removeIcon());
    });
    \u0275\u0275elementEnd();
  }
}
function FeaturesComponent_div_13_i_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "i", 64);
    \u0275\u0275listener("click", function FeaturesComponent_div_13_i_32_Template_i_click_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.viewFile(ctx_r2.iconPreview, true));
    });
    \u0275\u0275elementEnd();
  }
}
function FeaturesComponent_div_13_p_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 65);
    \u0275\u0275text(1, " Icon size should exactly be 150 x 150 pixels (Max Size 2MB | JPG, JPEG, PNG) ");
    \u0275\u0275elementEnd();
  }
}
function FeaturesComponent_div_13_div_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 66)(1, "button", 67);
    \u0275\u0275listener("click", function FeaturesComponent_div_13_div_37_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.showInlineIconPreview = false);
    });
    \u0275\u0275text(2, "\xD7");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "img", 68);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("src", ctx_r2.iconPreview, \u0275\u0275sanitizeUrl);
  }
}
function FeaturesComponent_div_13_i_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "i", 63);
    \u0275\u0275listener("click", function FeaturesComponent_div_13_i_48_Template_i_click_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext(2);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.removeImage());
    });
    \u0275\u0275elementEnd();
  }
}
function FeaturesComponent_div_13_i_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "i", 64);
    \u0275\u0275listener("click", function FeaturesComponent_div_13_i_49_Template_i_click_0_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext(2);
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.viewFile(ctx_r2.imagePreview));
    });
    \u0275\u0275elementEnd();
  }
}
function FeaturesComponent_div_13_p_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 65);
    \u0275\u0275text(1, " Image size should exactly be 1280 x 720 pixels (Max Size 2MB | JPG, JPEG, PNG) ");
    \u0275\u0275elementEnd();
  }
}
function FeaturesComponent_div_13_div_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 66)(1, "button", 67);
    \u0275\u0275listener("click", function FeaturesComponent_div_13_div_54_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.showInlineImagePreview = false);
    });
    \u0275\u0275text(2, "\xD7");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "img", 69);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("src", ctx_r2.imagePreview, \u0275\u0275sanitizeUrl);
  }
}
function FeaturesComponent_div_13_button_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 70);
    \u0275\u0275listener("click", function FeaturesComponent_div_13_button_58_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.saveFeature());
    });
    \u0275\u0275text(1, "Save");
    \u0275\u0275elementEnd();
  }
}
function FeaturesComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 36, 0);
    \u0275\u0275element(3, "app-alerts", 37);
    \u0275\u0275elementStart(4, "div", 6)(5, "h5", 38);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 39);
    \u0275\u0275listener("click", function FeaturesComponent_div_13_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(8, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 40)(10, "label", 41);
    \u0275\u0275text(11, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "select", 42);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesComponent_div_13_Template_select_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.restaurantData.name, $event) || (ctx_r2.restaurantData.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function FeaturesComponent_div_13_Template_select_change_12_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nameError = "");
    });
    \u0275\u0275elementStart(13, "option", 43);
    \u0275\u0275text(14, "Select a feature");
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, FeaturesComponent_div_13_option_15_Template, 2, 2, "option", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, FeaturesComponent_div_13_p_16_Template, 2, 1, "p", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 40)(18, "label", 41);
    \u0275\u0275text(19, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "textarea", 46);
    \u0275\u0275twoWayListener("ngModelChange", function FeaturesComponent_div_13_Template_textarea_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.restaurantData.description, $event) || (ctx_r2.restaurantData.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 40)(22, "label", 41);
    \u0275\u0275text(23, "Icon");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 47)(25, "div", 17)(26, "span", 48);
    \u0275\u0275text(27, "ICON");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 49);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 50);
    \u0275\u0275template(31, FeaturesComponent_div_13_i_31_Template, 1, 0, "i", 51)(32, FeaturesComponent_div_13_i_32_Template, 1, 0, "i", 52);
    \u0275\u0275elementStart(33, "i", 53);
    \u0275\u0275listener("click", function FeaturesComponent_div_13_Template_i_click_33_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(!ctx_r2.iconPreview && !ctx_r2.isModalViewOnly && ctx_r2.openLogofile());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(34, "input", 54, 1);
    \u0275\u0275listener("change", function FeaturesComponent_div_13_Template_input_change_34_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.logoupload($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(36, FeaturesComponent_div_13_p_36_Template, 2, 0, "p", 55)(37, FeaturesComponent_div_13_div_37_Template, 4, 1, "div", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 57)(39, "label", 41);
    \u0275\u0275text(40, "Image");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 47)(42, "div", 17)(43, "span", 48);
    \u0275\u0275text(44, "IMAGE");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "span", 49);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(47, "div", 50);
    \u0275\u0275template(48, FeaturesComponent_div_13_i_48_Template, 1, 0, "i", 51)(49, FeaturesComponent_div_13_i_49_Template, 1, 0, "i", 52);
    \u0275\u0275elementStart(50, "i", 53);
    \u0275\u0275listener("click", function FeaturesComponent_div_13_Template_i_click_50_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(!ctx_r2.imagePreview && !ctx_r2.isModalViewOnly && ctx_r2.openImagefile());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "input", 54, 2);
    \u0275\u0275listener("change", function FeaturesComponent_div_13_Template_input_change_51_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.imageupload($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(53, FeaturesComponent_div_13_p_53_Template, 2, 0, "p", 55)(54, FeaturesComponent_div_13_div_54_Template, 4, 1, "div", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "div", 58)(56, "button", 59);
    \u0275\u0275listener("click", function FeaturesComponent_div_13_Template_button_click_56_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(57, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275template(58, FeaturesComponent_div_13_button_58_Template, 2, 0, "button", 60);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx_r2.isModalViewOnly ? "View" : ctx_r2.selectedUpsellId ? "Edit" : "Add New", " Upselling");
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.restaurantData.name);
    \u0275\u0275property("disabled", ctx_r2.isModalViewOnly);
    \u0275\u0275attribute("data-invalid", ctx_r2.submitted && ctx_r2.nameError ? "true" : null);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r2.upsellingFeaturesList);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.submitted && ctx_r2.nameError);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.restaurantData.description);
    \u0275\u0275property("readonly", ctx_r2.isModalViewOnly);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ctx_r2.iconPreview ? "Uploaded" : "Choose file...", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.iconPreview && !ctx_r2.isModalViewOnly);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.iconPreview);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.iconPreview || ctx_r2.isModalViewOnly ? "#cccccc" : "#800020")("cursor", ctx_r2.iconPreview || ctx_r2.isModalViewOnly ? "not-allowed" : "pointer")("pointer-events", ctx_r2.iconPreview || ctx_r2.isModalViewOnly ? "none" : "auto");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", !ctx_r2.iconPreview);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.iconPreview && ctx_r2.showInlineIconPreview);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1(" ", ctx_r2.imagePreview ? "Uploaded" : "Choose file...", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r2.imagePreview && !ctx_r2.isModalViewOnly);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.imagePreview);
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", ctx_r2.imagePreview || ctx_r2.isModalViewOnly ? "#cccccc" : "#800020")("cursor", ctx_r2.imagePreview || ctx_r2.isModalViewOnly ? "not-allowed" : "pointer")("pointer-events", ctx_r2.imagePreview || ctx_r2.isModalViewOnly ? "none" : "auto");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", !ctx_r2.imagePreview);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.imagePreview && ctx_r2.showInlineImagePreview);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", !ctx_r2.isModalViewOnly);
  }
}
var FeaturesComponent = class _FeaturesComponent {
  routerUrl;
  localService;
  upsellService;
  authTokenService;
  alertService;
  serviceSettingsService;
  permissionService;
  loaderService;
  eRef;
  iconInput;
  imageInput;
  modalContainer;
  featuresForm;
  customerType;
  isModalOpen = false;
  restaurantData = {
    name: "",
    description: "",
    icon: null,
    image: null
  };
  iconPreview = null;
  imagePreview = null;
  iconError = "";
  imageError = "";
  upsellList = [];
  isLoading = false;
  selectedUpsellId = null;
  isDeleteModalOpen = false;
  itemToDelete = null;
  member_id;
  submitted = false;
  nameError = "";
  // Toggle for inline image/icon preview
  showInlineImagePreview = false;
  showInlineIconPreview = false;
  //newly added for icon previewse btn in modal
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  upsellingFeaturesList = [
    "Restaurant",
    "Spa",
    "Gym",
    "Bar",
    "Coffee Shop",
    "Bakery",
    "Swimming Pool",
    "Conference Hall",
    "Banquet Hall",
    "Game Zone",
    // 'Laundry',
    // 'Room Service',
    // 'Travel Desk',
    // 'Activities',
    "Business Center",
    "Salon",
    "Kids Play Area",
    "Sports Arena"
  ];
  constructor(routerUrl, localService, upsellService, authTokenService, alertService, serviceSettingsService, permissionService, loaderService, eRef) {
    this.routerUrl = routerUrl;
    this.localService = localService;
    this.upsellService = upsellService;
    this.authTokenService = authTokenService;
    this.alertService = alertService;
    this.serviceSettingsService = serviceSettingsService;
    this.permissionService = permissionService;
    this.loaderService = loaderService;
    this.eRef = eRef;
  }
  get canReadFeatures() {
    const permission = this.permissionService.getModulePermission("FEATURES");
    return permission?.has_read_permission ?? false;
  }
  get canAddFeatures() {
    const permission = this.permissionService.getModulePermission("FEATURES");
    return permission?.has_add_permission ?? false;
  }
  get canEditFeatures() {
    const permission = this.permissionService.getModulePermission("FEATURES");
    return permission?.has_edit_permission ?? false;
  }
  get canDeleteFeatures() {
    const permission = this.permissionService.getModulePermission("FEATURES");
    return permission?.has_delete_permission ?? false;
  }
  get isModalViewOnly() {
    if (this.selectedUpsellId) {
      return !this.canEditFeatures;
    }
    return !this.canAddFeatures;
  }
  ngOnInit() {
    this.customerType = this.localService.get("CustomerType");
    this.member_id = this.localService.get("MemberId");
    this.getAllUpsells();
  }
  getAllUpsells() {
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      extras: {
        find: {
          member_id: this.member_id
        }
      }
    };
    this.loaderService.emitLoading();
    this.upsellService.getAllUpsells(payload).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp && resp.success === 1) {
        this.upsellList = resp.result.data || [];
      }
    }, (err) => {
      this.loaderService.emitComplete();
      console.error("Error fetching upsells:", err);
    });
  }
  // navigateToRestaurants() {
  //   // this.routerUrl.navigate(['/restaurants-list']); // old route - commented out
  //   this.routerUrl.navigate(['/features-list'], { queryParams: { outlet_type: 'Restaurant' } });
  // }
  navigateToUpsell(item) {
    this.routerUrl.navigate(["/features-list"], { queryParams: { outlet_type: item.name } });
  }
  openModal() {
    this.isModalOpen = true;
    this.alertService.alert(new Alert({ id: "modal-alert" }));
  }
  closeModal() {
    this.isModalOpen = false;
    this.submitted = false;
    this.nameError = "";
    this.resetForm();
  }
  editUpsell(item) {
    this.selectedUpsellId = item.id;
    this.restaurantData = {
      name: item.name,
      description: item.description,
      icon: item.icon,
      image: item.image
    };
    this.iconPreview = item.icon;
    this.imagePreview = item.image;
    this.openModal();
  }
  deleteUpsell(item) {
    this.itemToDelete = item;
    this.isDeleteModalOpen = true;
  }
  closeDeleteModal() {
    this.isDeleteModalOpen = false;
    this.itemToDelete = null;
    this.showInlineImagePreview = false;
    this.showInlineIconPreview = false;
  }
  confirmDelete() {
    if (!this.itemToDelete)
      return;
    this.isLoading = true;
    this.loaderService.emitLoading();
    const payload = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {},
      extras: {
        find: {
          id: this.itemToDelete.id,
          member_id: this.member_id
        }
      }
    };
    this.upsellService.deleteUpsell(payload).subscribe((resp) => {
      this.isLoading = false;
      this.loaderService.emitComplete();
      this.closeDeleteModal();
      if (resp && resp.success === 1) {
        this.alertService.success("Feature deleted successfully", this.options);
        this.getAllUpsells();
      } else {
        this.alertService.error(resp?.message || "Delete failed", this.options);
      }
    }, (err) => {
      this.isLoading = false;
      this.loaderService.emitComplete();
      this.closeDeleteModal();
      this.alertService.error("API Error: " + err.message, this.options);
    });
  }
  onFileSelected(event) {
    const file = event.target.files[0];
    if (file) {
      this.restaurantData.image = file;
    }
  }
  saveFeature() {
    this.submitted = true;
    this.nameError = "";
    if (!this.restaurantData.name) {
      this.nameError = "Please select a name.";
      focusFirstInvalidField(this.eRef.nativeElement);
      return;
    }
    this.isLoading = true;
    this.loaderService.emitLoading();
    try {
      const payloadData = {
        name: this.restaurantData.name,
        description: this.restaurantData.description,
        icon: this.restaurantData.icon,
        image: this.restaurantData.image,
        is_active: true,
        member_id: this.member_id
      };
      if (this.selectedUpsellId) {
        const updatePayload = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            "upsell updation": payloadData
          },
          extras: {
            find: {
              id: this.selectedUpsellId,
              member_id: this.member_id
            }
          }
        };
        this.upsellService.updateUpsell(updatePayload).subscribe((resp) => {
          this.isLoading = false;
          this.loaderService.emitComplete();
          if (resp && resp.success === 1) {
            this.alertService.success(resp?.message || "Upselling feature updated successfully!", this.options);
            this.closeModal();
            this.getAllUpsells();
          } else {
            this.showModalAlert(resp?.message || "Failed to update feature.");
          }
        }, (err) => {
          this.isLoading = false;
          this.loaderService.emitComplete();
          this.showModalAlert("API Error: " + err.message);
        });
      } else {
        const createPayload = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            "upsell creation": payloadData
          }
        };
        this.upsellService.createUpsell(createPayload).subscribe((resp) => {
          this.isLoading = false;
          this.loaderService.emitComplete();
          if (resp && resp.success === 1) {
            this.alertService.success("Upselling feature created successfully!", this.options);
            this.closeModal();
            this.getAllUpsells();
          } else {
            this.showModalAlert(resp?.message || "Failed to create feature.");
          }
        }, (err) => {
          this.isLoading = false;
          this.loaderService.emitComplete();
          this.showModalAlert("API Error: " + err.message);
        });
      }
    } catch (err) {
      this.isLoading = false;
      this.loaderService.emitComplete();
      this.showModalAlert("Process failed: " + err.message);
    }
  }
  openLogofile() {
    this.iconInput.nativeElement.click();
  }
  openImagefile() {
    this.imageInput.nativeElement.click();
  }
  logoupload(event) {
    return __async(this, null, function* () {
      let file_data = { name: "", size: 0 };
      if (event.target && event.target.files && event.target.files[0]) {
        file_data = event.target.files[0];
      } else if (event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]) {
        file_data = event.dataTransfer.files[0];
      }
      if (!file_data.name)
        return;
      this.iconError = "";
      let imageName = file_data.name;
      let splitFileName = imageName.split(".");
      const maxBytes = 2 * 1024 * 1024;
      if (file_data.size > maxBytes) {
        this.showModalAlert("Icon size should not exceed 2 MB.");
        return;
      }
      if (!["jpg", "jpeg", "png", "JPG", "JPEG", "PNG"].includes(splitFileName[splitFileName.length - 1])) {
        this.showModalAlert("Invalid icon format. Allowed types: JPG, JPEG, PNG.");
        return;
      }
      const iconImg = new Image();
      const iconUrl = URL.createObjectURL(file_data);
      iconImg.onload = () => __async(this, null, function* () {
        const validSize = iconImg.width === 150 && iconImg.height === 150;
        if (!validSize) {
          URL.revokeObjectURL(iconUrl);
          this.showModalAlert("Icon must be exactly 150x150 pixels.");
          if (this.iconInput) {
            this.iconInput.nativeElement.value = "";
          }
          return;
        }
        this.iconPreview = iconUrl;
        this.iconError = "";
        this.isLoading = true;
        this.loaderService.emitLoading();
        try {
          const uploadHeaders = new HttpHeaders().set("source", "Brand").set("domain_name", DOMAIN_NAME);
          const iconFD = new FormData();
          iconFD.append("upload", file_data);
          const iconResp = yield this.serviceSettingsService.sendImage(iconFD, uploadHeaders).toPromise();
          if (iconResp && iconResp.success === 1) {
            this.restaurantData.icon = iconResp.result.data[0].location;
            this.showModalAlert("Icon uploaded successfully.", false);
          } else {
            this.restaurantData.icon = null;
            this.iconPreview = null;
            this.showModalAlert("Icon upload failed. Please try again.");
          }
        } catch (err) {
          this.restaurantData.icon = null;
          this.iconPreview = null;
          this.showModalAlert("Icon upload failed: " + err.message);
        } finally {
          this.isLoading = false;
          this.loaderService.emitComplete();
        }
      });
      iconImg.onerror = () => {
        URL.revokeObjectURL(iconUrl);
        this.showModalAlert("Unable to read icon image.");
      };
      iconImg.src = iconUrl;
    });
  }
  imageupload(event) {
    return __async(this, null, function* () {
      let file_data = { name: "", size: 0 };
      if (event.target && event.target.files && event.target.files[0]) {
        file_data = event.target.files[0];
      } else if (event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]) {
        file_data = event.dataTransfer.files[0];
      }
      if (!file_data.name)
        return;
      this.imageError = "";
      let imageName = file_data.name;
      let splitFileName = imageName.split(".");
      const maxBytes = 2 * 1024 * 1024;
      if (file_data.size > maxBytes) {
        this.showModalAlert("Image size should not exceed 2 MB.");
        return;
      }
      if (!["jpg", "jpeg", "png", "JPG", "JPEG", "PNG"].includes(splitFileName[splitFileName.length - 1])) {
        this.showModalAlert("Invalid image format. Allowed types: JPG, JPEG, PNG.");
        return;
      }
      const mainImg = new Image();
      const mainUrl = URL.createObjectURL(file_data);
      mainImg.onload = () => __async(this, null, function* () {
        const validSize = mainImg.width === 1280 && mainImg.height === 720;
        if (!validSize) {
          URL.revokeObjectURL(mainUrl);
          this.showModalAlert("Image must be exactly 1280x720 pixels.");
          if (this.imageInput) {
            this.imageInput.nativeElement.value = "";
          }
          return;
        }
        this.imagePreview = mainUrl;
        this.imageError = "";
        this.isLoading = true;
        this.loaderService.emitLoading();
        try {
          const uploadHeaders = new HttpHeaders().set("source", "Brand").set("domain_name", DOMAIN_NAME);
          const imageFD = new FormData();
          imageFD.append("upload", file_data);
          const imageResp = yield this.serviceSettingsService.sendImage(imageFD, uploadHeaders).toPromise();
          if (imageResp && imageResp.success === 1) {
            this.restaurantData.image = imageResp.result.data[0].location;
            this.showModalAlert("Image uploaded successfully.", false);
          } else {
            this.restaurantData.image = null;
            this.imagePreview = null;
            this.showModalAlert("Image upload failed. Please try again.");
          }
        } catch (err) {
          this.restaurantData.image = null;
          this.imagePreview = null;
          this.showModalAlert("Image upload failed: " + err.message);
        } finally {
          this.isLoading = false;
          this.loaderService.emitComplete();
        }
      });
      mainImg.onerror = () => {
        URL.revokeObjectURL(mainUrl);
        this.showModalAlert("Unable to read image.");
      };
      mainImg.src = mainUrl;
    });
  }
  viewFile(src, isIcon = false) {
    if (src) {
      if (isIcon) {
        this.showInlineIconPreview = !this.showInlineIconPreview;
      } else {
        this.showInlineImagePreview = !this.showInlineImagePreview;
      }
    }
  }
  // 2. Method to remove Icon
  removeIcon() {
    this.restaurantData.icon = null;
    this.iconPreview = null;
    if (this.iconInput) {
      this.iconInput.nativeElement.value = "";
    }
    this.showModalAlert("Icon removed successfully.", false);
  }
  // 3. Method to remove Image
  removeImage() {
    this.restaurantData.image = null;
    this.imagePreview = null;
    if (this.imageInput) {
      this.imageInput.nativeElement.value = "";
    }
    this.showModalAlert("Image removed successfully.", false);
  }
  // 4. Unified Reset
  resetForm() {
    this.restaurantData = { name: "", description: "", icon: null, image: null };
    this.iconPreview = null;
    this.imagePreview = null;
    this.selectedUpsellId = null;
    this.iconError = "";
    this.imageError = "";
    this.nameError = "";
    this.submitted = false;
    this.showInlineImagePreview = false;
    this.showInlineIconPreview = false;
    this.alertService.alert(new Alert({ id: "modal-alert" }));
  }
  showModalAlert(message, isError = true) {
    if (isError) {
      this.alertService.error(message, __spreadProps(__spreadValues({}, this.options), { id: "modal-alert" }));
    } else {
      this.alertService.success(message, __spreadProps(__spreadValues({}, this.options), { id: "modal-alert" }));
    }
    setTimeout(() => {
      if (this.modalContainer) {
        this.modalContainer.nativeElement.scrollTop = 0;
      }
    }, 50);
  }
  static \u0275fac = function FeaturesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeaturesComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(UpsellService), \u0275\u0275directiveInject(AuthTokenService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(ServiceSettingsService), \u0275\u0275directiveInject(PermissionService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(ElementRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FeaturesComponent, selectors: [["app-features"]], viewQuery: function FeaturesComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
      \u0275\u0275viewQuery(_c1, 5);
      \u0275\u0275viewQuery(_c2, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.iconInput = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.imageInput = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.modalContainer = _t.first);
    }
  }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 14, vars: 8, consts: [["modalContainer", ""], ["iconInput", ""], ["imageInput", ""], [1, "main"], [1, "centered-container"], [1, "container", "mt-2"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-4"], [1, "upsell-header-note"], [1, "fas", "fa-info-circle"], [1, "add-upsell-btn", 3, "click", "disabled"], ["class", "mt-1", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 1100;", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 1050;", 4, "ngIf"], [1, "mt-1"], ["class", "card p-3 mb-1 settings-item", 4, "ngFor", "ngForOf"], [1, "card", "p-3", "mb-1", "settings-item"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "d-flex", "align-items-center"], [1, "me-3", "d-flex", "align-items-center", "justify-content-center", 2, "width", "40px", "height", "40px", "background", "#f8f9fa", "border-radius", "8px", "border", "1px solid #eee"], ["style", "max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 4px;", 3, "src", 4, "ngIf"], ["class", "fa-solid fa-store", "style", "color: #800020;", 4, "ngIf"], [1, "mb-1", "fw-bold"], [1, "mb-0", "fw-medium", "small", "text-muted", "text-truncate", 2, "max-width", "300px"], [1, "d-flex", "align-items-center", "gap-3"], [1, "fa-solid", "fa-pen", "text-secondary", 2, "font-size", "15px", 3, "click", "title"], [1, "bi", "bi-chevron-right", "text-muted", 2, "cursor", "pointer", 3, "click"], [2, "max-width", "100%", "max-height", "100%", "object-fit", "contain", "border-radius", "4px", 3, "src"], [1, "fa-solid", "fa-store", 2, "color", "#800020"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center", "z-index", "1100"], [2, "background", "white", "padding", "30px", "border-radius", "20px", "width", "450px", "max-width", "90%", "box-shadow", "0px 10px 30px rgba(0, 0, 0, 0.2)"], [1, "fw-bold", "mb-2", 2, "color", "#800020", "font-family", "'Urbanist', sans-serif"], [1, "mb-3", 2, "font-size", "16px !important", "color", "#333"], [1, "d-flex", "justify-content-end", "gap-3"], [1, "btn", "px-4", "py-2", "text-white", 2, "background-color", "#800020", "border-radius", "12px", "font-weight", "600", "font-size", "15px", "min-width", "130px", 3, "click"], [1, "btn", "px-4", "py-2", 2, "background-color", "#E2E2E2", "color", "#333", "border-radius", "12px", "font-weight", "600", "font-size", "15px", "min-width", "100px", 3, "click"], [2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0, 0, 0, 0.5)", "display", "flex", "justify-content", "center", "align-items", "center", "z-index", "1050"], [2, "background", "white", "padding", "25px", "border-radius", "12px", "width", "500px", "max-width", "90%", "box-shadow", "0px 4px 15px rgba(0, 0, 0, 0.2)", "max-height", "90vh", "overflow-y", "auto"], ["id", "modal-alert"], [1, "fw-bold", "mb-0", 2, "color", "#1A1A1A"], ["type", "button", "title", "Close", 2, "background", "none", "border", "none", "font-size", "22px", "line-height", "1", "color", "#666", "cursor", "pointer", "padding", "0 4px", 3, "click"], [1, "mb-3"], [1, "form-label", "fw-semibold", 2, "font-size", "13px"], [1, "form-select", "shadow-none", 2, "border-radius", "8px", "color", "#1a1a1a", "background-color", "#fff", "border", "1px solid #ced4da", 3, "ngModelChange", "change", "ngModel", "disabled"], ["value", "", "disabled", "", "selected", ""], [3, "value", 4, "ngFor", "ngForOf"], ["style", "font-size: 12px; color: #dc3545; margin-bottom: 0; margin-top: 4px;", 4, "ngIf"], ["rows", "3", "placeholder", "Enter description", 1, "form-control", "shadow-none", 2, "border-radius", "8px", "color", "#1a1a1a", "background-color", "#fff", "border", "1px solid #ced4da", 3, "ngModelChange", "ngModel", "readonly"], [1, "d-flex", "align-items-center", "justify-content-between", "px-3", "py-2", "border", "bg-white", "shadow-sm", 2, "height", "55px", "border-radius", "12px", "border-color", "#dee2eb !important"], [1, "badge", "rounded-2", "me-2", "px-2", "py-2", 2, "background-color", "#800020", "font-size", "10px", "font-weight", "800", "min-width", "50px"], [1, "text-secondary", "small", "fw-medium", 2, "font-family", "'Urbanist', sans-serif"], [1, "d-flex", "align-items-center", "gap-3", "pe-1"], ["class", "fa-solid fa-trash text-secondary", "style", "font-size: 16px; cursor: pointer;", "title", "Delete", 3, "click", 4, "ngIf"], ["class", "fa-solid fa-eye text-secondary", "style", "font-size: 16px; cursor: pointer;", "title", "View", 3, "click", 4, "ngIf"], [1, "fa-solid", "fa-cloud-arrow-up", 2, "font-size", "18px", 3, "click"], ["type", "file", "accept", "image/*", "hidden", "", 3, "change"], ["style", "font-size: 12px; color: #666; font-style: italic; margin-bottom: 0; margin-top: 4px;", 4, "ngIf"], ["class", "mt-3 text-center animate-fade-in position-relative", "style", "border: 1px solid #eee; border-radius: 12px; padding: 10px; background: #fafafa;", 4, "ngIf"], [1, "mb-4"], [1, "d-flex", "justify-content-end", "gap-2", "mt-2"], [1, "btn", "btn-light", "px-4", 2, "border-radius", "8px", "font-weight", "500", 3, "click"], ["class", "btn px-4 text-white", "style", "background-color: #800020; border-radius: 8px; font-weight: 500;", 3, "click", 4, "ngIf"], [3, "value"], [2, "font-size", "12px", "color", "#dc3545", "margin-bottom", "0", "margin-top", "4px"], ["title", "Delete", 1, "fa-solid", "fa-trash", "text-secondary", 2, "font-size", "16px", "cursor", "pointer", 3, "click"], ["title", "View", 1, "fa-solid", "fa-eye", "text-secondary", 2, "font-size", "16px", "cursor", "pointer", 3, "click"], [2, "font-size", "12px", "color", "#666", "font-style", "italic", "margin-bottom", "0", "margin-top", "4px"], [1, "mt-3", "text-center", "animate-fade-in", "position-relative", 2, "border", "1px solid #eee", "border-radius", "12px", "padding", "10px", "background", "#fafafa"], ["type", "button", "title", "Close Preview", 2, "position", "absolute", "top", "5px", "right", "8px", "background", "none", "border", "none", "font-size", "18px", "color", "#666", "cursor", "pointer", 3, "click"], [2, "max-width", "100%", "max-height", "150px", "border-radius", "8px", "object-fit", "contain", 3, "src"], [2, "max-width", "100%", "max-height", "250px", "border-radius", "8px", "object-fit", "contain", 3, "src"], [1, "btn", "px-4", "text-white", 2, "background-color", "#800020", "border-radius", "8px", "font-weight", "500", 3, "click"]], template: function FeaturesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 3);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 4)(3, "div", 5)(4, "div", 6)(5, "div", 7);
      \u0275\u0275element(6, "i", 8);
      \u0275\u0275elementStart(7, "span");
      \u0275\u0275text(8, "Create and manage features to list your hotel's outlets and set up exclusive offers for each feature.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "button", 9);
      \u0275\u0275listener("click", function FeaturesComponent_Template_button_click_9_listener() {
        return ctx.canAddFeatures ? ctx.openModal() : null;
      });
      \u0275\u0275text(10, " + Add New Upselling ");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(11, FeaturesComponent_div_11_Template, 2, 1, "div", 10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(12, FeaturesComponent_div_12_Template, 14, 2, "div", 11)(13, FeaturesComponent_div_13_Template, 59, 31, "div", 12);
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275styleProp("opacity", ctx.canAddFeatures ? 1 : 0.6)("cursor", ctx.canAddFeatures ? "pointer" : "not-allowed");
      \u0275\u0275property("disabled", !ctx.canAddFeatures);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.upsellList && ctx.upsellList.length > 0 && ctx.customerType == "Customer");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isDeleteModalOpen);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isModalOpen);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, AlertsComponent], styles: [`

body[_ngcontent-%COMP%] {
  font-family: urbanist;
}
.centered-container[_ngcontent-%COMP%] {
  width: 98%;
  margin: 0 auto;
  border-radius: 10px;
  margin-top: 1%;
  overflow-y: auto;
}
.settings-item[_ngcontent-%COMP%] {
  background-color: white;
}
.bi-chevron-right[_ngcontent-%COMP%] {
  font-size: 18px !important;
}
h6[_ngcontent-%COMP%], 
.bi-chevron-right[_ngcontent-%COMP%] {
  color: #1A1A1A !important;
}
p[_ngcontent-%COMP%] {
  color: rgba(70, 70, 70, 0.7490196078);
}
.password[_ngcontent-%COMP%] {
  width: 7% !important;
}
.payment[_ngcontent-%COMP%], 
.authentication[_ngcontent-%COMP%] {
  width: 4% !important;
}
app-alerts[_ngcontent-%COMP%] {
  z-index: 1100 !important;
}
h6[_ngcontent-%COMP%] {
  font-size: 16px !important;
}
p[_ngcontent-%COMP%] {
  font-size: 12px !important;
}
input[type=checkbox][_ngcontent-%COMP%] {
  accent-color: #800020;
}
.form-switch[_ngcontent-%COMP%]   #lateCheckoutToggle[_ngcontent-%COMP%], 
#lateCheckoutToggle.form-check-input[_ngcontent-%COMP%] {
  background-color: #8d9296 !important;
  border-color: #8d9296 !important;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='-4 -4 8 8'%3e%3ccircle r='3' fill='%23fff'/%3e%3c/svg%3e") !important;
}
.form-switch[_ngcontent-%COMP%]   #lateCheckoutToggle[_ngcontent-%COMP%]:checked, 
#lateCheckoutToggle.form-check-input[_ngcontent-%COMP%]:checked {
  background-color: #28a745 !important;
  border-color: #28a745 !important;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='-4 -4 8 8'%3e%3ccircle r='3' fill='%23fff'/%3e%3c/svg%3e") !important;
  background-position: right center !important;
}
.form-switch[_ngcontent-%COMP%]   #lateCheckoutToggle[_ngcontent-%COMP%]:focus, 
.form-switch[_ngcontent-%COMP%]   #lateCheckoutToggle[_ngcontent-%COMP%]:focus-visible, 
#lateCheckoutToggle.form-check-input[_ngcontent-%COMP%]:focus, 
#lateCheckoutToggle.form-check-input[_ngcontent-%COMP%]:focus-visible {
  box-shadow: none !important;
  outline: none !important;
}
.cursor-pointer[_ngcontent-%COMP%] {
  cursor: pointer;
}
.text-secondary[_ngcontent-%COMP%] {
  color: #800020 !important;
}
.fa-cloud-arrow-up[_ngcontent-%COMP%] {
  color: #800020;
}
.shadow-sm[_ngcontent-%COMP%]:hover {
  border-color: #800020 !important;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075) !important;
}
.upsell-header-note[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 75%;
  padding: 10px 18px;
  background-color: #fff8e1;
  border-radius: 12px;
  border-left: 5px solid #f9a825;
  border-top: 1px solid #fff3e0;
  border-right: 1px solid #fff3e0;
  border-bottom: 1px solid #fff3e0;
  box-shadow: 0 2px 4px rgba(249, 168, 37, 0.05);
}
.upsell-header-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  color: #f9a825;
  font-size: 16px;
  flex-shrink: 0;
}
.upsell-header-note[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  font-size: 13.5px;
  color: #5d4037;
  font-weight: 500;
  line-height: 1.5;
}
.upsell-header-note[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  color: #800020;
  font-weight: 700;
}
.add-upsell-btn[_ngcontent-%COMP%] {
  background-color: #800020;
  color: white;
  padding: 10px 24px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}
.add-upsell-btn[_ngcontent-%COMP%]:hover {
  background-color: #600018;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(128, 0, 32, 0.2);
}
.add-upsell-btn[_ngcontent-%COMP%]:active {
  transform: translateY(0);
}
/*# sourceMappingURL=features.component.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FeaturesComponent, { className: "FeaturesComponent", filePath: "src\\app\\features\\features.component.ts", lineNumber: 29 });
})();

// src/app/features/features-routing.module.ts
var routes = [
  { path: "features", component: FeaturesComponent }
];
var FeaturesRoutingModule = class _FeaturesRoutingModule {
  static \u0275fac = function FeaturesRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeaturesRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _FeaturesRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/features/features.module.ts
var FeaturesModule = class _FeaturesModule {
  static \u0275fac = function FeaturesModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FeaturesModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _FeaturesModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    FeaturesRoutingModule,
    RouterModule
  ] });
};
export {
  FeaturesModule
};
//# sourceMappingURL=chunk-JCEZGVWV.js.map
