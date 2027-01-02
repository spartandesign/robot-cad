#include "CupWitness.hpp"
// Dry run only. One tick represents 10 ms. No hardware outputs.
constexpr bool attempt(int offset10, int tripAt, int resetAt) {
 CupWitness w;
 if (offset10 < -30 || offset10>30) return false;
 for (int i=0;i<55;i++){
   const bool lowering = i>=6 && i<27;
   const bool open = i>=27;
   const bool contact = (i>=tripAt && i<resetAt);
   auto state = w.sample(true,contact,true,true,lowering,!open,open,true,i>=22);
   if(state==CupWitness::Fault || (state==CupWitness::Contact && i<22))return false;
 }
 return w.phase==CupWitness::Cleared;
}
constexpr bool series(){
 int offsets[]={0,-30,30,-15,15,30,-30,0,15,-15,-30,30,0,30,-30,15,-15,0,-30,30};
 for(int i=0;i<20;++i){
  if(!attempt(offsets[i],10+i%9,29+i%10))return false;
 }
 return true;
}
static_assert(series());
static_assert(!attempt(0,0,33));
static_assert(!attempt(30,15,80));
static_assert(!attempt(-30,25,40));
