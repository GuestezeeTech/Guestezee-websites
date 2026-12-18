// src/app/hotel-enrollment-tabview/validators.ts
var PINCODE_RULES = {
  "Austria": {
    pattern: /^\d{4}$/,
    maxLength: 4,
    digitsOnly: true,
    errorMessage: "Pincode must be exactly 4 digits."
  },
  "Germany": {
    pattern: /^\d{5}$/,
    maxLength: 5,
    digitsOnly: true,
    errorMessage: "Pincode must be exactly 5 digits."
  },
  "India": {
    pattern: /^\d{6}$/,
    maxLength: 6,
    digitsOnly: true,
    errorMessage: "Pincode must be exactly 6 digits."
  },
  "Poland": {
    pattern: /^\d{2}-\d{3}$/,
    maxLength: 6,
    digitsOnly: false,
    errorMessage: "Pincode must be in XX-XXX format (e.g. 00-001)."
  },
  "Romania": {
    pattern: /^\d{6}$/,
    maxLength: 6,
    digitsOnly: true,
    errorMessage: "Pincode must be exactly 6 digits."
  },
  "Spain": {
    pattern: /^\d{5}$/,
    maxLength: 5,
    digitsOnly: true,
    errorMessage: "Pincode must be exactly 5 digits."
  },
  "Switzerland": {
    pattern: /^\d{4}$/,
    maxLength: 4,
    digitsOnly: true,
    errorMessage: "Pincode must be exactly 4 digits."
  },
  "United Kingdom": {
    pattern: /^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/i,
    maxLength: 8,
    digitsOnly: false,
    errorMessage: "Invalid UK postcode format (e.g. SW1A 1AA)."
  },
  "default": {
    pattern: /^[a-zA-Z0-9\s\-]{3,10}$/,
    maxLength: 10,
    digitsOnly: false,
    errorMessage: "Postal code must be between 3 and 10 alphanumeric characters."
  }
};
var VAT_RULES = {
  "India": {
    regex: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
    errorMessage: "\u274C Invalid PAN format (e.g., ABCDE1234F)."
  },
  "Austria": {
    regex: /^ATU[0-9]{8}$/,
    errorMessage: "\u274C Invalid Austria VAT format (e.g., ATU12345678)."
  },
  "Germany": {
    regex: /^DE[0-9]{9}$/,
    errorMessage: "\u274C Invalid Germany VAT format (e.g., DE123456789)."
  },
  "Poland": {
    regex: /^PL[0-9]{10}$/,
    errorMessage: "\u274C Invalid Poland VAT format (e.g., PL1234567890)."
  },
  "Romania": {
    regex: /^RO[0-9]{2,10}$/,
    errorMessage: "\u274C Invalid Romania VAT format (e.g., RO123456)."
  },
  "Spain": {
    regex: /^ES[A-Z0-9][0-9]{7}[A-Z0-9]$/,
    errorMessage: "\u274C Invalid Spain VAT format (e.g., ESA1234567B)."
  },
  "Spain_Canary": {
    regex: /^[A-Z0-9][0-9]{7}[A-Z0-9]$/,
    errorMessage: "\u274C Invalid Canary Islands IGIC format (e.g., A1234567B)."
  },
  "Switzerland": {
    regex: /^(CHE-?[0-9]{9} ?(MWST|TVA|IVA)?|CHE-?[0-9]{3}\.?[0-9]{3}\.?[0-9]{3} ?(MWST|TVA|IVA)?)$/,
    errorMessage: "\u274C Invalid Switzerland VAT format (e.g., CHE-123.456.789 MWST)."
  },
  "United Kingdom": {
    regex: /^(GB[0-9]{9}|GB[0-9]{12})$/,
    errorMessage: "\u274C Invalid UK VAT format (e.g., GB123456789)."
  }
};
var TIN_RULES = {
  "India": {
    regex: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/,
    errorMessage: "\u274C Invalid GST Format (e.g., 27ABCDE1234F1Z5)."
  },
  "Austria": {
    regex: /^[0-9]{9}$/,
    errorMessage: "\u274C Invalid Austria TIN format (must be 9 digits)."
  },
  "Germany": {
    regex: /^[0-9]{11}$/,
    errorMessage: "\u274C Invalid Germany TIN format (must be 11 digits)."
  },
  "Poland": {
    regex: /^[0-9]{10,11}$/,
    errorMessage: "\u274C Invalid Poland TIN/PESEL format (must be 10 or 11 digits)."
  },
  "Romania": {
    regex: /^[0-9]{2,13}$/,
    errorMessage: "\u274C Invalid Romania TIN/CNP format (must be 2 to 13 digits)."
  },
  "Spain": {
    regex: /^[A-Z0-9][0-9]{7}[A-Z0-9]$/,
    errorMessage: "\u274C Invalid Spain NIF/NIE format (e.g., A1234567B)."
  },
  "Switzerland": {
    regex: /^(CHE-?[0-9]{9}|CHE-?[0-9]{3}\.?[0-9]{3}\.?[0-9]{3})$/,
    errorMessage: "\u274C Invalid Switzerland UID format (e.g., CHE-123.456.789)."
  },
  "United Kingdom": {
    regex: /^[0-9]{10}$/,
    errorMessage: "\u274C Invalid UK UTR format (must be 10 digits)."
  }
};
var CustomValidators = class {
  static panValidator(control) {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (control.value && !panRegex.test(control.value)) {
      return { invalidPAN: true };
    }
    return null;
  }
  static pincodeValidator(control) {
    const pincodeRegex = /^\d{6}$/;
    if (control.value && !pincodeRegex.test(control.value)) {
      return { invalidPincode: true };
    }
    return null;
  }
  static dynamicPincodeValidator() {
    return (control) => {
      if (!control.value) {
        return null;
      }
      const formGroup = control.parent;
      if (!formGroup) {
        return null;
      }
      const countryControl = formGroup.get("country") || formGroup.get("property_country");
      const country = countryControl?.value || "default";
      const rule = PINCODE_RULES[country] || PINCODE_RULES["default"];
      if (!rule.pattern.test(control.value)) {
        return {
          invalidPincode: {
            message: rule.errorMessage
          }
        };
      }
      return null;
    };
  }
  static dynamicTaxValidator(type) {
    return (control) => {
      if (!control.value) {
        return null;
      }
      const formGroup = control.parent;
      if (!formGroup) {
        return null;
      }
      const countryControl = formGroup.get("country") || formGroup.get("property_country");
      const country = countryControl?.value;
      const stateControl = formGroup.get("state") || formGroup.get("property_state");
      const state = stateControl?.value;
      if (!country)
        return null;
      const rules = type === "VAT" ? VAT_RULES : TIN_RULES;
      let rule = rules[country];
      if (country === "Spain" && type === "VAT" && state === "Canary Islands") {
        rule = VAT_RULES["Spain_Canary"];
      }
      if (rule) {
        const isValid = rule.regex.test(control.value);
        if (!isValid) {
          return {
            invalidTaxId: {
              message: rule.errorMessage
            }
          };
        }
      }
      return null;
    };
  }
  static gstValidator(control) {
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/;
    if (control.value && !gstRegex.test(control.value)) {
      return { invalidGST: true };
    }
    return null;
  }
  static phoneValidator(control) {
    const phoneRegex = /^[6-9]\d{9}$/;
    if (control.value && !phoneRegex.test(control.value)) {
      return { invalidPhone: true };
    }
    return null;
  }
  static noWhitespaceValidator(control) {
    if (control.value && typeof control.value === "string") {
      const isWhitespace = control.value.trim().length === 0;
      return isWhitespace ? { whitespace: true } : null;
    }
    return null;
  }
  static minValueValidator(minValue) {
    return (control) => {
      if (control.value === null || control.value === void 0 || control.value === "") {
        return null;
      }
      const numValue = Number(control.value);
      if (isNaN(numValue) || numValue < minValue) {
        return { minValue: { requiredMin: minValue, actualValue: control.value } };
      }
      return null;
    };
  }
  static maxQuantityValidator(minQuantityControl) {
    return (control) => {
      if (control.value === null || control.value === void 0 || control.value === "") {
        return null;
      }
      const maxValue = Number(control.value);
      const minValue = minQuantityControl?.value ? Number(minQuantityControl.value) : null;
      if (isNaN(maxValue)) {
        return { invalidNumber: true };
      }
      if (minValue !== null && !isNaN(minValue) && maxValue <= minValue) {
        return { maxQuantity: { minValue, maxValue } };
      }
      return null;
    };
  }
};

export {
  PINCODE_RULES,
  CustomValidators
};
//# sourceMappingURL=chunk-TAGFDBH3.js.map
