#include "CupWitness.hpp"
using C=CupWitness;
constexpr C::Phase trial(int scenario){
 C w{};
 for(int i=0;i<5;i++) w.sample(true,scenario==1,true,true,false,true,false);
 for(int i=0;i<4;i++) w.sample(scenario!=2,scenario!=3,scenario!=4,scenario!=5,true,true,false);
 if(scenario==8) return w.phase;
 for(int i=0;i<5;i++) w.sample(true,scenario==6,true,true,false,false,true);
 if(scenario==6)for(int i=0;i<210;i++)w.sample(true,true,true,true,false,false,true);
 if(scenario==7) w.reset();
 return w.phase;
}
static_assert(trial(0)==C::Cleared,"Normal");
static_assert(trial(1)==C::Fault,"Stuck on beforehand");
static_assert(trial(2)==C::Fault,"Input error");
static_assert(trial(3)==C::Fault,"No contact");
static_assert(trial(4)==C::Fault,"Lost dock");
static_assert(trial(5)==C::Fault,"Height");
static_assert(trial(6)==C::Fault,"Stuck after open");
static_assert(trial(7)==C::Baseline,"Reset");
static_assert(trial(8)==C::Contact,"Contact latched");
