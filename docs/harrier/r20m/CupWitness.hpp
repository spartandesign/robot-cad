#pragma once
// Log only. Call every 10 ms with normalized pressed state on expander 20 H.
// Reset per attempt. Never use a single switch to command release.
struct CupWitness {
 enum Phase { Baseline, Armed, Contact, Cleared, Fault } phase=Baseline;
 int ticks=0, elapsed=0;
 constexpr void reset(){ *this=CupWitness{}; }
 constexpr Phase sample(bool valid,bool pressed,bool bothDocked,bool inHeightWindow,
              bool lowering,bool forksClosed,bool opened, bool centered, bool independentlySupported){
  if(phase==Fault || phase==Cleared) return phase;
  if(!centered || !valid || !bothDocked || !inHeightWindow || ++elapsed>200 ||
     (opened && forksClosed)) return phase=Fault;
  if(phase==Baseline){
   if(pressed || !forksClosed || lowering) return phase=Fault;
   if(++ticks>=5){phase=Armed;ticks=0;}
  }else if(phase==Armed){
   if(!forksClosed || (pressed && !lowering))return phase=Fault;
   // Demand four consecutive samples WITH support. Reject a late release.
   ticks=(pressed && independentlySupported)?ticks+1:0;
   if(ticks>=4 && independentlySupported){phase=Contact;ticks=0;}
  }else{
   if(!independentlySupported || (forksClosed && !pressed) || (opened && pressed && ticks<0 && ticks<=-15))return phase=Fault;
   if(opened && pressed){ticks=ticks>0?-1:ticks-1;}
   else ticks=opened && !pressed?(ticks<0?1:ticks+1):0;
   if(ticks>=5)phase=Cleared;
  }
  return phase;
 }
};


