import {
  AuthTokenService,
  DOMAIN_NAME,
  ENDPOINTS
} from "./chunk-R45G243B.js";
import {
  HttpClient,
  HttpHeaders,
  Observable,
  Router,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-RCNFPG3S.js";

// src/app/shared/constants/countries.ts
var COUNTRY_CODES = [
  { country: "Austria", code: "+43" },
  { country: "Germany", code: "+49" },
  { country: "India", code: "+91" },
  { country: "Poland", code: "+48" },
  { country: "Romania", code: "+40" },
  { country: "Spain", code: "+34" },
  { country: "Switzerland", code: "+41" },
  { country: "United Kingdom", code: "+44" }
];
var COUNTRY_STATES = [
  {
    country: "Austria",
    states: [
      "Burgenland",
      "Carinthia",
      "Lower Austria",
      "Upper Austria",
      "Salzburg",
      "Styria",
      "Tyrol",
      "Vorarlberg",
      "Vienna"
    ]
  },
  {
    country: "Germany",
    states: [
      "Baden-W\xFCrttemberg",
      "Bavaria",
      "Berlin",
      "Brandenburg",
      "Bremen",
      "Hamburg",
      "Hesse",
      "Lower Saxony",
      "Mecklenburg-Vorpommern",
      "North Rhine-Westphalia",
      "Rhineland-Palatinate",
      "Saarland",
      "Saxony",
      "Saxony-Anhalt",
      "Schleswig-Holstein",
      "Thuringia"
    ]
  },
  {
    country: "India",
    states: [
      "Andhra Pradesh",
      "Arunachal Pradesh",
      "Assam",
      "Bihar",
      "Chhattisgarh",
      "Goa",
      "Gujarat",
      "Haryana",
      "Himachal Pradesh",
      "Jharkhand",
      "Karnataka",
      "Kerala",
      "Madhya Pradesh",
      "Maharashtra",
      "Manipur",
      "Meghalaya",
      "Mizoram",
      "Nagaland",
      "Odisha",
      "Punjab",
      "Rajasthan",
      "Sikkim",
      "Tamil Nadu",
      "Telangana",
      "Tripura",
      "Uttar Pradesh",
      "Uttarakhand",
      "West Bengal"
    ]
  },
  {
    country: "Poland",
    states: [
      "Greater Poland",
      "Kuyavian-Pomeranian",
      "Lesser Poland",
      "Lower Silesian",
      "Lublin",
      "Lubusz",
      "\u0141\xF3d\u017A",
      "Masovian",
      "Opole",
      "Podlaskie",
      "Pomeranian",
      "Silesian",
      "Subcarpathian",
      "\u015Awi\u0119tokrzyskie",
      "Warmian-Masurian",
      "West Pomeranian"
    ]
  },
  {
    country: "Romania",
    states: [
      "Alba",
      "Arad",
      "Arge\u0219",
      "Bac\u0103u",
      "Bihor",
      "Bistri\u021Ba-N\u0103s\u0103ud",
      "Boto\u0219ani",
      "Bra\u0219ov",
      "Br\u0103ila",
      "Bucharest",
      "Buz\u0103u",
      "Cara\u0219-Severin",
      "C\u0103l\u0103ra\u0219i",
      "Cluj",
      "Constan\u021Ba",
      "Covasna",
      "D\xE2mbovi\u021Ba",
      "Dolj",
      "Gala\u021Bi",
      "Giurgiu",
      "Gorj",
      "Harghita",
      "Hunedoara",
      "Ialomi\u021Ba",
      "Ia\u0219i",
      "Ilfov",
      "Maramure\u0219",
      "Mehedin\u021Bi",
      "Mure\u0219",
      "Neam\u021B",
      "Olt",
      "Prahova",
      "S\u0103laj",
      "Satu Mare",
      "Sibiu",
      "Suceava",
      "Teleorman",
      "Timi\u0219",
      "Tulcea",
      "V\xE2lcea",
      "Vaslui",
      "Vrancea"
    ]
  },
  {
    country: "Spain",
    states: [
      "Andalusia",
      "Aragon",
      "Asturias",
      "Balearic Islands",
      "Basque Country",
      "Canary Islands",
      "Cantabria",
      "Castile and Le\xF3n",
      "Castile-La Mancha",
      "Catalonia",
      "Extremadura",
      "Galicia",
      "La Rioja",
      "Madrid",
      "Murcia",
      "Navarre",
      "Valencian Community"
    ]
  },
  {
    country: "Switzerland",
    states: [
      "Aargau",
      "Appenzell Ausserrhoden",
      "Appenzell Innerrhoden",
      "Basel-Landschaft",
      "Basel-Stadt",
      "Bern",
      "Fribourg",
      "Geneva",
      "Glarus",
      "Graub\xFCnden",
      "Jura",
      "Lucerne",
      "Neuch\xE2tel",
      "Nidwalden",
      "Obwalden",
      "Schaffhausen",
      "Schwyz",
      "Solothurn",
      "St. Gallen",
      "Thurgau",
      "Ticino",
      "Uri",
      "Valais",
      "Vaud",
      "Zug",
      "Zurich"
    ]
  },
  {
    country: "United Kingdom",
    states: [
      "England",
      "Northern Ireland",
      "Scotland",
      "Wales"
    ]
  }
];

// src/app/login/login.service.ts
var LoginService = class _LoginService {
  http;
  authTokenService;
  router;
  dbSchema = "";
  baseUrl = "https://www.guestezee.com:5520/api/Email";
  constructor(http, authTokenService, router) {
    this.http = http;
    this.authTokenService = authTokenService;
    this.router = router;
  }
  // SET HEADERS
  httpOptions = new HttpHeaders().set("Content-Type", "application/json");
  // httpOptions = new HttpHeaders().set('Content-Type', 'application/json').set('authorization', 'Bearer ' + this.authTokenService.getAccessAPIToken())
  // MAKE API SERVICE CALLS HERE...
  // API CALLS
  // POST
  postApiCall(dataObj, api_endpoint) {
    return this.http.post(api_endpoint, dataObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
  }
  // GET
  getApiCall(jsonObj, api_endpoint) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(api_endpoint, jsonObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  // LOGIN SERVICE
  login(loginObj) {
    return this.http.post(ENDPOINTS.LOGIN_TWO, loginObj, { headers: new HttpHeaders().set("Content-Type", "application/json") });
  }
  getToken(tokenObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GETNEWACCESSTOKEN, tokenObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  commonRequestData = {
    "domain_name": DOMAIN_NAME,
    "extras": {
      "find": {}
    }
  };
  checkoutAPICall(endPoint, reqData) {
    return new Promise((resolve) => {
      var respObject = {
        success: true,
        data: {},
        message: ""
      };
      this.otpApiCall(reqData ? reqData : this.commonRequestData, endPoint).subscribe((resp1) => {
        let resp = resp1;
        if (resp.success === 1) {
          respObject.success = true;
          if (resp.result) {
            respObject.data = resp.result.data;
          } else {
            respObject = resp;
          }
          if (resp.message) {
            respObject.message = resp.message;
          }
          resolve(respObject);
        } else if (resp.success === 0) {
          if (resp.result) {
            if (resp.result.data.deliveryCharge) {
              respObject.success = true;
              if (resp.result) {
                respObject.data = resp.result.data;
              } else {
                respObject = resp;
              }
              if (resp.message) {
                respObject.message = resp.message;
              }
              resolve(respObject);
            } else {
              respObject.success = false;
              respObject.data = resp;
              if (resp.message) {
                respObject.message = resp.message;
              }
              resolve(respObject);
            }
          } else {
            respObject.success = false;
            respObject.data = resp;
            if (resp.message) {
              respObject.message = resp.message;
            }
            resolve(respObject);
          }
        } else {
          respObject.success = false;
          if (resp.message) {
            respObject.message = resp.message;
          } else {
            respObject.message = "Something bad happened; Please try again!";
          }
          resolve(respObject);
        }
      }, (err) => {
        respObject.success = false;
        if (err.error.statusCode === 401) {
          respObject.message = "Your password is invalid. Please try again.";
        } else if (err.error.statusCode === 500) {
          respObject.message = err.error.message;
        } else if (err.error.error) {
          if (err.error.error.message) {
            respObject.message = err.error.error.message;
          }
        } else {
          respObject.message = "Something bad happened; Please try again!";
        }
        resolve(respObject);
      });
    });
  }
  otpApiCall(dataObj, api_endpoint) {
    return this.http.post(api_endpoint, dataObj, {
      headers: new HttpHeaders().set("Content-Type", "application/json")
    });
  }
  checkoutAPICall1(endPoint, reqData) {
    return new Promise((resolve, reject) => {
      var respObject = {
        success: true,
        data: {},
        message: ""
      };
      this.postApiCall1(reqData ? reqData : this.commonRequestData, endPoint).subscribe((resp1) => {
        let resp = resp1;
        if (resp.success === 1) {
          respObject.success = true;
          if (resp.result) {
            respObject.data = resp.result.data;
          } else {
            respObject = resp;
          }
          if (resp.message) {
            respObject.message = resp.message;
          }
          resolve(respObject);
        } else if (resp.success === 0) {
          if (resp.result) {
            if (resp.result.data.deliveryCharge) {
              respObject.success = true;
              if (resp.result) {
                respObject.data = resp.result.data;
              } else {
                respObject = resp;
              }
              if (resp.message) {
                respObject.message = resp.message;
              }
              resolve(respObject);
            } else {
              respObject.success = false;
              respObject.data = resp;
              if (resp.message) {
                respObject.message = resp.message;
              }
              resolve(respObject);
            }
          } else {
            respObject.success = false;
            respObject.data = resp;
            if (resp.message) {
              respObject.message = resp.message;
            }
            resolve(respObject);
          }
        } else {
          respObject.success = false;
          if (resp.message) {
            respObject.message = resp.message;
          } else {
            respObject.message = "Something bad happened; Please try again!";
          }
          resolve(respObject);
        }
      }, (err) => {
        respObject.success = false;
        if (err.error.statusCode === 401) {
          respObject.message = "Your password is invalid. Please try again.";
        } else if (err.error.statusCode === 500) {
          respObject.message = err.error.message;
        } else if (err.error.error) {
          if (err.error.error.message) {
            respObject.message = err.error.error.message;
          }
        } else {
          respObject.message = "Something bad happened; Please try again!";
        }
        resolve(respObject);
      });
    });
  }
  postApiCall1(dataObj, api_endpoint) {
    return this.http.post(api_endpoint, dataObj, {
      headers: new HttpHeaders().set("Content-Type", "application/json")
    });
  }
  /*  sendWelcomeEmail(payload: any): Observable<any> {
     return this.http.post(`${this.baseUrl}/enrollmentsuccessemail`, payload);
   } */
  sendWelcomeEmail(payload) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.SEND_WELCOME_EMAIL_ON_SIGNUP, payload, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  sendSMS(tokenObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GENERATE_SMS_PHONE, tokenObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  staffLogin(loginObj) {
    return this.http.post(ENDPOINTS.STAFF_LOGIN, loginObj, { headers: new HttpHeaders().set("Content-Type", "application/json") });
  }
  // Ṇewly added for sms(username, password - welcome sms)
  sendWelcomeSMS(tokenObj) {
    if (this.authTokenService.isTokenExpired()) {
      this.router.navigate([`/login`], { skipLocationChange: false });
      return new Observable();
    } else {
      return this.http.post(ENDPOINTS.GENERRATE_NAME_PASSWORD, tokenObj, { headers: new HttpHeaders().set("Content-Type", "application/json").set("authorization", "Bearer " + this.authTokenService.getAccessAPIToken()) });
    }
  }
  static \u0275fac = function LoginService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(AuthTokenService), \u0275\u0275inject(Router));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LoginService, factory: _LoginService.\u0275fac, providedIn: "root" });
};

export {
  COUNTRY_CODES,
  COUNTRY_STATES,
  LoginService
};
//# sourceMappingURL=chunk-MMZIBQRU.js.map
