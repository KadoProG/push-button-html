/** 対応する端末だけ、軽く振動させる */
export function vibrate() {
  // 一度も操作されていないページで呼ぶと、ブラウザがエラーを出す
  if (!navigator.userActivation?.hasBeenActive) return;
  navigator.vibrate?.(12);
}
