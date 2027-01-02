#pragma once
// Offline log replay only. No outputs. A valve command is never position feedback.
// Physical review and independent deployment feedback are missing in R20N.
struct SweepReview {
  enum Status {Wait, ReadyForReview, Fault};
  int good=0;
  bool fault=false;
  constexpr Status observe(bool valid, bool deployed, bool stowed,
                            bool liftAwayFromHome, bool requestStow) {
    if (!valid || (deployed && stowed) ||
        (liftAwayFromHome && (requestStow || !deployed || good<5))) fault=true;
    if (fault) return Fault;
    good=deployed && !requestStow ? (good<5?good+1:5) : 0;
    return good>=5 ? ReadyForReview : Wait;
  }
  static constexpr bool allowAutomaticLift(){return false;}
};
