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

// src/app/terms-conditions/terms-conditions.component.ts
var TermsConditionsComponent = class _TermsConditionsComponent {
  router;
  constructor(router) {
    this.router = router;
  }
  onBack() {
    this.router.navigate(["/settings"]);
  }
  static \u0275fac = function TermsConditionsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TermsConditionsComponent)(\u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TermsConditionsComponent, selectors: [["app-terms-conditions"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 90, vars: 0, consts: [[1, "main"], [1, "centered-container"], [1, "btn", "btn-light", "fw-semibold", "mb-2", 2, "padding", "2px 10px", 3, "click"], [1, "title"], [1, "intro"], [1, "sub-title"]], template: function TermsConditionsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
      \u0275\u0275listener("click", function TermsConditionsComponent_Template_button_click_2_listener() {
        return ctx.onBack();
      });
      \u0275\u0275text(3, "Back");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "h3", 3);
      \u0275\u0275text(5, "Terms and Conditions");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 4);
      \u0275\u0275text(7, " The content on the website ");
      \u0275\u0275elementStart(8, "b");
      \u0275\u0275text(9, "www.guestezee.com");
      \u0275\u0275elementEnd();
      \u0275\u0275text(10, ", which includes text, images, audio clips, video clips, downloads, software, products for purchase, and other materials, are provided by Guestvento Technology Private Limited (Technology Division) for application and online transaction purposes only. By accessing the ");
      \u0275\u0275elementStart(11, "b");
      \u0275\u0275text(12, "www.guestezee.com");
      \u0275\u0275elementEnd();
      \u0275\u0275text(13, " site, downloading, or purchasing any content, you agree to be bound by the Terms and Conditions set out below (\u201CTerms and Conditions\u201D). If you do not agree to these Terms and Conditions, do not access the ");
      \u0275\u0275elementStart(14, "b");
      \u0275\u0275text(15, "www.guestezee.com");
      \u0275\u0275elementEnd();
      \u0275\u0275text(16, " site or download any content. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "h5", 5);
      \u0275\u0275text(18, "General Disclaimers");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "p");
      \u0275\u0275text(20, " Guestvento Technology Private Limited Technology Division publishes content on the ");
      \u0275\u0275elementStart(21, "b");
      \u0275\u0275text(22, "www.guestezee.com");
      \u0275\u0275elementEnd();
      \u0275\u0275text(23, " site to be accurate and reliable; however, since the content has been compiled from a variety of sources, it is provided \u201Cas is\u201D and \u201Cas available\u201D. Guestvento Technology Private Limited Technology Division assumes no responsibility to anyone or any third party for any errors or omissions of any kind in the content and disclaims all warranties and/or conditions, express or implied, as to the content and to any matter relating to the site, including but not limited to implied warranties and/or conditions of non-infringement, merchantability, and fitness for a particular purpose. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "p");
      \u0275\u0275text(25, " Links available on the ");
      \u0275\u0275elementStart(26, "b");
      \u0275\u0275text(27, "www.guestezee.com");
      \u0275\u0275elementEnd();
      \u0275\u0275text(28, " site will allow you to link to websites not maintained or controlled by Guestvento Technology Private Limited Technology Division. These links are provided for your convenience \u2013 neither party is responsible for the content or online transactions of any linked site. Guestvento Technology Private Limited Technology Division uses reasonable efforts to ensure the accuracy of its content on the ");
      \u0275\u0275elementStart(29, "b");
      \u0275\u0275text(30, "www.guestezee.com");
      \u0275\u0275elementEnd();
      \u0275\u0275text(31, " site but cannot and does not warrant the accuracy, completeness, non-infringement, merchantability, or fitness for a particular purpose of any information or online transactions available through these links, and makes no representation or endorsement whatsoever about any other website which you may access through the ");
      \u0275\u0275elementStart(32, "b");
      \u0275\u0275text(33, "www.guestezee.com");
      \u0275\u0275elementEnd();
      \u0275\u0275text(34, " site. It is your responsibility to ensure that any website you choose to use is free of potentially destructive items such as viruses. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "h5", 5);
      \u0275\u0275text(36, "Use of the Site");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "p");
      \u0275\u0275text(38, " You may not post, upload, publish, reproduce, transmit, or otherwise distribute information or other material on this ");
      \u0275\u0275elementStart(39, "b");
      \u0275\u0275text(40, "www.guestezee.com");
      \u0275\u0275elementEnd();
      \u0275\u0275text(41, " site that: ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "ul")(43, "li");
      \u0275\u0275text(44, "Constitutes or encourages conduct that would constitute a criminal offence or give rise to civil liability;");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "li");
      \u0275\u0275text(46, "Is protected by copyright or other intellectual property rights without obtaining permission from the copyright holder; or");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "li");
      \u0275\u0275text(48, "Otherwise uses this site in a manner contrary to law or electronic etiquette, or which would adversely impact other users, including posting or transmitting viruses or other disruptive components.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(49, "h5", 5);
      \u0275\u0275text(50, "Copyright");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "p");
      \u0275\u0275text(52, " All content published on or otherwise accessible through this ");
      \u0275\u0275elementStart(53, "b");
      \u0275\u0275text(54, "www.guestezee.com");
      \u0275\u0275elementEnd();
      \u0275\u0275text(55, " site is protected by copyright. The content and the copyright in the content are owned or controlled by Guestvento Technology Private Limited Technology Division or its content suppliers. You may only use or reproduce the information in the content for your own personal, non-commercial, or educational use. The content may not otherwise be used, reproduced, broadcast, published, or retransmitted without the prior written permission of the copyright holder. You must abide by all copyright notices, information, and restrictions contained in any content on or accessed through the site. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "p");
      \u0275\u0275text(57, " Postings related to Demo, About, Brochure, and Hotels enrolling and their hotel details etc., which are posted by the registered members, are the sole property of Guestvento Technology and reserves its right to repost them in any social media/other sites. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "h5", 5);
      \u0275\u0275text(59, "Trademarks");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(60, "p")(61, "b");
      \u0275\u0275text(62, "www.guestezee.com\u2122");
      \u0275\u0275elementEnd();
      \u0275\u0275text(63, " is a registered trademark of Guestvento Technology Private Limited, Technology Division in India. All other products, services, and company names mentioned in the site may be trademarks of their respective owners. You may not use any trademark displayed on the site without the written permission of Guestvento Technology\u2019s Technology Division or the relevant owner of the trademark. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "h5", 5);
      \u0275\u0275text(65, "Payments");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "p");
      \u0275\u0275text(67, " Guestvento Technology\u2019s Technology Division is authorized to collect payments from members (Hotels and Customers) / advertisers online through approved third-party payment gateways. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(68, "h5", 5);
      \u0275\u0275text(69, "Privacy and Confidential Information");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "p");
      \u0275\u0275text(71, " Guestvento Technology\u2019s Technology Division Privacy and Security Policy is a binding part of these Terms and Conditions. The Privacy and Security Policy is available on this website. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "h5", 5);
      \u0275\u0275text(73, "Indemnity");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "p");
      \u0275\u0275text(75, " You agree to defend, indemnify, and hold Guestvento Technology\u2019s Technology Division and its related companies harmless from any and all liabilities, costs, and expenses, including reasonable attorney\u2019s fees, related to any violation of these Terms and Conditions by you or users of your account, or in connection with the use of the ");
      \u0275\u0275elementStart(76, "b");
      \u0275\u0275text(77, "www.guestezee.com");
      \u0275\u0275elementEnd();
      \u0275\u0275text(78, " site or the placement or transmission of any information or other materials on this site by you or users of your account. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "h5", 5);
      \u0275\u0275text(80, "Changes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(81, "p");
      \u0275\u0275text(82, " Guestvento Technology\u2019s Media Division reserves the right to change or remove any content from the ");
      \u0275\u0275elementStart(83, "b");
      \u0275\u0275text(84, "www.guestezee.com");
      \u0275\u0275elementEnd();
      \u0275\u0275text(85, " website, in whole or in part, at its sole discretion, at any time, without notice. Guestvento Technology\u2019s Technology Division reserves the right to change or modify these Terms and Conditions and its Privacy and Security Policy at any time, without notice, and such changes will become effective immediately upon being posted on the site. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(86, "h5", 5);
      \u0275\u0275text(87, "Miscellaneous");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(88, "p");
      \u0275\u0275text(89, " These Terms and Conditions, including Guestvento Technology\u2019s Technology Division Privacy and Security Policy and other referenced documents, constitute the entire agreement between Guestvento Technology\u2019s Technology Division and you with respect to your use of the site. Failure to insist upon or enforce strict performance of any provision shall not be construed as a waiver of any right. If any of the Terms and Conditions are determined to be void or unenforceable by a court of competent jurisdiction, such determination shall not affect the remaining provisions. This Agreement shall be governed by and construed in accordance with the laws of India, with the court of Chennai as jurisdiction. These Terms and Conditions and all related documents shall be drawn up in English. ");
      \u0275\u0275elementEnd()()();
    }
  }, styles: ['\n\nbody[_ngcontent-%COMP%] {\n  font-family: "Urbanist", sans-serif;\n}\n.centered-container[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  min-height: 100vh;\n  width: 95%;\n  margin: 20px auto;\n  padding: 20px;\n  border-radius: 10px;\n  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);\n}\n.title[_ngcontent-%COMP%] {\n  color: #800020;\n  font-size: 21px;\n  font-weight: 700;\n  margin-bottom: 2.5%;\n}\n.sub-title[_ngcontent-%COMP%] {\n  color: #800020;\n  font-size: 16px;\n  font-weight: 700;\n  margin-top: 20px;\n  margin-bottom: 10px;\n}\n.intro[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 400;\n  color: #1A1A1A;\n  line-height: 1.7;\n}\np[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #1A1A1A;\n  line-height: 1.7;\n  font-weight: 400;\n  margin-bottom: 1.5%;\n  text-align: justify;\n}\nul[_ngcontent-%COMP%] {\n  padding-left: 25px;\n  margin-bottom: 15px;\n}\nul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #1A1A1A;\n  line-height: 1.7;\n}\n.contact-info[_ngcontent-%COMP%] {\n  background-color: #f9f4f4;\n  border-left: 4px solid #800020;\n  padding: 15px 20px;\n  border-radius: 8px;\n  margin-top: 15px;\n  width: fit-content;\n}\n.highlight[_ngcontent-%COMP%] {\n  color: #800020;\n  font-weight: 600;\n}\n.email-link[_ngcontent-%COMP%] {\n  color: #800020;\n  text-decoration: none;\n  font-weight: 600;\n}\n.email-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n/*# sourceMappingURL=terms-conditions.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TermsConditionsComponent, { className: "TermsConditionsComponent", filePath: "src\\app\\terms-conditions\\terms-conditions.component.ts", lineNumber: 11 });
})();

// src/app/terms-conditions/terms-conditions-routing.module.ts
var routes = [
  { path: "terms-conditions", component: TermsConditionsComponent }
];
var TermsConditionsRoutingModule = class _TermsConditionsRoutingModule {
  static \u0275fac = function TermsConditionsRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TermsConditionsRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _TermsConditionsRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/terms-conditions/terms-conditions.module.ts
var TermsConditionsModule = class _TermsConditionsModule {
  static \u0275fac = function TermsConditionsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TermsConditionsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _TermsConditionsModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    TermsConditionsRoutingModule
  ] });
};
export {
  TermsConditionsModule
};
//# sourceMappingURL=chunk-BRUL5KMX.js.map
