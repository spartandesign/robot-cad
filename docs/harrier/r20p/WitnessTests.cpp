#include "CupWitness.hpp"
// 10 ms simulated samples. Reinitialize for each independent attempt.
constexpr auto test(int failure){
 CupWitness w;
 for(int i=0;i<205;i++){
   bool opening=i>=9 && failure!=3;
   bool press=(i>=5 && i<9 && failure!=2) || failure==1;
   auto phase=w.sample(failure!=4,press,failure!=5,failure!=6,i>=5&&i<9,!opening,opening,failure!=7,failure!=3);
   if(phase==CupWitness::Fault || phase==CupWitness::Cleared) return phase;
 }
 return w.phase;
}
static_assert(test(0)==CupWitness::Cleared);
static_assert(test(1)==CupWitness::Fault); // pressed in carry
static_assert(test(2)==CupWitness::Fault); // missing contact
static_assert(test(3)==CupWitness::Fault); // no independent support
static_assert(test(4)==CupWitness::Fault); // invalid sample
static_assert(test(5)==CupWitness::Fault); // dock lost
static_assert(test(6)==CupWitness::Fault); // wrong height
static_assert(test(7)==CupWitness::Fault); // miscentered

constexpr bool late(){
 CupWitness w;
 for(int i=0;i<25;i++) w.sample(true,i>=5,true,true,i>=5&&i<9,i<9,i>=9,true,true);
 return w.phase==CupWitness::Fault;
}
static_assert(late());
constexpr bool early(){
 CupWitness w;
 for(int i=0;i<10;i++)w.sample(true,i>=5,true,true,i>=5,true,false,true,i>=8);
 return w.phase==CupWitness::Armed;
}
static_assert(early());
