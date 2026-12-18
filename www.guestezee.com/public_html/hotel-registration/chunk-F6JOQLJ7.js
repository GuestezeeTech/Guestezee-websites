import {
  CommonModule,
  Router,
  RouterModule,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext
} from "./chunk-RCNFPG3S.js";
import "./chunk-QAWDIRWS.js";

// src/app/privacy-policy/privacy-policy.component.ts
var PrivacyPolicyComponent = class _PrivacyPolicyComponent {
  router;
  constructor(router) {
    this.router = router;
  }
  onBack() {
    this.router.navigate(["/settings"]);
  }
  static \u0275fac = function PrivacyPolicyComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PrivacyPolicyComponent)(\u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PrivacyPolicyComponent, selectors: [["app-privacy-policy"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 40, vars: 0, consts: [[1, "main"], [1, "centered-container"], [1, "btn", "btn-light", "fw-semibold", "mb-2", 2, "padding", "2px 10px", 3, "click"], [1, "title"], [1, "intro"], [1, "sub-title"], [1, "contact-info"], [1, "highlight"], ["href", "mailto:enquiry@guestezee.com", 1, "email-link"]], template: function PrivacyPolicyComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275listener("click", function PrivacyPolicyComponent_Template_button_click_2_listener() {
        return ctx.onBack();
      });
      \u0275\u0275text(3, "Back");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h3", 3);
      \u0275\u0275text(5, "Privacy Policy \u2013 Guestvento Technology Pvt Ltd");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 4);
      \u0275\u0275text(7, " Guestvento Technology Private Limited (hereinafter ");
      \u0275\u0275elementStart(8, "b");
      \u0275\u0275text(9, '"GUESTEZEE"');
      \u0275\u0275elementEnd();
      \u0275\u0275text(10, ") recognizes the importance of privacy of its users and also of maintaining confidentiality of the information provided by its users as a responsible data controller and data processor. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "p");
      \u0275\u0275text(12, " This Privacy Policy provides for the practices for handling and securing user's Personal Information (defined hereunder) by GUESTEZEE and its subsidiaries and affiliates. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "p");
      \u0275\u0275text(14, ` This Privacy Policy is applicable to any person ("User") who purchases, intends to purchase, or inquires about any product(s) or service(s) made available by GUESTEZEE through any of GUESTEZEE's customer interface channels including its website, mobile site, and mobile app. `);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "p");
      \u0275\u0275text(16, ' For the purpose of this Privacy Policy, wherever the context so requires, "you" or "your" shall mean User and the term "we", "us", "our" shall mean GUESTEZEE. For the purpose of this Privacy Policy, Website means the website(s), mobile site(s), and mobile app(s). ');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "p");
      \u0275\u0275text(18, " By using or accessing the Website or App, the User hereby agrees with the terms of this Privacy Policy and the contents herein. If you disagree with this Privacy Policy please do not use or access our Website or App. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "p");
      \u0275\u0275text(20, " This Privacy Policy does not apply to any website(s), mobile sites, or mobile apps of third parties, even if their websites/products are linked to our Website. Users should take note that information and privacy practices of GUESTEZEE's business partners, advertisers, sponsors, or other sites to which GUESTEZEE provides hyperlink(s), may be materially different from this Privacy Policy. Accordingly, it is recommended that you review the privacy statements and policies of any such third parties with whom you interact. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "p");
      \u0275\u0275text(22, " This Privacy Policy is an integral part of your User Agreement with GUESTEZEE and all capitalized terms used, but not otherwise defined herein, shall have the respective meanings ascribed to them in the User Agreement. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "h5", 5);
      \u0275\u0275text(24, "Account Deletion");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "p");
      \u0275\u0275text(26, " If you wish to request the deletion of your account and personal data, please contact us using the information provided below. We will process your request in accordance with applicable data protection laws. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "h5", 5);
      \u0275\u0275text(28, "Get in Touch");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "div", 6)(30, "p")(31, "b");
      \u0275\u0275text(32, "Call:");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "span", 7);
      \u0275\u0275text(34, "+91 90030 44445");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "p")(36, "b");
      \u0275\u0275text(37, "Email:");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "a", 8);
      \u0275\u0275text(39, "enquiry@guestezee.com");
      \u0275\u0275elementEnd()()()()();
    }
  }, styles: ['\n\nbody[_ngcontent-%COMP%] {\n  font-family: "Urbanist", sans-serif;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  min-height: 100vh;\n  width: 95%;\n  margin: 20px auto;\n  padding: 20px;\n  border-radius: 10px;\n  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);\n}\n.title[_ngcontent-%COMP%] {\n  color: #800020;\n  font-size: 21px;\n  font-weight: 700;\n  margin-bottom: 2.5%;\n}\n.sub-title[_ngcontent-%COMP%] {\n  color: #800020;\n  font-size: 16px;\n  font-weight: 700;\n  margin-top: 10px;\n  margin-bottom: 10px;\n}\n.intro[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 500;\n  color: #1A1A1A;\n  line-height: 1.7;\n}\np[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #1A1A1A;\n  line-height: 1.7;\n  font-weight: 400;\n  margin-bottom: 1.5%;\n}\n.contact-info[_ngcontent-%COMP%] {\n  background-color: #f9f4f4;\n  border-left: 4px solid #800020;\n  padding: 15px 20px;\n  border-radius: 8px;\n  margin-top: 10px;\n  width: fit-content;\n}\n.highlight[_ngcontent-%COMP%] {\n  color: #800020;\n  font-weight: 600;\n}\n.email-link[_ngcontent-%COMP%] {\n  color: #800020;\n  text-decoration: none;\n  font-weight: 600;\n}\n.email-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n/*# sourceMappingURL=privacy-policy.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PrivacyPolicyComponent, { className: "PrivacyPolicyComponent", filePath: "src\\app\\privacy-policy\\privacy-policy.component.ts", lineNumber: 12 });
})();

// src/app/privacy-policy/privacy-policy-routing.module.ts
var routes = [
  { path: "privacy-policy", component: PrivacyPolicyComponent }
];
var PrivacyPolicyRoutingModule = class _PrivacyPolicyRoutingModule {
  static \u0275fac = function PrivacyPolicyRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PrivacyPolicyRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _PrivacyPolicyRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/privacy-policy/privacy-policy.module.ts
var PrivacyPolicyModule = class _PrivacyPolicyModule {
  static \u0275fac = function PrivacyPolicyModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PrivacyPolicyModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _PrivacyPolicyModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    PrivacyPolicyRoutingModule
  ] });
};
export {
  PrivacyPolicyModule
};
//# sourceMappingURL=chunk-F6JOQLJ7.js.map
