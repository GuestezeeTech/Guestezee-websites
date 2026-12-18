import {
  PushService
} from "./chunk-IFAU6ZM2.js";
import {
  StaffService
} from "./chunk-EHD75IIW.js";
import {
  HotelEnrollmentTabviewService
} from "./chunk-VIKVXB47.js";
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
  Router,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";
import {
  __async
} from "./chunk-QAWDIRWS.js";

// src/app/services/logout.service.ts
var LogoutService = class _LogoutService {
  localService;
  pushService;
  hotellistService;
  hotelenrollmenttabviewService;
  taskManagementService;
  staffService;
  router;
  // Chain of pending cleanups. New calls await the previous one and then run
  // sequentially, instead of being silently dropped when one is already in flight.
  // Silent drops caused permission-toggle cleanups to be lost when they collided
  // with a manual/auto/inactive logout attempt or with a rapid re-toggle.
  _cleanupChain = Promise.resolve();
  constructor(localService, pushService, hotellistService, hotelenrollmenttabviewService, taskManagementService, staffService, router) {
    this.localService = localService;
    this.pushService = pushService;
    this.hotellistService = hotellistService;
    this.hotelenrollmenttabviewService = hotelenrollmenttabviewService;
    this.taskManagementService = taskManagementService;
    this.staffService = staffService;
    this.router = router;
  }
  /**
   * Removes the current device's FCM token from the DB for the logged-in user/staff.
   * Safe to call on both intentional logout and auto-logout (session expiry / 403).
   * Skips if no userId is in localStorage (already logged out).
   */
  removeFcmToken(passedUserId, passedCustomerType, passedToken) {
    return __async(this, null, function* () {
      const run = () => __async(this, null, function* () {
        const userId = passedUserId || Number(this.localService.get("UserId"));
        const customerType = passedCustomerType || this.localService.get("CustomerType");
        if (!userId) {
          return;
        }
        const currentToken = passedToken || sessionStorage.getItem("CurrentTabFcmToken") || (yield this.pushService.getCurrentToken());
        const cleanupPromises = [];
        const customerCleanup = () => __async(this, null, function* () {
          try {
            const cachedCustomerId = customerType === "Staff" ? this.localService.get("CustomerId") : null;
            const customerFindKey = customerType === "Staff" ? cachedCustomerId ? "id" : "staff_id" : "id";
            const customerFindValue = customerType === "Staff" && cachedCustomerId ? Number(cachedCustomerId) : userId;
            const customerFetchBody = {
              domain_name: DOMAIN_NAME,
              user_id: USER_ID,
              extras: { find: { [customerFindKey]: customerFindValue } }
            };
            const customerResp = yield this.hotelenrollmenttabviewService.getLoginCustomerById(customerFetchBody).toPromise();
            if (customerResp?.success === 1 && customerResp.result?.data?.length > 0) {
              const customer = customerResp.result.data[0];
              let hasTokenChanged = false;
              let updatedTokens = customer.fcm_token || [];
              if (currentToken && Array.isArray(customer.fcm_token)) {
                const initialLength = customer.fcm_token.length;
                updatedTokens = customer.fcm_token.filter((t) => t !== currentToken);
                if (updatedTokens.length !== initialLength) {
                  hasTokenChanged = true;
                }
              }
              const remainingCount = updatedTokens.length;
              const isAvailableValue = remainingCount >= 1;
              const customerUpdatePayload = {
                fcm_token: updatedTokens
              };
              if (customerType === "Staff") {
                customerUpdatePayload.is_available = isAvailableValue;
              }
              if (hasTokenChanged) {
                const updateBody = {
                  domain_name: DOMAIN_NAME,
                  user_id: USER_ID,
                  payload: { customer_update: customerUpdatePayload },
                  extras: { find: { [customerFindKey]: customerFindValue } }
                };
                yield this.hotelenrollmenttabviewService.updateCustomerFcm(updateBody).toPromise();
              } else if (customerType === "Staff") {
                const availBody = {
                  domain_name: DOMAIN_NAME,
                  user_id: USER_ID,
                  payload: { customer_update: { is_available: isAvailableValue } },
                  extras: { find: { [customerFindKey]: customerFindValue } }
                };
                yield this.hotelenrollmenttabviewService.updateCustomerFcm(availBody).toPromise();
              }
            }
          } catch (e) {
            console.error("[LogoutService] Error cleaning up customer document:", e);
          }
        });
        cleanupPromises.push(customerCleanup());
        if (customerType === "Staff") {
          const staffCleanup = () => __async(this, null, function* () {
            try {
              const staffFetchBody = {
                domain_name: DOMAIN_NAME,
                user_id: USER_ID,
                extras: { find: { id: userId } }
              };
              const staffResp = yield this.taskManagementService.getAllStaves(staffFetchBody).toPromise();
              if (staffResp?.success === 1 && staffResp.result?.data?.length > 0) {
                const staff = staffResp.result.data[0];
                let hasTokenChanged = false;
                let updatedTokens = staff.fcm_token || [];
                if (currentToken && Array.isArray(staff.fcm_token)) {
                  const initialLength = staff.fcm_token.length;
                  updatedTokens = staff.fcm_token.filter((t) => t !== currentToken);
                  if (updatedTokens.length !== initialLength) {
                    hasTokenChanged = true;
                  }
                }
                const remainingCount = updatedTokens.length;
                const isAvailableValue = remainingCount >= 1;
                const staffUpdationPayload = {
                  fcm_token: updatedTokens,
                  is_available: isAvailableValue
                };
                const updateBody = {
                  domain_name: DOMAIN_NAME,
                  user_id: USER_ID,
                  payload: {
                    staff_updation: staffUpdationPayload
                  },
                  extras: { find: { id: userId } }
                };
                yield this.staffService.updateStaff(updateBody).toPromise();
              }
            } catch (e) {
              console.error("[LogoutService] Error cleaning up staff document:", e);
            }
          });
          cleanupPromises.push(staffCleanup());
          const sessionCheckerCleanup = () => __async(this, null, function* () {
            try {
              const currentSessionId = sessionStorage.getItem("CurrentSessionId");
              if (currentSessionId) {
                const checkUpdateBody = {
                  domain_name: DOMAIN_NAME,
                  user_id: USER_ID,
                  payload: {
                    staff_session_update: {
                      is_logged_out: true
                    }
                  },
                  extras: {
                    find: {
                      staff_id: Number(userId),
                      session_id: currentSessionId
                    }
                  }
                };
                yield this.staffService.updateStaffSession(checkUpdateBody).toPromise();
              }
            } catch (e) {
              console.error("[LogoutService] Error updating staff session to logged out:", e);
            }
          });
          cleanupPromises.push(sessionCheckerCleanup());
        }
        yield Promise.all(cleanupPromises);
      });
      const next = this._cleanupChain.then(run, run).catch((err) => {
        console.error("[LogoutService] Error removing FCM token:", err);
      });
      this._cleanupChain = next;
      return next;
    });
  }
  static \u0275fac = function LogoutService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LogoutService)(\u0275\u0275inject(LocalStorageService), \u0275\u0275inject(PushService), \u0275\u0275inject(HotelListService), \u0275\u0275inject(HotelEnrollmentTabviewService), \u0275\u0275inject(TaskManagementService), \u0275\u0275inject(StaffService), \u0275\u0275inject(Router));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LogoutService, factory: _LogoutService.\u0275fac, providedIn: "root" });
};

export {
  LogoutService
};
//# sourceMappingURL=chunk-47NQA2XZ.js.map
