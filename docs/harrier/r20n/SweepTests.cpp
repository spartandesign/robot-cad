#include "SweepReview.hpp"
constexpr bool replay(int failure) {
  SweepReview s;
  for(int tick=0;tick<8;++tick){
    bool bad=tick==6;
    auto r=s.observe(!(bad&&failure==1),!(bad&&failure==2),bad&&failure==3,
                     tick>=5 || (tick==2&&failure==4),bad&&failure==5);
    if(r==SweepReview::Fault)return false;
    if(tick<4 && r!=SweepReview::Wait)return false;
    if(tick>=4 && r!=SweepReview::ReadyForReview)return false;
  }
  return true;
}
static_assert(replay(0));
static_assert(!replay(1) && !replay(2) && !replay(3));
static_assert(!replay(4) && !replay(5));
static_assert(!SweepReview::allowAutomaticLift());
