import {
  Firestore,
  doc,
  docSnapshots
} from "./chunk-VJ7FPPXV.js";
import {
  BehaviorSubject,
  inject,
  ɵɵdefineInjectable
} from "./chunk-RCNFPG3S.js";

// src/app/firestore-listener.service.ts
var FirestoreListenerService = class _FirestoreListenerService {
  firestore = inject(Firestore);
  // Inject Firestore instance
  hitServiceChangedSource = new BehaviorSubject(false);
  hitServiceChanged$ = this.hitServiceChangedSource.asObservable();
  // Public observable to listen from outside
  constructor() {
  }
  listenToHitServiceChange() {
    const authorityDoc = doc(this.firestore, "authorities/1");
    let isFirstSnapshot = true;
    docSnapshots(authorityDoc).subscribe((snapshot) => {
      const data = snapshot.data();
      const currentValue = data?.["hitService"];
      if (isFirstSnapshot) {
        isFirstSnapshot = false;
        return;
      }
      if (currentValue === true) {
        this.hitServiceChangedSource.next(true);
      }
    });
  }
  resetHitServiceChangeFlag() {
    this.hitServiceChangedSource.next(false);
  }
  static \u0275fac = function FirestoreListenerService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FirestoreListenerService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _FirestoreListenerService, factory: _FirestoreListenerService.\u0275fac, providedIn: "root" });
};

export {
  FirestoreListenerService
};
//# sourceMappingURL=chunk-4RXEXRQJ.js.map
