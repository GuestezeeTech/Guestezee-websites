import {
  Subject,
  filter,
  ɵɵdefineInjectable
} from "./chunk-RCNFPG3S.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-QAWDIRWS.js";

// src/app/shared/alerts/alerts.model.ts
var Alert = class {
  // id: string;
  // type: AlertType;
  // message: string;
  // autoClose: boolean;
  // keepAfterRouteChange: boolean;
  // fade: boolean;
  id = "";
  // Default empty string or any suitable default value
  type = {};
  // Default value if AlertType is an object, or choose another sensible default
  message = "";
  autoClose = false;
  keepAfterRouteChange = false;
  fade = false;
  constructor(init) {
    Object.assign(this, init);
  }
  resetKeepAfterRouteChange() {
    this.keepAfterRouteChange = false;
  }
};
var AlertType;
(function(AlertType2) {
  AlertType2[AlertType2["Success"] = 0] = "Success";
  AlertType2[AlertType2["Error"] = 1] = "Error";
  AlertType2[AlertType2["Info"] = 2] = "Info";
  AlertType2[AlertType2["Warning"] = 3] = "Warning";
})(AlertType || (AlertType = {}));

// src/app/shared/alerts/alerts.service.ts
var AlertsService = class _AlertsService {
  subject = new Subject();
  defaultId = "default-alert";
  // enable subscribing to alerts observable
  onAlert(id = this.defaultId) {
    return this.subject.asObservable().pipe(filter((x) => x && x.id === id));
  }
  // convenience methods
  success(message, options) {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    this.alert(new Alert(__spreadProps(__spreadValues({}, options), { type: AlertType.Success, message })));
  }
  error(message, options) {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    this.alert(new Alert(__spreadProps(__spreadValues({}, options), { type: AlertType.Error, message })));
  }
  info(message, options) {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    this.alert(new Alert(__spreadProps(__spreadValues({}, options), { type: AlertType.Info, message })));
  }
  warn(message, options) {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    this.alert(new Alert(__spreadProps(__spreadValues({}, options), { type: AlertType.Warning, message })));
  }
  // main alert method    
  alert(alert) {
    alert.id = alert.id || this.defaultId;
    this.subject.next(alert);
  }
  // clear alerts
  clear() {
    var id = this.defaultId;
    this.subject.next(new Alert({ id }));
  }
  static \u0275fac = function AlertsService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AlertsService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AlertsService, factory: _AlertsService.\u0275fac, providedIn: "root" });
};

export {
  Alert,
  AlertType,
  AlertsService
};
//# sourceMappingURL=chunk-NI37LURC.js.map
