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
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NumberValueAccessor,
  RadioControlValueAccessor,
  ReactiveFormsModule,
  ɵNgNoValidate
} from "./chunk-O7D6NJJE.js";
import {
  AlertsComponent
} from "./chunk-2HTMAS4Y.js";
import {
  AlertsService
} from "./chunk-NI37LURC.js";
import {
  DOMAIN_NAME,
  LocalStorageService,
  USER_ID
} from "./chunk-R45G243B.js";
import {
  CommonModule,
  NgForOf,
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
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-RCNFPG3S.js";
import {
  __async
} from "./chunk-QAWDIRWS.js";

// src/app/member-view/member-view.component.ts
function MemberViewComponent_div_256_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const service_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", service_r1.names, "");
  }
}
var MemberViewComponent = class _MemberViewComponent {
  fb;
  localService;
  router;
  loaderService;
  hotelenrollmenttabviewService;
  alertService;
  localStorageService;
  serviceDetailService;
  constructor(fb, localService, router, loaderService, hotelenrollmenttabviewService, alertService, localStorageService, serviceDetailService) {
    this.fb = fb;
    this.localService = localService;
    this.router = router;
    this.loaderService = loaderService;
    this.hotelenrollmenttabviewService = hotelenrollmenttabviewService;
    this.alertService = alertService;
    this.localStorageService = localStorageService;
    this.serviceDetailService = serviceDetailService;
  }
  propertyViewForm;
  officeViewForm;
  customerdata;
  hotelId;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  exemptedServices;
  hotelName;
  customerServiceData;
  services;
  apiSelectedServices;
  ngOnInit() {
    this.hotelId = Number(this.localService.get("UserId"));
    this.initialForm();
    this.loadData();
  }
  initialForm() {
    this.officeViewForm = this.fb.group({
      first_name: [""],
      last_name: [""],
      designation: [""],
      primary_contact_countycode: [""],
      phone_number: [""],
      email: [""],
      gender: [""],
      sec_first_name: [""],
      sec_last_name: [""],
      sec_designation: [""],
      sec_contact_countrycode: [""],
      sec_phone_number: [""],
      sec_email: [""],
      sec_gender: [""],
      company_name: [""],
      door_no: [""],
      address: [""],
      country: [""],
      state: [""],
      city: [""],
      pincode: [""],
      pan_no: [""],
      gst_no: [""]
    });
    this.propertyViewForm = this.fb.group({
      hotel_name: [""],
      contact_person: [""],
      contact_designation: [""],
      contact_email: [""],
      country_code: [""],
      primary_phone_number: [""],
      secondary_phone_number: [""],
      brand: [""],
      property_doorno: [""],
      property_address: [""],
      property_city: [""],
      property_state: [""],
      property_location: [""],
      property_country: [""],
      property_pincode: [""],
      property_pan: [""],
      property_gst: [""],
      property_size: [""]
    });
  }
  loadData() {
    return __async(this, null, function* () {
      try {
        yield this.getCustomerById();
        this.getServicesById();
        if (!this.customerdata) {
          return;
        }
        const address = this.customerdata.registered_address || {};
        const contactDetails = this.customerdata.property_details?.contact_details || {};
        const propertyAddress = this.customerdata.property_details?.property_address || {};
        this.exemptedServices = this.customerdata.service_details?.["exempted services"] || [];
        this.hotelName = contactDetails.hotel_name;
        this.officeViewForm.patchValue({
          first_name: this.customerdata.first_name || "",
          last_name: this.customerdata.last_name || "",
          designation: this.customerdata.designation || "",
          primary_contact_countycode: this.customerdata.primary_contact_countycode || this.customerdata.country_code || "",
          phone_number: this.customerdata.phone_number || "",
          email: this.customerdata.email || "",
          gender: this.customerdata.gender || "",
          sec_first_name: this.customerdata.sec_first_name || "",
          sec_last_name: this.customerdata.sec_last_name || "",
          sec_designation: this.customerdata.sec_designation || "",
          sec_contact_countrycode: this.customerdata.sec_contact_countrycode || "",
          sec_phone_number: this.customerdata.sec_phone_number || "",
          sec_email: this.customerdata.sec_email || "",
          sec_gender: this.customerdata.sec_gender || "",
          company_name: address.company_name || "",
          door_no: address.door_no || "",
          address: address.address || "",
          country: address.country || "",
          state: address.state || "",
          city: address.city || "",
          pincode: address.pincode || "",
          pan_no: address.pan_no || "",
          gst_no: address.gst_no || ""
        });
        this.propertyViewForm.patchValue({
          hotel_name: contactDetails.hotel_name || "",
          contact_person: contactDetails.contact_person || "",
          contact_designation: contactDetails.designation || "",
          contact_email: contactDetails.email || "",
          country_code: contactDetails.country_code || "",
          primary_phone_number: contactDetails.primary_phone_number || "",
          secondary_phone_number: contactDetails.secondary_phone_number || "",
          brand: contactDetails.brand || "",
          property_doorno: propertyAddress.property_doorno || "",
          property_address: propertyAddress.property_address || "",
          property_city: propertyAddress.property_city || "",
          property_state: propertyAddress.property_state || "",
          property_location: propertyAddress.property_location || "",
          property_country: propertyAddress.property_country || "",
          property_pincode: propertyAddress.property_pincode || "",
          property_pan: propertyAddress.property_pan || "",
          property_gst: propertyAddress.property_gst || "",
          property_size: propertyAddress.property_size || ""
        });
        this.officeViewForm.disable();
        this.propertyViewForm.disable();
      } catch (error) {
      }
    });
  }
  getCustomerById() {
    return new Promise((resolve, reject) => {
      const requestBody = {
        domain_name: DOMAIN_NAME,
        user_id: USER_ID,
        extras: {
          find: {
            id: this.hotelId
          }
        }
      };
      this.hotelenrollmenttabviewService.getLoginCustomerById(requestBody).subscribe((resp) => {
        this.loaderService.emitComplete();
        const data = resp?.result?.data;
        if (Array.isArray(data) && data.length > 0) {
          this.customerdata = data[0];
          resolve();
        } else {
          reject(new Error("No valid customer data found"));
        }
      }, (err) => {
        this.loaderService.emitComplete();
        if (err.error?.statusCode === 403) {
          this.alertService.error("Session Time Out! Please login Again", this.options);
          this.router.navigate(["/login"], { skipLocationChange: false });
        } else if (err.error?.message) {
          this.alertService.error(err.error.message, this.options);
        } else {
          this.alertService.error("Something bad happened. Please try again!", this.options);
        }
        reject(err);
      });
    });
  }
  getServicesById() {
    let checkExistingServiceAvailbility = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      //Default user id
      "extras": {
        "find": {
          // Newly added for getting member id for customer type
          // "customer_id": this.hotelId
          "member_id": this.localService.get("MemberId")
        }
      }
    };
    this.serviceDetailService.getAllServices(checkExistingServiceAvailbility).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp) {
        this.customerServiceData = resp.result.data[0];
        if (this.customerServiceData.length > 0) {
          this.services = this.customerdata.services;
          this.apiSelectedServices = this.services.filter((service) => service.service_required === false);
        }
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
    });
  }
  goToOfficeDetailsTab() {
    this.localStorageService.set("targetTabIndex", "0");
    this.router.navigate(["/edit-new-hotel", this.hotelId]);
  }
  goToPropertyDetailsTab() {
    this.localStorageService.set("targetTabIndex", "1");
    this.router.navigate(["/edit-new-hotel", this.hotelId]);
  }
  goToServicesDetailsTab() {
    this.localStorageService.set("targetTabIndex", "2");
    this.router.navigate(["/edit-new-hotel", this.hotelId]);
  }
  static \u0275fac = function MemberViewComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MemberViewComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(ServiceDetailService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MemberViewComponent, selectors: [["app-member-view"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 257, vars: 4, consts: [[1, "main"], [1, "centered-container"], [1, "container"], [1, "d-flex", "pb-3", 2, "border-bottom", "1px solid #E9E9E9", "align-items", "center"], ["src", "assets/images/guestezee/hotel1.png", 2, "width", "6%", "height", "6%", "object-fit", "cover"], [1, "d-flex", "ms-2", 2, "flex-direction", "column"], [2, "color", "#F9AF1A", "font-size", "18px", "margin-bottom", "2%"], [2, "color", "#800020", "font-size", "18px", "margin-bottom", "0"], [1, "office-details", "mt-3"], [1, "d-flex", "justify-content-between"], [1, "title"], [1, "edit_btn", 3, "click"], [3, "formGroup"], [1, "section"], [2, "font-size", "17px", "font-weight", "600"], [2, "font-size", "14px", "color", "#A0A0A0"], [2, "display", "grid", "grid-template-columns", "repeat(3, 1fr)", "row-gap", "3%"], [1, "form-group", "form1_div"], ["type", "text", "formControlName", "first_name", 1, "input_box"], ["type", "text", "formControlName", "last_name", 1, "input_box"], ["type", "text", "formControlName", "designation", 1, "input_box"], ["type", "text", "formControlName", "primary_contact_countycode", 1, "input_box"], ["type", "number", "formControlName", "phone_number", 1, "input_box"], ["type", "text", "formControlName", "email", 1, "input_box"], ["type", "text", "formControlName", "gender", 1, "input_box"], ["type", "text", "formControlName", "sec_first_name", 1, "input_box"], ["type", "text", "formControlName", "sec_last_name", 1, "input_box"], ["type", "text", "formControlName", "sec_designation", 1, "input_box"], ["type", "text", "formControlName", "sec_contact_countrycode", 1, "input_box"], ["type", "number", "formControlName", "sec_phone_number", 1, "input_box"], ["type", "text", "formControlName", "sec_email", 1, "input_box"], ["type", "text", "formControlName", "sec_gender", 1, "input_box"], ["type", "text", "formControlName", "company_name", 1, "input_box"], ["type", "text", "formControlName", "door_no", 1, "input_box"], ["type", "text", "formControlName", "address", 1, "input_box"], ["type", "text", "formControlName", "country", 1, "input_box"], ["type", "text", "formControlName", "state", 1, "input_box"], ["type", "text", "formControlName", "city", 1, "input_box"], ["type", "number", "formControlName", "pincode", 1, "input_box"], [1, "section", "mb-0", "pb-3"], ["type", "text", "formControlName", "pan_no", 1, "input_box"], ["type", "text", "formControlName", "gst_no", 1, "input_box"], [1, "property-details", "mt-3"], ["type", "text", "formControlName", "hotel_name", 1, "input_box"], ["type", "text", "formControlName", "contact_person", 1, "input_box"], ["type", "text", "formControlName", "contact_designation", 1, "input_box"], ["type", "text", "formControlName", "country_code", 1, "input_box"], ["type", "number", "formControlName", "primary_phone_number", 1, "input_box"], ["type", "number", "formControlName", "secondary_phone_number", 1, "input_box"], ["type", "text", "formControlName", "contact_email", 1, "input_box"], ["type", "text", "formControlName", "brand", 1, "input_box"], ["type", "text", "formControlName", "property_doorno", 1, "input_box"], ["type", "text", "formControlName", "property_address", 1, "input_box"], ["type", "text", "formControlName", "property_country", 1, "input_box"], ["type", "text", "formControlName", "property_state", 1, "input_box"], ["type", "text", "formControlName", "property_city", 1, "input_box"], ["type", "text", "formControlName", "property_location", 1, "input_box"], ["type", "text", "formControlName", "property_pincode", 1, "input_box"], ["type", "text", "formControlName", "property_pan", 1, "input_box"], ["type", "text", "formControlName", "property_gst", 1, "input_box"], [1, "section", "mb-0", "pb-1"], [2, "display", "grid", "grid-template-columns", "repeat(4, 1fr)", "row-gap", "3%"], [1, "form-check"], ["type", "radio", "id", "radio1", "name", "property_size", "value", "01-50 Rooms", "formControlName", "property_size", "checked", "", 1, "form-check-input"], ["for", "radio1", 1, "form-check-label"], ["type", "radio", "id", "radio1", "name", "property_size", "value", "51-101 Rooms", "formControlName", "property_size", 1, "form-check-input"], ["type", "radio", "id", "radio1", "name", "property_size", "value", "101-150 Rooms", "formControlName", "property_size", 1, "form-check-input"], ["type", "radio", "id", "radio1", "name", "property_size", "value", "150 and above Rooms", "formControlName", "property_size", 1, "form-check-input"], [1, "service-details", "mt-3"], [1, "section", "pt-0"], [1, "services-container"], ["class", "service-item ", 4, "ngFor", "ngForOf"], [1, "service-item"]], template: function MemberViewComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-alerts");
      \u0275\u0275elementStart(2, "div", 1)(3, "div", 2)(4, "div", 3);
      \u0275\u0275element(5, "img", 4);
      \u0275\u0275elementStart(6, "div", 5)(7, "h3", 6);
      \u0275\u0275text(8, "#345678910");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "h3", 7);
      \u0275\u0275text(10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 8)(12, "div", 9)(13, "p", 10);
      \u0275\u0275text(14, "Office Details");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "button", 11);
      \u0275\u0275listener("click", function MemberViewComponent_Template_button_click_15_listener() {
        return ctx.goToOfficeDetailsTab();
      });
      \u0275\u0275text(16, "Edit");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "form", 12)(18, "div", 13)(19, "h3", 14);
      \u0275\u0275text(20, "Contact Details ");
      \u0275\u0275elementStart(21, "a", 15);
      \u0275\u0275text(22, "(Primary)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "div", 16)(24, "div", 17)(25, "label");
      \u0275\u0275text(26, "First Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(27, "input", 18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 17)(29, "label");
      \u0275\u0275text(30, "Second Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(31, "input", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "div", 17)(33, "label");
      \u0275\u0275text(34, "Designation");
      \u0275\u0275elementEnd();
      \u0275\u0275element(35, "input", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "div", 17)(37, "label");
      \u0275\u0275text(38, "Country Code");
      \u0275\u0275elementEnd();
      \u0275\u0275element(39, "input", 21);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "div", 17)(41, "label");
      \u0275\u0275text(42, "Phone Number");
      \u0275\u0275elementEnd();
      \u0275\u0275element(43, "input", 22);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "div", 17)(45, "label");
      \u0275\u0275text(46, "Email Id");
      \u0275\u0275elementEnd();
      \u0275\u0275element(47, "input", 23);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "div", 17)(49, "label");
      \u0275\u0275text(50, "Gender");
      \u0275\u0275elementEnd();
      \u0275\u0275element(51, "input", 24);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(52, "div", 13)(53, "h3", 14);
      \u0275\u0275text(54, "Contact Details ");
      \u0275\u0275elementStart(55, "a", 15);
      \u0275\u0275text(56, "(Secondary)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(57, "div", 16)(58, "div", 17)(59, "label");
      \u0275\u0275text(60, "First Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(61, "input", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(62, "div", 17)(63, "label");
      \u0275\u0275text(64, "Second Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(65, "input", 26);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "div", 17)(67, "label");
      \u0275\u0275text(68, "Designation");
      \u0275\u0275elementEnd();
      \u0275\u0275element(69, "input", 27);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "div", 17)(71, "label");
      \u0275\u0275text(72, "Country Code");
      \u0275\u0275elementEnd();
      \u0275\u0275element(73, "input", 28);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "div", 17)(75, "label");
      \u0275\u0275text(76, "Phone Number");
      \u0275\u0275elementEnd();
      \u0275\u0275element(77, "input", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(78, "div", 17)(79, "label");
      \u0275\u0275text(80, "Email Id");
      \u0275\u0275elementEnd();
      \u0275\u0275element(81, "input", 30);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(82, "div", 17)(83, "label");
      \u0275\u0275text(84, "Gender");
      \u0275\u0275elementEnd();
      \u0275\u0275element(85, "input", 31);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(86, "div", 13)(87, "h3", 14);
      \u0275\u0275text(88, "Registered Address");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(89, "div", 16)(90, "div", 17)(91, "label");
      \u0275\u0275text(92, "Company Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(93, "input", 32);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(94, "div", 17)(95, "label");
      \u0275\u0275text(96, "Door No");
      \u0275\u0275elementEnd();
      \u0275\u0275element(97, "input", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(98, "div", 17)(99, "label");
      \u0275\u0275text(100, "Address");
      \u0275\u0275elementEnd();
      \u0275\u0275element(101, "input", 34);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(102, "div", 17)(103, "label");
      \u0275\u0275text(104, "Country");
      \u0275\u0275elementEnd();
      \u0275\u0275element(105, "input", 35);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(106, "div", 17)(107, "label");
      \u0275\u0275text(108, "State");
      \u0275\u0275elementEnd();
      \u0275\u0275element(109, "input", 36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(110, "div", 17)(111, "label");
      \u0275\u0275text(112, "City");
      \u0275\u0275elementEnd();
      \u0275\u0275element(113, "input", 37);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(114, "div", 17)(115, "label");
      \u0275\u0275text(116, "Pincode");
      \u0275\u0275elementEnd();
      \u0275\u0275element(117, "input", 38);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(118, "div", 39)(119, "h3", 14);
      \u0275\u0275text(120, "PAN & GST Details");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(121, "div", 16)(122, "div", 17)(123, "label");
      \u0275\u0275text(124, "PAN Number");
      \u0275\u0275elementEnd();
      \u0275\u0275element(125, "input", 40);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(126, "div", 17)(127, "label");
      \u0275\u0275text(128, "GST");
      \u0275\u0275elementEnd();
      \u0275\u0275element(129, "input", 41);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(130, "div", 42)(131, "div", 9)(132, "p", 10);
      \u0275\u0275text(133, "Property Details");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(134, "button", 11);
      \u0275\u0275listener("click", function MemberViewComponent_Template_button_click_134_listener() {
        return ctx.goToPropertyDetailsTab();
      });
      \u0275\u0275text(135, "Edit");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(136, "form", 12)(137, "div", 13)(138, "h3", 14);
      \u0275\u0275text(139, "Contact Details");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(140, "div", 16)(141, "div", 17)(142, "label");
      \u0275\u0275text(143, "Hotel Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(144, "input", 43);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(145, "div", 17)(146, "label");
      \u0275\u0275text(147, "Contact Person");
      \u0275\u0275elementEnd();
      \u0275\u0275element(148, "input", 44);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(149, "div", 17)(150, "label");
      \u0275\u0275text(151, "Designation");
      \u0275\u0275elementEnd();
      \u0275\u0275element(152, "input", 45);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(153, "div", 17)(154, "label");
      \u0275\u0275text(155, "Country Code");
      \u0275\u0275elementEnd();
      \u0275\u0275element(156, "input", 46);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(157, "div", 17)(158, "label");
      \u0275\u0275text(159, "Phone Number");
      \u0275\u0275elementEnd();
      \u0275\u0275element(160, "input", 47);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(161, "div", 17)(162, "label");
      \u0275\u0275text(163, "Phone Number ");
      \u0275\u0275elementStart(164, "a", 15);
      \u0275\u0275text(165, "(secondary)");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(166, "input", 48);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(167, "div", 17)(168, "label");
      \u0275\u0275text(169, "Email Id");
      \u0275\u0275elementEnd();
      \u0275\u0275element(170, "input", 49);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(171, "div", 17)(172, "label");
      \u0275\u0275text(173, "Brand / Franchise");
      \u0275\u0275elementEnd();
      \u0275\u0275element(174, "input", 50);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(175, "div", 13)(176, "h3", 14);
      \u0275\u0275text(177, "Property Address");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(178, "div", 16)(179, "div", 17)(180, "label");
      \u0275\u0275text(181, "Door No");
      \u0275\u0275elementEnd();
      \u0275\u0275element(182, "input", 51);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(183, "div", 17)(184, "label");
      \u0275\u0275text(185, "Address");
      \u0275\u0275elementEnd();
      \u0275\u0275element(186, "input", 52);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(187, "div", 17)(188, "label");
      \u0275\u0275text(189, "Country");
      \u0275\u0275elementEnd();
      \u0275\u0275element(190, "input", 53);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(191, "div", 17)(192, "label");
      \u0275\u0275text(193, "State");
      \u0275\u0275elementEnd();
      \u0275\u0275element(194, "input", 54);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(195, "div", 17)(196, "label");
      \u0275\u0275text(197, "City");
      \u0275\u0275elementEnd();
      \u0275\u0275element(198, "input", 55);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(199, "div", 17)(200, "label");
      \u0275\u0275text(201, "Location");
      \u0275\u0275elementEnd();
      \u0275\u0275element(202, "input", 56);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(203, "div", 17)(204, "label");
      \u0275\u0275text(205, "Pincode");
      \u0275\u0275elementEnd();
      \u0275\u0275element(206, "input", 57);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(207, "div", 13)(208, "h3", 14);
      \u0275\u0275text(209, "PAN & GST Details");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(210, "div", 16)(211, "div", 17)(212, "label");
      \u0275\u0275text(213, "PAN Number");
      \u0275\u0275elementEnd();
      \u0275\u0275element(214, "input", 58);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(215, "div", 17)(216, "label");
      \u0275\u0275text(217, "GST");
      \u0275\u0275elementEnd();
      \u0275\u0275element(218, "input", 59);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(219, "div", 60)(220, "h3", 14);
      \u0275\u0275text(221, "Property Size");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(222, "div", 61)(223, "div", 17)(224, "div", 62);
      \u0275\u0275element(225, "input", 63);
      \u0275\u0275text(226, "01-50 Rooms ");
      \u0275\u0275element(227, "label", 64);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(228, "div", 17)(229, "div", 62);
      \u0275\u0275element(230, "input", 65);
      \u0275\u0275text(231, "51-101 Rooms ");
      \u0275\u0275element(232, "label", 64);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(233, "div", 17)(234, "div", 62);
      \u0275\u0275element(235, "input", 66);
      \u0275\u0275text(236, "101-150 Rooms ");
      \u0275\u0275element(237, "label", 64);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(238, "div", 17)(239, "div", 62);
      \u0275\u0275element(240, "input", 67);
      \u0275\u0275text(241, "150 and above Rooms ");
      \u0275\u0275element(242, "label", 64);
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(243, "div", 68)(244, "div", 9)(245, "div")(246, "p", 10);
      \u0275\u0275text(247, "Services");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(248, "button", 11);
      \u0275\u0275listener("click", function MemberViewComponent_Template_button_click_248_listener() {
        return ctx.goToServicesDetailsTab();
      });
      \u0275\u0275text(249, "Edit");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(250, "div", 69)(251, "h3", 14);
      \u0275\u0275text(252, "Exempted Services");
      \u0275\u0275elementStart(253, "a", 15);
      \u0275\u0275text(254, "(click on the services you won't provide in your Hotel)");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(255, "div", 70);
      \u0275\u0275template(256, MemberViewComponent_div_256_Template, 2, 1, "div", 71);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.hotelName);
      \u0275\u0275advance(7);
      \u0275\u0275property("formGroup", ctx.officeViewForm);
      \u0275\u0275advance(119);
      \u0275\u0275property("formGroup", ctx.propertyViewForm);
      \u0275\u0275advance(120);
      \u0275\u0275property("ngForOf", ctx.exemptedServices);
    }
  }, dependencies: [AlertsComponent, CommonModule, NgForOf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName], styles: ["\n\nbody[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: white;\n  min-height: 100vh;\n  width: 98%;\n  margin: 0 auto;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\n  border-radius: 10px;\n  margin-top: 1%;\n}\n.container[_ngcontent-%COMP%] {\n  padding-left: 0;\n  padding-right: 0;\n}\n.office-details[_ngcontent-%COMP%], \n.property-details[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #E9E9E9;\n}\n.form1_div[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.inputwidth[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.section[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 10px 20px;\n  border-radius: 8px;\n  padding-left: 0 !important;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: bold;\n}\n.form1_div[_ngcontent-%COMP%] {\n  width: 95%;\n  margin-bottom: 0.3rem;\n}\n.input_box[_ngcontent-%COMP%] {\n  width: 95%;\n  border: 2px solid #DBDBDB;\n  border-radius: 5px;\n  padding: 5px 5px;\n}\n.label[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 600;\n  font-size: 14px;\n}\nlabel[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 600;\n  font-size: 14px;\n}\ninput[_ngcontent-%COMP%] {\n  font-family: urbanist;\n  font-weight: 400;\n  font-size: 13px;\n}\n.title[_ngcontent-%COMP%] {\n  color: #800020;\n  font-size: 20px;\n  font-weight: 600;\n  margin-bottom: 0;\n}\n.edit_btn[_ngcontent-%COMP%] {\n  color: white;\n  background-color: #800020;\n  padding: 0.5% 2%;\n  border: none;\n  border-radius: 8px;\n  font-size: 14px;\n  font-weight: 600;\n}\n#radio1[_ngcontent-%COMP%] {\n  margin-top: 2%;\n}\n.form-check-input[_ngcontent-%COMP%]:checked {\n  background-color: #800020 !important;\n  border-color: #800020 !important;\n}\n.services-container[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 10px;\n  padding: 20px;\n  border: 1px solid #E9E9E9;\n  border-radius: 8px;\n}\n.service-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: 2px solid #E9E9E9;\n  border-radius: 10px;\n  padding: 15px;\n  cursor: pointer;\n  transition: all 0.3s ease;\n}\n/*# sourceMappingURL=member-view.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MemberViewComponent, { className: "MemberViewComponent", filePath: "src\\app\\member-view\\member-view.component.ts", lineNumber: 21 });
})();

// src/app/member-view/member-view-routing.module.ts
var routes = [
  { path: "member-view", component: MemberViewComponent }
];
var MemberViewRoutingModule = class _MemberViewRoutingModule {
  static \u0275fac = function MemberViewRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MemberViewRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _MemberViewRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/member-view/member-view.module.ts
var MemberViewModule = class _MemberViewModule {
  static \u0275fac = function MemberViewModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MemberViewModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _MemberViewModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    MemberViewRoutingModule
  ] });
};
export {
  MemberViewModule
};
//# sourceMappingURL=chunk-HSQNEF3A.js.map
