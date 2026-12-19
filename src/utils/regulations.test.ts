import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateRule01Alphabet,
  evaluateRule02Circular,
  evaluateRule03Role,
  evaluateRule04Confirm,
  evaluateRegulations,
  getPassMood,
  getDodgeButtonLabel,
  getNextDodgeStep,
  getBackwardsProgressMeta,
  rotateItems,
  hasInvalidAliasChars,
  getUnhelpfulTip,
  getDecorativeButtonResponse,
  MAX_SUBMIT_DODGES,
} from './regulations';

test('Rule 01 Alphabet Inspection returns exact funny errors', () => {
  assert.equal(evaluateRule01Alphabet('Orb1tO').satisfied, false);
  assert.equal(
    evaluateRule01Alphabet('Orb1tO').message,
    'Numbers have been rejected by the Alphabet Department.',
  );
  assert.equal(
    evaluateRule01Alphabet('ab').message,
    'Your alias is too short to survive administration.',
  );
  assert.equal(
    evaluateRule01Alphabet('abcdefghijklmn').message,
    'Your alias has exceeded its paperwork allowance.',
  );
  assert.equal(evaluateRule01Alphabet('OrbitO').satisfied, true);
});

test('Rule 02 Circular Identity matches OrbitO and NovaN and rejects Phoenix', () => {
  assert.equal(evaluateRule02Circular('OrbitO').satisfied, true);
  assert.equal(
    evaluateRule02Circular('OrbitO').message,
    'Excellent. Your identity is now alphabetically circular.',
  );
  assert.equal(evaluateRule02Circular('NovaN').satisfied, true);
  assert.equal(evaluateRule02Circular('Phoenix').satisfied, false);
  assert.equal(
    evaluateRule02Circular('Phoenix').message,
    'Your alias has an open ending. Please close the loop.',
  );
});

test('Rule 03 Official Role Selection messages', () => {
  assert.equal(evaluateRule03Role(null).satisfied, false);
  assert.equal(
    evaluateRule03Role(null).message,
    'A roleless member confuses the attendance sheet.',
  );
  assert.equal(evaluateRule03Role('Scribe').satisfied, true);
  assert.equal(
    evaluateRule03Role('Keeper').message,
    'Your chosen role has been filed with great seriousness.',
  );
});

test('Rule 04 Ceremonial Confirmation messages', () => {
  assert.equal(
    evaluateRule04Confirm(false).message,
    'One final checkbox stands between you and membership.',
  );
  assert.equal(
    evaluateRule04Confirm(true).message,
    'Your paperwork is ready. Submit is emotionally unprepared.',
  );
});

test('evaluateRegulations reveals 4 rules sequentially and rechecks when earlier answers break', () => {
  const s0 = evaluateRegulations({ alias: '', role: null, confirmed: false });
  assert.equal(s0.visibleRules.length, 1);
  assert.equal(s0.statusText, '0 of 4 regulations satisfied.');

  const s2 = evaluateRegulations({ alias: 'OrbitO', role: null, confirmed: false });
  assert.equal(s2.satisfiedCount, 2);
  assert.equal(s2.visibleRules.length, 3);
  assert.equal(s2.statusText, '2 of 4 regulations satisfied.');

  const broken = evaluateRegulations({ alias: 'Phoenix', role: 'Scribe', confirmed: true });
  assert.equal(broken.satisfiedCount, 1);
  assert.equal(broken.allSatisfied, false);
  assert.equal(broken.activeRule?.id, 'circular');
  assert.equal(broken.visibleRules.length, 2);

  const all = evaluateRegulations({ alias: 'NovaN', role: 'Keeper', confirmed: true });
  assert.equal(all.allSatisfied, true);
  assert.equal(all.visibleRules.length, 4);
  assert.equal(all.statusText, '4 of 4 regulations satisfied.');
});

test('getPassMood returns complaining speech bubble copy without color checks', () => {
  assert.equal(getPassMood({ alias: '', role: null, confirmed: false }, false).bubble, 'I appear to be nameless.');
  assert.equal(getPassMood({ alias: 'Phoenix', role: null, confirmed: false }, false).bubble, 'My name needs proper paperwork.');
  assert.equal(getPassMood({ alias: 'OrbitO', role: null, confirmed: false }, false).bubble, 'I remain roleless and confused.');
  assert.equal(getPassMood({ alias: 'OrbitO', role: 'Scribe', confirmed: true }, false).bubble, 'At last. I look official.');
});

test('dodge button cycles exact labels and settles stationary on dodge 5', () => {
  assert.equal(getDodgeButtonLabel(0), 'Submit');
  assert.equal(getDodgeButtonLabel(1), 'Submit, probably');
  assert.equal(getDodgeButtonLabel(2), 'Still submitting?');
  assert.equal(getDodgeButtonLabel(3), 'You are persistent.');
  assert.equal(getDodgeButtonLabel(4), 'Fine. I concede.');
  assert.equal(getDodgeButtonLabel(5), 'Fine. I concede.');

  let count = 0;
  for (let i = 1; i < MAX_SUBMIT_DODGES; i++) {
    const res = getNextDodgeStep(count);
    assert.equal(res.settled, false);
    count = res.nextCount;
  }
  const final = getNextDodgeStep(count);
  assert.equal(final.nextCount, MAX_SUBMIT_DODGES);
  assert.equal(final.settled, true);
  assert.deepEqual(final.offset, { x: 0, y: 0 });
});

test('backwards progress jumps backwards and reaches unreliable 100% at 4/4', () => {
  const p0 = getBackwardsProgressMeta(0);
  const p1 = getBackwardsProgressMeta(1);
  const p2 = getBackwardsProgressMeta(2);
  const p3 = getBackwardsProgressMeta(3);
  const p4 = getBackwardsProgressMeta(4);
  assert.ok(p2.widthPercent > p1.widthPercent, 'progress should absurdly grow backwards at 2/4');
  assert.ok(p3.widthPercent > p2.widthPercent, 'progress should recalculate upwards at 3/4');
  assert.equal(p0.widthPercent, 94);
  assert.equal(p4.widthPercent, 100);
});

test('rotateItems rotates deterministically and preserves all elements', () => {
  assert.deepEqual(rotateItems(['Scribe', 'Scout', 'Keeper'], 0), ['Scribe', 'Scout', 'Keeper']);
  assert.deepEqual(rotateItems(['Scribe', 'Scout', 'Keeper'], 1), ['Scout', 'Keeper', 'Scribe']);
  assert.deepEqual(rotateItems(['Scribe', 'Scout', 'Keeper'], 3), ['Scribe', 'Scout', 'Keeper']);
});

test('hasInvalidAliasChars flags digits/symbols and accepts clean letters', () => {
  assert.equal(hasInvalidAliasChars(''), false);
  assert.equal(hasInvalidAliasChars('OrbitO'), false);
  assert.equal(hasInvalidAliasChars('Orb1tO'), true);
  assert.equal(hasInvalidAliasChars('Orb!tO'), true);
});

test('unhelpful tips and decorative button responses cycle safely', () => {
  assert.ok(getUnhelpfulTip(0).length > 10);
  assert.equal(getUnhelpfulTip(0), getUnhelpfulTip(5));
  assert.equal(getDecorativeButtonResponse(1), 'Nice try. That button is purely decorative.');
  assert.equal(getDecorativeButtonResponse(9), 'Clicking harder will not promote this button to official status.');
});
