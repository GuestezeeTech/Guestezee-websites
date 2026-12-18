import {
  HierarchyDetailService
} from "./chunk-HAZ6CRN2.js";
import {
  HotelEnrollmentTabviewService
} from "./chunk-VIKVXB47.js";
import {
  LoaderService
} from "./chunk-6NCVMJYT.js";
import {
  FormsModule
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
  EventEmitter,
  NgClass,
  NgForOf,
  NgIf,
  Router,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpropertyInterpolate1,
  ɵɵpureFunction3,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-RCNFPG3S.js";
import {
  __async
} from "./chunk-QAWDIRWS.js";

// src/app/hotel-enrollment-tabview/hierarchy-details/hierarchy-details.component.ts
var _c0 = (a0, a1, a2) => ({ "active-border": a0, "isSelected": a1, "isNotSelected": a2 });
function HierarchyDetailsComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "p", 8);
    \u0275\u0275text(2, " NOTE : You can edit the hierarchy once it has been selected and saved. ");
    \u0275\u0275elementEnd()();
  }
}
function HierarchyDetailsComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10)(2, "div", 11);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 12)(5, "button", 13);
    \u0275\u0275listener("click", function HierarchyDetailsComponent_div_4_Template_button_click_5_listener() {
      const hierarchy_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onViewHierarchy(hierarchy_r2.id, hierarchy_r2.customer_id));
    });
    \u0275\u0275text(6, " View Hierarchy ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 14);
    \u0275\u0275listener("click", function HierarchyDetailsComponent_div_4_Template_button_click_7_listener() {
      const hierarchy_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.chooseHierarchy(hierarchy_r2));
    });
    \u0275\u0275text(8, " Choose Hierarchy ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const hierarchy_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction3(5, _c0, ctx_r2.setActiveId === hierarchy_r2.id, hierarchy_r2.customer_id == ctx_r2.hotelId, hierarchy_r2.customer_id != ctx_r2.hotelId || hierarchy_r2.customer_id == void 0));
    \u0275\u0275advance();
    \u0275\u0275propertyInterpolate1("id", "`", hierarchy_r2 == null ? null : hierarchy_r2.name, "`");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", (hierarchy_r2 == null ? null : hierarchy_r2.name) || (hierarchy_r2.customer_hierarchy == null ? null : hierarchy_r2.customer_hierarchy.name) || " ", " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r2.customerStatus == "approved");
  }
}
function HierarchyDetailsComponent_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function HierarchyDetailsComponent_button_9_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.save());
    });
    \u0275\u0275text(1, "Save & Continue");
    \u0275\u0275elementEnd();
  }
}
var HierarchyDetailsComponent = class _HierarchyDetailsComponent {
  localService;
  alertService;
  hotelenrollmenttabviewService;
  loaderService;
  router;
  hierarchyService;
  // Newly added
  continue = new EventEmitter();
  selectedTemplate = null;
  hotelId;
  customerdata = {};
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  hierarchyData;
  // hold iniital hierarchy data
  hierarchydatalength;
  // hold iniital hierarchy data length
  checkExistingHierarchyChoosen;
  // check if hierarchy is already choosen
  hierarchies;
  //store whole hierarchy data
  hierarchyLevel = [];
  selectedHierarchyToCreate = null;
  // Holds the chosen hierarchy
  isHierarchyExists = false;
  // Flag to check if hierarchy exists
  isSelectedHierarchyId;
  // Holds the selected hierarchy id
  setActiveId = 0;
  shouldRenderComponent = true;
  // Newly added for payment done
  paymentDone;
  customerStatus;
  constructor(localService, alertService, hotelenrollmenttabviewService, loaderService, router, hierarchyService) {
    this.localService = localService;
    this.alertService = alertService;
    this.hotelenrollmenttabviewService = hotelenrollmenttabviewService;
    this.loaderService = loaderService;
    this.router = router;
    this.hierarchyService = hierarchyService;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.hotelId = Number(this.localService.get("UserId"));
      if (this.hotelId !== 0) {
        try {
          yield this.getCustomerById();
          this.getAllHierarchy();
        } catch (err) {
        }
      }
    });
  }
  get disableButtonFn() {
    return (hierarchy) => hierarchy?.hasOwnProperty("customer_id");
  }
  getCustomerById() {
    return new Promise((resolve, reject) => {
      let requestBody = {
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
        if (resp) {
          this.customerdata = resp.result.data[0];
          if (this.customerdata?.hierarchy_details) {
            this.selectedTemplate = this.customerdata.hierarchy_details;
          }
          this.customerStatus = this.customerdata.status;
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
  // async customerUpdate() {
  //   delete this.customerdata._id;
  //   ////console.log(this.customerdata._id, this.customerdata, "test check ");
  //   // Adding hierarchy_details 
  //   let hierarchyDetails: string | null = this.selectedTemplate;
  //   // Assign hierarchy details to customer data
  //   this.customerdata["hierarchy_details"] = hierarchyDetails;
  //   // Reset Password value
  //   this.customerdata["password"] = this.localService.get('Password');
  //   ////console.log(hierarchyDetails);
  //   ////console.log(this.customerdata, " this.customerdata");
  //   // Preparing the request body
  //   let requestBody = {
  //     domain_name: DOMAIN_NAME,
  //     user_id: USER_ID,
  //     payload: {
  //       customer_update: this.customerdata
  //     },
  //     extras: {
  //       find: {
  //         id: this.hotelId
  //       }
  //     }
  //   };
  //   ////console.log("123");
  //   // Making the API call
  //   this.hotelenrollmenttabviewService.updateCustomer(requestBody).subscribe(
  //     resp => {
  //       this.loaderService.emitComplete();
  //       if (resp) {
  //         if (resp.success === 1 && resp.status_code === 200) {
  //           this.hotelenrollmenttabviewService.clearAdminFormEvent();
  //           ////console.log("alerttttt");
  //           this.alertService.success(resp.message, this.options);
  //           this.onContinue();
  //         }
  //         else if (resp.success === 0) {
  //           if (resp.message) {
  //             this.alertService.error(resp.message, this.options);
  //           }
  //         }
  //         else if (resp.message && resp.status_code !== 200) {
  //           this.alertService.error(resp.message, this.options);
  //         }
  //         else {
  //           this.alertService.error('Something bad happened. Please try again!', this.options);
  //         }
  //       }
  //     },
  //     err => {
  //       this.loaderService.emitComplete();
  //       if (err.error.statusCode === 403) {
  //         this.alertService.error('Session Time Out! Please login Again', this.options);
  //         this.router.navigate([`/login`], { skipLocationChange: false });
  //       }
  //       else if (err.error.message) {
  //         this.alertService.error(err.error.message, this.options);
  //       }
  //       else {
  //         this.alertService.error('Something bad happened. Please try again!', this.options);
  //       }
  //     }
  //   );
  // }
  getAllHierarchy() {
    let checkExistingHierarchyAvailbility = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      //Default user id
      "extras": {
        "find": {
          "customer_id": this.hotelId
        }
      }
    };
    this.hierarchyService.getAllHierarchy(checkExistingHierarchyAvailbility).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp) {
        this.hierarchyData = resp.result.data[0];
        this.hierarchydatalength = resp.result.data.length;
        this.checkExistingHierarchyChoosen = this.hierarchyData;
        if (this.hierarchydatalength == 0) {
          let requestBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            "extras": {
              "find": {}
            }
          };
          this.hierarchyService.getAllHierarchy(requestBody).subscribe((resp2) => {
            this.loaderService.emitComplete();
            if (resp2.success === 1 && resp2.status_code === 200) {
              this.isHierarchyExists = false;
              if (resp2.result.data.length > 0) {
                this.hierarchies = resp2.result.data.filter((hierarchy) => hierarchy.customer_id === void 0);
              }
            }
          }, (err) => {
            if (err.error.statusCode === 403) {
              this.alertService.error("Session Time Out! Please login Again", this.options);
              this.router.navigate([`/login`], { skipLocationChange: false });
            } else if (err.error.message) {
              this.alertService.error(err.error.message, this.options);
            } else {
              this.alertService.error("Something bad happened. Please try again!", this.options);
            }
          });
        } else {
          this.isHierarchyExists = true;
          let requestBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            "extras": {
              "find": {}
            }
          };
          this.hierarchyService.getAllHierarchy(requestBody).subscribe((resp2) => {
            this.loaderService.emitComplete();
            if (resp2.success === 1 && resp2.status_code === 200) {
              if (resp2.result.data.length > 0) {
                this.hierarchies = resp2.result.data.filter((hierarchy) => hierarchy.customer_id == void 0 && hierarchy.name != this.hierarchyData.name || hierarchy.customer_id == this.hotelId);
                this.isSelectedHierarchyId = this.hierarchyData.id;
              }
            }
          }, (err) => {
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
  // chooseHierarchy(hierarchy: any) {
  //   this.selectedHierarchyToCreate = hierarchy;
  //   //console.log('Selected hierarchy to be created:', this.selectedHierarchyToCreate);
  //   this.setActiveId = hierarchy.id;
  // }
  // Newly added for hierarchy selection
  chooseHierarchy(hierarchy) {
    if (this.setActiveId === hierarchy.id) {
      this.setActiveId = null;
      this.selectedHierarchyToCreate = null;
    } else {
      this.setActiveId = hierarchy.id;
      this.selectedHierarchyToCreate = hierarchy;
    }
  }
  save() {
    if (this.isHierarchyExists) {
      this.updateHierarchy(this.selectedHierarchyToCreate);
    } else {
      if (this.selectedHierarchyToCreate) {
        this.hierarchyCreate(this.selectedHierarchyToCreate);
      } else {
        this.alertService.warn("Please choose a hierarchy before proceeding.", this.options);
      }
    }
  }
  hierarchyCreate(selectedHierarchyToCreate) {
    return __async(this, null, function* () {
      const memberId = this.localService.get("MemberId");
      delete this.selectedHierarchyToCreate._id;
      return new Promise((resolve, reject) => {
        let requestBody = {
          domain_name: DOMAIN_NAME,
          user_id: USER_ID,
          payload: {
            create_Hierarchy: {
              customer_id: this.hotelId,
              hierarchy: selectedHierarchyToCreate.hierarchy,
              name: selectedHierarchyToCreate.name,
              member_id: memberId
            }
          }
        };
        this.hierarchyService.addCustomerHierarchy(requestBody).subscribe((resp) => {
          this.loaderService.emitComplete();
          if (resp) {
            if (resp.success === 1 && resp.status_code === 200) {
              this.isSelectedHierarchyId = selectedHierarchyToCreate.id;
              this.isHierarchyExists = true;
              const currentUrl = this.router.url;
              this.getAllHierarchy();
              this.updateCustomer();
              this.continue.emit();
              resolve();
            } else if (resp.success === 0 && resp.message) {
              this.alertService.error(resp.message, this.options);
              reject(resp.message);
            } else if (resp.message && resp.status_code !== 200) {
              this.alertService.error(resp.message, this.options);
              reject(resp.message);
            } else {
              this.alertService.error("Something bad happened. Please try again!", this.options);
              reject("Unknown error");
            }
          }
        }, (err) => {
          this.loaderService.emitComplete();
          if (err.error.statusCode === 403) {
            this.alertService.error("Session Time Out! Please login Again", this.options);
            this.router.navigate(["/login"], { skipLocationChange: false });
          } else if (err.error.message) {
            this.alertService.error(err.error.message, this.options);
          } else {
            this.alertService.error("Something bad happened. Please try again!", this.options);
          }
          reject(err);
        });
      });
    });
  }
  updateHierarchy(selectedHierarchyToCreate) {
    return __async(this, null, function* () {
      if (selectedHierarchyToCreate == null || selectedHierarchyToCreate == void 0) {
        this.continue.emit();
      } else {
        delete this.selectedHierarchyToCreate._id;
        return new Promise((resolve, reject) => {
          let requestBody = {
            domain_name: DOMAIN_NAME,
            user_id: USER_ID,
            payload: {
              update_Hierarchy: {
                customer_id: this.hotelId,
                hierarchy: selectedHierarchyToCreate.hierarchy,
                name: selectedHierarchyToCreate.name
              }
            },
            extras: {
              find: {
                "customer_id": this.hotelId
              }
            }
          };
          this.hierarchyService.updateCustomerHierarchy(requestBody).subscribe((resp) => {
            this.loaderService.emitComplete();
            if (resp) {
              if (resp.success === 1 && resp.status_code === 200) {
                this.isSelectedHierarchyId = selectedHierarchyToCreate.id;
                this.isHierarchyExists = true;
                this.updateCustomer();
                this.getAllHierarchy();
                this.continue.emit();
                resolve();
              } else if (resp.success === 0 && resp.message) {
                this.alertService.error(resp.message, this.options);
                reject(resp.message);
              } else if (resp.message && resp.status_code !== 200) {
                this.alertService.error(resp.message, this.options);
                reject(resp.message);
              } else {
                this.alertService.error("Something bad happened. Please try again!", this.options);
                reject("Unknown error");
              }
            }
          }, (err) => {
            this.loaderService.emitComplete();
            if (err.error.statusCode === 403) {
              this.alertService.error("Session Time Out! Please login Again", this.options);
              this.router.navigate(["/login"], { skipLocationChange: false });
            } else if (err.error.message) {
              this.alertService.error(err.error.message, this.options);
            } else {
              this.alertService.error("Something bad happened. Please try again!", this.options);
            }
            reject(err);
          });
        });
      }
    });
  }
  onViewHierarchy(id, customer_id) {
    if (customer_id === void 0) {
      this.router.navigate(["/view-hierarchy", id]);
    } else if (customer_id === this.hotelId) {
      this.router.navigate(["/view-customer-hierarchy", id]);
    }
  }
  back() {
    var back = document.getElementById("Services");
    if (back) {
      back.click();
      window.scroll(0, 0);
    }
  }
  updateCustomer() {
    let requestBody = {
      domain_name: DOMAIN_NAME,
      user_id: USER_ID,
      payload: {
        "customer_update": {
          "is_hierarchy_exists": true
        }
      },
      extras: {
        find: {
          id: this.hotelId
        }
      }
    };
    this.hotelenrollmenttabviewService.updateCustomer(requestBody).subscribe((resp) => {
      this.loaderService.emitComplete();
      if (resp) {
        if (resp.success === 1 && resp.status_code === 200) {
          this.hotelenrollmenttabviewService.clearAdminFormEvent();
          this.alertService.success(resp.message, this.options);
        } else if (resp.success === 0) {
          if (resp.message) {
            this.alertService.error(resp.message, this.options);
          }
        } else if (resp.message && resp.status_code !== 200) {
          this.alertService.error(resp.message, this.options);
        } else {
          this.alertService.error("Something bad happened. Please try again!", this.options);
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
  static \u0275fac = function HierarchyDetailsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HierarchyDetailsComponent)(\u0275\u0275directiveInject(LocalStorageService), \u0275\u0275directiveInject(AlertsService), \u0275\u0275directiveInject(HotelEnrollmentTabviewService), \u0275\u0275directiveInject(LoaderService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(HierarchyDetailService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HierarchyDetailsComponent, selectors: [["app-hierarchy-details"]], inputs: { paymentDone: "paymentDone" }, outputs: { continue: "continue" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 10, vars: 3, consts: [["style", "margin-top: 2%;", 4, "ngIf"], [1, "section"], [1, "row", "row-cols-1", "row-cols-md-3", "g-5", "mb-5"], ["class", "col", 4, "ngFor", "ngForOf"], [2, "display", "flex", "justify-content", "flex-end", "margin-top", "20px"], ["type", "button", 1, "cancel_bt", 3, "click"], ["type", "button", "class", "save_bt", 3, "click", 4, "ngIf"], [2, "margin-top", "2%"], [2, "color", "#800020", "font-weight", "bold"], [1, "col"], [1, "card", "h-100", "text-center", 3, "ngClass"], [1, "card-header", "fw-bold", 3, "id"], [1, "card-body", "text-start"], [1, "isViewBtn", "button", "w-100", "py-1", "my-1", "fw-bold", 3, "click"], [1, "isChooseBtn", "button", "w-100", "py-1", "my-1", "fw-bold", 3, "click", "disabled"], ["type", "button", 1, "save_bt", 3, "click"]], template: function HierarchyDetailsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-alerts");
      \u0275\u0275template(1, HierarchyDetailsComponent_div_1_Template, 3, 0, "div", 0);
      \u0275\u0275elementStart(2, "div", 1)(3, "div", 2);
      \u0275\u0275template(4, HierarchyDetailsComponent_div_4_Template, 9, 9, "div", 3);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "div", 4)(6, "button", 5);
      \u0275\u0275listener("click", function HierarchyDetailsComponent_Template_button_click_6_listener() {
        return ctx.back();
      });
      \u0275\u0275text(7, "Back");
      \u0275\u0275elementEnd();
      \u0275\u0275text(8, "\xA0\xA0 ");
      \u0275\u0275template(9, HierarchyDetailsComponent_button_9_Template, 2, 0, "button", 6);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isHierarchyExists);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngForOf", ctx.hierarchies);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", ctx.customerStatus != "approved");
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, AlertsComponent], styles: ["\n\n.form1_div[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.inputwidth[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.section[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 20px;\n  border-radius: 8px;\n  margin-bottom: 20px;\n}\nh3[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: bold;\n  margin-bottom: 15px;\n}\n.form1_div[_ngcontent-%COMP%] {\n  width: 95%;\n}\n.input_box[_ngcontent-%COMP%] {\n  width: 95%;\n  border: 2px solid #DBDBDB;\n  border-radius: 5px;\n  padding: 5px 5px;\n}\n.body[_ngcontent-%COMP%] {\n  font-family: urbanist;\n}\n.card-header[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  border: none;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.isSelected[_ngcontent-%COMP%] {\n  border: 2px solid #c51919;\n  background:\n    linear-gradient(\n      90deg,\n      rgba(249, 49, 121, 0.1) -2.75%,\n      rgba(193, 0, 224, 0.1) 99.79%);\n}\n.isNotSelected[_ngcontent-%COMP%] {\n  border: 1px solid rgba(221, 225, 230, 0.6);\n  background-color: white;\n}\n.isNotSelected[_ngcontent-%COMP%]   .card-header[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      94.24deg,\n      rgba(1, 116, 250, 0.1) -9.75%,\n      rgba(1, 146, 250, 0.1) -9.74%,\n      rgba(139, 0, 224, 0.1) 107.06%);\n}\n.card-body[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: #90909c;\n}\n.button[_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  border-radius: 5px;\n  font-size: 14px;\n}\n.isViewBtn[_ngcontent-%COMP%] {\n  color: white;\n  background-color: #800020;\n}\n.isChooseBtn[_ngcontent-%COMP%] {\n  color: #0C0E10;\n  background-color: #FFC300;\n}\n.isChooseBtn[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.disabled-card[_ngcontent-%COMP%] {\n  pointer-events: none;\n  opacity: 0.5;\n}\n.cancel_bt[_ngcontent-%COMP%] {\n  padding: 8px 50px;\n  border: none;\n  border-radius: 5px;\n  background: #C6C6C6;\n  color: #4E4E4E;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%] {\n  padding: 8px 15px;\n  border: none;\n  border-radius: 5px;\n  background: #800020;\n  color: white;\n  font-weight: 600;\n}\n.save_bt[_ngcontent-%COMP%]:disabled {\n  background: #b35a78;\n  cursor: not-allowed;\n  opacity: 0.6;\n}\n.active-border[_ngcontent-%COMP%] {\n  border: 1.5px solid #800020 !important;\n  border-radius: 4px;\n}\n/*# sourceMappingURL=hierarchy-details.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HierarchyDetailsComponent, { className: "HierarchyDetailsComponent", filePath: "src\\app\\hotel-enrollment-tabview\\hierarchy-details\\hierarchy-details.component.ts", lineNumber: 22 });
})();

export {
  HierarchyDetailsComponent
};
//# sourceMappingURL=chunk-DGUAM56Z.js.map
