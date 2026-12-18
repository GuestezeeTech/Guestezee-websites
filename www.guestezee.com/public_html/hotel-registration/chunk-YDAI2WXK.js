import {
  AuthTokenService,
  DOMAIN_NAME,
  ENDPOINTS,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  BehaviorSubject,
  HttpClient,
  HttpHeaders,
  Observable,
  Router,
  throwError,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";

// src/app/profile/profile.service.ts
var ProfileService = class _ProfileService {
  authTokenService;
  router;
  http;
  // BehaviorSubject for profile image
  profileImageSubject = new BehaviorSubject(this.getStoredProfileImage());
  profileImage$ = this.profileImageSubject.asObservable();
  // BehaviorSubject for user name
  profileNameSubject = new BehaviorSubject(this.getStoredProfileName());
  profileName$ = this.profileNameSubject.asObservable();
  adminUserData = {};
  constructor(authTokenService, router, http) {
    this.authTokenService = authTokenService;
    this.router = router;
    this.http = http;
  }
  getAdminProfileDetails(hotelId, customerType) {
    const jsonObj = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      // or get dynamically
      extras: {
        find: customerType == "Staff" ? { staff_id: hotelId } : { id: hotelId }
      }
    };
    return this.postApiCall(jsonObj, ENDPOINTS.GET_LOGIN_CUSTOMER);
  }
  updatePassword(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return throwError(() => new Error("Token expired, redirecting to login."));
    } else {
      return this.http.post(ENDPOINTS.CHANGE_PASSWORD, jsonObj, {
        headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken())
      });
    }
  }
  sendImage(jsonObj, headers) {
    return this.http.post(ENDPOINTS.SEND_IMAGE, jsonObj, { headers });
  }
  updateUser(jsonObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.UPDATE_USER, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  postApiCall(dataObj, api_endpoint) {
    return this.http.post(api_endpoint, dataObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
  }
  // Get stored image from localStorage
  getStoredProfileImage() {
    return localStorage.getItem("profile_image") || "https://guestezee.s3.ap-south-2.amazonaws.com/GuestEzee/Brand/ChatGPT_Image_Jun_19__2026__01_25_37_PM.webp";
  }
  // Update profile image
  updateProfileImage(imageUrl) {
    localStorage.setItem("profile_image", imageUrl);
    this.profileImageSubject.next(imageUrl);
  }
  // Get stored name from localStorage
  getStoredProfileName() {
    return localStorage.getItem("profile_name") || "Guest User";
  }
  // Update profile name
  updateProfileName(name) {
    localStorage.setItem("profile_name", name);
    this.profileNameSubject.next(name);
  }
  // Store settings(shift time)
  getStoreSettings(settingsObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GET_STORE_SETTING_ALL, settingsObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  updateStoreSettings(UpdateSettingsObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.ADD_STORE_SETTINGS, UpdateSettingsObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  static \u0275fac = function ProfileService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProfileService)(\u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router), \u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ProfileService, factory: _ProfileService.\u0275fac, providedIn: "root" });
};

export {
  ProfileService
};
//# sourceMappingURL=chunk-YDAI2WXK.js.map
