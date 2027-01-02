#pragma once
// R20R log replay only. mm must be a NEW measurement, not the last polled value.
// Invoke the watchdog every 25 ms even if the sensor stops sending data.
struct Deployment {
 enum State {Idle, Search, Approach, Transition, Near, Fault};
 State mode=Idle;
 unsigned start=0,last=0,since=0,count=0;
 constexpr State update(unsigned now, bool request, bool liftHome, bool healthy, bool fresh, int mm){
   if(mode==Fault)return Fault;
   if(!healthy || (!liftHome && (!request || mode!=Near)))return mode=Fault;
   if(!request){count=0;return mode=Idle;}
   if(mode==Idle){start=last=now;mode=Search;}
   if(now-last>75 || (mode!=Near && now-start>1500))return mode=Fault;
   if(!fresh)return mode;
   last=now;
   // Explicit no-target is acceptable during initial search only. Errors are unhealthy.
   if(mode==Search && mm==9999)return mode;
   if(mm<20 || mm>2000)return mode=Fault;
   bool close=mm>=35 && mm<=66;
   if(mode==Near)return close?Near:(mode=Fault);
   if(mode==Search){
     if(mm>=95 && mm<=195)mode=Approach;
     else if(mm<95)return mode=Fault;
   } else if(mode==Approach){
     if(close || mm<35 || mm>200)return mode=Fault;
     if(mm<95)mode=Transition;
   } else if(close){
     if(count++==0)since=now;
     if(count>=5 && now-since>=100)mode=Near;
   } else if(mm<35 || mm>=95)return mode=Fault;
   else count=0;
   return mode;
 }
 static constexpr bool liftEnabled(){return false;}
};

