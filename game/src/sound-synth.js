let context,muted=false,ready=false;
export function unlockSound(){
 if(!ready){ready=true;const Audio=window.AudioContext||window.webkitAudioContext;if(Audio)context=new Audio();}
 if(context?.state==='suspended')context.resume();updateSoundButton();
}
function updateSoundButton(){document.getElementById('sound').textContent='♪ '+(muted||!ready?'OFF':'ON');}
export function toggleSound(){muted=!muted;updateSoundButton();}
export function playSound(kind){
 if(!context||muted)return;
 const notes={find:[523,659,784],miss:[100,70],hint:[659,880],win:[523,659,784,1047,1319]};
 (notes[kind]||[]).forEach((frequency,index)=>{
  const oscillator=context.createOscillator(),gain=context.createGain(),at=context.currentTime+index*.075;
  oscillator.type=kind==='miss'?'triangle':'sine';oscillator.frequency.value=frequency;
  gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(.075,at+.01);gain.gain.exponentialRampToValueAtTime(.001,at+.24);
  oscillator.connect(gain);gain.connect(context.destination);oscillator.start(at);oscillator.stop(at+.26);
 });
}
