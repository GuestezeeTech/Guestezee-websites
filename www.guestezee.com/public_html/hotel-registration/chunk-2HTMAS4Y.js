import {
  AlertType,
  AlertsService
} from "./chunk-NI37LURC.js";
import {
  CommonModule,
  NavigationStart,
  NgForOf,
  NgIf,
  Router,
  Subscription,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵdefineComponent,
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
  ɵɵsanitizeHtml,
  ɵɵtemplate,
  ɵɵtext
} from "./chunk-RCNFPG3S.js";

// src/app/shared/alerts/alerts.component.ts
function AlertsComponent_div_0_a_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 3);
    \u0275\u0275listener("click", function AlertsComponent_div_0_a_1_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const alert_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removeAlert(alert_r2));
    });
    \u0275\u0275text(1, "DISMISS");
    \u0275\u0275elementEnd();
  }
}
function AlertsComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275template(1, AlertsComponent_div_0_a_1_Template, 2, 0, "a", 1);
    \u0275\u0275element(2, "span", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const alert_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r2.cssClass(alert_r2));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", alert_r2.type === 2);
    \u0275\u0275advance();
    \u0275\u0275property("innerHTML", alert_r2.message, \u0275\u0275sanitizeHtml);
  }
}
var AlertsComponent = class _AlertsComponent {
  router;
  alertService;
  id = "default-alert";
  fade = true;
  alerts = [];
  alertSubscription = new Subscription();
  routeSubscription = new Subscription();
  constructor(router, alertService) {
    this.router = router;
    this.alertService = alertService;
  }
  ngOnInit() {
    this.alertSubscription = this.alertService.onAlert(this.id).subscribe((alert) => {
      if (!alert.message) {
        this.alerts = this.alerts.filter((x) => x.keepAfterRouteChange);
        this.alerts.forEach((x) => x.resetKeepAfterRouteChange());
        return;
      }
      this.alerts = [alert];
      if (alert.autoClose) {
        setTimeout(() => this.removeAlert(alert), 6e3);
      }
    });
    this.routeSubscription = this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.alertService.clear();
      }
    });
  }
  ngOnDestroy() {
    this.alertSubscription.unsubscribe();
    this.routeSubscription.unsubscribe();
  }
  removeAlert(alert) {
    if (!this.alerts.includes(alert))
      return;
    const foundAlert = this.alerts.find((x) => x === alert);
    if (foundAlert) {
      foundAlert.fade = true;
      setTimeout(() => {
        this.alerts = this.alerts.filter((x) => x !== alert);
      }, 250);
    } else {
      this.alerts = this.alerts.filter((x) => x !== alert);
    }
  }
  cssClass(alert) {
    if (!alert)
      return;
    const classes = ["alert", "alert-dismissable"];
    const alertTypeClass = {
      [AlertType.Success]: "alert alert-success",
      [AlertType.Error]: "alert alert-danger",
      [AlertType.Info]: "alert alert-info",
      [AlertType.Warning]: "alert alert-warning"
    };
    classes.push(alertTypeClass[alert.type]);
    if (alert.fade) {
      classes.push("fade");
    }
    return classes.join(" ");
  }
  static \u0275fac = function AlertsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AlertsComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(AlertsService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AlertsComponent, selectors: [["app-alerts"]], inputs: { id: "id", fade: "fade" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 1, vars: 1, consts: [[3, "class", 4, "ngFor", "ngForOf"], ["class", "close dismiss-button ml-4", 3, "click", 4, "ngIf"], [3, "innerHTML"], [1, "close", "dismiss-button", "ml-4", 3, "click"]], template: function AlertsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, AlertsComponent_div_0_Template, 3, 5, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("ngForOf", ctx.alerts);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf], styles: ["\n\n.alert-success[_ngcontent-%COMP%] {\n  color: #5f5f5f;\n  background-color: #e3f3e4;\n  -webkit-box-shadow: 0 0 4px rgb(218, 216, 216);\n  box-shadow: 0 0 4px rgb(218, 216, 216);\n  border: none;\n  border-left: 10px solid #4CAF50;\n  padding: 12px 20px;\n  font-size: 1rem;\n  border-radius: 0px;\n}\n.alert-danger[_ngcontent-%COMP%] {\n  color: #5f5f5f;\n  background-color: #faefef;\n  -webkit-box-shadow: 0 0 4px rgb(218, 216, 216);\n  box-shadow: 0 0 4px rgb(218, 216, 216);\n  border: none;\n  border-left: 10px solid #FF9494;\n  padding: 12px 20px;\n  font-size: 1rem;\n  border-radius: 0px;\n}\n.alert-warning[_ngcontent-%COMP%] {\n  color: #5f5f5f;\n  background-color: #f5efe2;\n  -webkit-box-shadow: 0 0 4px rgb(218, 216, 216);\n  box-shadow: 0 0 4px rgb(218, 216, 216);\n  border: none;\n  border-left: 10px solid #ebaa05;\n  padding: 12px 20px;\n  font-size: 1rem;\n  border-radius: 0px;\n}\n.alert-info[_ngcontent-%COMP%] {\n  color: #ffffff;\n  background-color: #5f5f5f;\n  -webkit-box-shadow: 0 1px 10px rgb(218, 216, 216);\n  box-shadow: 0 1px 10px rgb(218, 216, 216);\n  border: none;\n  padding: 12px 20px;\n  font-size: 1rem;\n  border-radius: 2px;\n  width: fit-content;\n  margin: auto;\n  margin-bottom: 20px;\n  margin-top: 0px;\n}\n.dismiss-button[_ngcontent-%COMP%] {\n  margin-top: 4px;\n  font-size: 1rem;\n  color: #ffffff;\n}\n/*# sourceMappingURL=alerts.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AlertsComponent, { className: "AlertsComponent", filePath: "src\\app\\shared\\alerts\\alerts.component.ts", lineNumber: 16 });
})();

export {
  AlertsComponent
};
//# sourceMappingURL=chunk-2HTMAS4Y.js.map
