#include "Deployment.hpp"
constexpr bool replay(int issue){
 Deployment s;
 for(unsigned i=0;i<=8;++i){
   bool j=i==8;
   int r=issue==1?51:(i==0?9999:i==1?130:i==2?(issue==7?51:82):51);
   auto result=s.update(i*25+(issue==2 && j?80:0),!(issue==3 && j),i<8 && !(issue==4 && i==3),!(issue==5 && j),true,(issue==6 && j)?9999:r);
   if(i<7 && result==Deployment::Near)return false;
 }
 return !s.liftEnabled() && s.mode==(issue?Deployment::Fault:Deployment::Near);
}
static_assert(replay(0) && replay(1) && replay(2) && replay(3) && replay(4) && replay(5) && replay(6) && replay(7),"review");
constexpr bool timeout(){
 Deployment s;
 for(unsigned i=0;i<=61;i++)s.update(i*25,true,true,true,true,9999);
 return s.mode==Deployment::Fault;
}
static_assert(timeout(),"no target");

