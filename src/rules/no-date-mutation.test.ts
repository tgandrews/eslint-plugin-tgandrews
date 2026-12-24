import checkRule from '../../test-support/check-rule';

checkRule('no-date-mutation', [
  ['const now = new Date(); now.getTime();', []],
  ['setTimeout(refresh, delay); settings.setTimezone(zone);', []],
  ['date[setDate](1);', []],
  ['date.setDate(1);', ['immutable']],
  ['date.setUTCMinutes(15);', ['immutable']],
  ['date.setTime(0);', ['immutable']],
  ['date["setHours"](8);', ['immutable']],
]);
