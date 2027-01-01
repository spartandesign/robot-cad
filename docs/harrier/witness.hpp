#pragma once
// Read-only proposed P20 H witness. No actuator output.
// Normalize switch polarity and debounce inputs before calling sample.
struct SeatWitness {
  bool saw_empty=false, saw_load=false, fault=false;
  unsigned stable=0;
  void reset(){*this=SeatWitness{};}
  bool sample(bool loaded, bool docking, bool left, bool right,
              bool supported_height, bool drop_window, bool timed_out){
    if(timed_out || (docking && (!left || !right))) fault=true;
    if(!docking && !loaded && !saw_load) saw_empty=true;
    if(saw_empty && loaded && !docking) saw_load=true;
    if(saw_load && !loaded && !(docking && supported_height && drop_window)) fault=true;
    bool ok=!fault && saw_load && docking && left && right && supported_height && drop_window && !loaded;
    stable=ok?(stable<10?stable+1:10):0;
    return stable==10; // candidate for a human check after 10 samples at 10 ms
  }
  static constexpr bool automatic_release=false;
};
